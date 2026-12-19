import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#292724] text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
                {/* Company */}
                <div>
                    <h2 className="text-lg font-semibold tracking-[0.15em]">
                        ROOMSCAPE STUDIOS
                    </h2>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-stone-300">
                        Thoughtful spaces, curated materials, and
                        personalized design experiences.
                    </p>
                </div>

                {/* Navigation */}
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest">
                        Explore
                    </h3>

                    <ul className="mt-6 space-y-4 text-sm text-stone-300">
                        <li>
                            <Link
                                href="/explore"
                                className="hover:text-white"
                            >
                                Explore Spaces
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="/products"
                                className="hover:text-white"
                            >
                                Products
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="/our-work"
                                className="hover:text-white"
                            >
                                Our Work
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="/about"
                                className="hover:text-white"
                            >
                                About
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest">
                        Start Your Project
                    </h3>

                    <p className="mt-6 text-sm leading-7 text-stone-300">
                        Connect with our team to explore the possibilities
                        for your space.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-6 inline-block border-b border-white pb-1 text-sm font-medium"
                    >
                        Work With Us →
                    </Link>
                </div>
            </div>

            <div className="border-t border-stone-700">
                <div className="mx-auto max-w-7xl px-6 py-6">
                    <p className="text-xs text-stone-400">
                        © {new Date().getFullYear()} Roomscape Studios. All
                        rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
