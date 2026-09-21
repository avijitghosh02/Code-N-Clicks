import Section from "@/components/shared/Section";
import { ArrowDown, Users, Key, Building2, Server, Database, CreditCard, Cloud } from "lucide-react";

export default function SaasArchitectureDiagram() {
  const features = [
    {
      title: "Tenant Isolation",
      desc: "Keep customer data logically separated while sharing application infrastructure where it makes sense for the product."
    },
    {
      title: "Organizations & Teams",
      desc: "Support workspaces, teams, invitations, roles and account-level configuration."
    },
    {
      title: "RBAC & Permissions",
      desc: "Give users access to the parts of the product they actually need, from basic team roles to more granular permissions."
    },
    {
      title: "API-First Foundations",
      desc: "Build structured APIs that can support your web application, mobile products, integrations and future partners."
    },
    {
      title: "Scalable Data Architecture",
      desc: "Choose database and application patterns based on expected users, data volume, reporting requirements and future growth."
    }
  ];

  const flow = [
    { label: "Users", icon: Users },
    { label: "Authentication", icon: Key },
    { label: "Tenant / Organization", icon: Building2 },
    { label: "Application & API", icon: Server },
    { label: "Database", icon: Database },
    { label: "Billing & Integrations", icon: CreditCard },
    { label: "Cloud Infrastructure", icon: Cloud },
  ];

  return (
    <Section className="bg-brand-mist border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-coral text-sm font-mono font-bold tracking-wider uppercase">
            SAAS ARCHITECTURE
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            Multi-Tenant SaaS Architecture Designed Around Your Customers
          </h2>
          <p className="text-brand-graphite/70 font-sans leading-relaxed">
            When ten customers use your SaaS, the architecture decisions are easy to overlook. When that becomes one hundred or ten thousand, they become business-critical. We design tenant-aware applications where customer data, users, permissions and configuration are handled deliberately from the beginning.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-20">
          <div className="bg-brand-graphite border-2 border-brand-graphite rounded-[32px] p-8 shadow-premium relative overflow-hidden flex flex-col items-center">
            {/* Decorative background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50 pointer-events-none"></div>
            
            <div className="relative z-10 w-full max-w-md flex flex-col items-center">
              {flow.map((step, idx) => (
                <div key={idx} className="w-full flex flex-col items-center">
                  <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-center gap-3 backdrop-blur-sm">
                    <step.icon className="w-5 h-5 text-brand-lime" />
                    <span className="text-white font-mono text-sm tracking-wider uppercase">{step.label}</span>
                  </div>
                  {idx < flow.length - 1 && (
                    <div className="my-2 text-white/30">
                      <ArrowDown className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white border-2 border-brand-graphite rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-brand-graphite text-lg mb-2">{feature.title}</h3>
              <p className="text-sm font-sans text-brand-graphite/70 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
