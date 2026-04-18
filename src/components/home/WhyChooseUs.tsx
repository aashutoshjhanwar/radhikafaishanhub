import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    icon: "✦",
    title: "Premium Quality",
    description: "Every piece is carefully sourced from trusted weavers and artisans across Rajasthan.",
  },
  {
    icon: "◈",
    title: "Wide Range",
    description: "500+ styles from casual cottons to grand festive suits — something for every mood.",
  },
  {
    icon: "◉",
    title: "Affordable Prices",
    description: "Boutique quality at market-friendly prices. No compromise on value.",
  },
  {
    icon: "❋",
    title: "Trusted Boutique",
    description: "4.9★ rated on Google with 10,000+ satisfied customers from Udaipur & beyond.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Why Choose Us?" subtitle="We bring Rajasthan's finest ethnic fashion to your doorstep" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center group"
            >
              <div className="w-14 h-14 bg-brand-light-rose rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-deep-rose transition-colors duration-300">
                <span className="text-2xl text-brand-deep-rose group-hover:text-white transition-colors">{f.icon}</span>
              </div>
              <h3 className="font-display font-bold text-brand-deep-rose text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
