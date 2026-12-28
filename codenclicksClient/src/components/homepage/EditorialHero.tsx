import * as React from "react"
import {
  Blocks,
  Bot,
  Cloud,
  Database,
  ShieldCheck,
  Workflow,
} from "lucide-react"
import { cn } from "cn"

interface EditorialHeroProps {
  onOpenBrief: (scope?: string) => void
  onNavigate?: (href: string) => void
}

interface CircuitNode {
  id: string
  label: string
  sub: string
  side: "left" | "right"
  posClass: string
  sizeClass: string
  icon: React.ComponentType<{ className?: string }>
  accent: string
  accentDim: string
  tracePath: string
  glowDur: string
  glowDelay: string
}

// 1200x430 logical SVG circuit canvas centered on chip at (600, 138)
const CIRCUIT_NODES: CircuitNode[] = [
  {
    id: "web",
    label: "Web Platforms",
    sub: "React · Next.js · Edge",
    side: "left",
    posClass: "left-[5%] -top-[16%]",
    sizeClass: "size-[74px] sm:size-[86px]",
    icon: Blocks,
    accent: "#0D6CFC",
    accentDim: "rgba(13, 108, 252, 0.35)",
    tracePath: "M 122 -26 L 260 -26 L 400 114 L 542 114",
    glowDur: "3.8s",
    glowDelay: "0s",
  },
  {
    id: "automation",
    label: "Automation",
    sub: "Workflows · CRM · Webhooks",
    side: "left",
    posClass: "left-[0%] top-[42%]",
    sizeClass: "size-[56px] sm:size-[64px] opacity-80",
    icon: Workflow,
    accent: "#9AD924",
    accentDim: "rgba(154, 217, 36, 0.32)",
    tracePath: "M 64 212 L 296 212 L 370 138 L 542 138",
    glowDur: "4.6s",
    glowDelay: "1.1s",
  },
  {
    id: "data",
    label: "Vector & SQL",
    sub: "PostgreSQL · pgvector",
    side: "left",
    posClass: "left-[4%] top-[83%]",
    sizeClass: "size-[78px] sm:size-[90px]",
    icon: Database,
    accent: "#D95043",
    accentDim: "rgba(217, 80, 67, 0.3)",
    tracePath: "M 126 402 L 204 402 L 444 162 L 542 162",
    glowDur: "5.1s",
    glowDelay: "0.6s",
  },
  {
    id: "agents",
    label: "AI Agents",
    sub: "RAG · Tool Orchestration",
    side: "right",
    posClass: "right-[5%] -top-[16%]",
    sizeClass: "size-[74px] sm:size-[86px]",
    icon: Bot,
    accent: "#9AD924",
    accentDim: "rgba(154, 217, 36, 0.34)",
    tracePath: "M 1078 -26 L 940 -26 L 800 114 L 658 114",
    glowDur: "4.1s",
    glowDelay: "0.4s",
  },
  {
    id: "cloud",
    label: "Cloud Infra",
    sub: "AWS · Docker · CI/CD",
    side: "right",
    posClass: "right-[0%] top-[42%]",
    sizeClass: "size-[56px] sm:size-[64px] opacity-80",
    icon: Cloud,
    accent: "#0D6CFC",
    accentDim: "rgba(13, 108, 252, 0.35)",
    tracePath: "M 1136 212 L 904 212 L 830 138 L 658 138",
    glowDur: "3.4s",
    glowDelay: "1.5s",
  },
  {
    id: "security",
    label: "Security & Auth",
    sub: "RBAC · Audits · SSO",
    side: "right",
    posClass: "right-[4%] top-[83%]",
    sizeClass: "size-[78px] sm:size-[90px]",
    icon: ShieldCheck,
    accent: "#0D6CFC",
    accentDim: "rgba(13, 108, 252, 0.35)",
    tracePath: "M 1074 402 L 996 402 L 756 162 L 658 162",
    glowDur: "4.8s",
    glowDelay: "2.0s",
  },
]

const BOTTOM_BUS_TRACES = [
  { d: "M 572 194 L 572 425", accent: "#0D6CFC", dur: "3.2s", delay: "0.2s" },
  { d: "M 586 194 L 586 425", accent: "#9AD924", dur: "3.9s", delay: "1.4s" },
  { d: "M 600 194 L 600 425", accent: "#0D6CFC", dur: "2.8s", delay: "0.7s" },
  { d: "M 614 194 L 614 425", accent: "#D95043", dur: "4.3s", delay: "1.9s" },
  { d: "M 628 194 L 628 425", accent: "#0D6CFC", dur: "3.5s", delay: "0.9s" },
]

