/* eslint-disable react-refresh/only-export-components */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] disabled:pointer-events-none disabled:opacity-50 active:scale-95 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#1C1917] via-[#2A2623] to-[#121212] text-[#FBF9F5] hover:opacity-95 shadow-[0_4px_20px_rgba(28,25,23,0.15)] border border-[rgba(197,160,89,0.35)]",
        glass:
          "bg-white/80 text-[#7A5B1D] backdrop-blur-md hover:bg-white border border-[rgba(197,160,89,0.3)] shadow-[0_8px_25px_rgba(197,160,89,0.12)]",
        outline:
          "border border-[rgba(197,160,89,0.4)] text-[#1C1917] hover:bg-[#F3EFE6] hover:border-[#C5A059]",
        ghost: "text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFE6]",
        accent:
          "bg-gradient-to-r from-[#D4B468] via-[#C5A059] to-[#9B783E] text-white font-semibold hover:opacity-90 shadow-[0_6px_25px_rgba(197,160,89,0.35)]",
      },
      size: {
        default: "h-11 px-7 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-9 text-base tracking-wide",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
