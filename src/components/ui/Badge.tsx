import { cn } from "@/lib/utils";

interface BadgeProps {
  label: string;
  variant?: "new" | "sale" | "category";
  className?: string;
}

export default function Badge({ label, variant = "new", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-xs font-bold rounded-full uppercase tracking-wide",
        {
          "bg-brand-deep-rose text-white": variant === "new",
          "bg-brand-gold text-gray-800": variant === "sale",
          "bg-brand-light-rose text-brand-deep-rose": variant === "category",
        },
        className
      )}
    >
      {label}
    </span>
  );
}
