import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  center?: boolean;
}

export default function SectionHeading({ title, subtitle, className, center = true }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10", center && "text-center", className)}>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-deep-rose mb-3">{title}</h2>
      <div className={cn("flex gap-1 mb-3", center && "justify-center")}>
        <span className="block h-1 w-16 bg-brand-gold rounded-full" />
        <span className="block h-1 w-4 bg-brand-deep-rose rounded-full" />
      </div>
      {subtitle && <p className="text-gray-600 text-base md:text-lg max-w-xl mx-auto">{subtitle}</p>}
    </div>
  );
}