export function EditorialHero({ onOpenBrief, onNavigate }: EditorialHeroProps) {
  const sectionRef = React.useRef<HTMLElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const glareRef = React.useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)

  const activeNode = CIRCUIT_NODES.find((n) => n.id === hoveredId) ?? null

  const go = (href: string) => {
    if (onNavigate) onNavigate(href)
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  React.useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      targetX = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
      targetY = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08

      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(${currentX * 14}px, ${currentY * 9}px, 0)`
      }
      if (glareRef.current) {
        glareRef.current.style.transform = `rotate(-36deg) translate3d(${currentX * -20}px, ${currentY * -14}px, 0)`
      }

      rafId = requestAnimationFrame(tick)
    }

    section.addEventListener("pointermove", onMove, { passive: true })
    section.addEventListener("pointerleave", onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      section.removeEventListener("pointermove", onMove)
      section.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#07090D] pt-24 pb-0 text-white sm:pt-26"
    >
      {/* Inline keyframes scoped cleanly for the neon trace flow */}
      <style>{`
        @keyframes cnc-trace-flow {
          0% { stroke-dashoffset: 180; opacity: 0; }
          12% { opacity: 1; }
          82% { opacity: 1; }
          100% { stroke-dashoffset: -1020; opacity: 0; }
        }
        @keyframes cnc-bus-flow {
          0% { stroke-dashoffset: 120; opacity: 0; }
          18% { opacity: 1; }
          80% { opacity: 1; }
          100% { stroke-dashoffset: -360; opacity: 0; }
        }
        @keyframes cnc-core-breathe {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.06); }
        }
        @keyframes cnc-orbit-slow {
          0% { transform: translate(-50%, -50%) rotate(0deg) translateX(26vw) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg) translateX(26vw) rotate(-360deg); }
        }
        @keyframes cnc-orbit-reverse {
          0% { transform: translate(-50%, -50%) rotate(180deg) translateX(30vw) rotate(-180deg); }
          100% { transform: translate(-50%, -50%) rotate(-180deg) translateX(30vw) rotate(180deg); }
        }
        .cnc-trace-pulse {
          stroke-dasharray: 84 960;
          animation: cnc-trace-flow var(--dur, 4s) linear var(--delay, 0s) infinite;
        }
        .cnc-bus-pulse {
          stroke-dasharray: 56 320;
          animation: cnc-bus-flow var(--dur, 3.4s) linear var(--delay, 0s) infinite;
        }
        .cnc-core-glow {
          animation: cnc-core-breathe 4.4s ease-in-out infinite;
        }
        .cnc-orbit-blue {
          animation: cnc-orbit-slow 28s linear infinite;
        }
        .cnc-orbit-lime {
          animation: cnc-orbit-reverse 36s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .cnc-trace-pulse,
          .cnc-bus-pulse,
          .cnc-core-glow,
          .cnc-orbit-blue,
          .cnc-orbit-lime {
            animation: none !important;
          }
        }
      `}</style>

      {/* Slow Full-Screen Circular Ambient Lights Flowing Behind Grid */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle circular orbit ring guide */}
        <div className="absolute top-1/2 left-1/2 h-[54vw] max-h-[680px] w-[54vw] max-w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />

        {/* Visible Electric Lime orb */}
        <div
          className="cnc-orbit-blue absolute top-1/2 left-1/2 size-[420px] rounded-full blur-[86px]"
          style={{
            background:
              "radial-gradient(circle, rgba(200,255,61,0.44) 0%, rgba(136,196,24,0.22) 45%, transparent 74%)",
          }}
        />
        {/* Visible Deep Coral orb on reverse orbit */}
        <div
          className="cnc-orbit-lime absolute top-1/2 left-1/2 size-[390px] rounded-full blur-[88px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,94,0.42) 0%, rgba(200,66,55,0.18) 48%, transparent 74%)",
          }}
        />
      </div>

      {/* Subtle Dark Architectural Square Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.036) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.036) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage:
            "radial-gradient(ellipse 84% 76% at 50% 42%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 76% at 50% 42%, #000 40%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Top-Right Volumetric Diagonal Neon Light Beam (Darkened Brand Blue + subtle Lime core) */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full opacity-80 blur-[72px] will-change-transform"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,108,252,0.48) 0%, rgba(13,108,252,0.16) 42%, rgba(154,217,36,0.12) 68%, transparent 100%)",
          transform: "rotate(-36deg)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-12 right-[6%] h-[360px] w-[22px] rotate-[48deg] bg-gradient-to-b from-[#0D6CFC]/80 via-[#4F96FF]/45 to-transparent blur-[10px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-6 right-[2%] h-[300px] w-[6px] rotate-[48deg] bg-gradient-to-b from-[#C8FF3D]/55 via-[#0D6CFC]/40 to-transparent blur-[5px]"
        aria-hidden="true"
      />
      {/* Faint Deep Coral counter-glint far bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-[340px] rounded-full bg-[#B84237]/10 blur-[110px]"
        aria-hidden="true"
      />

      {/* Centered Editorial Copy Stack */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <h1 className="font-heading text-[clamp(2.55rem,5.4vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-white">
          Intelligence at the{" "}
          <span className="bg-gradient-to-r from-[#FFFFFF] via-[#BBD6FF] to-[#C8FF3D] bg-clip-text text-transparent">
            Core
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
          Code N Clicks engineers custom software, applied AI agents, and cloud
          infrastructure — connecting every workflow into one fast, resilient
          system built to scale.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBrief("Custom Software")}
            className="inline-flex items-center justify-center rounded-2xl bg-[#0D6CFC] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_28px_-4px_rgba(13,108,252,0.75)] transition-all hover:bg-[#1B78FF] hover:shadow-[0_0_36px_-2px_rgba(13,108,252,0.9)]"
          >
            Start a Project
          </button>
          <button
            type="button"
            onClick={() => go("#work")}
            className="inline-flex items-center justify-center rounded-2xl border border-white/14 bg-white/[0.03] px-6 py-2.5 text-sm font-normal text-white/85 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.07] hover:text-white"
          >
            View Selected Work
          </button>
        </div>
      </div>

      {/* Connected Neon Circuit Stage */}
      <div className="relative z-10 mx-auto mt-2 w-full max-w-[1260px] flex-1 px-4 sm:mt-3 sm:px-6">
        <div
          ref={stageRef}
          className="relative mx-auto aspect-[16/9] w-full max-w-[1200px] min-h-[290px] will-change-transform sm:aspect-[1200/430]"
        >
          {/* Crisp SVG PCB Trace Network + Flowing Neon Pulses */}
          <svg
            viewBox="0 0 1200 430"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="cncNeonGlow"
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter
                id="cncNeonSoft"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <linearGradient
                id="cncBusFade"
                x1="0"
                y1="194"
                x2="0"
                y2="425"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="70%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            {/* Outer horizontal & angled branch tracks */}
            {CIRCUIT_NODES.map((node) => {
              const isActive = hoveredId === node.id
              return (
                <g key={node.id}>
                  {/* Base dark recessed PCB trace */}
                  <path
                    d={node.tracePath}
                    stroke={isActive ? node.accent : "rgba(255,255,255,0.11)"}
                    strokeWidth={isActive ? "2" : "1.35"}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{
                      opacity: isActive ? 0.65 : 1,
                      transition: "stroke 250ms ease, stroke-width 250ms ease",
                    }}
                  />
                  {/* Soft ambient neon bloom underneath pulse */}
                  <path
                    d={node.tracePath}
                    stroke={node.accent}
                    strokeWidth="6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    filter="url(#cncNeonSoft)"
                    className="cnc-trace-pulse"
                    style={
                      {
                        "--dur": node.glowDur,
                        "--delay": node.glowDelay,
                        opacity: 0.55,
                      } as React.CSSProperties
                    }
                  />
                  {/* Sharp bright flowing neon streak */}
                  <path
                    d={node.tracePath}
                    stroke={node.accent}
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    filter="url(#cncNeonGlow)"
                    className="cnc-trace-pulse"
                    style={
                      {
                        "--dur": node.glowDur,
                        "--delay": node.glowDelay,
                      } as React.CSSProperties
                    }
                  />
                </g>
              )
            })}

            {/* Central Bottom Vertical Pin Bus */}
            {BOTTOM_BUS_TRACES.map((bus, i) => (
              <g key={i}>
                <path
                  d={bus.d}
                  stroke="url(#cncBusFade)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d={bus.d}
                  stroke={bus.accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#cncNeonGlow)"
                  className="cnc-bus-pulse"
                  style={
                    {
                      "--dur": bus.dur,
                      "--delay": bus.delay,
                    } as React.CSSProperties
                  }
                />
              </g>
            ))}

            {/* Metallic chip contact pins around central AI hub */}
            {[114, 138, 162].map((py) => (
              <g key={py}>
                <rect
                  x="534"
                  y={py - 3}
                  width="9"
                  height="6"
                  rx="1.5"
                  fill="#232936"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.7"
                />
                <rect
                  x="657"
                  y={py - 3}
                  width="9"
                  height="6"
                  rx="1.5"
                  fill="#232936"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.7"
                />
              </g>
            ))}
            {[572, 586, 600, 614, 628].map((px) => (
              <rect
                key={px}
                x={px - 3}
                y="190"
                width="6"
                height="9"
                rx="1.5"
                fill="#232936"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="0.7"
              />
            ))}
          </svg>

          {/* Central Dark Sculpted AI Core Hub */}
          <div className="absolute top-[32.1%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            {/* Breathing Deep Brand Glow behind Core */}
            <div
              className="cnc-core-glow pointer-events-none absolute -inset-5 rounded-[36px] blur-2xl"
              style={{
                background: activeNode
                  ? `radial-gradient(circle, ${activeNode.accentDim} 0%, transparent 72%)`
                  : "radial-gradient(circle, rgba(13,108,252,0.52) 0%, rgba(154,217,36,0.14) 55%, transparent 76%)",
                transition: "background 300ms ease",
              }}
              aria-hidden="true"
            />
            <div
              className="relative flex size-[84px] items-center justify-center rounded-[22px] border border-white/14 sm:size-[116px] sm:rounded-[26px]"
              style={{
                background:
                  "linear-gradient(145deg, #1A1F2B 0%, #0F1219 55%, #0A0C11 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -10px 24px rgba(0,0,0,0.6), 0 22px 54px -10px rgba(0,0,0,0.9)",
              }}
            >
              <span className="bg-gradient-to-b from-white to-white/55 bg-clip-text font-heading text-3xl font-medium tracking-[-0.03em] text-transparent sm:text-5xl">
                AI
              </span>
            </div>
          </div>

          {/* 6 Interactive Connected Node Squares (3 Left + 3 Right) */}
          {CIRCUIT_NODES.map((node) => {
            const Icon = node.icon
            const isHovered = hoveredId === node.id
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => go("#capabilities")}
                aria-label={`${node.label}: ${node.sub}`}
                className={cn(
                  "group absolute z-20 flex items-center justify-center rounded-[18px] border transition-all duration-300 sm:rounded-[22px]",
                  node.posClass,
                  node.sizeClass,
                  isHovered
                    ? "scale-105 opacity-100"
                    : "border-white/10 hover:opacity-100"
                )}
                style={{
                  background:
                    "linear-gradient(145deg, #181C26 0%, #0E1117 65%, #0A0C10 100%)",
                  borderColor: isHovered
                    ? `${node.accent}99`
                    : "rgba(255,255,255,0.1)",
                  boxShadow: isHovered
                    ? `0 0 28px -4px ${node.accentDim}, inset 0 1px 0 rgba(255,255,255,0.18)`
                    : "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 36px -12px rgba(0,0,0,0.85)",
                }}
              >
                <Icon
                  className={cn(
                    "size-5 transition-colors duration-300 sm:size-7",
                    isHovered ? "text-white" : "text-white/60"
                  )}
                />

                {/* Quiet Label Tooltip on Hover */}
                <span
                  className={cn(
                    "pointer-events-none absolute -bottom-11 left-1/2 hidden -translate-x-1/2 flex-col items-center rounded-lg border border-white/12 bg-[#0F1218]/95 px-2.5 py-1 whitespace-nowrap backdrop-blur-md transition-all duration-200 sm:flex",
                    isHovered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0"
                  )}
                >
                  <span className="text-[11px] font-medium text-white">
                    {node.label}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Bottom subtle active-node caption strip (zero clutter) */}
        <div className="relative z-20 flex h-12 items-center justify-center border-t border-white/[0.06] text-xs text-white/45">
          {activeNode ? (
            <span className="inline-flex items-center gap-2 text-white/80">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: activeNode.accent }}
              />
              <span className="font-medium text-white">{activeNode.label}</span>
              <span className="text-white/35">·</span>
              <span>{activeNode.sub}</span>
            </span>
          ) : (
            <span>Hover any node to inspect the Code N Clicks stack</span>
          )}
        </div>
      </div>
    </section>
  )
}
