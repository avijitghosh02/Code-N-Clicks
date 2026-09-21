import { XCircle, CheckCircle2 } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasProblemsSolutions() {
  const points = [
    {
      problem: "New customers still need manual setup.",
      solution: "We build onboarding, organization creation, roles and configuration flows that reduce unnecessary manual work."
    },
    {
      problem: "Billing has become difficult to manage.",
      solution: "We connect subscription and payment workflows so plans, renewals, upgrades and payment events are handled inside the product."
    },
    {
      problem: "Your MVP was never designed for multiple customers.",
      solution: "We review the tenancy, data model and authorization approach and create a practical path toward multi-tenant architecture."
    },
    {
      problem: "Your product slows down as usage increases.",
      solution: "We investigate database queries, API performance, application bottlenecks and infrastructure before recommending the right scaling approach."
    },
    {
      problem: "Enterprise customers are asking difficult security questions.",
      solution: "We strengthen authentication, authorization, tenant isolation, auditability and security controls around the actual requirements of the product."
    }
  ];

  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-coral text-sm font-mono font-bold tracking-wider uppercase">
            THE REALITY OF SAAS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            When Your SaaS Starts Growing, Small Technical Problems Become Business Problems
          </h2>
        </div>

        <div className="max-w-5xl mx-auto space-y-4">
          {points.map((point, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-brand-mist border-2 border-brand-border rounded-2xl p-6 flex gap-4 items-start">
                <XCircle className="w-6 h-6 text-brand-coral shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold text-brand-coral uppercase tracking-wider mb-2">The Friction</h4>
                  <p className="text-brand-graphite/80 font-sans text-sm leading-relaxed">{point.problem}</p>
                </div>
              </div>
              
              <div className="bg-brand-graphite border-2 border-brand-graphite rounded-2xl p-6 flex gap-4 items-start shadow-flat">
                <CheckCircle2 className="w-6 h-6 text-brand-lime shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold text-brand-lime uppercase tracking-wider mb-2">The Solution</h4>
                  <p className="text-white/80 font-sans text-sm leading-relaxed">{point.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
