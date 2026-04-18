"use client";

import { useState } from "react";
import { EnvelopeIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section className="py-14 md:py-20 bg-gradient-to-br from-brand-cream via-brand-light-rose to-brand-cream">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <div className="inline-flex w-16 h-16 rounded-full bg-brand-deep-rose text-white items-center justify-center mb-5 shadow-lg animate-float">
          <EnvelopeIcon className="w-8 h-8" />
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-deep-rose mb-3">
          Stay in the Loop
        </h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
          Subscribe to our newsletter and get exclusive offers, new arrival alerts, and styling tips — straight to your inbox.
        </p>
        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-full font-medium animate-fade-in">
            <CheckCircleIcon className="w-5 h-5" />
            Thanks! We&apos;ll be in touch soon.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full bg-white border border-gray-200 focus:outline-none focus:border-brand-deep-rose focus:ring-2 focus:ring-brand-rose text-sm shadow-sm"
            />
            <button
              type="submit"
              className="bg-brand-deep-rose hover:bg-rose-800 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:scale-[1.02] cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="text-xs text-gray-400 mt-4">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
