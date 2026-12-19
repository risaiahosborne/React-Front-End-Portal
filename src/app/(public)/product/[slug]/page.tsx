import Link from "next/link";
import AddToProjectBoard from "@/components/designer/AddToProjectBoard";
import ProductGallery from "@/components/product/ProductGallery";
import { getProductBySlug } from "@/sanity/queries";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return <div className="p-10">Product not found</div>;
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-semibold tracking-[0.18em]">
            DESIGN FIRM
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/products"
              className="text-sm font-medium hover:text-stone-600"
            >
              Products
            </Link>
            <Link
              href="/designer"
              className="text-sm font-medium hover:text-stone-600"
            >
              Designer workspace
            </Link>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-6 py-12">
        <ProductGallery images={product.images ?? []} />

        <div className="mt-10 space-y-6">
          <div>
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <p className="mt-2 text-stone-600">{product.description}</p>
            <AddToProjectBoard
              item={{
                id: slug,
                kind: "product",
                name: product.name,
                href: `/product/${slug}`,
              }}
            />
          </div>

          {product.category && (
            <div className="border-t pt-6">
              <h2 className="mb-2 text-lg font-semibold">Category</h2>
              <p>{product.category.name}</p>
            </div>
          )}

          {product.materials && product.materials.length > 0 && (
            <div className="border-t pt-6">
              <h2 className="mb-2 text-lg font-semibold">Materials</h2>
              <ul className="space-y-4">
                {product.materials
                  .filter((material) => material !== null)
                  .map((material) => (
                    <li key={material.name}>
                      <p>{material.name}</p>
                      <AddToProjectBoard
                        item={{
                          id: material.name,
                          kind: "material",
                          name: material.name,
                        }}
                      />
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {product.finishes && product.finishes.length > 0 && (
            <div className="border-t pt-6">
              <h2 className="mb-2 text-lg font-semibold">Finishes</h2>
              <ul className="space-y-4">
                {product.finishes
                  .filter((finish) => finish !== null)
                  .map((finish) => (
                    <li key={finish.name}>
                      <p>{finish.name}</p>
                      <AddToProjectBoard
                        item={{
                          id: finish.name,
                          kind: "finish",
                          name: finish.name,
                        }}
                      />
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
