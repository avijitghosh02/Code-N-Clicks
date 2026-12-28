import * as React from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { CASE_STUDIES, type CaseStudyItem } from "@/data/homepage"
import { Reveal } from "@/components/homepage/MotionPrimitives"

interface WorkCarouselProps {
  onSelectCaseStudy: (item: CaseStudyItem) => void
}

export function WorkCarousel({ onSelectCaseStudy }: WorkCarouselProps) {
  const scrollerRef = React.useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.82, 460)
    el.scrollBy({ left: dir * amount, behavior: "smooth" })
  }

  return (
    <section
      id="work"
      className="overflow-x-clip bg-white py-24 text-[#111318] sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-3">
            <div className="font-mono text-[11px] tracking-[0.14em] text-[#525B6D] uppercase">
              In Production
            </div>
            <h2 className="font-heading text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-5xl">
              Selected work across industries.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous case studies"
              className="inline-flex size-10 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next case studies"
              className="inline-flex size-10 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </Reveal>

        {/* Horizontal Runway-style Production Reel */}
        <div
          ref={scrollerRef}
          className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.slug}
              onClick={() => onSelectCaseStudy(cs)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onSelectCaseStudy(cs)
                }
              }}
              role="button"
              tabIndex={0}
              className="group flex w-[84vw] max-w-[430px] shrink-0 cursor-pointer snap-start flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#111318]">
                <img
                  src={cs.image}
                  alt={cs.imageAlt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#111318] uppercase backdrop-blur-sm">
                  {cs.category}
                </div>
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-white">
                  <div>
                    <div className="font-heading text-2xl font-medium">
                      {cs.metricValue}
                    </div>
                    <div className="text-[11px] text-white/75">
                      {cs.metricLabel}
                    </div>
                  </div>
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-[#C8FF3D] group-hover:text-[#111318]">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 pr-2">
                <div className="flex items-center justify-between text-xs text-[#525B6D]">
                  <span className="font-medium text-[#111318]">{cs.client}</span>
                  <span className="font-mono text-[10px] uppercase">
                    {cs.industry}
                  </span>
                </div>
                <h3 className="font-heading text-lg leading-snug font-medium tracking-[-0.02em] text-[#111318] transition-colors group-hover:text-[#0D6CFC]">
                  {cs.headline}
                </h3>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] tracking-wider text-[#525B6D]/70 uppercase">
          * Photography represents editorial sector context for shipped engagements.
        </p>
      </div>
    </section>
  )
}
