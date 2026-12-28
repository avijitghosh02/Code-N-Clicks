import { ArrowUpRight } from "lucide-react"
import { IMPACT_METRICS } from "@/data/homepage"
import { Reveal } from "@/components/homepage/MotionPrimitives"

interface ImpactManifestoProps {
  onNavigate?: (href: string) => void
}

export function ImpactManifesto({ onNavigate }: ImpactManifestoProps) {
  return (
    <section className="bg-white py-20 text-[#111318] sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Oversized Editorial Numerals with Razor Hairlines (Runway rhythm) */}
        <Reveal>
          <div className="grid grid-cols-2 gap-y-10 border-b border-[#111318]/12 pb-16 lg:grid-cols-4 lg:gap-y-0">
            {IMPACT_METRICS.map((item, idx) => (
              <div
                key={item.label}
                className={
                  idx > 0
                    ? "lg:border-l lg:border-[#111318]/12 lg:pl-8"
                    : "lg:pr-8"
                }
              >
                <div className="font-heading text-[clamp(2.5rem,4.4vw,3.9rem)] leading-none font-normal tracking-[-0.04em] text-[#111318]">
                  {item.value}
                </div>
                <div className="mt-3 text-sm font-medium text-[#111318]">
                  {item.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#525B6D]">
                  {item.source}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Quiet Editorial Manifesto Row */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="font-heading text-[clamp(1.6rem,3vw,2.45rem)] leading-[1.22] font-normal tracking-[-0.03em] text-[#111318]">
              Most agencies deliver brittle templates wrapped in buzzwords. We
              build{" "}
              <span className="text-[#0D6CFC]">thoughtful software</span>,
              grounded intelligence, and fast digital systems engineered to
              outlast hype cycles.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() =>
                onNavigate
                  ? onNavigate("#work")
                  : document
                      .querySelector("#work")
                      ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex items-center gap-2 border-b border-[#111318] pb-1.5 text-sm font-medium text-[#111318] transition-colors hover:border-[#0D6CFC] hover:text-[#0D6CFC]"
            >
              Read our shipped case studies
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
