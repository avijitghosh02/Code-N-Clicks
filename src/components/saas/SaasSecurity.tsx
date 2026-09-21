import { Shield, Key, Lock, Activity, Server, FileCode2 } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasSecurity() {
  const features = [
    {
      icon: Key,
      title: "Authentication & Authorization",
      desc: "Secure authentication, session handling, role-based access and permission checks."
    },
    {
      icon: Lock,
      title: "Tenant Data Protection",
      desc: "Application and database controls designed to prevent one customer's data from being exposed to another customer."
    },
    {
      icon: FileCode2,
      title: "API Security",
      desc: "Validation, authorization, secure tokens, rate limiting and protected endpoints where required."
    },
    {
      icon: Activity,
      title: "Monitoring & Observability",
      desc: "Application logs, infrastructure monitoring and performance visibility to help identify problems before they become recurring customer issues."
    }
  ];

  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="text-brand-coral text-sm font-mono font-bold tracking-wider uppercase">
              SECURITY & PERFORMANCE
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-graphite leading-none">
              Security and Performance Should Be Part of the Architecture
            </h2>
            <div className="text-brand-graphite/70 font-sans leading-relaxed text-lg space-y-4">
              <p>
                Security is not a badge added to a SaaS product at the end of development. The same applies to performance.
              </p>
              <p>
                We design the product with sensible controls for authentication, authorization, tenant isolation, API protection, logging and infrastructure monitoring from the beginning.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {features.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-mist border border-brand-border rounded-lg flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-coral" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-graphite mb-1">{item.title}</h3>
                    <p className="text-xs text-brand-graphite/70 leading-relaxed font-sans">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="w-full bg-brand-graphite rounded-[32px] p-6 shadow-premium border-2 border-brand-graphite relative overflow-hidden">
              {/* Fake Security Dashboard */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-brand-lime" />
                  <span className="text-white font-heading font-bold">Security Posture</span>
                </div>
                <div className="px-3 py-1 bg-brand-lime/20 text-brand-lime rounded text-xs font-mono font-bold">
                  PASSING
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { label: "Tenant Data Isolation", status: "Active", color: "bg-brand-lime" },
                  { label: "Role-Based Access (RBAC)", status: "Strict", color: "bg-brand-blue" },
                  { label: "API Rate Limiting", status: "Enforced", color: "bg-brand-lime" },
                  { label: "Infrastructure Monitoring", status: "Online", color: "bg-brand-coral" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <span className="text-sm font-mono text-white/70">{stat.label}</span>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${stat.color}`}></div>
                      <span className="text-xs font-bold text-white">{stat.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Animated scanning line */}
              <div className="absolute left-0 w-full h-1 bg-brand-lime/50 blur-sm shadow-[0_0_15px_rgba(200,255,61,0.5)] animate-[slide-up_3s_ease-in-out_infinite_alternate]"></div>
            </div>
          </div>
          
        </div>
      </div>
    </Section>
  );
}
