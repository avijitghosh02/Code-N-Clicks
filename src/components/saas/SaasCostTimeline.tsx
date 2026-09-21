import { Check, ArrowRight } from "lucide-react";
import Section from "@/components/shared/Section";
import Link from "next/link";

export default function SaasCostTimeline() {
  const tiers = [
    {
      name: "MVP",
      desc: "Get to market quickly and validate your core SaaS idea.",
      features: [
        "Focused product scope",
        "Core workflow",
        "Authentication",
        "Essential integrations",
        "Initial SaaS architecture"
      ]
    },
    {
      name: "Growth Product",
      desc: "For products gaining traction and needing advanced capabilities.",
      popular: true,
      features: [
        "More workflows",
        "Advanced dashboards",
        "Multiple integrations",
        "Billing complexity",
        "Scalable infrastructure"
      ]
    },
    {
      name: "Enterprise",
      desc: "Large-scale systems with complex security and architecture.",
      features: [
        "Complex architecture",
        "Enterprise identity",
        "Advanced security requirements",
        "High availability",
        "Large-scale integrations",
        "Modernization or migration"
      ]
    }
  ];

  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
            SAAS DEVELOPMENT COST
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            How Much Does SaaS Development Cost?
          </h2>
          <p className="text-brand-graphite/70 font-sans leading-relaxed text-lg max-w-2xl mx-auto">
            There is no useful single price for “a SaaS product.” A focused MVP and a multi-tenant enterprise platform can have completely different requirements.
          </p>
          <div className="pt-4 text-left md:text-center">
            <p className="text-sm font-bold text-brand-graphite mb-2">The biggest cost drivers are usually:</p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-mono text-brand-graphite/70">
              <span>• Number and complexity of workflows</span>
              <span>• User roles and permissions</span>
              <span>• Multi-tenant architecture</span>
              <span>• Subscription and billing logic</span>
              <span>• Third-party integrations</span>
              <span>• Admin and analytics requirements</span>
              <span>• Security requirements</span>
              <span>• Cloud and infrastructure needs</span>
              <span>• AI or automation features</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <div 
              key={idx} 
              className={`relative bg-white border-2 rounded-3xl p-8 flex flex-col h-full transition-all duration-300 ${
                tier.popular 
                  ? "border-brand-graphite shadow-premium scale-100 md:scale-105 z-10" 
                  : "border-brand-border hover:border-brand-graphite hover:shadow-flat"
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-lime text-brand-graphite font-bold font-mono text-xs px-4 py-1.5 rounded-full border-2 border-brand-graphite whitespace-nowrap">
                  COMMON STARTING POINT
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-heading font-bold text-brand-graphite mb-2">{tier.name}</h3>
                <p className="text-sm font-sans text-brand-graphite/70 leading-relaxed">{tier.desc}</p>
              </div>

              <div className="mb-8 flex-grow">
                <div className="h-px w-full bg-brand-border mb-6"></div>
                <ul className="space-y-3">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-0.5">
                        <Check className="w-4 h-4 text-brand-blue" />
                      </div>
                      <span className="text-sm font-sans text-brand-graphite font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-graphite text-white font-extrabold rounded-full hover:bg-brand-graphite/90 transition-all text-sm shadow-premium hover:-translate-y-1"
          >
            Get a SaaS Project Estimate <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
