import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

interface Props {
  subtotal: number;
  itemCount: number;
}

export default function OrderSummary({ subtotal, itemCount }: Props) {
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-20">
      <h3 className="font-display font-bold text-gray-800 text-lg mb-4">Order Summary</h3>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({itemCount} items)</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
            {shipping === 0 ? "FREE" : formatPrice(shipping)}
          </span>
        </div>
        {shipping > 0 && (
          <p className="text-xs text-gray-400">Add {formatPrice(999 - subtotal)} more for free shipping</p>
        )}
        <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
          <span>Total</span>
          <span className="text-brand-deep-rose">{formatPrice(total)}</span>
        </div>
      </div>
      <Link href="/checkout" className="block mt-5">
        <Button size="lg" className="w-full">
          Proceed to Checkout
        </Button>
      </Link>
      <Link href="/shop" className="block text-center text-sm text-brand-deep-rose hover:underline mt-3">
        Continue Shopping
      </Link>
    </div>
  );
}
