import * as React from "react"
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { BRAND_CONTACT } from "@/data/homepage"

const SCOPES = [
  "Custom Software",
  "Applied AI & Agents",
  "E-Commerce / SaaS",
  "Automation & CRM",
  "Brand & Design",
]

interface ProjectBriefDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialScope?: string
  initialBrief?: string
}

export function ProjectBriefDialog({
  open,
  onOpenChange,
  initialScope = "Custom Software",
  initialBrief = "",
}: ProjectBriefDialogProps) {
  const [draftScope, setDraftScope] = React.useState<string | null>(null)
  const [draftBrief, setDraftBrief] = React.useState<string | null>(null)
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  const selectedScope = draftScope ?? initialScope
  const briefValue = draftBrief ?? initialBrief

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setDraftScope(null)
      setDraftBrief(null)
      setSubmitted(false)
    }
    onOpenChange(nextOpen)
  }

  const mailtoUrl = React.useMemo(() => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedScope} — ${name || "New Project"}`
    )
    const body = encodeURIComponent(
      `Hi Code N Clicks team,\n\nName: ${name}\nEmail: ${email}\nFocus: ${selectedScope}\n\nProject Brief:\n${briefValue}\n`
    )
    return `mailto:${BRAND_CONTACT.email}?subject=${subject}&body=${body}`
  }, [selectedScope, name, email, briefValue])

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-xl rounded-2xl border-white/12 bg-[#14171E]">
        <DialogHeader>
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#C8FF3D] uppercase">
            Start a Conversation
          </span>
          <DialogTitle className="font-medium tracking-[-0.03em]">
            Tell us what you&apos;re building.
          </DialogTitle>
          <DialogDescription>
            This preview prepares an instant email draft addressed to{" "}
            {BRAND_CONTACT.email}. No form data leaves your browser.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="mt-2 rounded-xl border border-[#C8FF3D]/30 bg-[#C8FF3D]/8 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#C8FF3D]" />
              <div className="space-y-3">
                <h3 className="font-heading text-lg font-medium text-white">
                  Brief ready to send
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  Thanks{name ? `, ${name}` : ""}. Open your email client below
                  with everything pre-filled, or call us directly.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#C8FF3D] px-5 py-2.5 text-sm font-medium text-[#111318] hover:bg-[#d6ff6b]"
                  >
                    Open Email Draft
                    <ArrowUpRight className="size-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center rounded-2xl border border-white/15 px-4 py-2.5 text-sm text-white/80 hover:bg-white/5"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-2 space-y-5">
            <div className="space-y-2">
              <span className="font-mono text-[11px] font-medium tracking-wider text-white/50 uppercase">
                Focus Area
              </span>
              <div className="flex flex-wrap gap-2">
                {SCOPES.map((scope) => {
                  const active = selectedScope === scope
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setDraftScope(scope)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#C8FF3D] bg-[#C8FF3D] text-[#111318]"
                          : "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {scope}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="cnc-brief-name"
                  className="text-xs font-medium text-white/75"
                >
                  Your Name
                </label>
                <input
                  id="cnc-brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#0D6CFC] focus:outline-none focus:ring-2 focus:ring-[#0D6CFC]/40"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="cnc-brief-email"
                  className="text-xs font-medium text-white/75"
                >
                  Work Email
                </label>
                <input
                  id="cnc-brief-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#0D6CFC] focus:outline-none focus:ring-2 focus:ring-[#0D6CFC]/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cnc-brief-notes"
                className="text-xs font-medium text-white/75"
              >
                Project Brief
              </label>
              <textarea
                id="cnc-brief-notes"
                rows={3}
                required
                value={briefValue}
                onChange={(e) => setDraftBrief(e.target.value)}
                placeholder="Goals, timeline, or bottlenecks you want solved..."
                className="w-full resize-none rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#0D6CFC] focus:outline-none focus:ring-2 focus:ring-[#0D6CFC]/40"
              />
            </div>

            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-xs text-white/55">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Mail className="size-3.5" />
                  {BRAND_CONTACT.email}
                </a>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Phone className="size-3.5" />
                  {BRAND_CONTACT.phone}
                </a>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#C8FF3D] px-6 py-2.5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#d6ff6b]"
              >
                Prepare Brief
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
