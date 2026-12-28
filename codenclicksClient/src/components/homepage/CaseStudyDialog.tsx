import { ArrowUpRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { type CaseStudyItem } from "@/data/homepage"

interface CaseStudyDialogProps {
  item: CaseStudyItem | null
  onClose: () => void
  onStartSimilar: (scope: string) => void
}

export function CaseStudyDialog({
  item,
  onClose,
  onStartSimilar,
}: CaseStudyDialogProps) {
  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      {item && (
        <DialogContent className="max-w-2xl rounded-2xl border-white/12 bg-[#14171E]">
          <DialogHeader>
            <div className="font-mono text-[11px] tracking-[0.14em] text-[#C8FF3D] uppercase">
              {item.category} · {item.industry}
            </div>
            <DialogTitle className="font-medium tracking-[-0.03em]">
              {item.client}
            </DialogTitle>
            <DialogDescription className="text-base text-white/75">
              {item.headline}
            </DialogDescription>
          </DialogHeader>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#111318]">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="size-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {item.results.map((r) => (
              <div
                key={r.metric}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="font-heading text-2xl font-medium text-white">
                  {r.value}
                </div>
                <div className="mt-0.5 text-[11px] text-white/55">
                  {r.metric}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#191D26] p-4">
              <div className="font-mono text-[10px] tracking-wider text-[#FF9A91] uppercase">
                Challenge
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {item.challenge}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#191D26] p-4">
              <div className="font-mono text-[10px] tracking-wider text-[#6DA8FF] uppercase">
                Solution
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {item.solution}
              </p>
            </div>
          </div>

          <blockquote className="border-l-2 border-[#C8FF3D] pl-4 text-sm leading-relaxed text-white/85">
            &ldquo;{item.testimonial}&rdquo;
            <footer className="mt-1.5 font-mono text-[11px] text-white/50">
              — {item.testimonialAuthor}, {item.testimonialRole}
            </footer>
          </blockquote>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {item.techUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/70"
                >
                  {tech}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const scope = item.category
                onClose()
                onStartSimilar(scope)
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#C8FF3D] px-5 py-2.5 text-sm font-medium text-[#111318] hover:bg-[#d6ff6b]"
            >
              Build something similar
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
