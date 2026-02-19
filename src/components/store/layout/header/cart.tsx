"use client";

import Link from "next/link";
import { CartIcon } from "@/components/store/icons";
import { useCartStore } from "@/cart-store/useCartStore";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Cart() {
  const totalItems = useCartStore((state) => state.totalItems);

  const [bounce, setBounce] = useState(false);

  // bounce on click
  const triggerBounce = () => {
    setBounce(true);
    setTimeout(() => setBounce(false), 600);
  };

  // auto bounce every 30s if cart has items
  useEffect(() => {
    if (totalItems <= 0) return;

    const interval = setInterval(() => {
      setBounce(true);
      setTimeout(() => setBounce(false), 600);
    }, 30000);

    return () => clearInterval(interval);
  }, [totalItems]);

  return (
    <div
      className="relative flex h-11 items-center px-2 cursor-pointer"
      onClick={triggerBounce}
    >
      <Link href="/cart" className="flex items-center text-white">
        <span
          id="cart-icon"
          className={cn(
            "text-[32px] inline-block transition-all duration-300",
            bounce && "animate-cart-bounce"
          )}
        >
          <CartIcon />
        </span>

        <div className="ml-1">
          <div className="min-h-3 min-w-6 -mt-1.5">
            <span className="inline-block text-xs text-main-primary leading-4 bg-white rounded-lg text-center font-bold min-h-3 px-1 min-w-6">
              {totalItems}
            </span>
          </div>

          <b className="text-xs font-bold leading-4">
            Cart
          </b>
        </div>
      </Link>
    </div>
  );
}
