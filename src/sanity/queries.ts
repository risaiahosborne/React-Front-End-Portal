import { client } from "./client";

type ProductBySlug = {
  name: string;
  description?: string;
  images?: {
    url?: string;
    asset?: {
      _ref?: string;
      url?: string;
    };
  }[];
  category?: { name: string } | null;
  materials?: ({ name: string } | null)[] | null;
  finishes?: ({ name: string } | null)[] | null;
};

type ProductListingItem = {
  _id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  categoryName?: string | null;
};

export const getProducts = async () => {
  return client.fetch<ProductListingItem[]>(
    `*[_type == "product" && defined(slug.current)] | order(name asc){
      _id,
      name,
      "slug": slug.current,
      "imageUrl": images[0].asset->url,
      "categoryName": category->name
    }`
  );
};

export const getProductBySlug = async (slug: string) => {
  return client.fetch<ProductBySlug | null>(
    `*[_type == "product" && slug.current == $slug][0]{
      _id,
      name,
      slug,
      description,
      dimensions,
      images,
      category->{
        name,
        slug
      },
      materials[]->{
        name,
        slug,
        image
      },
      finishes[]->{
        name,
        slug,
        image
      }
    }`,
    { slug }
  );
};
