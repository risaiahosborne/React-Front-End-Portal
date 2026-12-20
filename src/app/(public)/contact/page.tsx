import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
    title: "Contact Us | Roomscape Studios",
    description:
        "Tell us about your project and work with a designer to bring your space together.",
};

const steps = [
    {
        title: "Tell us about your project",
        body: "Share the space you have in mind and what you hope to change.",
    },
    {
        title: "Talk with a designer",
        body: "A designer reviews your request and reaches out to discuss it.",
    },
    {
        title: "Explore your options",
        body: "Together you look at fixtures, materials, and finishes that fit your space.",
    },
];

export default function ConsultationPage() {
    return (
        <main className="min-h-screen bg-stone-50 text-stone-900">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="mb-12 max-w-3xl">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                        Design Consultation
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        Let&rsquo;s Design Your Space
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-stone-600">
                        Every project starts with a conversation. Tell us
                        what you have in mind and a designer will help you
                        shape it.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
                    <ol className="space-y-8">
                        {steps.map((step, i) => (
                            <li key={step.title} className="flex gap-4">
                                <span
                                    aria-hidden="true"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-900 text-sm font-medium text-white"
                                >
                                    {i + 1}
                                </span>
                                <div>
                                    <h2 className="text-lg font-semibold">
                                        {step.title}
                                    </h2>
                                    <p className="mt-1 leading-7 text-stone-600">
                                        {step.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <ContactForm />
                </div>
            </div>
        </main>
    );
}
