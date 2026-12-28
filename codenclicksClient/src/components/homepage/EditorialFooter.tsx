import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { BRAND_CONTACT } from "@/data/homepage"

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

interface EditorialFooterProps {
  onNavigate?: (href: string) => void
  onOpenBrief: (scope?: string) => void
}

export function EditorialFooter({
  onNavigate,
  onOpenBrief,
}: EditorialFooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && href.startsWith("#")) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <footer className="border-t border-white/10 bg-[#111318] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Vercel-style Structured Multi-Column Directory */}
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <img
              src="/logo-footer.png"
              alt="Code N Clicks IT Solutions"
              width={184}
              height={40}
              className="h-9 w-auto object-contain"
            />
            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              Custom software engineering and applied AI systems designed for
              clarity, speed, and long-term ownership.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={BRAND_CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Code N Clicks on LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href={BRAND_CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Code N Clicks on Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                <InstagramIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-medium text-white">Services</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <a href="#capabilities" onClick={(e) => go(e, "#capabilities")} className="hover:text-white">
                  Custom Software
                </a>
              </li>
              <li>
                <a href="#engineering" onClick={(e) => go(e, "#engineering")} className="hover:text-white">
                  Applied AI &amp; Agents
                </a>
              </li>
              <li>
                <a href="#proof" onClick={(e) => go(e, "#proof")} className="hover:text-white">
                  E-Commerce &amp; SaaS
                </a>
              </li>
              <li>
                <a href="#craft" onClick={(e) => go(e, "#craft")} className="hover:text-white">
                  Automation
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-medium text-white">Studio</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <a href="#work" onClick={(e) => go(e, "#work")} className="hover:text-white">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#process" onClick={(e) => go(e, "#process")} className="hover:text-white">
                  Process
                </a>
              </li>
              <li>
                <a href="#craft" onClick={(e) => go(e, "#craft")} className="hover:text-white">
                  Standards
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBrief("Custom Software")}
                  className="inline-flex items-center gap-1 hover:text-[#C8FF3D]"
                >
                  Start a Project
                  <ArrowUpRight className="size-3" />
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <h3 className="text-xs font-medium text-white">Contact</h3>
            <div className="space-y-2 text-sm text-white/60">
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="block hover:text-white"
              >
                {BRAND_CONTACT.email}
              </a>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="block hover:text-white"
              >
                {BRAND_CONTACT.phone}
              </a>
            </div>
            <div className="inline-flex items-center gap-2 pt-3 font-mono text-[11px] text-[#6DA8FF]">
              <span className="size-1.5 rounded-full bg-[#C8FF3D]" />
              Available for Q1–Q2 builds
            </div>
          </div>
        </div>

        {/* Bottom Legal Line + Cropped Wordmark */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-white/40">
          <span>
            © {new Date().getFullYear()} {BRAND_CONTACT.company}
          </span>
          <span>Homepage Redesign Concept · Local Preview</span>
        </div>

        <div
          className="pointer-events-none mt-8 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="font-heading text-[clamp(3.1rem,11.2vw,10.6rem)] leading-[0.82] font-medium tracking-[-0.055em] whitespace-nowrap text-white/[0.04]">
            CODE N CLICKS
          </div>
        </div>
      </div>
    </footer>
  )
}
