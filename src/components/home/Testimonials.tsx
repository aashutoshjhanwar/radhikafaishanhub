import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Priya Sharma",
    city: "Udaipur",
    text: "Best kurti shop in Udaipur! I've been buying from Radhika ji for 3 years now. The quality is unmatched and prices are very reasonable.",
    rating: 5,
  },
  {
    name: "Meena Verma",
    city: "Nathdwara",
    text: "Absolutely love their embroidered suits! Got my daughter's wedding outfit here and received so many compliments. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sunita Patel",
    city: "Udaipur",
    text: "Amazing collection for every occasion. The staff is very helpful and the fabric quality is excellent. My go-to boutique!",
    rating: 5,
  },
  {
    name: "Kavita Joshi",
    city: "Chittorgarh",
    text: "Drove all the way from Chittorgarh and it was totally worth it! Beautiful Rajasthani designs at very fair prices. Will definitely come again.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What Our Customers Say" subtitle="Real reviews from our happy shoppers" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-brand-light-rose rounded-2xl p-6 flex flex-col gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-brand-gold text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>
              <div className="border-t border-brand-rose/30 pt-3">
                <p className="font-semibold text-brand-deep-rose text-sm">{t.name}</p>
                <p className="text-gray-500 text-xs">{t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
