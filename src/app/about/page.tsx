import { MapPinIcon, PhoneIcon, ClockIcon, StarIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: "About Us | Radhika Faishan Hub – Ladies Boutique Udaipur",
  description: "Learn about Radhika Faishan Hub, Udaipur's trusted ladies suit and kurti boutique at Bapu Bazar.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-800 to-pink-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-rose-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Nestled in the heart of Udaipur&apos;s famous Bapu Bazar, Radhika Faishan Hub has been the city&apos;s trusted destination for premium ladies ethnic wear — kurtis, suits, and festive outfits that celebrate the rich textile heritage of Rajasthan.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading title="Who We Are" center={false} />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Radhika Faishan Hub is more than just a boutique — it is a celebration of India&apos;s timeless craftsmanship. Located at the iconic Bapu Bazar in Udaipur, we bring together the finest kurtis, embroidered suits, cotton wear, and festive outfits under one roof.
                </p>
                <p>
                  Our collection is carefully curated from skilled artisans and weavers across Rajasthan, ensuring that every piece you take home carries the soul of authentic Indian craftsmanship — from Sanganeri block prints to Lucknowi Chikankari, from Gotta Patti to Bandhani.
                </p>
                <p>
                  We take pride in offering boutique-quality fashion at market-friendly prices, making elegant ethnic wear accessible to every woman in Udaipur and beyond.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/shop">
                  <Button size="md">Browse Our Collection</Button>
                </Link>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🏪", value: "500+", label: "Products" },
                { icon: "⭐", value: "4.9★", label: "Google Rating" },
                { icon: "👩", value: "10k+", label: "Happy Customers" },
                { icon: "🎨", value: "5+", label: "Categories" },
              ].map((stat) => (
                <div key={stat.label} className="bg-brand-light-rose rounded-2xl p-5 text-center">
                  <div className="text-3xl mb-1">{stat.icon}</div>
                  <div className="font-display text-2xl font-bold text-brand-deep-rose">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Visit Us" subtitle="Come experience our collection in person at Udaipur's Bapu Bazar" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <MapPinIcon className="w-8 h-8 text-brand-deep-rose mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Address</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                FIRST FLOOR, 75, Bapu Bazar Main Rd,<br />
                opp. KHADI BHANDAR, Bapu Bazar,<br />
                Udaipur, Rajasthan 313001
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <PhoneIcon className="w-8 h-8 text-brand-deep-rose mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Phone</h3>
              <a href="tel:+918239191555" className="text-brand-deep-rose font-semibold text-lg hover:underline">
                082391 91555
              </a>
              <p className="text-xs text-gray-500 mt-1">Call or WhatsApp</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <ClockIcon className="w-8 h-8 text-brand-deep-rose mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Store Hours</h3>
              <p className="text-sm text-gray-600">
                Monday – Sunday<br />
                <span className="font-semibold text-gray-800">Open · Closes 10:00 PM</span>
              </p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[1,2,3,4,5].map(i => <StarIcon key={i} className="w-3.5 h-3.5 text-brand-gold" />)}
                <span className="text-xs text-gray-500 ml-1">4.9 Google</span>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="rounded-2xl overflow-hidden shadow-md aspect-video">
            <iframe
              src="https://maps.google.com/maps?q=75+Bapu+Bazar+Main+Rd+Udaipur+Rajasthan+313001&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Radhika Faishan Hub Location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
