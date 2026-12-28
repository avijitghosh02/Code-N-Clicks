import * as React from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react"
import { cn } from "cn"

export const CNC_EASE = [0.22, 1, 0.36, 1] as const

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  href?: string
  type?: "button" | "submit" | "reset"
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className,
  strength = 0.24,
  onClick,
  href,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.5 })
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.5 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const interactiveClasses = cn(
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6CFC] focus-visible:ring-offset-2",
    className
  )

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      <motion.div style={{ x, y }} whileTap={{ scale: 0.97 }}>
        {href ? (
          <a
            href={href}
            aria-label={ariaLabel}
            className={interactiveClasses}
          >
            {children}
          </a>
        ) : (
          <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            className={interactiveClasses}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  )
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: CNC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SectionEyebrowProps {
  index: string
  label: string
  tone?: "dark" | "light"
  accent?: "blue" | "lime" | "coral"
}

export function SectionEyebrow({
  index,
  label,
  tone = "light",
  accent = "blue",
}: SectionEyebrowProps) {
  const dotColor =
    accent === "lime"
      ? "bg-[#C8FF3D]"
      : accent === "coral"
        ? "bg-[#FF6B5E]"
        : "bg-[#0D6CFC]"

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase",
        tone === "dark"
          ? "border-white/12 bg-white/[0.05] text-white/80"
          : "border-[#111318]/10 bg-white text-[#111318]/75 shadow-[0_1px_2px_rgba(17,19,24,0.04)]"
      )}
    >
      <span className={cn("size-1.5 rounded-full", dotColor)} />
      <span className={tone === "dark" ? "text-white/45" : "text-[#111318]/40"}>
        {index}
      </span>
      <span className={tone === "dark" ? "text-white/25" : "text-[#111318]/20"}>
        /
      </span>
      <span>{label}</span>
    </div>
  )
}
