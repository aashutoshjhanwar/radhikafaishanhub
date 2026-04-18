"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { products } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function MostPopular() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const popular = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);

  const scroll = (dir: "left" | "right") => {
    if (!scrollerRef.current) return;
    const amount = scrollerRef.current.clientWidth * 0.8;
    scrollerRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <SectionHeading
            title="Most Popular Drops"
            subtitle="Our bestselling picks — loved by hundreds of happy customers"
            center={false}
            className="mb-0"
          />
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border-2 border-brand-deep-rose text-brand-deep-rose hover:bg-brand-deep-rose hover:text-white transition-all flex items-center justify-center cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border-2 border-brand-deep-rose text-brand-deep-rose hover:bg-brand-deep-rose hover:text-white transition-all flex items-center justify-center cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4"
        >
          {popular.map((product, i) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[70%] sm:w-[45%] md:w-[30%] lg:w-[23%] snap-start animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-brand-deep-rose font-semibold hover:gap-3 transition-all"
          >
            View All Products
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
