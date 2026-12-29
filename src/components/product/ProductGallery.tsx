"use client";

import { useState } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

interface ProductImage {
  url?: string;
  asset?: {
    _ref?: string;
    url?: string;
  };
}

interface ProductGalleryProps {
  images: ProductImage[];
}

function getImageUrl(image: ProductImage) {
  if (image.url) {
    return image.url;
  }

  if (image.asset?.url) {
    return image.asset.url;
  }

  return image.asset?._ref ? urlFor(image).url() : null;
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = images?.[activeIndex];
  const activeImageUrl = activeImage ? getImageUrl(activeImage) : null;

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
        {activeImageUrl && (
          <Image
            src={activeImageUrl}
            alt="Product image"
            fill
            sizes="(max-width: 1536px) calc(100vw - 3rem), 1488px"
            className="object-cover"
          />
        )}
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-3 overflow-x-auto">
        {images?.map((img, i) => {
          const imageUrl = getImageUrl(img);

          return imageUrl ? (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`relative w-20 h-20 rounded-md overflow-hidden border 
                ${i === activeIndex ? "border-black" : "border-gray-300"}`}
            >
              <Image
                src={imageUrl}
                alt="Thumbnail"
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ) : null;
        })}
      </div>
    </div>
  );
}
