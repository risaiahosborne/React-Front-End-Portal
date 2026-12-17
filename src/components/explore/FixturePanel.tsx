import Link from "next/link";

export interface Fixture {
    id: string;
    name: string;
    category: string;
    description: string;
    x: number;
    y: number;
    href: string;
}

interface FixturePanelProps {
    fixture: Fixture | null;
}

export default function FixturePanel({ fixture }: FixturePanelProps) {
    if (!fixture) {
        return (
            <aside
                aria-live="polite"
                className="rounded-xl border border-stone-200 bg-white p-8"
            >
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                    Explore the room
                </p>

                <h2 className="mt-4 text-2xl font-semibold">
                    Select a fixture
                </h2>

                <p className="mt-4 text-stone-600">
                    Choose a highlighted area of the room to explore
                    available design options.
                </p>
            </aside>
        );
    }

    return (
        <aside
            aria-live="polite"
            className="rounded-xl border border-stone-200 bg-white p-8"
        >
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                {fixture.category}
            </p>

            <h2 className="mt-4 text-2xl font-semibold">{fixture.name}</h2>

            <p className="mt-4 leading-7 text-stone-600">
                {fixture.description}
            </p>

            <Link
                href={fixture.href}
                className="mt-8 inline-flex rounded-md bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
                Explore Products
            </Link>
        </aside>
    );
}
