"use client";

import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pin: string;
}

interface Props {
  onSuccess: (orderNumber: string) => void;
}

export default function BillingForm({ onSuccess }: Props) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { state: "Rajasthan" },
  });

  const onSubmit = (_data: FormData) => {
    const orderNum = String(Math.floor(100000 + Math.random() * 900000));
    onSuccess(orderNum);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <h2 className="font-display text-xl font-bold text-gray-800">Billing Details</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose"
            placeholder="Your full name"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number *</label>
          <input
            {...register("phone", {
              required: "Phone is required",
              pattern: { value: /^[6-9]\d{9}$/, message: "Enter valid 10-digit mobile" },
            })}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose"
            placeholder="10-digit mobile number"
            maxLength={10}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email (optional)</label>
        <input
          {...register("email")}
          type="email"
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
        <textarea
          {...register("address", { required: "Address is required" })}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose resize-none"
          rows={2}
          placeholder="House/Flat no, Street, Area"
        />
        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
          <input
            {...register("city", { required: "City is required" })}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose"
            placeholder="City"
          />
          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <input
            {...register("state")}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-gray-50 text-gray-500"
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">PIN Code *</label>
          <input
            {...register("pin", {
              required: "PIN is required",
              pattern: { value: /^\d{6}$/, message: "Enter valid 6-digit PIN" },
            })}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-deep-rose focus:ring-1 focus:ring-brand-rose"
            placeholder="6-digit PIN"
            maxLength={6}
          />
          {errors.pin && <p className="text-red-500 text-xs mt-1">{errors.pin.message}</p>}
        </div>
      </div>

      <div className="bg-brand-light-rose rounded-xl p-4 text-sm text-brand-deep-rose">
        <p className="font-semibold mb-1">💳 Payment Method</p>
        <p>Cash on Delivery (COD) — Pay when your order arrives.</p>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Placing Order..." : "Place Order"}
      </Button>
    </form>
  );
}
