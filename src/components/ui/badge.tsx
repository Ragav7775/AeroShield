/* eslint-disable react-refresh/only-export-components */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-widest uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(197,160,89,0.3)] bg-white/80 text-[#7A5B1D] backdrop-blur-md shadow-sm",
        secondary:
          "border-transparent bg-[#F3EFE6] text-[#4A453E] hover:bg-[#EAE4D6]",
        outline: "border-[rgba(197,160,89,0.35)] text-[#6B5A3E]",
        glow: "border-[rgba(197,160,89,0.4)] bg-gradient-to-r from-[#FAF6ED] to-[#F3EFE6] text-[#8A6A27] shadow-[0_4px_15px_rgba(197,160,89,0.15)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
