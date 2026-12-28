import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { CASE_STUDIES } from "@/data/homepage"
import { CNC_EASE } from "@/components/homepage/MotionPrimitives"

export function QuoteCarousel() {
  const quotes = CASE_STUDIES.slice(0, 4)
  const [index, setIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(true)

  React.useEffect(() => {
    if (!playing) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [playing, quotes.length])

  const current = quotes[index]

  const prev = () => setIndex((i) => (i - 1 + quotes.length) % quotes.length)
  const next = () => setIndex((i) => (i + 1) % quotes.length)

  return (
    <section className="border-t border-b border-[#111318]/10 bg-[#F6F8FB] py-20 text-[#111318] sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Quote Visual Anchor */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#111318]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.slug}
                  src={current.image}
                  alt={current.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: CNC_EASE }}
                  className="size-full object-cover"
                />
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/70 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.14em] text-white/90 uppercase">
                {current.client}
              </div>
            </div>
          </div>

          {/* Editorial Quote Body (Runway rhythm) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: CNC_EASE }}
                className="space-y-6"
              >
                <p className="font-heading text-[clamp(1.45rem,2.7vw,2.2rem)] leading-[1.28] font-normal tracking-[-0.025em] text-[#111318]">
                  &ldquo;{current.testimonial}&rdquo;
                </p>
                <footer className="text-sm text-[#525B6D]">
                  <span className="font-medium text-[#111318]">
                    {current.testimonialAuthor}
                  </span>{" "}
                  — {current.testimonialRole}
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-between border-t border-[#111318]/12 pt-6">
              <span className="font-mono text-xs text-[#525B6D]">
                {index + 1} of {quotes.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause quotes" : "Auto-advance quotes"}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] hover:border-[#111318]"
                >
                  {playing ? (
                    <Pause className="size-3.5" />
                  ) : (
                    <Play className="size-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous quote"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] hover:bg-[#111318] hover:text-white"
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next quote"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] hover:bg-[#111318] hover:text-white"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
