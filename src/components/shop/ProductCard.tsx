"use client";

import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import Badge from "@/components/ui/Badge";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, "M", product.colorNames[0]);
  };

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.isNew && <Badge label="New" variant="new" />}
            {product.isSale && <Badge label="Sale" variant="sale" />}
          </div>
          {/* Quick add overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-brand-deep-rose text-white py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-rose-800 transition-colors"
            >
              <ShoppingBagIcon className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <p className="text-xs text-brand-deep-rose font-medium capitalize mb-0.5">{product.category}</p>
          <h3 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2 mb-1">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-brand-gold text-xs">★</span>
            <span className="text-xs text-gray-500">{product.rating} ({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
