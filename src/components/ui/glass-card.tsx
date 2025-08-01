import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "nav" | "hero";
  glow?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", glow = false, ...props }, ref) => {
    const variants = {
      default: "glass-card",
      nav: "glass-nav",
      hero: "glass p-8 md:p-12 rounded-3xl",
    };

    return (
      <div
        ref={ref}
        className={cn(
          variants[variant],
          glow && "glow",
          className
        )}
        {...props}
      />
    );
  }
);

GlassCard.displayName = "GlassCard";

export { GlassCard };