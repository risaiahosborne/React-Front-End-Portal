"use server";

import { createHmac } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";

export type ConsultationField =
    | "name"
    | "email"
    | "phone"
    | "projectType"
    | "message";

export type ConsultationState = {
    status: "idle" | "success" | "error";
    message?: string;
    errors?: Partial<Record<ConsultationField, string>>;
    values?: Partial<Record<ConsultationField, string>>;
};

const PROJECT_TYPES = [
    "Kitchen",
    "Bathroom",
    "Living space",
    "Whole home",
    "Other",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT = { requests: 3, window: "15 m" } as const;

function read(formData: FormData, key: string) {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
}

async function checkSubmissionRateLimit() {
    const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

    if (!url || !token) {
        throw new Error("Consultation rate limiting is not configured.");
    }

    const requestHeaders = await headers();
    const clientIp =
        requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ??
        requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        requestHeaders.get("x-real-ip")?.trim();

    if (!clientIp) {
        throw new Error("No client IP was provided by the hosting platform.");
    }

    const identifier = createHmac("sha256", token)
        .update(clientIp)
        .digest("hex");
    const limiter = new Ratelimit({
        redis: new Redis({ url, token }),
        limiter: Ratelimit.slidingWindow(
            RATE_LIMIT.requests,
            RATE_LIMIT.window,
        ),
        prefix: "roomscape:consultation",
    });

    return limiter.limit(identifier);
}

function getProviderErrorDetails(body: unknown) {
    if (typeof body !== "object" || body === null || !("message" in body)) {
        return "No provider error message was returned.";
    }

    const message = body.message;
    if (typeof message !== "string") {
        return "The provider returned an invalid error message.";
    }

    return message.replace(
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
        "[email address]",
    );
}

// Configure Resend and Upstash credentials in the server environment.
async function deliverRequest(request: Record<ConsultationField, string>) {
    const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
    const to = process.env.CONTACT_TO_EMAIL?.trim() ?? "";
    const from = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";

    const missingConfig = (
        [
            ["RESEND_API_KEY", apiKey],
            ["CONTACT_TO_EMAIL", to],
            ["CONTACT_FROM_EMAIL", from],
        ] as const
    )
        .filter(([, value]) => !value)
        .map(([name]) => name);

    if (missingConfig.length > 0) {
        throw new Error(
            `Contact delivery is missing configuration: ${missingConfig.join(", ")}.`,
        );
    }

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
            body: JSON.stringify({
                from,
                to: [to],
                reply_to: request.email,
                subject: `New Roomscape Studios request: ${request.projectType}`,
                text: [
                    `Name: ${request.name}`,
                    `Email: ${request.email}`,
                    `Phone: ${request.phone || "Not provided"}`,
                    `Project type: ${request.projectType}`,
                    "",
                    request.message || "(No message)",
                ].join("\n"),
            }),
    });

    if (!response.ok) {
        let details = "No provider error message was returned.";
        try {
            details = getProviderErrorDetails(await response.json());
        } catch {
            details = "The provider returned an unreadable error response.";
        }

        throw new Error(
            `Email delivery failed (${response.status} ${response.statusText}): ${details}`,
        );
    }
}

export async function submitConsultation(
    _prev: ConsultationState,
    formData: FormData,
): Promise<ConsultationState> {
    // Honeypot: real visitors never see or fill this field.
    if (read(formData, "website") !== "") {
        return { status: "success" };
    }

    try {
        const rateLimit = await checkSubmissionRateLimit();
        if (!rateLimit.success) {
            return {
                status: "error",
                message: "Too many requests. Please try again later.",
            };
        }
    } catch {
        console.error("Consultation rate-limit check failed", {
            service: "upstash_redis",
            operation: "check_consultation_limit",
            status: "failed",
        });
        return {
            status: "error",
            message: "We couldn't process your request right now.",
        };
    }

    const values = {
        name: read(formData, "name"),
        email: read(formData, "email"),
        phone: read(formData, "phone"),
        projectType: read(formData, "projectType"),
        message: read(formData, "message"),
    };

    const errors: ConsultationState["errors"] = {};

    if (values.name.length < 2) {
        errors.name = "Please enter your name.";
    }
    if (values.name.length > 100) {
        errors.name = "Please keep your name under 100 characters.";
    }
    if (!EMAIL_PATTERN.test(values.email)) {
        errors.email = "Please enter a valid email address.";
    }
    if (values.email.length > 254) {
        errors.email = "That email address looks too long.";
    }
    if (!PROJECT_TYPES.includes(values.projectType)) {
        errors.projectType = "Please choose a project type.";
    }
    if (values.phone.length > 30) {
        errors.phone = "That phone number looks too long.";
    }
    if (values.message.length > 2000) {
        errors.message = "Please keep your message under 2,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
        return {
            status: "error",
            message: "Please fix the highlighted fields.",
            errors,
            values,
        };
    }

    try {
        await deliverRequest(values);
    } catch {
        console.error("Consultation delivery failure", {
            service: "resend",
            operation: "send_consultation",
            status: "failed",
        });
        return {
            status: "error",
            message:
                "We couldn't send your request. Please try again.",
        };
    }

    return { status: "success" };
}