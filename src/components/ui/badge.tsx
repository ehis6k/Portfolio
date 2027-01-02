import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-card px-2.5 py-1 text-sm font-medium transition-colors duration-200",
  {
    variants: {
      variant: {
        default: "bg-paper-2 text-ink",
        outline: "border border-rule text-ink-2 bg-transparent",
        featured: "bg-accent text-accent-ink",
        "status-completed": "bg-paper-2 text-ink",
        "status-in-progress":
          "border border-rule text-ink-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Show a small dot indicator (useful for status-in-progress variant)
   */
  showDot?: boolean
}

function Badge({ className, variant, showDot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {variant === "status-in-progress" && showDot !== false && (
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" aria-hidden="true" />
      )}
      {children}
    </span>
  )
}

export { Badge, badgeVariants } 