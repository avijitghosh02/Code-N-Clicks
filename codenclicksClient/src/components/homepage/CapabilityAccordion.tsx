import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Minus, Plus } from "lucide-react"
import { cn } from "cn"
import { CAPABILITIES } from "@/data/homepage"
import { CNC_EASE, Reveal } from "@/components/homepage/MotionPrimitives"

export function CapabilityAccordion() {
  const [activeId, setActiveId] = React.useState(CAPABILITIES[0].id)
  const active =
    CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0]

  return (
    <section
      id="capabilities"
      className="bg-white pt-6 pb-24 text-[#111318] sm:pb-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 border-t border-[#111318]/12 pt-14 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-3">
            <div className="font-mono text-[11px] tracking-[0.14em] text-[#525B6D] uppercase">
              Capabilities
            </div>
            <h2 className="font-heading text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-5xl">
              End-to-end craft, under one roof.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525B6D] sm:text-[15px]">
            Select a discipline to explore how our engineers, designers, and AI
            specialists ship cohesive production systems.
          </p>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Runway-style Clean Hairline Accordion */}
          <div className="divide-y divide-[#111318]/12 border-t border-b border-[#111318]/12 lg:col-span-5">
            {CAPABILITIES.map((cap) => {
              const isOpen = cap.id === active.id
              return (
                <div key={cap.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveId(cap.id)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#0D6CFC]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-xs transition-colors",
                          isOpen ? "text-[#0D6CFC]" : "text-[#525B6D]/60"
                        )}
                      >
                        {cap.index}
                      </span>
                      <span className="font-heading text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                        {cap.title}
                      </span>
                    </div>
                    <span className="text-[#525B6D]">
                      {isOpen ? (
                        <Minus className="size-4 text-[#0D6CFC]" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: CNC_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pb-6 pl-8 sm:pl-9">
                          <p className="text-sm leading-relaxed text-[#525B6D] sm:text-[15px]">
                            {cap.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {cap.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full bg-[#F6F8FB] px-3 py-1 font-mono text-[11px] text-[#111318]/75"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-6 pt-1 font-mono text-[11px] text-[#525B6D]">
                            <span>Typical: {cap.cadence}</span>
                            <span>Ref: {cap.reference}</span>
                          </div>

                          {/* Mobile inline preview */}
                          <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#111318] lg:hidden">
                            <img
                              src={cap.image}
                              alt={cap.imageAlt}
                              loading="lazy"
                              className="size-full object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111318]/80 to-transparent p-3 font-mono text-[10px] tracking-wider text-white/90 uppercase">
                              {cap.caption}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right: Desktop Single Editorial Photography Frame */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#111318]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: CNC_EASE }}
                  className="size-full object-cover"
                />
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/72 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6 text-white">
                <div className="font-mono text-[11px] tracking-[0.12em] text-white/85 uppercase">
                  {active.caption}
                </div>
                <span className="rounded-full bg-[#C8FF3D] px-3 py-1 font-mono text-[10px] font-medium text-[#111318] uppercase">
                  {active.cadence}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
