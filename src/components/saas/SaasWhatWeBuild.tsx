import { Building2, Rocket, Box, Sparkles, Wrench, ArrowRight, Activity } from "lucide-react";
import Section from "@/components/shared/Section";
import Link from "next/link";

export default function SaasWhatWeBuild() {
  return (
    <Section className="bg-brand-mist border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-brand-coral text-sm font-mono font-bold tracking-wider uppercase">
            WHAT WE BUILD
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-graphite leading-tight">
            SaaS Products Built Around How Your Business Actually Works
          </h2>
          <p className="text-lg text-brand-graphite/70 font-sans leading-relaxed">
            There is no single "SaaS template" that works for every product. A workflow platform, an analytics product and a vertical SaaS application have very different requirements. We build around the product you are actually trying to sell.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 01: B2B SaaS */}
          <div className="lg:col-span-2 group relative bg-white border-2 border-brand-graphite rounded-3xl p-8 overflow-hidden shadow-premium hover:shadow-flat transition-shadow duration-300 min-h-[280px] flex flex-col justify-between">
            <div className="relative z-10 max-w-md space-y-4">
              <div className="w-12 h-12 bg-brand-blue/10 border border-brand-blue/20 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-graphite">B2B SaaS Platforms</h3>
              <p className="text-brand-graphite/70 font-sans leading-relaxed text-sm">
                Software for businesses with organizations, teams, roles, permissions, dashboards, workflows, integrations and account-level administration.
              </p>
            </div>
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-brand-blue/10 to-transparent pointer-events-none"></div>
          </div>

          {/* Card 02: SaaS MVPs */}
          <div className="group bg-brand-graphite border-2 border-brand-graphite rounded-3xl p-8 overflow-hidden flex flex-col relative shadow-flat transition-transform duration-300 min-h-[280px]">
            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
                <Rocket className="w-6 h-6 text-brand-lime" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">SaaS MVPs</h3>
              <p className="text-white/70 font-sans leading-relaxed text-sm">
                A focused first version built around the core problem your product needs to solve — without spending months building features nobody has validated yet.
              </p>
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none"></div>
          </div>

          {/* Card 03: Vertical SaaS */}
          <div className="group bg-white border-2 border-brand-graphite rounded-3xl p-8 flex flex-col shadow-premium hover:shadow-flat transition-shadow duration-300 min-h-[280px]">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-brand-coral/10 border border-brand-coral/20 rounded-xl flex items-center justify-center">
                <Box className="w-6 h-6 text-brand-coral" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-graphite">Vertical SaaS</h3>
              <p className="text-brand-graphite/70 font-sans leading-relaxed text-sm">
                Industry-specific SaaS products for workflows that generic software cannot handle well, including hospitality, healthcare, education, real estate and other specialized domains.
              </p>
            </div>
          </div>
          
          {/* Card 04: AI-Powered SaaS */}
          <div className="group bg-brand-mist border-2 border-brand-graphite rounded-3xl p-8 flex flex-col shadow-premium hover:shadow-flat transition-shadow duration-300 min-h-[280px]">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-indigo-500" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-graphite">AI-Powered SaaS</h3>
              <p className="text-brand-graphite/70 font-sans leading-relaxed text-sm">
                AI assistants, intelligent search, document processing, recommendations and workflow automation integrated where they create a real product advantage.
              </p>
            </div>
          </div>
          
          {/* Card 05: Internal Tool to SaaS */}
          <div className="group bg-white border-2 border-brand-graphite rounded-3xl p-8 flex flex-col shadow-premium hover:shadow-flat transition-shadow duration-300 min-h-[280px]">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-brand-lime/20 border border-brand-lime/40 rounded-xl flex items-center justify-center">
                <Wrench className="w-6 h-6 text-brand-graphite" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-graphite">Internal Tool to SaaS</h3>
              <p className="text-brand-graphite/70 font-sans leading-relaxed text-sm">
                Turn a useful internal application into a product you can offer to multiple customers with tenant management, onboarding, billing and customer-facing administration.
              </p>
            </div>
          </div>

          {/* Card 06: SaaS Modernization */}
          <div className="lg:col-span-3 group bg-brand-blue border-2 border-brand-graphite rounded-3xl p-8 overflow-hidden relative shadow-premium hover:shadow-flat-blue transition-shadow duration-300 flex flex-col justify-between min-h-[200px]">
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">SaaS Modernization</h3>
              <p className="text-white/80 font-sans leading-relaxed text-sm">
                Modernize an existing SaaS product, improve its architecture, migrate legacy systems and remove the technical bottlenecks slowing your product down.
              </p>
            </div>
            {/* Decorative Graphic */}
            <div className="absolute right-0 bottom-0 w-1/3 h-full opacity-20 pointer-events-none hidden md:block">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-white object-cover" preserveAspectRatio="none">
                <polygon points="0,100 100,0 100,100" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}
