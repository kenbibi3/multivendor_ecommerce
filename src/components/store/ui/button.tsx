import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  `
  group/button relative w-full inline-flex items-center justify-center
  gap-x-1 font-bold whitespace-nowrap select-none
  transition-all duration-300 ease-out
  rounded-3xl
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500
  `,
  {
    variants: {
      variant: {
        default: "bg-orange-background hover:bg-orange-hover text-white",

        black: "bg-black text-white",

        pink:
          "bg-[#ffe6e7] text-orange-background hover:bg-[#e4cdce] hover:text-white",

        outline:
          "bg-transparent border border-orange-background text-orange-background hover:bg-orange-background hover:text-white rounded-md px-2 h-7 text-sm font-normal",

        "orange-gradient":
          "bg-gradient-to-r from-[#ff0a0a] to-[#ff7539] hover:brightness-110 text-white h-9 rounded-full",

        gray:
          "bg-[#f5f5f5] text-[#222] hover:bg-[#eaeaea] h-9 rounded-full",

        // 🌸 VARIANT MAGENTA — VERSION DÉFINITIVE
        magenta: `
          relative overflow-hidden
          bg-gradient-to-r from-fuchsia-500 to-purple-600
          text-white

          hover:scale-[1.03]
          active:scale-[0.97]

          hover:shadow-[0_10px_35px_rgba(168,85,247,0.45)]

          before:absolute before:inset-0
          before:bg-gradient-to-r before:from-purple-600 before:to-fuchsia-500
          before:opacity-0
          before:transition-opacity before:duration-300
          hover:before:opacity-100
          before:z-0
        `,
      },

      size: {
        default: "h-11 px-6",
        icon: "h-11 w-11 rounded-full",
      },

      width: {
        default: "w-full",
        auto: "w-auto",
      },

      rounded: {
        default: "rounded-3xl",
        full: "rounded-full",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
      width: "default",
      rounded: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      width,
      rounded,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, width, rounded }),
          className
        )}
        {...props}
      >
        {/* 🔥 TOUJOURS AU-DESSUS DES OVERLAYS */}
        <span className="relative z-10 inline-flex items-center gap-x-1">
          {children}
        </span>
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
