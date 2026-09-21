"use client";

import { useState } from "react";
import { Monitor, Server, Database, Cloud, CreditCard, Link2 } from "lucide-react";
import Section from "@/components/shared/Section";

const techLayers = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Monitor,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["React", "Angular", "Next.js", "TypeScript"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    icon: Database,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    id: "cloud",
    title: "Cloud",
    icon: Cloud,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["AWS", "Vercel", "Cloud Infrastructure"],
  },
  {
    id: "payments",
    title: "Payments",
    icon: CreditCard,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["Razorpay", "Stripe"],
  },
  {
    id: "integrations",
    title: "Integrations",
    icon: Link2,
    desc: "We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.",
    techs: ["REST APIs", "Webhooks", "OAuth"],
  },
];

export default function SaasTechStack() {
  const [activeLayer, setActiveLayer] = useState(techLayers[0].id);

  const activeData = techLayers.find(l => l.id === activeLayer) || techLayers[0];
  const ActiveIcon = activeData.icon;

  return (
    <Section className="bg-brand-mist border-b-2 border-brand-graphite relative overflow-hidden py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">TECHNOLOGY</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-graphite leading-none">
            A Modern SaaS Technology Stack, Chosen for the Product
          </h2>
          <p className="text-brand-graphite/70 text-sm leading-relaxed">
            We do not believe every SaaS product needs the same stack. Technology choices should follow the product's complexity, team, integrations, performance requirements and long-term roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto items-center">
          {/* Stack Visualization (Left) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-2">
            {techLayers.map((layer, idx) => {
              const Icon = layer.icon;
              const isActive = activeLayer === layer.id;
              return (
                <div key={layer.id} className="w-full flex flex-col items-center">
                  <button
                    onClick={() => setActiveLayer(layer.id)}
                    className={`w-full max-w-sm px-6 py-4 rounded-[20px] flex items-center justify-center gap-3 transition-all border-4 relative ${
                      isActive 
                        ? "bg-brand-graphite border-brand-graphite text-white shadow-premium z-10 scale-105" 
                        : "bg-white border-brand-graphite/20 text-brand-graphite/60 hover:bg-brand-blue/5 hover:border-brand-graphite hover:text-brand-graphite"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-heading font-bold text-lg">{layer.title.split(" ")[0]}</span>
                    {isActive && (
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden lg:block">
                        <div className="w-4 h-4 bg-brand-graphite rotate-45 transform origin-center"></div>
                      </div>
                    )}
                  </button>
                  {idx < techLayers.length - 1 && (
                    <div className="w-1 h-4 bg-brand-graphite/20 my-1 rounded-full"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Detail Panel (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-white border-4 border-brand-graphite rounded-[32px] p-8 lg:p-12 shadow-flat relative min-h-[350px] flex flex-col justify-center">
              <div key={activeLayer} className="animate-in fade-in slide-in-from-right-8 duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-brand-mist border-2 border-brand-graphite flex items-center justify-center text-brand-blue shadow-sm">
                    <ActiveIcon className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-blue uppercase tracking-wider">Technology Layer</span>
                    <h3 className="text-2xl lg:text-3xl font-extrabold text-brand-graphite mt-1">
                      {activeData.title}
                    </h3>
                  </div>
                </div>
                
                <p className="text-brand-graphite/80 text-lg leading-relaxed mb-8">
                  {activeData.desc}
                </p>

                <h4 className="text-sm font-heading font-bold text-brand-graphite mb-4 uppercase tracking-wider border-b-2 border-brand-graphite/10 pb-2">
                  Technologies We Use
                </h4>
                <div className="flex flex-wrap gap-3">
                  {activeData.techs.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-4 py-2 bg-brand-mist border-2 border-brand-graphite rounded-xl text-sm font-mono font-bold text-brand-graphite shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
