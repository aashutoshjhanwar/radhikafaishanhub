import Link from "next/link";
import Button from "@/components/ui/Button";

export default function SaleBanner() {
  return (
    <section className="py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-deep-rose via-rose-700 to-brand-maroon shadow-2xl">
          {/* Decorative circles */}
          <div className="absolute top-[-50px] left-[-50px] w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl animate-float" />
          <div className="absolute bottom-[-60px] right-[-60px] w-72 h-72 rounded-full bg-white/10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

          {/* Pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            <div className="text-white">
              <span className="inline-block bg-brand-gold/20 text-brand-gold border border-brand-gold/40 text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-widest uppercase">
                Limited Time Offer
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-4">
                Buy 2 Get 10% <span className="text-brand-gold">OFF</span>
              </h2>
              <p className="text-rose-100 text-base md:text-lg mb-2">
                Buy 3 and save 15%. Buy 4 or more and save 20%.
              </p>
              <p className="text-rose-200 text-sm mb-6">
                Mix and match across all categories. Offer ends soon.
              </p>
              <Link href="/shop">
                <Button size="lg" className="bg-brand-gold! text-brand-deep-rose! hover:bg-white! hover:scale-105">
                  Shop the Sale →
                </Button>
              </Link>
            </div>

            <div className="relative hidden md:block">
              <div className="grid grid-cols-2 gap-3">
                {[2, 4, 6, 8].map((n, i) => (
                  <div
                    key={n}
                    className="aspect-square rounded-2xl overflow-hidden shadow-xl animate-fade-up"
                    style={{ animationDelay: `${(i + 1) * 100}ms` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/kurtis/kurti${n}.jpeg`}
                      alt=""
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
              {/* Floating discount badge */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-brand-gold text-brand-deep-rose flex flex-col items-center justify-center font-bold shadow-2xl animate-float border-4 border-white">
                <span className="text-2xl">20%</span>
                <span className="text-xs">OFF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
