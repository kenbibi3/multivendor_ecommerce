"use client";
import { cn } from "@/lib/utils";
import { ProductVariantImage } from "@prisma/client";
import { Dispatch, SetStateAction } from "react";
import Image from "next/image";
import AmazonZoomImage from "./zoomImage";

export default function ProductSwiper({
  images,
  activeImage,
  setActiveImage,
}: {
  images: ProductVariantImage[];
  activeImage: ProductVariantImage | null;
  setActiveImage: Dispatch<SetStateAction<ProductVariantImage | null>>;
}) {
  if (!images) return null;

  return (
    <div className="relative">
      <div className="relative w-full flex flex-col-reverse xl:flex-row gap-2">
        
        {/* Thumbnails */}
        <div className="flex flex-wrap xl:flex-col gap-3">
          {images.map((img) => (
            <div
              key={img.id}
              className={cn(
                "w-16 h-16 rounded-md grid place-items-center overflow-hidden border border-gray-200 cursor-pointer transition-all duration-200 hover:scale-105",
                {
                  "border-magenta-500 ring-2 ring-magenta-500":
                    activeImage?.id === img.id,
                }
              )}
              onMouseEnter={() => setActiveImage(img)}
            >
              <Image
                src={img.url}
                alt={img.alt}
                width={80}
                height={80}
                className="object-cover rounded-md"
              />
            </div>
          ))}
        </div>

        {/* MAIN IMAGE — IMPORTANT */}
        <div className="relative rounded-lg overflow-hidden w-full 2xl:h-[600px] 2xl:w-[600px]">
          
          {/* ID DOIT ETRE ICI */}
          <div id="main-product-image">
            <AmazonZoomImage
              src={activeImage ? activeImage.url : ""}
              zoom={200}
              className="!w-full rounded-lg"
            />
          </div>

        </div>

      </div>
    </div>
  );
}
