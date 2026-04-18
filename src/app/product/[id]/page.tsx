import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { products } from "@/data/products";
import ImageGallery from "@/components/product/ImageGallery";
import AddToCartButton from "@/components/product/AddToCartButton";
import SizeChart from "@/components/product/SizeChart";
import Badge from "@/components/ui/Badge";
import ProductCard from "@/components/shop/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-deep-rose mb-6 transition-colors">
        <ChevronLeftIcon className="w-4 h-4" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* Gallery */}
        <ImageGallery images={product.images} name={product.name} />

        {/* Info */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 flex-wrap">
            <Badge label={product.category} variant="category" />
            {product.isNew && <Badge label="New Arrival" variant="new" />}
            {product.isSale && <Badge label="On Sale" variant="sale" />}
          </div>

          <h1 className="font-display text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? "text-brand-gold" : "text-gray-200"}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-500">{product.rating} · {product.reviewCount} reviews</span>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <SizeChart />
          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-deep-rose mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
