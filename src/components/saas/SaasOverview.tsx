import { ArrowRight } from "lucide-react";
import Section from "@/components/shared/Section";
import Link from "next/link";

export default function SaasOverview() {
  return (
    <Section className="bg-white border-b-2 border-brand-graphite pt-16 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
            SAAS DEVELOPMENT
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight tracking-tight">
            SaaS Development Is More Than Building a Web App
          </h2>
          
          <div className="space-y-4 text-lg text-brand-graphite/70 font-sans leading-relaxed max-w-3xl mx-auto text-left md:text-center">
            <p>
              A SaaS product has a different job from a normal website or one-off application.
            </p>
            <p>
              It needs to let new customers sign up, keep their data separated, manage users and permissions, handle subscriptions, track usage, connect with other systems and keep working as the customer base grows.
            </p>
            <p className="font-bold text-brand-graphite">
              That is where we focus.
            </p>
            <p>
              We build the product and the underlying SaaS architecture together, so important pieces like tenancy, billing, authentication, APIs and administration are considered before they become expensive problems.
            </p>
            <p>
              Whether you are starting with an idea, replacing a fragile MVP or turning an internal tool into a commercial product, we can help you move from product definition to a production-ready SaaS platform.
            </p>
          </div>
          
          <div className="pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-blue text-white font-extrabold rounded-full hover:bg-brand-blue/90 transition-all text-sm shadow-flat-blue hover:-translate-y-1"
            >
              Talk to a SaaS Engineer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
