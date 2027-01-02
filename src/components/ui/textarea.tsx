import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-32 py-3 w-full min-w-0 rounded-card border border-muted bg-paper px-4 text-base text-ink placeholder:text-muted transition-colors duration-200 hover:border-ink-2 focus-visible:-outline-offset-2 aria-invalid:border-error disabled:cursor-not-allowed disabled:opacity-55",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
