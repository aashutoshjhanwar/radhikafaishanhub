const promos = [
  "🎉 Buy any 2 Get 10% OFF · Buy 3 Get 15% OFF · Buy 4+ Get 20% OFF",
  "✨ Free Shipping on all orders above ₹999 across India",
  "🛍️ New Arrivals every week — Handcrafted in Udaipur",
  "📞 Call us at 082391 91555 for custom orders",
];

export default function PromoBar() {
  return (
    <div className="bg-gradient-to-r from-brand-deep-rose via-rose-700 to-brand-maroon text-white text-xs py-2 overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...promos, ...promos].map((promo, i) => (
          <span key={i} className="mx-8 font-medium tracking-wide">
            {promo} <span className="mx-4 text-brand-gold">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
