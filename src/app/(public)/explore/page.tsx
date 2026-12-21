import Link from "next/link";
import InteractiveRoom from "@/components/explore/InteractiveRoom";
import { demoRoom } from "@/components/explore/demoRoom";
import type { Fixture } from "@/components/explore/FixturePanel";
import { getRoom } from "@/sanity/queries";

export const metadata = {
    title: "Explore Our Designs | Design Firm",
    description:
        "Explore kitchen design possibilities through our interactive room experience.",
};

export default async function ExplorePage() {
    const room = await getRoom("kitchen");
    const hotspots = room?.hotspots ?? [];
    const hasLiveRoom = Boolean(room?.imageUrl && hotspots.length > 0);

    const fixtures: Fixture[] = hasLiveRoom
        ? hotspots.map((h) => ({
              id: h._key,
              name: h.label,
              category: h.category ?? "Fixture",
              description: h.description ?? "",
              x: h.x,
              y: h.y,
              href: h.productSlug
                  ? `/product/${h.productSlug}`
                  : h.categorySlug
                    ? `/products?category=${h.categorySlug}`
                    : "/products",
          }))
        : demoRoom.fixtures;

    const imageUrl = hasLiveRoom ? room!.imageUrl! : demoRoom.imageUrl;
    const imageAlt = hasLiveRoom
        ? (room!.imageAlt ?? room!.title)
        : demoRoom.imageAlt;

    return (
        <main className="min-h-screen bg-stone-50 text-stone-900">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <Link
                    href="/"
                    className="text-sm text-stone-600 hover:text-stone-900"
                >
                    ← Back to Home
                </Link>

                <div className="mb-12 mt-10 max-w-3xl">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                        Interactive Design Experience
                    </p>

                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        Explore Your Possibilities
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-stone-600">
                        Every detail contributes to the overall design.
                        Explore the room below to discover how fixtures,
                        materials, and finishes work together.
                    </p>
                </div>

                <InteractiveRoom
                    imageUrl={imageUrl}
                    imageAlt={imageAlt}
                    fixtures={fixtures}
                />

                <div className="mt-16 border-t border-stone-200 pt-12 text-center">
                    <h2 className="text-2xl font-semibold">
                        Bring Your Vision to Life
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-stone-600">
                        Our designers help bring individual selections
                        together into a cohesive space.
                    </p>

                    <Link
                        href="/products"
                        className="mt-8 inline-flex rounded-md bg-stone-900 px-8 py-4 text-sm font-medium text-white hover:bg-stone-700"
                    >
                        Browse Our Collection
                    </Link>
                </div>
            </div>
        </main>
    );
}
