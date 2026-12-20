"use server";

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

function read(formData: FormData, key: string) {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
}

// TODO: wire this to the firm's real process once they decide it
// (email, Sanity document, CRM, or RFMS). For the demo it only logs.
async function deliverRequest(request: Record<ConsultationField, string>) {
    console.log("New consultation request:", request);
}

export async function submitConsultation(
    _prev: ConsultationState,
    formData: FormData,
): Promise<ConsultationState> {
    // Honeypot: real visitors never see or fill this field.
    if (read(formData, "website") !== "") {
        return { status: "success" };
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
    if (!EMAIL_PATTERN.test(values.email)) {
        errors.email = "Please enter a valid email address.";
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
        return {
            status: "error",
            message:
                "Something went wrong sending your request. Please try again.",
            values,
        };
    }

    return { status: "success" };
}