import { Search, Database, LayoutTemplate, Braces, ShieldCheck, Rocket } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery & Product Definition",
    description: "We understand the users, workflows, business model, integrations and MVP requirements before turning them into technical tasks.",
    icon: Search,
  },
  {
    number: "02",
    title: "Architecture & Planning",
    description: "We define the tenancy model, data structure, authentication, permissions, APIs, billing requirements and infrastructure approach.",
    icon: Database,
  },
  {
    number: "03",
    title: "UX & Product Design",
    description: "We design the customer experience, dashboards, onboarding flows and administrative interfaces around the actual product workflow.",
    icon: LayoutTemplate,
  },
  {
    number: "04",
    title: "Agile Development",
    description: "The product is developed in focused iterations so you can review real progress instead of waiting for one large delivery at the end.",
    icon: Braces,
  },
  {
    number: "05",
    title: "Testing & Security",
    description: "We test critical workflows, permissions, APIs, tenant isolation, responsive behaviour and important failure scenarios.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Launch & Continuous Improvement",
    description: "After deployment, we use real usage and feedback to guide improvements, new features and performance work.",
    icon: Rocket,
  },
];

export default function SaasProcessTimeline() {
  return (
    <section className="py-20 lg:py-28 bg-[#0B0F19] text-white border-b-2 border-brand-graphite relative overflow-hidden">
      {/* Subtle Grid and Line */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-brand-lime text-sm font-mono font-bold tracking-wider uppercase">
            OUR PROCESS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            A SaaS Development Process With No Black Box
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed font-sans">
            You should not have to wait until the final week to discover what your product looks like.
          </p>
        </div>

        {/* Desktop Grid / Mobile Vertical Timeline */}
        <div className="hidden lg:grid grid-cols-3 gap-6 relative">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 flex flex-col justify-between bg-slate-900/90 border border-slate-800 rounded-3xl p-6 hover:border-brand-lime/60 transition-all duration-300 min-h-[280px] group"
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-lime/10 border border-brand-lime/30 flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-graphite transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-lime tracking-widest block mb-1">
                      PHASE {step.number}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Sequence */}
        <div className="lg:hidden space-y-6 relative border-l-2 border-brand-lime/40 ml-4 pl-6">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative space-y-4"
              >
                <div className="absolute -left-[37px] top-6 w-5 h-5 rounded-full bg-brand-lime border-4 border-[#0B0F19]" />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center text-brand-lime">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-lime">
                      PHASE {step.number}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-white">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
