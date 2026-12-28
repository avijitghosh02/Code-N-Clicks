import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        lime: "border-transparent bg-[#C8FF3D] text-[#111318]",
        coral: "border-transparent bg-[#FF6B5E] text-[#111318]",
        graphite: "border-white/15 bg-white/8 text-white",
        outline: "border-[#111318]/15 bg-white/70 text-[#111318]",
        subtleBlue: "border-[#0D6CFC]/20 bg-[#0D6CFC]/10 text-[#0D6CFC]",
        subtleLime: "border-[#C8FF3D]/35 bg-[#C8FF3D]/15 text-[#C8FF3D]",
        subtleCoral: "border-[#FF6B5E]/30 bg-[#FF6B5E]/12 text-[#D94A3E]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
