import Link from "next/link";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Button from "@/components/ui/Button";

export default function OrderConfirmation({ orderNumber }: { orderNumber: string }) {
  return (
    <div className="text-center py-12 px-4">
      <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-4" />
      <h2 className="font-display text-3xl font-bold text-gray-800 mb-2">Order Placed!</h2>
      <p className="text-gray-500 mb-1">Thank you for shopping with Radhika Faishan Hub</p>
      <p className="text-brand-deep-rose font-semibold text-lg mb-6">Order #{orderNumber}</p>

      <div className="bg-brand-light-rose rounded-2xl p-5 max-w-sm mx-auto mb-8 text-sm text-gray-700 space-y-2">
        <p>📦 Your order will be processed and delivered within <strong>3-5 business days</strong>.</p>
        <p>📞 For queries, call us at <strong>082391 91555</strong></p>
        <p>📍 Radhika Faishan Hub, Bapu Bazar, Udaipur</p>
      </div>

      <Link href="/shop">
        <Button size="lg">Continue Shopping</Button>
      </Link>
    </div>
  );
}
