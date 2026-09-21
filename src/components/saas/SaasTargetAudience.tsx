import { UserCircle, Rocket, TrendingUp, Users } from "lucide-react";
import Section from "@/components/shared/Section";

export default function SaasTargetAudience() {
  const audiences = [
    {
      icon: UserCircle,
      title: "SaaS Founders",
      desc: "You have a product idea or validated concept and need an engineering team to turn it into something customers can actually use.",
      color: "brand-blue"
    },
    {
      icon: Rocket,
      title: "Startups",
      desc: "Launch an MVP around the core value proposition, learn from early users and expand the platform based on evidence rather than assumptions.",
      color: "brand-lime"
    },
    {
      icon: TrendingUp,
      title: "Growing Businesses",
      desc: "Turn an internal workflow, business process or existing application into software that can serve multiple customers.",
      color: "brand-coral"
    },
    {
      icon: Users,
      title: "Established Product Teams",
      desc: "Add engineering capacity for new modules, integrations, modernization, performance work or a larger product roadmap.",
      color: "indigo-500"
    }
  ];

  return (
    <Section className="bg-brand-mist border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
            WHO WE WORK WITH
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            SaaS Development for Founders, Startups and Growing Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {audiences.map((aud, idx) => (
            <div 
              key={idx} 
              className="bg-white border-2 border-brand-graphite rounded-[32px] p-8 hover:-translate-y-2 transition-transform duration-300 shadow-premium flex flex-col items-center text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl border-2 border-brand-graphite flex items-center justify-center mb-6 transition-colors duration-300 bg-${aud.color}/10 group-hover:bg-${aud.color}`}>
                <aud.icon className={`w-8 h-8 text-brand-graphite`} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-graphite mb-4">
                {aud.title}
              </h3>
              <p className="text-brand-graphite/70 font-sans leading-relaxed">
                {aud.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
