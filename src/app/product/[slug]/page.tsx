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
        <div className="container mx-auto px-6 py-12">
            <ProductGallery images={product.images ?? []} />

            <div className="mt-10 space-y-6">
                <div>
                    <h1 className="text-3xl font-semibold">
                        {product.name}
                    </h1>

                    <p className="text-gray-600 mt-2">
                        {product.description}
                    </p>
                </div>

                {product.category && (
                <div className="border-t pt-6">
                    <h2 className="font-semibold text-lg mb-2">
                        Category
                    </h2>

                    <p>{product.category.name}</p>
                </div>
                )}
                
                {product.materials && product.materials.length > 0 && (
                    <div className="border-t pt-6">
                        <h2 className="font-semibold text-lg mb-2">
                        Materials
                        </h2>

                        <ul className="space-y-1">
                        {product.materials.filter((material) => material !== null).map((material) => (
                            <li key={material.name}>
                            {material.name}
                            </li>
                        ))}
                        </ul>
                    </div>
                    )}

                {product.finishes && product.finishes.length > 0 && (
                <div className="border-t pt-6">
                    <h2 className="font-semibold text-lg mb-2">
                    Finishes
                    </h2>

                    <ul className="space-y-1">
                    {product.finishes.filter((finish) => finish !== null).map((finish) => (
                        <li key={finish.name}>
                        {finish.name}
                        </li>
                    ))}
                    </ul>
                </div>
                )}
            </div>
        </div>
    );
}
