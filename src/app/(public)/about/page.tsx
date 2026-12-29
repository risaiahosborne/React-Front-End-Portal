import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About Roomscape Studios",
    description:
        "Learn about Roomscape Studios' thoughtful approach to fixtures, materials, finishes, and design guidance for your space.",
};

const approachSteps = [
    {
        number: "01",
        title: "Start with your space",
        description:
            "We begin with the room, the way you use it, and the feeling you want it to have.",
    },
    {
        number: "02",
        title: "Explore the details",
        description:
            "Compare fixtures, materials, and finishes to see how individual choices work together.",
    },
    {
        number: "03",
        title: "Bring selections together",
        description:
            "Use a considered set of choices as a clear starting point for your design conversation.",
    },
];

const offerings = [
    {
        title: "Fixtures and products",
        description:
            "Explore a considered collection of fixtures and products for the spaces you are planning.",
    },
    {
        title: "Materials and finishes",
        description:
            "Look at material and finish options side by side, and consider how they relate across a room.",
    },
    {
        title: "Design exploration",
        description:
            "Discover room inspiration and talk through possibilities with a Roomscape designer.",
    },
];

export default function AboutPage() {
    return (
        <main className="bg-[#F7F5F0] text-[#292724]">
            <section
                aria-labelledby="about-title"
                className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:py-24"
            >
                <div className="max-w-xl">
                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#A38B70]">
                        About Roomscape Studios
                    </p>
                    <h1
                        id="about-title"
                        className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                    >
                        Thoughtful spaces begin with thoughtful choices.
                    </h1>
                    <p className="mt-7 text-lg leading-8 text-stone-600">
                        Roomscape Studios brings fixtures, materials, finishes,
                        and design guidance into one considered process. We
                        help you explore the details that can make a room feel
                        cohesive and personal.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-9 inline-flex items-center bg-[#292724] px-7 py-4 text-sm font-medium text-white transition hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A38B70]"
                    >
                        Start a conversation
                        <span aria-hidden="true" className="ml-3">
                            →
                        </span>
                    </Link>
                </div>

                <figure className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                        <Image
                            src="/images/projects/work7.jpg"
                            alt="Bright kitchen with white cabinetry, stone surfaces, and pendant lighting"
                            fill
                            sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1280px) calc(50vw - 3rem), 592px"
                            className="object-cover"
                            priority
                        />
                    </div>
                    <figcaption className="mt-3 text-xs leading-5 text-stone-500">
                        A room comes together through the relationship between
                        its surfaces, fixtures, and light.
                    </figcaption>
                </figure>
            </section>

            <section
                aria-labelledby="approach-title"
                className="bg-white py-16 sm:py-20 lg:py-24"
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="max-w-3xl">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                            A considered process
                        </p>
                        <h2
                            id="approach-title"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            Our Approach
                        </h2>
                        <p className="mt-5 text-lg leading-8 text-stone-600">
                            Good design is more than choosing a single
                            statement piece. It is the way useful details,
                            lasting materials, and personal preferences come
                            together.
                        </p>
                    </div>

                    <ol className="mt-12 grid gap-8 md:grid-cols-3">
                        {approachSteps.map((step) => (
                            <li
                                key={step.number}
                                className="border-t border-stone-300 pt-6"
                            >
                                <p className="text-sm font-medium text-[#A38B70]">
                                    {step.number}
                                </p>
                                <h3 className="mt-4 text-xl font-semibold">
                                    {step.title}
                                </h3>
                                <p className="mt-3 leading-7 text-stone-600">
                                    {step.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section
                aria-labelledby="offer-title"
                className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:py-24"
            >
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                            Ways to explore
                        </p>
                        <h2
                            id="offer-title"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            What We Offer
                        </h2>
                        <p className="mt-5 leading-7 text-stone-600">
                            Whether you are gathering inspiration or narrowing
                            down a selection, Roomscape offers a place to
                            explore and a team to talk with.
                        </p>
                    </div>

                    <ul className="divide-y divide-stone-300 border-y border-stone-300">
                        {offerings.map((offering) => (
                            <li key={offering.title} className="py-6 sm:py-7">
                                <h3 className="text-xl font-semibold">
                                    {offering.title}
                                </h3>
                                <p className="mt-2 max-w-2xl leading-7 text-stone-600">
                                    {offering.description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section
                aria-labelledby="philosophy-title"
                className="bg-[#292724] py-16 text-white sm:py-20 lg:py-24"
            >
                <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-stone-300">
                            What guides us
                        </p>
                        <h2
                            id="philosophy-title"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            Our Design Philosophy
                        </h2>
                    </div>
                    <div>
                        <p className="text-2xl leading-relaxed tracking-tight sm:text-3xl">
                            A room should work beautifully, feel considered,
                            and leave space for the people who live in it.
                        </p>
                        <p className="mt-6 max-w-2xl leading-7 text-stone-300">
                            We value a balance of function, proportion, and
                            material. By looking at fixtures and finishes as
                            part of a larger whole, it becomes easier to make
                            choices that feel connected rather than
                            interchangeable.
                        </p>
                    </div>
                </div>
            </section>

            <section
                aria-labelledby="consultation-title"
                className="bg-white px-6 py-16 text-center sm:py-20 lg:py-24"
            >
                <div className="mx-auto max-w-3xl">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                        Begin your project
                    </p>
                    <h2
                        id="consultation-title"
                        className="text-3xl font-semibold tracking-tight sm:text-4xl"
                    >
                        Let&apos;s explore what your space can become.
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-600">
                        Tell us what you are considering, and start a
                        conversation with our team about the next steps.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center bg-[#292724] px-8 py-4 text-sm font-medium text-white transition hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A38B70]"
                    >
                        Request a consultation
                        <span aria-hidden="true" className="ml-3">
                            →
                        </span>
                    </Link>
                </div>
            </section>
        </main>
    );
}
