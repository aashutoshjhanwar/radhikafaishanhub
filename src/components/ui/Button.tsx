import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export default function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-brand-deep-rose text-white hover:bg-rose-800 shadow-md hover:shadow-lg": variant === "primary",
          "border-2 border-brand-deep-rose text-brand-deep-rose hover:bg-brand-deep-rose hover:text-white": variant === "outline",
          "text-brand-deep-rose hover:bg-brand-light-rose": variant === "ghost",
        },
        {
          "px-4 py-1.5 text-sm": size === "sm",
          "px-6 py-2.5 text-base": size === "md",
          "px-8 py-3.5 text-lg": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
