import { Check } from "lucide-react";
import Section from "@/components/shared/Section";
import ContactForm from "@/components/shared/ContactForm";

export default function SaasCta() {
  return (
    <Section className="bg-[#0B0F19] text-white py-24 border-b-2 border-brand-graphite">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 space-y-8">
            <span className="text-brand-lime text-sm font-mono font-bold tracking-wider uppercase">
              LET'S TALK ABOUT YOUR PRODUCT
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Have a SaaS Idea? Let's Turn It Into Something Customers Can Use.
            </h2>
            <div className="text-white/70 font-sans leading-relaxed text-lg space-y-4">
              <p>
                Tell us what you are building, what you want the first version to do and where you are stuck.
              </p>
              <p>
                We'll help you understand the technical scope, identify the important architecture decisions and work out a practical path toward launch.
              </p>
            </div>
            
            <div className="space-y-4 pt-4">
              {[
                "Product and technical discussion",
                "MVP scope planning",
                "Architecture direction",
                "Transparent project discussion",
                "No obligation to proceed"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-lime/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-brand-lime" />
                  </div>
                  <span className="font-mono text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-7 relative">
            <div className="absolute inset-0 bg-brand-blue/20 blur-3xl rounded-full -translate-y-12 translate-x-12 pointer-events-none"></div>
            <div className="bg-white p-8 md:p-12 border-2 border-brand-graphite rounded-[32px] shadow-flat relative z-10">
              <h3 className="text-2xl font-heading font-bold text-brand-graphite mb-6">
                Discuss Your SaaS Project
              </h3>
              <ContactForm variant="consultation" />
            </div>
          </div>
          
        </div>
      </div>
    </Section>
  );
}
