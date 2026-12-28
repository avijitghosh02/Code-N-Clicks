import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PROCESS_STEPS } from "@/data/homepage"
import { Reveal } from "@/components/homepage/MotionPrimitives"

export function ProcessIndex() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const barRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    const bar = barRef.current
    if (!section || !bar) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      bar.style.transform = "scaleX(1)"
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "bottom 70%",
            scrub: 0.4,
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-white py-24 text-[#111318] sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-3">
            <div className="font-mono text-[11px] tracking-[0.14em] text-[#525B6D] uppercase">
              Process
            </div>
            <h2 className="font-heading text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-5xl">
              Five deliberate steps from idea to launch.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#525B6D]">
            Weekly live staging · Direct senior engineers
          </p>
        </Reveal>

        {/* Single Scroll-Synced Hairline Progress Bar */}
        <div className="relative mb-2 h-[2px] w-full overflow-hidden rounded-full bg-[#111318]/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0D6CFC] via-[#3A8BFF] to-[#C8FF3D]"
            aria-hidden="true"
          />
        </div>

        {/* Clean Editorial Index Rows (no heavy boxes) */}
        <div className="divide-y divide-[#111318]/12 border-b border-[#111318]/12">
          {PROCESS_STEPS.map((step) => (
            <Reveal
              key={step.index}
              className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
            >
              <span className="font-mono text-xs text-[#0D6CFC] sm:col-span-1">
                {step.index}
              </span>
              <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#111318] sm:col-span-4 sm:text-2xl">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#525B6D] sm:col-span-5 sm:text-[15px]">
                {step.summary}
              </p>
              <span className="font-mono text-xs text-[#525B6D] sm:col-span-2 sm:text-right">
                {step.window}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
