"use client";

import { useState } from "react";
import { 
  Lightbulb, 
  Code2, 
  Users, 
  Rocket, 
  CreditCard, 
  Link2, 
  LayoutDashboard, 
  Cloud 
} from "lucide-react";
import Section from "@/components/shared/Section";

const tabs = [
  {
    id: "discovery",
    title: "SaaS Product Discovery",
    icon: Lightbulb,
    content: "Turn an idea or business workflow into clear product requirements, user journeys, MVP scope and technical priorities."
  },
  {
    id: "custom",
    title: "Custom SaaS Development",
    icon: Code2,
    content: "Build the frontend, backend, database and APIs around your product instead of forcing your workflow into an existing software template."
  },
  {
    id: "multi-tenant",
    title: "Multi-Tenant SaaS Development",
    icon: Users,
    content: "Design tenant management, customer data isolation, organizations, teams and permissions around the way your customers will use the platform."
  },
  {
    id: "mvp",
    title: "SaaS MVP Development",
    icon: Rocket,
    content: "Launch a focused version of the product with the essential workflow, authentication, core integrations and a foundation for future releases."
  },
  {
    id: "billing",
    title: "Subscription & Billing",
    icon: CreditCard,
    content: "Implement plans, trials, recurring payments, upgrades, cancellations, invoices and usage-based billing using the payment infrastructure your product needs."
  },
  {
    id: "api",
    title: "API & Integration Development",
    icon: Link2,
    content: "Connect your SaaS product with CRMs, ERPs, payment systems, communication tools and other third-party services through APIs and webhooks."
  },
  {
    id: "admin",
    title: "SaaS Dashboard & Admin",
    icon: LayoutDashboard,
    content: "Give your customers and internal team the dashboards they need to manage accounts, users, subscriptions, usage, settings and product activity."
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: Cloud,
    content: "Deploy and maintain the infrastructure required to run your SaaS product reliably, with environments, CI/CD, monitoring, backups and performance optimization."
  }
];

export default function SaasServicesTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
            SAAS DEVELOPMENT SERVICES
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            Everything You Need to Build and Run a SaaS Product
          </h2>
          <p className="text-brand-graphite/70 font-sans leading-relaxed">
            We can work across the product lifecycle instead of handing you a frontend and leaving the difficult SaaS pieces for later.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Tab Navigation */}
          <div className="lg:col-span-5 flex flex-col gap-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-300 shrink-0 ${
                    isActive 
                      ? "bg-brand-mist border-brand-blue shadow-flat-blue" 
                      : "bg-white border-brand-border hover:border-brand-graphite/30 hover:bg-brand-mist/50"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                    isActive ? "bg-white border-brand-blue" : "bg-brand-mist border-brand-border"
                  }`}>
                    <tab.icon className={`w-5 h-5 ${isActive ? "text-brand-blue" : "text-brand-graphite/50"}`} />
                  </div>
                  <div>
                    <h3 className={`font-heading font-bold ${isActive ? "text-brand-graphite text-base" : "text-brand-graphite/70 text-sm"}`}>
                      {tab.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-7 bg-brand-graphite text-white rounded-[32px] p-8 md:p-12 shadow-flat min-h-[400px] flex flex-col justify-center relative overflow-hidden sticky top-24">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

            {tabs.map((tab) => {
              if (activeTab !== tab.id) return null;
              return (
                <div key={tab.id} className="relative z-10 animate-fade-in space-y-6">
                  <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mb-4">
                    <tab.icon className="w-7 h-7 text-brand-lime" />
                  </div>
                  
                  <h3 className="text-3xl font-heading font-bold">{tab.title}</h3>
                  <p className="text-white/70 font-sans leading-relaxed text-lg">
                    {tab.content}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </Section>
  );
}
