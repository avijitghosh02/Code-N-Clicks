import { CheckCircle, AlertTriangle } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasChoosingGuide() {
  const points = [
    {
      title: "Ask How They Handle Multi-Tenancy",
      desc: "They should be able to explain how customer data, users, organizations and permissions will be isolated.",
    },
    {
      title: "Discuss Billing Early",
      desc: "Subscription plans, trials, upgrades, cancellations and usage-based billing can affect both product architecture and database design.",
    },
    {
      title: "Understand Source-Code Ownership",
      desc: "Know who owns the code, repository, infrastructure accounts, documentation and deployment configuration after delivery.",
    },
    {
      title: "Ask What Happens After Launch",
      desc: "A SaaS product changes after customers start using it. Understand how the team handles bugs, improvements, scaling and new releases.",
    },
    {
      title: "Review Their Product Thinking",
      desc: "The right team should ask about customers, workflows and business rules — not only which framework you want them to use.",
    }
  ];

  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-coral/10 text-brand-coral rounded-full text-xs font-mono font-bold tracking-wider uppercase border border-brand-coral/20">
              <AlertTriangle className="w-4 h-4" /> BEFORE YOU HIRE
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
              What Should You Look for in a SaaS Development Company?
            </h2>
            <p className="text-brand-graphite/70 font-sans leading-relaxed">
              A polished portfolio is useful, but it does not tell you how a team will handle the difficult parts of your SaaS.
            </p>
          </div>

          <div className="bg-brand-mist border-2 border-brand-graphite rounded-[32px] p-8 md:p-12 shadow-premium">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {points.map((point, idx) => (
                <div key={idx} className={`flex gap-4 ${idx === points.length - 1 && points.length % 2 !== 0 ? "md:col-span-2" : ""}`}>
                  <div className="w-8 h-8 rounded-full bg-brand-lime flex items-center justify-center shrink-0 border border-brand-graphite mt-1">
                    <CheckCircle className="w-5 h-5 text-brand-graphite" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-brand-graphite mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm font-sans text-brand-graphite/70 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
