import Link from "next/link";

export default function HomePage() {
    return (
        <main className="min-h-screen bg-[#F7F5F0] text-[#292724]">
            {/* Hero Section */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
                <div>
                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#A38B70]">
                        Thoughtful Spaces. Inspired Living.
                    </p>

                    <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
                        Every Great Space Begins With a Vision.
                    </h1>

                    <p className="mt-8 max-w-lg text-lg leading-8 text-stone-600">
                        Explore beautifully curated fixtures, materials,
                        and design possibilities. Our designers help bring
                        every detail together to create spaces that feel
                        uniquely yours.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/explore"
                            className="bg-[#292724] px-8 py-4 text-sm font-medium text-white transition hover:bg-stone-700"
                        >
                            Explore Our Designs
                        </Link>

                        <Link
                            href="/products"
                            className="border border-[#292724] px-8 py-4 text-sm font-medium transition hover:bg-stone-200"
                        >
                            View Collections
                        </Link>
                    </div>
                </div>

                {/* Hero Image Placeholder */}
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm bg-stone-300">
                    <p className="px-6 text-center text-sm text-stone-600">
                        Featured Interior Photography
                    </p>
                </div>
            </section>

            {/* Design Experience */}
            <section className="bg-white py-24">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="max-w-3xl">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                            The Design Experience
                        </p>

                        <h2 className="text-4xl font-semibold tracking-tight">
                            More Than Fixtures. A Complete Design
                            Experience.
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-stone-600">
                            Creating a beautiful space involves more than
                            selecting individual products. It requires
                            understanding how materials, finishes,
                            lighting, and architectural details work
                            together.
                        </p>
                    </div>

                    <div className="mt-16 grid gap-8 md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Explore",
                                description:
                                    "Discover inspiring spaces, materials, and fixture collections.",
                            },
                            {
                                number: "02",
                                title: "Collaborate",
                                description:
                                    "Work with designers to develop a coordinated vision.",
                            },
                            {
                                number: "03",
                                title: "Create",
                                description:
                                    "Bring thoughtful design selections together into your space.",
                            },
                        ].map((step) => (
                            <div
                                key={step.number}
                                className="border-t border-stone-300 pt-6"
                            >
                                <p className="text-sm text-[#A38B70]">
                                    {step.number}
                                </p>

                                <h3 className="mt-4 text-2xl font-semibold">
                                    {step.title}
                                </h3>

                                <p className="mt-4 leading-7 text-stone-600">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive Room Feature */}
            <section className="py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
                    <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-stone-300">
                        <p className="text-sm text-stone-600">
                            Interactive Room Preview
                        </p>
                    </div>

                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                            Interactive Exploration
                        </p>

                        <h2 className="text-4xl font-semibold tracking-tight">
                            Discover Every Detail.
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-stone-600">
                            Step inside a beautifully designed space and
                            explore the details that make it unique. Select
                            fixtures, discover materials, and explore
                            possibilities for your own project.
                        </p>

                        <Link
                            href="/explore"
                            className="mt-8 inline-block border-b-2 border-[#292724] pb-2 text-sm font-semibold"
                        >
                            Explore the Interactive Room →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Product Collection */}
            <section className="bg-white py-24">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A38B70]">
                                Curated Collections
                            </p>

                            <h2 className="text-4xl font-semibold">
                                Explore Our Fixtures
                            </h2>
                        </div>

                        <Link
                            href="/products"
                            className="border-b border-stone-900 pb-2 text-sm font-medium"
                        >
                            View All Products →
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {[
                            "Kitchen Fixtures",
                            "Bathroom Fixtures",
                            "Lighting & Hardware",
                        ].map((category) => (
                            <Link
                                key={category}
                                href="/products"
                                className="group"
                            >
                                <div className="flex aspect-[4/5] items-center justify-center bg-stone-200 transition group-hover:bg-stone-300">
                                    <span className="text-sm text-stone-500">
                                        Category Photography
                                    </span>
                                </div>

                                <h3 className="mt-5 text-xl font-medium">
                                    {category}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Consultation CTA */}
            <section className="bg-[#292724] py-24 text-white">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-stone-300">
                        Begin Your Project
                    </p>

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        Let's Create Something Beautiful Together.
                    </h2>

                    <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-stone-300">
                        Every project begins with a conversation. Connect
                        with our team to explore the possibilities for your
                        space.
                    </p>

                    <Link
                        href="/explore"
                        className="mt-10 inline-block bg-white px-8 py-4 text-sm font-semibold text-stone-900 transition hover:bg-stone-200"
                    >
                        Explore Design Possibilities
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-stone-700 bg-[#292724] py-10 text-white">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6">
                    <p className="text-sm font-semibold tracking-[0.15em]">
                        DESIGN FIRM
                    </p>

                    <p className="text-xs text-stone-400">
                        Thoughtful Spaces. Inspired Living.
                    </p>
                </div>
            </footer>
        </main>
    );
}
