"use client";

import { TrashIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { CartItem as CartItemType } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartItemRow({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <Link href={`/product/${item.product.id}`} className="flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.product.images[0]}
          alt={item.product.name}
          className="w-20 h-26 object-cover rounded-xl"
          style={{ height: "6.5rem" }}
        />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/product/${item.product.id}`}>
          <h3 className="font-semibold text-gray-800 text-sm leading-snug hover:text-brand-deep-rose transition-colors line-clamp-2">
            {item.product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-500 mt-0.5">
          Size: {item.selectedSize} · {item.selectedColor}
        </p>
        <p className="font-bold text-gray-900 mt-1 text-sm">{formatPrice(item.product.price)}</p>

        <div className="flex items-center gap-3 mt-2">
          {/* Qty stepper */}
          <div className="flex items-center gap-1 border border-gray-200 rounded-full overflow-hidden">
            <button
              className="px-2 py-1 hover:bg-gray-100 transition-colors disabled:opacity-40"
              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
            >
              <MinusIcon className="w-3 h-3" />
            </button>
            <span className="px-2 text-sm font-semibold min-w-[1.5rem] text-center">{item.quantity}</span>
            <button
              className="px-2 py-1 hover:bg-gray-100 transition-colors"
              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
            >
              <PlusIcon className="w-3 h-3" />
            </button>
          </div>
          <button
            onClick={() => removeItem(item.product.id, item.selectedSize)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            title="Remove"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-shrink-0 text-right">
        <p className="font-bold text-gray-900">{formatPrice(item.product.price * item.quantity)}</p>
      </div>
    </div>
  );
}
