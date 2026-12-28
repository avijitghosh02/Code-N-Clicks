import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { MotionConfig } from "motion/react"
import { CASE_STUDIES, type CaseStudyItem } from "@/data/homepage"
import { Navbar } from "@/components/homepage/Navbar"
import { EditorialHero } from "@/components/homepage/EditorialHero"
import { ImpactManifesto } from "@/components/homepage/ImpactManifesto"
import { CapabilityAccordion } from "@/components/homepage/CapabilityAccordion"
import { ProofSplits } from "@/components/homepage/ProofSplits"
import { StickyEngineering } from "@/components/homepage/StickyEngineering"
import { CraftBento } from "@/components/homepage/CraftBento"
import { WorkCarousel } from "@/components/homepage/WorkCarousel"
import { QuoteCarousel } from "@/components/homepage/QuoteCarousel"
import { ProcessIndex } from "@/components/homepage/ProcessIndex"
import { StarterCTA } from "@/components/homepage/StarterCTA"
import { EditorialFooter } from "@/components/homepage/EditorialFooter"
import { CaseStudyDialog } from "@/components/homepage/CaseStudyDialog"
import { ProjectBriefDialog } from "@/components/homepage/ProjectBriefDialog"

export function HomepageApp() {
  const [briefOpen, setBriefOpen] = React.useState(false)
  const [briefScope, setBriefScope] = React.useState("Custom Software")
  const [briefText, setBriefText] = React.useState("")
  const [activeCaseStudy, setActiveCaseStudy] =
    React.useState<CaseStudyItem | null>(null)
  const lenisRef = React.useRef<Lenis | null>(null)

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on("scroll", onScroll)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.off("scroll", onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const openBrief = React.useCallback((scope = "Custom Software", brief = "") => {
    setBriefScope(scope)
    setBriefText(brief)
    setBriefOpen(true)
  }, [])

  const handleSelectSlug = React.useCallback((slug: string) => {
    const found = CASE_STUDIES.find((c) => c.slug === slug) ?? null
    setActiveCaseStudy(found)
  }, [])

  const handleNavigate = React.useCallback((href: string) => {
    if (href === "#top") {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 0.85 })
      else window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const target = document.querySelector<HTMLElement>(href)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 0.9 })
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh w-full bg-[#111318] text-[#111318]">
        <Navbar
          onOpenBrief={(s) => openBrief(s, "")}
          onNavigate={handleNavigate}
        />
        <main>
          <EditorialHero
            onOpenBrief={(s) => openBrief(s, "")}
            onNavigate={handleNavigate}
          />
          <ImpactManifesto onNavigate={handleNavigate} />
          <CapabilityAccordion />
          <ProofSplits onSelectCaseStudy={handleSelectSlug} />
          <StickyEngineering />
          <CraftBento onOpenBrief={(s) => openBrief(s, "")} />
          <WorkCarousel onSelectCaseStudy={setActiveCaseStudy} />
          <QuoteCarousel />
          <ProcessIndex />
          <StarterCTA onStartBrief={openBrief} />
        </main>
        <EditorialFooter
          onOpenBrief={(s) => openBrief(s, "")}
          onNavigate={handleNavigate}
        />
        <CaseStudyDialog
          item={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onStartSimilar={(s) => openBrief(s, "")}
        />
        <ProjectBriefDialog
          open={briefOpen}
          onOpenChange={setBriefOpen}
          initialScope={briefScope}
          initialBrief={briefText}
        />
      </div>
    </MotionConfig>
  )
}
