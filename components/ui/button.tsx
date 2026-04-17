"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blanc/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary CTA — gold outline → filled on hover
        gold: "border border-or text-or hover:bg-or hover:text-noir",
        // Secondary CTA — subtle ghost
        ghost: "text-blanc/80 hover:text-blanc underline-offset-4 hover:underline",
        // Shimmer (for Contact page)
        shimmer:
          "relative overflow-hidden border border-blanc/20 text-blanc hover:border-blanc bg-noir",
        outline: "border border-blanc/30 text-blanc hover:bg-blanc/5",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "gold", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        data-cursor="hover"
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
