"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  priceStrike?: string;
  priceNow?: string;
  discount?: string;
  cta: string;
  href: string;
  bg: string;
  accentColor: string;
  textColor: string;
};

const slides: Slide[] = [
  {
    image: "/kurtis/baaner1.jpeg",
    eyebrow: "Special Offer",
    title: "Kurtis Starting",
    accent: "₹299",
    subtitle: "Was ₹598 — Limited time steal on bestselling everyday kurtis.",
    priceStrike: "₹598",
    priceNow: "₹299",
    discount: "50% OFF",
    cta: "Buy Now",
    href: "/shop?category=cotton",
    bg: "linear-gradient(135deg, #fce7f3 0%, #f9a8d4 45%, #ec4899 100%)",
    accentColor: "#BE185D",
    textColor: "#7a1338",
  },
  {
    image: "/kurtis/banner2.jpeg",
    eyebrow: "New Arrivals",
    title: "Fresh Styles",
    accent: "Up to 50% OFF",
    subtitle: "Effortless silhouettes for every celebration — just dropped.",
    discount: "NEW",
    cta: "Shop Now",
    href: "/shop",
    bg: "linear-gradient(135deg, #fff7ed 0%, #fde68a 50%, #f59e0b 100%)",
    accentColor: "#BE185D",
    textColor: "#7c2d12",
  },
  {
    image: "/kurtis/banner3.jpeg",
    eyebrow: "Biggest Sale",
    title: "Summer Edit",
    accent: "Flat 40% OFF",
    subtitle: "Cottons, prints, anarkalis — everything on sale, everything to love.",
    discount: "40% OFF",
    cta: "Shop the Sale",
    href: "/shop?category=printed",
    bg: "linear-gradient(135deg, #881337 0%, #BE185D 50%, #f472b6 100%)",
    accentColor: "#FDE68A",
    textColor: "#ffffff",
  },
  {
    image: "/kurtis/banner4.jpeg",
    eyebrow: "The Bestsellers Drop",
    title: "Fresh. Popular.",
    accent: "In Demand.",
    subtitle: "The styles our customers can't stop buying — back in all sizes.",
    discount: "TOP PICKS",
    cta: "Shop Bestsellers",
    href: "/shop",
    bg: "linear-gradient(135deg, #7c2d12 0%, #BE185D 40%, #fce7f3 100%)",
    accentColor: "#FDE68A",
    textColor: "#ffffff",
  },
  {
    image: "/kurtis/banner5.jpeg",
    eyebrow: "Festive Collection",
    title: "Celebrate in",
    accent: "Tradition",
    subtitle: "Handcrafted festive suits for weddings, pujas, and every special moment.",
    discount: "FESTIVE",
    cta: "Explore",
    href: "/shop?category=festive",
    bg: "linear-gradient(135deg, #fce7f3 0%, #fde68a 60%, #BE185D 100%)",
    accentColor: "#881337",
    textColor: "#7a1338",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const next = () => setActive((active + 1) % slides.length);
  const prev = () => setActive((active - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            active === i ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{ background: slide.bg }}
        >
          {/* Decorative pattern */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Floating decorative blobs */}
          <div
            className="absolute top-[-80px] right-[-80px] w-96 h-96 rounded-full blur-3xl opacity-40 animate-float"
            style={{ background: slide.accentColor }}
          />
          <div
            className="absolute bottom-[-60px] left-[-60px] w-80 h-80 rounded-full blur-3xl opacity-30 animate-float"
            style={{ background: slide.accentColor, animationDelay: "1.5s" }}
          />

          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Text column */}
            <div style={{ color: slide.textColor }}>
              {active === i && (
                <>
                  <span
                    className="animate-fade-up inline-block text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-5 tracking-[0.2em] uppercase backdrop-blur-sm"
                    style={{
                      background: "rgba(255,255,255,0.35)",
                      color: slide.accentColor,
                      border: `1px solid ${slide.accentColor}55`,
                    }}
                  >
                    ✦ {slide.eyebrow}
                  </span>
                  <h1 className="animate-fade-up animate-delay-100 font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] mb-4">
                    {slide.title}
                    <br />
                    <span className="italic" style={{ color: slide.accentColor }}>
                      {slide.accent}
                    </span>
                  </h1>
                  <p
                    className="animate-fade-up animate-delay-200 text-base sm:text-lg mb-6 max-w-md leading-relaxed"
                    style={{ opacity: 0.85 }}
                  >
                    {slide.subtitle}
                  </p>

                  {(slide.priceStrike || slide.priceNow) && (
                    <div className="animate-fade-up animate-delay-200 flex items-center gap-3 mb-7 flex-wrap">
                      {slide.priceNow && (
                        <span
                          className="font-display text-4xl font-bold"
                          style={{ color: slide.accentColor }}
                        >
                          {slide.priceNow}
                        </span>
                      )}
                      {slide.priceStrike && (
                        <span className="text-xl line-through opacity-60">{slide.priceStrike}</span>
                      )}
                      {slide.discount && (
                        <span
                          className="text-xs font-bold px-3 py-1.5 rounded-full tracking-wider"
                          style={{
                            background: slide.accentColor,
                            color: slide.textColor === "#ffffff" ? "#881337" : "#ffffff",
                          }}
                        >
                          {slide.discount}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="animate-fade-up animate-delay-300 flex flex-col sm:flex-row gap-3">
                    <Link
                      href={slide.href}
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-xl hover:scale-105 transition-all animate-pulse-gold"
                      style={{
                        background: slide.accentColor,
                        color: slide.textColor === "#ffffff" ? "#881337" : "#ffffff",
                      }}
                    >
                      {slide.cta} →
                    </Link>
                    <Link
                      href="/shop"
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm border-2 hover:bg-white/30 backdrop-blur-sm transition-all"
                      style={{
                        borderColor: slide.textColor,
                        color: slide.textColor,
                      }}
                    >
                      View All
                    </Link>
                  </div>
                </>
              )}
            </div>

            {/* Banner image column — natural size, no stretching */}
            <div className="hidden md:flex justify-center items-center relative">
              {active === i && (
                <div className="relative animate-fade-up animate-delay-100">
                  <div
                    className="absolute inset-0 rounded-[2rem] rotate-3 opacity-40"
                    style={{ background: slide.accentColor }}
                  />
                  <div
                    className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 bg-white p-2"
                    style={{ borderColor: slide.accentColor }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="block rounded-[1.5rem] max-w-full h-auto max-h-[420px] w-auto"
                    />
                  </div>
                  {slide.discount && (
                    <div
                      className="absolute -top-6 -left-6 w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-2xl animate-float border-4 border-white z-10"
                      style={{
                        background: slide.accentColor,
                        color: slide.textColor === "#ffffff" ? "#881337" : "#ffffff",
                      }}
                    >
                      <span className="text-lg leading-none text-center px-1">
                        {slide.discount.split(" ")[0]}
                      </span>
                      {slide.discount.split(" ").length > 1 && (
                        <span className="text-[10px] tracking-widest mt-1">
                          {slide.discount.split(" ").slice(1).join(" ")}
                        </span>
                      )}
                    </div>
                  )}
                  <div
                    className="absolute -bottom-4 -right-4 px-5 py-2.5 rounded-full shadow-xl font-semibold text-xs tracking-widest uppercase bg-white z-10"
                    style={{ color: slide.accentColor }}
                  >
                    ✦ Handpicked
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/50 hover:bg-white/80 backdrop-blur-sm text-brand-deep-rose w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/50 hover:bg-white/80 backdrop-blur-sm text-brand-deep-rose w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              active === i ? "bg-brand-deep-rose w-10" : "bg-white/70 hover:bg-white w-2"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60V30C360 0 720 60 1080 30C1260 15 1350 5 1440 0V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
