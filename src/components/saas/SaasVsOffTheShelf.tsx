"use client";

import { useState } from "react";
import { Check, X, SlidersHorizontal } from "lucide-react";
import Section from "@/components/shared/Section";

const comparisonData = [
  {
    category: "Workflow",
    custom: { text: "Built around your processes and business rules.", positive: true },
    offShelf: { text: "You adapt your processes to the product.", positive: false }
  },
  {
    category: "Features",
    custom: { text: "Functionality can be designed around the actual product requirements.", positive: true },
    offShelf: { text: "Features are determined by the vendor's roadmap.", positive: false }
  },
  {
    category: "Integrations",
    custom: { text: "APIs and integrations can be planned around your existing systems.", positive: true },
    offShelf: { text: "Integration options depend on what the vendor exposes.", positive: false }
  },
  {
    category: "Data",
    custom: { text: "Data model and access rules are designed around your application.", positive: true },
    offShelf: { text: "Data structure and access depend on the platform.", positive: false }
  },
  {
    category: "Ownership",
    custom: { text: "Source code and infrastructure ownership can be defined contractually.", positive: true },
    offShelf: { text: "Product access depends on the vendor and subscription.", positive: false }
  },
  {
    category: "Long-Term Cost",
    custom: { text: "Higher initial engineering investment with costs based on your infrastructure and development needs.", positive: true },
    offShelf: { text: "Lower initial setup is common, but recurring subscription and usage costs continue.", positive: false }
  }
];

export default function SaasVsOffTheShelf() {
  const [activeTab, setActiveTab] = useState<"custom" | "offshelf">("custom");

  return (
    <Section className="bg-white border-b-2 border-brand-graphite">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-brand-blue text-xl font-mono font-bold tracking-wider uppercase">MAKE THE RIGHT PRODUCT DECISION</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-graphite leading-none">
            Custom SaaS Development <br /> vs <br /> Off-the-Shelf Software
          </h2>
          <p className="text-brand-graphite/70 leading-relaxed pt-2">
            Custom software is not automatically the right answer for every business. The question is whether the software you need fits your workflow closely enough to justify building and owning it.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Mobile/Tablet Toggle View */}
          <div className="lg:hidden mb-8">
            <div className="flex p-1 bg-brand-mist border-2 border-brand-graphite rounded-full mb-6">
              <button
                onClick={() => setActiveTab("custom")}
                className={`flex-1 py-3 text-sm font-bold rounded-full transition-all ${
                  activeTab === "custom"
                    ? "bg-brand-blue text-white shadow-flat"
                    : "text-brand-graphite/70 hover:text-brand-graphite"
                }`}
              >
                Custom SaaS
              </button>
              <button
                onClick={() => setActiveTab("offshelf")}
                className={`flex-1 py-3 text-sm font-bold rounded-full transition-all ${
                  activeTab === "offshelf"
                    ? "bg-brand-graphite text-white shadow-flat"
                    : "text-brand-graphite/70 hover:text-brand-graphite"
                }`}
              >
                Off-the-Shelf
              </button>
            </div>

            <div className="space-y-4">
              {comparisonData.map((item, idx) => {
                const data = activeTab === "custom" ? item.custom : item.offShelf;
                return (
                  <div key={idx} className="bg-white border-2 border-brand-graphite rounded-2xl p-5 shadow-sm">
                    <h4 className="text-xs font-mono font-bold text-brand-graphite/60 uppercase tracking-wider mb-2">
                      {item.category}
                    </h4>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {data.positive ? (
                          <Check className="w-5 h-5 text-brand-lime" />
                        ) : (
                          <X className="w-5 h-5 text-brand-coral" />
                        )}
                      </div>
                      <p className="text-sm font-semibold text-brand-graphite">{data.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Matrix View */}
          <div className="hidden lg:block overflow-hidden border-2 border-brand-graphite rounded-[32px] shadow-premium">
            <div className="grid grid-cols-3 bg-brand-mist border-b-2 border-brand-graphite">
              <div className="p-6 flex items-center gap-2 text-sm font-mono font-bold text-brand-graphite uppercase tracking-wider">
                <SlidersHorizontal className="w-5 h-5" /> Evaluation Criteria
              </div>
              <div className="p-6 bg-brand-blue text-white border-l-2 border-brand-graphite flex items-center justify-center text-xl font-extrabold">
                Custom SaaS
              </div>
              <div className="p-6 bg-brand-graphite text-white border-l-2 border-brand-graphite flex items-center justify-center text-xl font-extrabold">
                Off-the-Shelf Software
              </div>
            </div>

            <div className="bg-white">
              {comparisonData.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`grid grid-cols-3 hover:bg-brand-mist/50 transition-colors ${
                    idx !== comparisonData.length - 1 ? "border-b-2 border-brand-graphite/20" : ""
                  }`}
                >
                  <div className="p-6 font-bold text-brand-graphite flex items-center">
                    {item.category}
                  </div>
                  
                  <div className="p-6 border-l-2 border-brand-graphite/20 flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-lime/20 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-green-700" />
                    </div>
                    <span className="text-sm text-brand-graphite/80 leading-relaxed font-sans">
                      {item.custom.text}
                    </span>
                  </div>
                  
                  <div className="p-6 border-l-2 border-brand-graphite/20 flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-coral/10 flex items-center justify-center mt-0.5">
                      <X className="w-4 h-4 text-brand-coral" />
                    </div>
                    <span className="text-sm text-brand-graphite/80 leading-relaxed font-sans">
                      {item.offShelf.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-brand-mist border-t-2 border-brand-graphite p-4 text-center text-sm font-sans text-brand-graphite/70 font-semibold">
              The right choice depends on your workflow, budget, growth plans and how much control your business needs.
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
