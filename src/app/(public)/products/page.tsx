import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/sanity/queries";

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const { category } = await searchParams;
    const products = await getProducts(category);

    return (
        <main className="min-h-screen bg-stone-50 text-stone-900">
            <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
                            Our collection
                        </p>
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                            Products
                        </h1>
                    </div>
                    <p className="text-sm text-stone-600">
                        {products.length}{" "}
                        {products.length === 1 ? "product" : "products"}
                    </p>
                </div>

                {products.length > 0 ? (
                    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <li key={product._id}>
                                <Link
                                    href={`/product/${product.slug}`}
                                    className="group block"
                                    aria-label={`View ${product.name}`}
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-200">
                                        {product.imageUrl ? (
                                            <Image
                                                src={product.imageUrl}
                                                alt={product.name}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-sm text-stone-500">
                                                Image coming soon
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-start justify-between gap-4 pt-4">
                                        <div>
                                            {product.categoryName && (
                                                <p className="mb-1 text-xs tracking-wide text-stone-500 uppercase">
                                                    {product.categoryName}
                                                </p>
                                            )}
                                            <h2 className="text-lg font-medium">
                                                {product.name}
                                            </h2>
                                        </div>
                                        <span
                                            aria-hidden="true"
                                            className="pt-1 text-lg transition-transform group-hover:translate-x-1"
                                        >
                                            →
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="rounded-sm border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
                        <h2 className="text-lg font-medium">
                            No products available yet
                        </h2>
                        <p className="mt-2 text-sm text-stone-600">
                            Please check back soon.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}
