import Link from "next/link";
import { MapPinIcon, PhoneIcon, ClockIcon, StarIcon } from "@heroicons/react/24/solid";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold text-white mb-2">Radhika Faishan Hub</h3>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Udaipur&apos;s trusted ladies boutique offering premium kurtis, suits, and ethnic wear for every occasion.
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <StarIcon key={s} className="w-4 h-4 text-brand-gold" />
              ))}
              <span className="text-sm text-gray-400 ml-1">4.9 · 201 Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop All Kurtis" },
                { href: "/about", label: "About Us" },
                { href: "/cart", label: "Cart" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-brand-rose transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm">
                <MapPinIcon className="w-4 h-4 text-brand-rose flex-shrink-0 mt-0.5" />
                <span>FIRST FLOOR, 75, Bapu Bazar Main Rd, opp. KHADI BHANDAR, Udaipur, Rajasthan 313001</span>
              </li>
              <li className="flex gap-2 text-sm">
                <PhoneIcon className="w-4 h-4 text-brand-rose flex-shrink-0 mt-0.5" />
                <a href="tel:+918239191555" className="hover:text-brand-rose transition-colors">082391 91555</a>
              </li>
              <li className="flex gap-2 text-sm">
                <ClockIcon className="w-4 h-4 text-brand-rose flex-shrink-0 mt-0.5" />
                <span>Open daily · Closes 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Radhika Faishan Hub, Udaipur. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
