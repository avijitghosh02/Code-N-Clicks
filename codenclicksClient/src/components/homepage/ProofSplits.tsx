import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/homepage/MotionPrimitives"

interface ProofSplitsProps {
  onSelectCaseStudy: (slug: string) => void
}

export function ProofSplits({ onSelectCaseStudy }: ProofSplitsProps) {
  return (
    <section
      id="proof"
      className="border-t border-b border-[#111318]/10 bg-[#F6F8FB] py-20 text-[#111318] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] divide-y divide-[#111318]/10 px-5 sm:px-8">
        {/* Split A — Vercel Notion-style Alternating Proof Split */}
        <div className="grid items-center gap-10 pb-20 lg:grid-cols-12 lg:gap-16 lg:pb-24">
          <Reveal className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#111318]">
              <img
                src="/images/homepage/proof-crm.jpg"
                alt="Digital creator working on detailed illustrated character merchandise at a warm studio desk"
                loading="lazy"
                className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-5 text-white sm:p-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-white/65 uppercase">
                    E-Commerce · Anime Paradise
                  </div>
                  <div className="mt-0.5 font-heading text-base font-medium sm:text-lg">
                    180K+ monthly visitors at 0.8s load time
                  </div>
                </div>
                <span className="rounded-full bg-[#C8FF3D] px-3 py-1 font-mono text-[10px] font-medium text-[#111318]">
                  +340% LEADS
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <h2 className="font-heading text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-4xl">
              Ship storefronts built for real traffic and mobile speed.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525B6D]">
              Anime Paradise replaced a sluggish storefront with a fast,
              product-led commerce platform that cut bounce rate by 62% and
              tripled qualified demand.
            </p>
            <ul className="divide-y divide-[#111318]/10 border-t border-b border-[#111318]/10">
              {[
                "Sub-second catalog & faceted search",
                "Mobile-first checkout with Stripe & UPI",
                "Unified inventory & order console",
                "Core Web Vitals tuned at launch",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center justify-between py-3 text-sm text-[#111318]/85"
                >
                  <span>{line}</span>
                  <span className="size-1.5 rounded-full bg-[#0D6CFC]" />
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() =>
                onSelectCaseStudy("anime-paradise-ecommerce-platform")
              }
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#111318] transition-colors hover:text-[#0D6CFC]"
            >
              Read the Anime Paradise story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        {/* Split B — Reversed Operational CRM Split */}
        <div className="grid items-center gap-10 pt-20 lg:grid-cols-12 lg:gap-16 lg:pt-24">
          <Reveal
            delay={0.08}
            className="order-2 space-y-6 lg:order-1 lg:col-span-5"
          >
            <h2 className="font-heading text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-4xl">
              Replace spreadsheet friction with calm internal software.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525B6D]">
              Pranabananda Textiles consolidated scattered follow-ups, deal
              stages, and reporting into one custom CRM tailored directly to
              their sales floor.
            </p>
            <ul className="divide-y divide-[#111318]/10 border-t border-b border-[#111318]/10">
              {[
                "Automated lead stage progression",
                "Role-based access across teams",
                "Instant follow-up & renewal alerts",
                "Live executive pipeline reporting",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center justify-between py-3 text-sm text-[#111318]/85"
                >
                  <span>{line}</span>
                  <span className="size-1.5 rounded-full bg-[#FF6B5E]" />
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() =>
                onSelectCaseStudy("pranabananda-textiles-crm-system")
              }
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#111318] transition-colors hover:text-[#0D6CFC]"
            >
              Read the Pranabananda Textiles story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>

          <Reveal className="order-1 lg:order-2 lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#111318]">
              <img
                src="/images/homepage/studio-hall.jpg"
                alt="Symmetrical minimalist architectural office corridor with matte dark glass and slate walls"
                loading="lazy"
                className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/12 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-5 text-white sm:p-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-white/65 uppercase">
                    Custom CRM · Pranabananda Textiles
                  </div>
                  <div className="mt-0.5 font-heading text-base font-medium sm:text-lg">
                    3× faster follow-ups &amp; +65% conversion
                  </div>
                </div>
                <span className="rounded-full bg-[#0D6CFC] px-3 py-1 font-mono text-[10px] font-medium text-white">
                  -40% CYCLE
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
