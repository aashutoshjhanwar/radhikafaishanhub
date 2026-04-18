"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AdjustmentsHorizontalIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { products } from "@/data/products";
import { filterProducts } from "@/lib/utils";
import { Filters } from "@/types";
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductCard from "@/components/shop/ProductCard";

function ShopContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>({ category: [], priceRange: null, colors: [] });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setFilters((f) => ({ ...f, category: [cat] }));
  }, [searchParams]);

  const filtered = filterProducts(products, filters);
  const activeCount = filters.category.length + (filters.priceRange ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-deep-rose">Shop All Kurtis</h1>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} products found</p>
        </div>
        <button
          className="lg:hidden flex items-center gap-2 bg-brand-light-rose text-brand-deep-rose px-4 py-2 rounded-full text-sm font-semibold"
          onClick={() => setDrawerOpen(true)}
        >
          <AdjustmentsHorizontalIcon className="w-4 h-4" />
          Filters {activeCount > 0 && `(${activeCount})`}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - desktop */}
        <div className="hidden lg:block w-56 flex-shrink-0">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-5xl mb-4">🛍️</p>
              <p className="text-lg font-medium">No products match your filters</p>
              <button
                onClick={() => setFilters({ category: [], priceRange: null, colors: [] })}
                className="mt-4 text-brand-deep-rose hover:underline text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Filters</h3>
              <button onClick={() => setDrawerOpen(false)}>
                <XMarkIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
