"use client";

import { ShippingAddress } from "@prisma/client";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { Button } from "../ui/button";
import FastDelivery from "./fast-delivery";
import { SecurityPrivacyCard } from "../product-page/returns-security-privacy-card";
import toast from "react-hot-toast";
import { emptyUserCart, placeOrder } from "@/queries/user";
import { useCartStore } from "@/cart-store/useCartStore";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { CartWithCartItemsType } from "@/lib/types";
import ApplyCouponForm from "../forms/apply-coupon";
import { PulseLoader } from "react-spinners";

interface Props {
  shippingAddress: ShippingAddress | null;
  cartData: CartWithCartItemsType;
  setCartData: Dispatch<SetStateAction<CartWithCartItemsType>>;
}

const PlaceOrderCard: FC<Props> = ({
  shippingAddress,
  setCartData,
  cartData,
}) => {
  const [loading, setLoading] = useState(false);
  
  const [couponPulse, setCouponPulse] = useState(false);

  const { id, coupon, subTotal, shippingFees, total } = cartData;

  const { push } = useRouter();

  const emptyCart = useCartStore((state) => state.emptyCart);

  useEffect(() => {

    if (coupon) {
     setCouponPulse(true);
       setTimeout(() => setCouponPulse(false), 600);
  }
}, [coupon]);

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    if (!shippingAddress) {
      toast.error("Select a shipping address first !");
      setLoading(false);
      return;
    }

    const order = await placeOrder(shippingAddress, id);

    if (order) {
      emptyCart();
      await emptyUserCart();
      push(`/order/${order.orderId}`);
    }

    setLoading(false);
  };

  /* ========================= */
  /* Coupon Logic */
  /* ========================= */

  let discountedAmount = 0;

  const applicableStoreItems = cartData.cartItems.filter(
    (item) => item.storeId === coupon?.storeId
  );

  const storeSubTotal = applicableStoreItems.reduce(
    (acc, item) => acc + item.price * item.quantity + item.shippingFee,
    0
  );

  if (coupon) {
    discountedAmount = (storeSubTotal * coupon.discount) / 100;
  }

  return (
    <div className="sticky top-4 mt-3 ml-5 w-[380px] max-h-max">

      {/* SUMMARY CARD */}
      <div className="relative py-4 px-6 bg-white rounded-2xl shadow-lg border border-pink-100">

        <h1 className="text-gray-900 text-2xl font-bold mb-4">
          Summary
        </h1>

        <Info title="Subtotal" text={`$${subTotal.toFixed(2)}`} />
        <Info title="Shipping Fees" text={`+$${shippingFees.toFixed(2)}`} />
        <Info title="Taxes" text="+$0.00" />

        {coupon && (
          <Info
            title={`Coupon (${coupon.code}) (-${coupon.discount}%)`}
            text={`-$${discountedAmount.toFixed(2)}`}
          />
        )}

        <Info
          title="Total"
          text={`$${total.toFixed(2)}`}
          isBold
          noBorder
        />
      </div>

      {/* COUPON SECTION */}
      <div className="mt-3">
        {coupon ? (
          <div
  className={cn(
    "flex bg-white rounded-2xl shadow-md border border-pink-100 transition-all duration-300",
    couponPulse && "animate-success-pulse"
  )}
>


            <svg width={16} height={96} xmlns="http://www.w3.org/2000/svg">
  <path
    d="M 8 0 
     Q 4 4.8, 8 9.6 
     T 8 19.2 
     Q 4 24, 8 28.8 
     T 8 38.4 
     Q 4 43.2, 8 48 
     T 8 57.6 
     Q 4 62.4, 8 67.2 
     T 8 76.8 
     Q 4 81.6, 8 86.4 
     T 8 96 
     L 0 96 
     L 0 0 
     Z"
    fill="#22C55E"
    stroke="#22C55E"
    strokeWidth={2}
    strokeLinecap="round"
  />
</svg>

            <div className="mx-2.5 overflow-hidden w-full">

              <p className="mt-1.5 text-xl font-bold text-green-600 leading-8">
                Coupon applied !
              </p>

              <p className="text-zinc-400">
                ({coupon.code}) ({coupon.discount}%) discount
              </p>

              <p className="text-sm text-zinc-400">
                Coupon applied only to items from {coupon.store.name}
              </p>

            </div>
          </div>
        ) : (
          <div className="p-4 bg-white rounded-2xl shadow-md border border-pink-100">
            <ApplyCouponForm cartId={id} setCartData={setCartData} />
          </div>
        )}
      </div>

      {/* PLACE ORDER BUTTON */}
      <div className="mt-3 p-4 bg-white rounded-2xl shadow-md border border-pink-100">

        <Button
          onClick={handlePlaceOrder}
          variant="magenta"
          className="w-full text-lg font-semibold shadow-lg hover:shadow-fuchsia-300/50 transition-all duration-300"
        >
          {loading ? (
            <PulseLoader size={6} color="#fff" />
          ) : (
            "Place order"
          )}
        </Button>

      </div>

      {/* DELIVERY */}
      <div className="mt-3 p-4 bg-white px-6 rounded-2xl shadow-md border border-pink-100">
        <FastDelivery />
      </div>

      {/* SECURITY */}
      <div className="mt-3 p-4 bg-white px-6 rounded-2xl shadow-md border border-pink-100">
        <SecurityPrivacyCard />
      </div>

    </div>
  );
};

export default PlaceOrderCard;


/* ========================= */
/* INFO COMPONENT */
/* ========================= */

const Info = ({
  title,
  text,
  isBold,
  noBorder,
}: {
  title: string;
  text: string;
  isBold?: boolean;
  noBorder?: boolean;
}) => {
  return (
    <div
      className={cn(
        "mt-2 flex items-center text-sm pb-2 border-b border-gray-200",
        {
          "font-bold text-lg": isBold,
          "border-b-0": noBorder,
        }
      )}
    >
      <h2 className="text-gray-700">{title}</h2>

      <h3 className="flex-1 text-right text-black">
        {text}
      </h3>
    </div>
  );
};
