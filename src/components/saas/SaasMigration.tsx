import { ArrowRight, Code2, Database, Cloud, Activity, MonitorSmartphone } from "lucide-react";
import Section from "@/components/shared/Section";
import Link from "next/link";

export default function SaasMigration() {
  const capabilities = [
    {
      icon: MonitorSmartphone,
      title: "Legacy Frontend Modernization",
      desc: "Replace outdated interfaces with a modern frontend while preserving the business logic that still works."
    },
    {
      icon: Code2,
      title: "Backend & API Modernization",
      desc: "Introduce cleaner APIs and service boundaries where the existing backend has become difficult to maintain."
    },
    {
      icon: Database,
      title: "Database Migration",
      desc: "Move or restructure data carefully with validation and migration planning."
    },
    {
      icon: Cloud,
      title: "Cloud Migration",
      desc: "Move legacy infrastructure toward modern cloud deployment, monitoring and release workflows."
    },
    {
      icon: Activity,
      title: "Performance Modernization",
      desc: "Find slow queries, API bottlenecks and infrastructure issues that affect real customer usage."
    }
  ];

  return (
    <Section className="bg-brand-graphite text-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-brand-lime text-sm font-mono font-bold tracking-wider uppercase">
            SAAS MODERNIZATION
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Modernize an Existing SaaS Product Without Starting From Zero
          </h2>
          <p className="text-white/70 font-sans leading-relaxed text-lg max-w-2xl mx-auto">
            A growing product does not always need a complete rewrite. Sometimes the better path is to identify what is holding the product back, improve the architecture around it and migrate in controlled stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {capabilities.map((cap, idx) => (
            <div 
              key={idx} 
              className={`bg-[#1e1e1e] border-2 border-[#2d2d2d] rounded-2xl p-6 shadow-flat transition-transform hover:-translate-y-1 ${
                idx === capabilities.length - 1 && capabilities.length % 3 === 2 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""
              }`}
            >
              <div className="w-12 h-12 bg-brand-lime/10 border border-brand-lime/20 rounded-xl flex items-center justify-center mb-4">
                <cap.icon className="w-6 h-6 text-brand-lime" />
              </div>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{cap.title}</h3>
              <p className="text-sm font-sans text-white/70 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <p className="text-lg font-sans text-white/90 font-medium mb-6">
            The goal is not to rewrite everything because the technology is old. The goal is to make the product easier to operate, improve and scale.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-lime text-brand-graphite font-extrabold rounded-full hover:bg-brand-lime/90 transition-all text-sm shadow-flat-lime"
          >
            Discuss Your SaaS Modernization <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
