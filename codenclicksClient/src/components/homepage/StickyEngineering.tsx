import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check, FileText, GitCommitHorizontal } from "lucide-react"
import { cn } from "cn"
import { ENGINEERING_CHAPTERS } from "@/data/homepage"
import { CNC_EASE } from "@/components/homepage/MotionPrimitives"

function ArtifactView({ id }: { id: string }) {
  if (id === "architecture") {
    return (
      <div className="space-y-6">
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {[
            { layer: "01", name: "Edge Interface", spec: "SSR + static islands, strict Core Web Vitals", tag: "WEB" },
            { layer: "02", name: "API Contract", spec: "Schema-validated TypeScript & REST/GraphQL", tag: "API" },
            { layer: "03", name: "Domain Services", spec: "Modular billing, auth, search & workflows", tag: "CORE" },
            { layer: "04", name: "Unified Storage", spec: "PostgreSQL + pgvector + Redis queues", tag: "DATA" },
          ].map((row) => (
            <div
              key={row.layer}
              className="grid grid-cols-12 items-center gap-3 py-4"
            >
              <span className="col-span-2 font-mono text-xs text-white/40 sm:col-span-1">
                {row.layer}
              </span>
              <span className="col-span-7 font-heading text-base font-medium text-white sm:col-span-4">
                {row.name}
              </span>
              <span className="hidden text-xs text-white/55 sm:col-span-5 sm:block">
                {row.spec}
              </span>
              <span className="col-span-3 flex justify-end font-mono text-[10px] tracking-wider text-[#6DA8FF] sm:col-span-2">
                {row.tag}
              </span>
            </div>
          ))}
        </div>

        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0D1015] p-4 font-mono text-xs leading-relaxed text-white/75">
          <code>
            <span className="text-[#6DA8FF]">export const</span> system ={" "}
            <span className="text-[#C8FF3D]">defineBoundary</span>({`{\n`}
            {"  "}tenancy: <span className="text-[#FF9D94]">&quot;isolated&quot;</span>,
            auth: <span className="text-[#FF9D94]">&quot;rbac+audit&quot;</span>,{`\n`}
            {"  "}latencyP95Ms: <span className="text-[#6DA8FF]">180</span>,
            typeSafety: <span className="text-[#C8FF3D]">&quot;strict&quot;</span>,{`\n`}
            {`})`}
          </code>
        </pre>
      </div>
    )
  }

  if (id === "intelligence") {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-white/10 bg-[#0D1015] p-4">
          <div className="mb-2 font-mono text-[10px] tracking-wider text-white/40 uppercase">
            Incoming Question
          </div>
          <p className="text-sm text-white/90">
            &ldquo;Which B2B accounts have open tickets older than 7 days and
            renewals due this quarter?&rdquo;
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-[#C8FF3D]/25 bg-[#C8FF3D]/[0.05] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-[#C8FF3D] uppercase">
              Grounded Answer · Cited
            </span>
            <span className="font-mono text-[10px] text-white/55">280ms</span>
          </div>
          <p className="text-sm leading-relaxed text-white/85">
            Found 4 renewal accounts with delayed invoice reconciliation. Follow-up
            drafts queued for manager approval with linked ticket sources.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {["CRM Ledger #402", "Policy Doc §3.2", "Ticket #1184"].map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-white/75"
              >
                <FileText className="size-3 text-[#6DA8FF]" />
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
          <Check className="size-3.5 text-[#C8FF3D]" />
          Citation check passed · Zero PII leaked · Human approval required
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { k: "Availability", v: "99.98%" },
          { k: "Deploy Time", v: "42s" },
          { k: "Error Rate", v: "0.02%" },
        ].map((stat) => (
          <div
            key={stat.k}
            className="rounded-xl border border-white/10 bg-[#0D1015] p-4"
          >
            <div className="font-mono text-[10px] text-white/45 uppercase">
              {stat.k}
            </div>
            <div className="mt-1.5 font-heading text-2xl font-medium text-white">
              {stat.v}
            </div>
          </div>
        ))}
      </div>

      <div className="divide-y divide-white/10 border-t border-b border-white/10">
        {[
          { sha: "a4f91c", msg: "Promote storefront edge cache v4.12", status: "LIVE" },
          { sha: "8d210b", msg: "Run E2E checkout & auth regression", status: "PASS" },
          { sha: "51be90", msg: "Verify PostgreSQL PITR snapshot", status: "OK" },
          { sha: "1c73fa", msg: "Deploy CRM webhook retry worker", status: "LIVE" },
        ].map((row) => (
          <div
            key={row.sha}
            className="flex items-center justify-between gap-3 py-3.5 text-sm"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <GitCommitHorizontal className="size-4 shrink-0 text-[#0D6CFC]" />
              <span className="shrink-0 font-mono text-[11px] text-white/40">
                {row.sha}
              </span>
              <span className="truncate text-white/80">{row.msg}</span>
            </div>
            <span className="shrink-0 rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[10px] text-[#C8FF3D]">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function StickyEngineering() {
  const [activeId, setActiveId] = React.useState(ENGINEERING_CHAPTERS[0].id)
  const itemRefs = React.useRef<Record<string, HTMLDivElement | null>>({})

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visible[0]?.target?.getAttribute("data-chapter")
        if (id) setActiveId(id)
      },
      { rootMargin: "-32% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] }
    )

    Object.values(itemRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const activeChapter =
    ENGINEERING_CHAPTERS.find((c) => c.id === activeId) ??
    ENGINEERING_CHAPTERS[0]

  return (
    <section
      id="engineering"
      className="bg-[#111318] py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="mb-14 max-w-2xl space-y-4">
          <div className="font-mono text-[11px] tracking-[0.14em] text-[#C8FF3D] uppercase">
            AI &amp; Engineering
          </div>
          <h2 className="font-heading text-3xl leading-[1.06] font-medium tracking-[-0.035em] sm:text-5xl">
            How we engineer software that holds up in production.
          </h2>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Scrolling Chapters (Framer-style sticky narrative) */}
          <div className="space-y-8 lg:col-span-5 lg:space-y-24 lg:py-8">
            {ENGINEERING_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapter.id
              return (
                <div
                  key={chapter.id}
                  data-chapter={chapter.id}
                  ref={(el) => {
                    itemRefs.current[chapter.id] = el
                  }}
                  className={cn(
                    "cursor-pointer border-l-2 pl-6 transition-all duration-300",
                    isActive
                      ? "border-[#C8FF3D] opacity-100"
                      : "border-white/12 opacity-60 hover:opacity-90"
                  )}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <div className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
                    {chapter.index} / {chapter.eyebrow}
                  </div>
                  <h3 className="mt-3 font-heading text-2xl leading-snug font-medium tracking-[-0.025em] text-white sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/65">
                    {chapter.body}
                  </p>

                  {/* Mobile inline artifact */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-[#151820] p-4 lg:hidden">
                    <ArtifactView id={chapter.id} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Sticky Hairline Engineering Canvas */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#151820]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#101319] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[11px] text-white/55">
                    {activeChapter.artifactTitle}
                  </span>
                </div>
                <span className="rounded-full border border-[#0D6CFC]/40 bg-[#0D6CFC]/15 px-3 py-0.5 font-mono text-[10px] tracking-wider text-[#6DA8FF] uppercase">
                  {activeChapter.artifactTag}
                </span>
              </div>

              <div className="p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: CNC_EASE }}
                  >
                    <ArtifactView id={activeChapter.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
