"use client";

import { Filters } from "@/types";
import { CATEGORIES } from "@/data/products";
import Button from "@/components/ui/Button";

const PRICE_RANGES: { label: string; value: [number, number] }[] = [
  { label: "Under ₹500", value: [0, 499] },
  { label: "₹500 – ₹999", value: [500, 999] },
  { label: "₹1,000 – ₹1,999", value: [1000, 1999] },
  { label: "₹2,000 & above", value: [2000, 99999] },
];

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
}

export default function FilterSidebar({ filters, setFilters }: Props) {
  const toggleCategory = (cat: string) => {
    const next = filters.category.includes(cat)
      ? filters.category.filter((c) => c !== cat)
      : [...filters.category, cat];
    setFilters({ ...filters, category: next });
  };

  const setPriceRange = (range: [number, number] | null) => {
    const isSame =
      filters.priceRange && filters.priceRange[0] === range?.[0] && filters.priceRange[1] === range?.[1];
    setFilters({ ...filters, priceRange: isSame ? null : range });
  };

  const clearAll = () => setFilters({ category: [], priceRange: null, colors: [] });
  const hasFilters = filters.category.length > 0 || filters.priceRange !== null;

  return (
    <aside className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-gray-800 text-base">Filters</h3>
        {hasFilters && (
          <button onClick={clearAll} className="text-xs text-brand-deep-rose hover:underline">
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.category.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
                className="w-4 h-4 rounded border-gray-300 text-brand-deep-rose accent-pink-700"
              />
              <span className="text-sm text-gray-600 group-hover:text-brand-deep-rose transition-colors">
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Price Range</h4>
        <div className="space-y-2">
          {PRICE_RANGES.map((pr) => {
            const selected =
              filters.priceRange?.[0] === pr.value[0] && filters.priceRange?.[1] === pr.value[1];
            return (
              <button
                key={pr.label}
                onClick={() => setPriceRange(pr.value)}
                className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                  selected
                    ? "bg-brand-deep-rose text-white"
                    : "text-gray-600 hover:bg-brand-light-rose hover:text-brand-deep-rose"
                }`}
              >
                {pr.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasFilters && (
        <div className="mt-5">
          <Button variant="outline" size="sm" className="w-full" onClick={clearAll}>
            Clear Filters
          </Button>
        </div>
      )}
    </aside>
  );
}
