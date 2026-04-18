"use client";

import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { useCart } from "@/context/CartContext";
import CartItemRow from "@/components/cart/CartItem";
import OrderSummary from "@/components/cart/OrderSummary";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const { items, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBagIcon className="w-20 h-20 text-gray-200 mx-auto mb-4" />
        <h1 className="font-display text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">Looks like you haven&apos;t added anything yet. Start shopping!</p>
        <Link href="/shop">
          <Button size="lg">Browse Collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-deep-rose mb-8">
        Shopping Cart <span className="text-gray-400 text-xl font-normal">({totalItems} items)</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          {items.map((item) => (
            <CartItemRow key={`${item.product.id}-${item.selectedSize}`} item={item} />
          ))}
        </div>

        {/* Summary */}
        <div className="lg:w-72 flex-shrink-0">
          <OrderSummary subtotal={totalPrice} itemCount={totalItems} />
        </div>
      </div>
    </div>
  );
}
