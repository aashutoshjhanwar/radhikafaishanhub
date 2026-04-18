import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function NewArrivals() {
  const newProducts = products.filter((p) => p.isNew).slice(0, 8);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="New Arrivals"
          subtitle="Just landed — fresh styles straight from our Udaipur boutique"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {newProducts.map((product, i) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-brand-deep-rose hover:bg-rose-800 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:gap-3"
          >
            Explore All New Arrivals
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
