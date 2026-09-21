import { BrainCircuit, DatabaseZap, Layers, ShieldCheck, MessagesSquare } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasWhyUs() {
  const reasons = [
    {
      icon: BrainCircuit,
      title: "Product Thinking",
      desc: "We look at the customer workflow and business model alongside the technical requirements, so the product is not built as a collection of disconnected screens."
    },
    {
      icon: DatabaseZap,
      title: "Architecture That Can Evolve",
      desc: "We plan the foundations around today's requirements while leaving room for new modules, integrations and customers."
    },
    {
      icon: Layers,
      title: "Full-Stack Delivery",
      desc: "Frontend, backend, database, APIs, authentication and deployment can be handled as one connected engineering effort."
    },
    {
      icon: ShieldCheck,
      title: "Clear Ownership",
      desc: "Project ownership, source code, documentation and infrastructure responsibilities should be clear from the beginning."
    },
    {
      icon: MessagesSquare,
      title: "Practical Communication",
      desc: "You see progress during development, discuss technical decisions before they become expensive and have a clear view of what is being built."
    }
  ];

  return (
    <Section className="bg-brand-mist border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
              WHY CODE N CLICKS
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-graphite leading-none">
              You Get More Than a Development Team
            </h2>
            <p className="text-brand-graphite/70 font-sans leading-relaxed text-lg">
              A SaaS product needs people who understand what happens after the code is deployed.
            </p>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <div 
                key={idx} 
                className={`bg-white border-2 border-brand-graphite rounded-3xl p-6 shadow-sm hover:shadow-flat transition-shadow duration-300 ${
                  idx === reasons.length - 1 && reasons.length % 2 !== 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="w-12 h-12 bg-brand-mist border border-brand-border rounded-xl flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-graphite mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm font-sans text-brand-graphite/70 leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </Section>
  );
}
