import { ArrowRight, ShieldCheck, Workflow } from "lucide-react"
import { Reveal } from "@/components/homepage/MotionPrimitives"

interface CraftBentoProps {
  onOpenBrief: (scope?: string) => void
}

export function CraftBento({ onOpenBrief }: CraftBentoProps) {
  return (
    <section
      id="craft"
      className="border-t border-white/10 bg-[#111318] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal className="mb-10 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">
              Studio Standards
            </div>
            <h2 className="font-heading text-3xl font-medium tracking-[-0.035em] sm:text-4xl">
              Built like a product team, not a vendor.
            </h2>
          </div>
        </Reveal>

        {/* Vercel-style Asymmetric 3-Tile Hairline Bento */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Tall Editorial Photograph Tile */}
          <Reveal className="lg:col-span-7">
            <article className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#161922]">
              <img
                src="/images/homepage/bento-craft.jpg"
                alt="Engineering team focused together on laptops inside a modern studio"
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-7 sm:p-9">
                <span className="inline-flex rounded-full bg-[#0D6CFC] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-white uppercase">
                  Design &amp; Motion Systems
                </span>
                <h3 className="mt-4 max-w-lg font-heading text-2xl font-medium tracking-[-0.025em] sm:text-3xl">
                  Senior engineers and designers working side by side every week.
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
                  Direct collaboration with the people writing the code — clear
                  weekly staging links, sharp typography, and zero handoff drift.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Right Stacked Pair */}
          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.06}>
              <article className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#151820] p-7 transition-colors hover:border-[#C8FF3D]/40 sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Workflow className="size-5 text-[#C8FF3D]" />
                    <span className="font-mono text-[10px] tracking-wider text-[#C8FF3D] uppercase">
                      Automation
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-medium tracking-[-0.025em]">
                    Operations wired to move automatically.
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    Connect lead capture, quoting, CRM routing, invoicing, and
                    reporting with zero copy-paste bottlenecks.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/65">
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    Trigger
                  </span>
                  <ArrowRight className="size-3 text-[#C8FF3D]" />
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    AI Triage
                  </span>
                  <ArrowRight className="size-3 text-[#C8FF3D]" />
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    CRM Action
                  </span>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#151820] p-7 transition-colors hover:border-[#FF6B5E]/40 sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <ShieldCheck className="size-5 text-[#FF6B5E]" />
                    <span className="font-mono text-[10px] tracking-wider text-[#FF9A91] uppercase">
                      Ownership
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-medium tracking-[-0.025em]">
                    100% IP ownership and clean handover.
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    You keep the full repository, infrastructure configs, design
                    tokens, and documentation — zero vendor lock-in.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBrief("Custom Software")}
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-white hover:text-[#C8FF3D]"
                >
                  Ask about our delivery terms
                  <ArrowRight className="size-3.5" />
                </button>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
