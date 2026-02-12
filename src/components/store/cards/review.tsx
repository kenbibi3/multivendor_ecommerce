"use client";

import ColorWheel from "@/components/shared/color-wheel";
import { ReviewWithImageType } from "@/lib/types";
import Image from "next/image";
import ReactStars from "react-rating-stars-component";

export default function ReviewCard({
  review,
}: {
  review: ReviewWithImageType;
}) {
  const { images, user } = review;

  const colors = review.color
    .split(",")
    .filter(Boolean)
    .map((color) => ({ name: color.trim() }));

  const name = user?.name ?? "User";

  const censoredName =
    name.length >= 2
      ? `${name[0]}***${name[name.length - 1]}`
      : "U***";

  const avatarSrc = user.picture || "/images/avatar-placeholder.png";

  return (
    <div className="border border-[#d8d8d8] rounded-xl flex h-fit relative py-4 px-2.5">
      <div className="w-16 space-y-1 flex flex-col items-center">
        <Image
          src={avatarSrc}
          alt="Profile image"
          width={100}
          height={100}
          className="w-11 h-11 rounded-full object-cover"
        />
        <span className="text-xs text-main-secondary">
          {censoredName.toUpperCase()}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-hidden px-2">
        <ReactStars
          count={5}
          size={20}
          color="#E5E7EB"
          activeColor="#FFD804"
          value={review.rating}
          isHalf
          edit={false}
        />

        <div className="flex items-center gap-x-2 text-sm text-main-secondary">
          <ColorWheel colors={colors} size={20} />
          <span>{review.variant}</span>
          <span>•</span>
          <span>{review.size}</span>
          <span>•</span>
          <span>{review.quantity} PC</span>
        </div>

        <p className="text-sm">{review.review}</p>

        {images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {images.map((img) => (
              <div
                key={img.id}
                className="w-20 h-20 rounded-xl overflow-hidden cursor-pointer"
              >
                <Image
                  src={img.url}
                  alt={img.alt ?? "Review image"}
                  width={100}
                  height={100}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
