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

export const getProducts = async (categorySlug?: string) => {
  return client.fetch<ProductListingItem[]>(
    `*[_type == "product" && defined(slug.current)
      && (!defined($category) || category->slug.current == $category)
    ] | order(name asc){
      _id,
      name,
      "slug": slug.current,
      "imageUrl": images[0].asset->url,
      "categoryName": category->name
    }`,
    { category: categorySlug ?? null }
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

export type RoomHotspotData = {
  _key: string;
  label: string;
  x: number;
  y: number;
  description?: string | null;
  category?: string | null;
  productSlug?: string | null;
  categorySlug?: string | null;
};

export type RoomData = {
  _id: string;
  title: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  hotspots?: RoomHotspotData[] | null;
};

export const getRoom = async (slug: string) => {
  return client.fetch<RoomData | null>(
    `*[_type == "room" && slug.current == $slug][0]{
      _id,
      title,
      "imageUrl": image.asset->url,
      "imageAlt": coalesce(image.alt, title),
      hotspots[]{
        _key,
        label,
        x,
        y,
        description,
        "category": coalesce(product->category->name, category->name),
        "categorySlug": coalesce(product->category->slug.current, category->slug.current),
        "productSlug": product->slug.current,
      }
    }`,
    { slug }
  );
};

export type ProjectCategory = "kitchen" | "bathroom" | "living" | "other";

export type ProjectData = {
  _id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  designStory?: string | null;
  materials?: (string | null)[] | null;
  finishes?: (string | null)[] | null;
};

export const getProjects = async () => {
  return client.fetch<ProjectData[]>(
    `*[_type == "project" && !(_id in path("drafts.**")) && defined(slug.current)]
      | order(title asc){
        _id,
        title,
        category,
        summary,
        "imageUrl": image.asset->url,
        "imageAlt": coalesce(image.alt, title),
        designStory,
        "materials": materials[]->name,
        "finishes": finishes[]->name
      }`
  );
};