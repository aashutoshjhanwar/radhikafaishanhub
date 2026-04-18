import { TruckIcon, ArrowPathIcon, ShieldCheckIcon, SparklesIcon } from "@heroicons/react/24/outline";

const badges = [
  {
    icon: TruckIcon,
    title: "Free Shipping",
    description: "On orders above ₹999",
  },
  {
    icon: ArrowPathIcon,
    title: "Easy Returns",
    description: "Within 7 days of delivery",
  },
  {
    icon: ShieldCheckIcon,
    title: "Secure Payments",
    description: "100% safe checkout",
  },
  {
    icon: SparklesIcon,
    title: "Premium Quality",
    description: "Handpicked from Rajasthan",
  },
];

export default function TrustBadges() {
  return (
    <section className="py-10 bg-brand-light-rose/40 border-y border-brand-rose/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <div
              key={badge.title}
              className="flex items-center gap-3 animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                <badge.icon className="w-6 h-6 text-brand-deep-rose" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{badge.title}</p>
                <p className="text-xs text-gray-500">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
