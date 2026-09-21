import { Search, Rocket, Lightbulb, Expand, TrendingUp } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasMvpToScale() {
  const steps = [
    {
      icon: Search,
      title: "Validate",
      desc: "Define the core customer problem, primary workflow, target users and smallest useful version of the product.",
    },
    {
      icon: Rocket,
      title: "Build the MVP",
      desc: "Develop the core experience, authentication, essential business logic and integrations needed to put the product in front of real users.",
    },
    {
      icon: Lightbulb,
      title: "Learn From Usage",
      desc: "Use customer feedback, product analytics and support conversations to decide which features actually deserve the next investment.",
    },
    {
      icon: Expand,
      title: "Expand the Platform",
      desc: "Add deeper workflows, integrations, billing capabilities, analytics, automation and customer administration as the product gains traction.",
    },
    {
      icon: TrendingUp,
      title: "Scale",
      desc: "Improve performance, infrastructure, observability, security and architecture as usage and business requirements increase.",
    }
  ];

  return (
    <Section className="bg-brand-graphite text-white border-b-2 border-brand-graphite py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-brand-lime text-sm font-mono font-bold tracking-wider uppercase">
            PRODUCT EVOLUTION
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Start With the MVP. Keep the Architecture Ready for What Comes Next.
          </h2>
          <p className="text-white/70 font-sans leading-relaxed">
            You do not need to build every feature before your first customer. You do need to avoid decisions that make the second version unnecessarily expensive.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-lime/20 via-brand-lime/50 to-brand-blue/50 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                
                {/* Icon Circle */}
                <div className="w-24 h-24 rounded-full bg-brand-graphite border-4 border-[#1e1e1e] shadow-xl flex items-center justify-center mb-6 relative group hover:border-brand-lime transition-colors">
                  <div className="absolute inset-0 rounded-full border border-white/5 m-1"></div>
                  <step.icon className={`w-10 h-10 ${idx < 2 ? "text-brand-lime" : idx === 2 ? "text-white" : "text-brand-blue"}`} />
                </div>
                
                <h3 className="text-xl font-heading font-bold mb-3">{step.title}</h3>
                <p className="text-sm font-sans text-white/70 leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
