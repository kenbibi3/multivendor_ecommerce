"use client";

import { useCartStore } from "@/cart-store/useCartStore";
import useFromStore from "@/hooks/useFromStore";
import { CartProductType, Country } from "@/lib/types";
import React, { useEffect, useState } from "react";
import CartHeader from "./cart-header";
import CartProduct from "../cards/cart-product";
import CartSummary from "./summary";
import FastDelivery from "../cards/fast-delivery";
import { SecurityPrivacyCard } from "../product-page/returns-security-privacy-card";
import EmptyCart from "./empty-cart";
import { updateCartWithLatest } from "@/queries/user";
import CountryNote from "../shared/country-note";

export default function CartContainer({ userCountry }: { userCountry: Country }) {
  const cartItems = useFromStore(useCartStore, (state) => state.cart);
  const setCart = useCartStore((state) => state.setCart);

  const [loading, setLoading] = useState<boolean>(true);
  const [isCartLoaded, setIsCartLoaded] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<CartProductType[]>([]);
  const [totalShipping, setTotalShipping] = useState<number>(0);

  useEffect(() => {
    if (cartItems !== undefined) setIsCartLoaded(true);
  }, [cartItems]);

  useEffect(() => {
    const loadAndSyncCart = async () => {
      if (cartItems?.length) {
        try {
          const updatedCart = await updateCartWithLatest(cartItems);
          setCart(updatedCart);
          setLoading(false);
        } catch (error) {
          console.error("Failed to sync cart:", error);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    loadAndSyncCart();
  }, [isCartLoaded, userCountry]);

  return (
    <div className="bg-[#f5f5f5] min-h-[calc(100vh-65px)] pb-16">
      {cartItems && cartItems.length > 0 ? (
        <>
          {loading ? (
            <div className="flex justify-center items-center py-32 text-gray-500 text-lg">
              Loading cart...
            </div>
          ) : (
            <div className="max-w-[1200px] mx-auto px-4 lg:px-0 pt-6 flex flex-col lg:flex-row gap-6">
              <div className="flex-1 rounded-xl shadow-md">
                {/* Header */}
                <CartHeader
                  cartItems={cartItems}
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                />

                {/* Country Note */}
                <div className="my-2 rounded-xl shadow-md">
                  <CountryNote country={userCountry.name} />
                </div>

                {/* Cart Items */}
                <div className="flex flex-col gap-4 mt-2 rounded-xl shadow-md">
                  {cartItems.map((product) => (
                    <CartProduct
                      key={`${product.productId}-${product.variantId}-${product.sizeId}`}
                      product={product}
                      selectedItems={selectedItems}
                      setSelectedItems={setSelectedItems}
                      setTotalShipping={setTotalShipping}
                      userCountry={userCountry}
                    />
                  ))}
                </div>
              </div>

              {/* Sidebar - Summary + Extras */}
              <div className="lg:w-[380px] w-full lg:sticky top-6 flex flex-col gap-4 rounded-xl shadow-md p-4">
                <CartSummary cartItems={cartItems} shippingFees={totalShipping} />

                <div className="bg-white p-4 rounded-xl shadow-md">
                  <FastDelivery />
                </div>
                <div className="bg-white p-4 rounded-xl shadow-md">
                  <SecurityPrivacyCard />
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <EmptyCart />
      )}
    </div>
  );
}
