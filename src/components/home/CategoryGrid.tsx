"use client";
import Link from "next/link";

const categories = [
  {
    id: "bestsellers",
    label: "Best Seller",
    image: "/kurtis/kurti1.jpeg",
    fallback: "https://picsum.photos/seed/cat-best-seller/400/400",
    href: "/shop",
    ring: "from-brand-gold to-brand-deep-rose",
  },
  {
    id: "silk",
    label: "Co-ord Sets / Kurta Sets",
    image: "/kurtis/kurti3.jpeg",
    fallback: "https://picsum.photos/seed/cat-coord-set/400/400",
    href: "/shop?category=silk",
    ring: "from-brand-deep-rose to-pink-400",
  },
  {
    id: "festive",
    label: "Dresses & Gowns",
    image: "/kurtis/kurti5.jpeg",
    fallback: "https://picsum.photos/seed/cat-dresses-gowns/400/400",
    href: "/shop?category=festive",
    ring: "from-pink-500 to-rose-300",
  },
  {
    id: "cotton",
    label: "Maternity Dresses",
    image: "/kurtis/kurti7.jpeg",
    fallback: "https://picsum.photos/seed/cat-maternity/400/400",
    href: "/shop?category=cotton",
    ring: "from-amber-400 to-brand-gold",
  },
  {
    id: "printed",
    label: "Straight / A-line Kurtis",
    image: "/kurtis/kurti2.jpeg",
    fallback: "https://picsum.photos/seed/cat-straight-aline/400/400",
    href: "/shop?category=printed",
    ring: "from-rose-400 to-brand-deep-rose",
  },
  {
    id: "embroidered",
    label: "Suit Sets",
    image: "/kurtis/kurti4.jpeg",
    fallback: "https://picsum.photos/seed/cat-suit-sets/400/400",
    href: "/shop?category=embroidered",
    ring: "from-purple-400 to-brand-deep-rose",
  },
  {
    id: "tops",
    label: "Tops & Tunics",
    image: "/kurtis/kurti9.jpeg",
    fallback: "https://picsum.photos/seed/cat-tops-tunics/400/400",
    href: "/shop",
    ring: "from-emerald-400 to-teal-500",
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-xs tracking-[0.3em] text-brand-deep-rose font-semibold uppercase mb-2">
            Shop by Category
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Find Your <span className="text-brand-deep-rose italic">Perfect Style</span>
          </h2>
          <div className="w-16 h-1 bg-brand-gold rounded-full mx-auto mt-3" />
        </div>

        {/* Scrollable row on mobile, centered row on desktop */}
        <div className="flex md:justify-center gap-5 md:gap-8 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group flex-shrink-0 flex flex-col items-center animate-fade-up"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {/* Gradient ring wrapper */}
              <div
                className={`relative w-24 h-24 md:w-32 md:h-32 rounded-full p-[3px] bg-gradient-to-br ${cat.ring} shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300`}
              >
                <div className="w-full h-full rounded-full bg-white p-[3px]">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      alt={cat.label}
                      onError={(e) => {
                        if (e.currentTarget.src !== cat.fallback) e.currentTarget.src = cat.fallback;
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                {/* Sparkle accent */}
                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-brand-gold text-brand-deep-rose text-xs flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  ✦
                </span>
              </div>
              <span className="mt-3 text-xs md:text-sm font-semibold text-gray-800 text-center max-w-[110px] md:max-w-[140px] group-hover:text-brand-deep-rose transition-colors leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
