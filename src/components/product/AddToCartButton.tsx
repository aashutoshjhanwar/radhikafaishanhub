"use client";

import { useState } from "react";
import { ShoppingBagIcon, CheckIcon } from "@heroicons/react/24/outline";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] ?? product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, selectedSize, product.colorNames[selectedColor]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="space-y-5">
      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <>
            <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
            </span>
          </>
        )}
      </div>

      {/* Color */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">
          Color: <span className="font-normal text-gray-500">{product.colorNames[selectedColor]}</span>
        </p>
        <div className="flex gap-2">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(i)}
              style={{ backgroundColor: color }}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                selectedColor === i ? "border-brand-deep-rose scale-110 shadow-md" : "border-transparent"
              }`}
              title={product.colorNames[i]}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Size: <span className="font-normal text-gray-500">{selectedSize}</span></p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-10 h-10 rounded-lg text-sm font-semibold border-2 transition-all ${
                selectedSize === size
                  ? "border-brand-deep-rose bg-brand-deep-rose text-white"
                  : "border-gray-200 text-gray-600 hover:border-brand-rose"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Add to cart */}
      <Button size="lg" className="w-full gap-2" onClick={handleAdd} disabled={added}>
        {added ? (
          <>
            <CheckIcon className="w-5 h-5" />
            Added to Cart!
          </>
        ) : (
          <>
            <ShoppingBagIcon className="w-5 h-5" />
            Add to Cart
          </>
        )}
      </Button>

      {/* Meta */}
      <div className="text-xs text-gray-500 space-y-1 border-t border-gray-100 pt-3">
        <p>✓ Free shipping on orders above ₹999</p>
        <p>✓ Easy returns within 7 days</p>
        <p>✓ Fabric: <strong>{product.fabric}</strong></p>
      </div>
    </div>
  );
}
