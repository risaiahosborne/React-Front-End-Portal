"use client";

import { useActionState } from "react";
import {
    submitConsultation,
    type ConsultationState,
} from "@/app/(public)/contact/actions";

const initialState: ConsultationState = { status: "idle" };

const PROJECT_TYPES = [
    "Kitchen",
    "Bathroom",
    "Living space",
    "Whole home",
    "Other",
];

const inputClass =
    "mt-2 w-full rounded-md border border-stone-300 bg-white px-4 py-3 text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 aria-[invalid=true]:border-red-600";

export default function ConsultationForm() {
    const [state, formAction, isPending] = useActionState(
        submitConsultation,
        initialState,
    );

    if (state.status === "success") {
        return (
            <div
                role="status"
                className="rounded-xl border border-stone-200 bg-white p-8"
            >
                <h2 className="text-2xl font-semibold">
                    Request received
                </h2>
                <p className="mt-4 leading-7 text-stone-600">
                    Thank you. A designer will review your request and be
                    in touch about next steps.
                </p>
            </div>
        );
    }

    const errors = state.errors ?? {};
    const values = state.values ?? {};

    return (
        <form
            action={formAction}
            noValidate
            className="rounded-xl border border-stone-200 bg-white p-8"
        >
            {state.status === "error" && state.message && (
                <p
                    role="alert"
                    className="mb-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                    {state.message}
                </p>
            )}

            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
                <label>
                    Website
                    <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className="text-sm font-medium">
                        Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        defaultValue={values.name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                            errors.name ? "name-error" : undefined
                        }
                        className={inputClass}
                    />
                    {errors.name && (
                        <p
                            id="name-error"
                            className="mt-2 text-sm text-red-700"
                        >
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="email" className="text-sm font-medium">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        defaultValue={values.email}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                            errors.email ? "email-error" : undefined
                        }
                        className={inputClass}
                    />
                    {errors.email && (
                        <p
                            id="email-error"
                            className="mt-2 text-sm text-red-700"
                        >
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="phone" className="text-sm font-medium">
                        Phone{" "}
                        <span className="text-stone-500">(optional)</span>
                    </label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        defaultValue={values.phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                            errors.phone ? "phone-error" : undefined
                        }
                        className={inputClass}
                    />
                    {errors.phone && (
                        <p
                            id="phone-error"
                            className="mt-2 text-sm text-red-700"
                        >
                            {errors.phone}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="projectType"
                        className="text-sm font-medium"
                    >
                        Project type
                    </label>
                    <select
                        id="projectType"
                        name="projectType"
                        defaultValue={values.projectType ?? ""}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={
                            errors.projectType
                                ? "projectType-error"
                                : undefined
                        }
                        className={inputClass}
                    >
                        <option value="" disabled>
                            Select one
                        </option>
                        {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                    {errors.projectType && (
                        <p
                            id="projectType-error"
                            className="mt-2 text-sm text-red-700"
                        >
                            {errors.projectType}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-6">
                <label htmlFor="message" className="text-sm font-medium">
                    Tell us about your project{" "}
                    <span className="text-stone-500">(optional)</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    defaultValue={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                        errors.message ? "message-error" : undefined
                    }
                    className={inputClass}
                />
                {errors.message && (
                    <p
                        id="message-error"
                        className="mt-2 text-sm text-red-700"
                    >
                        {errors.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="mt-8 inline-flex rounded-md bg-stone-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? "Sending..." : "Request a Consultation"}
            </button>
        </form>
    );
}
