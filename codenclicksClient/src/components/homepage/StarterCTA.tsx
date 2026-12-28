import * as React from "react"
import { ArrowUp } from "lucide-react"
import { STARTER_CHIPS } from "@/data/homepage"
import { Reveal } from "@/components/homepage/MotionPrimitives"

interface StarterCTAProps {
  onStartBrief: (scope: string, brief: string) => void
}

export function StarterCTA({ onStartBrief }: StarterCTAProps) {
  const [prompt, setPrompt] = React.useState("")

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    onStartBrief("Custom Software", prompt.trim())
  }

  return (
    <section
      id="starter"
      className="relative overflow-x-clip bg-[#111318] py-24 text-white sm:py-32"
    >
      {/* Subtle architectural glow in brand blue only — zero purple */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D6CFC]/14 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal className="space-y-5">
          <h2 className="font-heading text-[clamp(2.4rem,5vw,4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-white">
            Your next build starts here.
          </h2>
          <p className="mx-auto max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
            Describe what you want to launch, automate, or rebuild. We respond
            within one business day with honest clarity and a concrete plan.
          </p>
        </Reveal>

        {/* Framer-inspired Interactive Prompt Starter */}
        <Reveal delay={0.08} className="mt-10">
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-white/14 bg-[#171B23] p-2 text-left transition-colors focus-within:border-[#0D6CFC]/80"
          >
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Rebuild our commerce storefront for faster mobile checkout..."
              aria-label="Describe your project"
              className="w-full resize-none bg-transparent px-4 pt-3 pb-2 text-sm text-white placeholder:text-white/35 focus:outline-none sm:text-[15px]"
            />
            <div className="flex items-center justify-between gap-3 px-3 pt-1 pb-2">
              <span className="font-mono text-[10px] tracking-wider text-white/40 uppercase">
                Code N Clicks · Direct senior team
              </span>
              <button
                type="submit"
                aria-label="Start project brief"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#C8FF3D] text-[#111318] transition-colors hover:bg-[#d8ff70]"
              >
                <ArrowUp className="size-4" />
              </button>
            </div>
          </form>

          {/* Quick-Start Chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {STARTER_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onStartBrief(chip.scope, chip.prompt)}
                className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 text-xs text-white/70 transition-colors hover:border-[#C8FF3D]/60 hover:bg-white/[0.06] hover:text-white"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
