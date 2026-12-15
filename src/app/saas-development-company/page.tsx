import { Metadata } from "next";
import SaasHero from "@/components/saas/SaasHero";
import SaasOverview from "@/components/saas/SaasOverview";
import SaasWhatWeBuild from "@/components/saas/SaasWhatWeBuild";
import SaasServicesTabs from "@/components/saas/SaasServicesTabs";
import SaasArchitectureDiagram from "@/components/saas/SaasArchitectureDiagram";
import SaasFeaturesGrid from "@/components/saas/SaasFeaturesGrid";
import SaasMvpToScale from "@/components/saas/SaasMvpToScale";
import SaasProcessTimeline from "@/components/saas/SaasProcessTimeline";
import SaasSecurity from "@/components/saas/SaasSecurity";
import SaasTechStack from "@/components/saas/SaasTechStack";
import SaasTargetAudience from "@/components/saas/SaasTargetAudience";
import SaasProblemsSolutions from "@/components/saas/SaasProblemsSolutions";
import SaasVsOffTheShelf from "@/components/saas/SaasVsOffTheShelf";
import SaasWhyUs from "@/components/saas/SaasWhyUs";
import SaasCostTimeline from "@/components/saas/SaasCostTimeline";
import SaasMigration from "@/components/saas/SaasMigration";
import SaasChoosingGuide from "@/components/saas/SaasChoosingGuide";
import SaasFaqs from "@/components/saas/SaasFaqs";
import SaasCta from "@/components/saas/SaasCta";

export const metadata: Metadata = {
  title: "SaaS Development Company | Custom SaaS Development",
  description: "Build scalable SaaS products with multi-tenant architecture, billing, APIs, security and cloud infrastructure. Start your SaaS project with Code N Clicks.",
  alternates: {
    canonical: "/saas-development-company",
  },
};

export default function SaasDevelopmentCompanyPage() {
  return (
    <div className="bg-white text-brand-graphite font-sans">
      <SaasHero />
      <SaasOverview />
      <SaasWhatWeBuild />
      <SaasServicesTabs />
      <SaasArchitectureDiagram />
      <SaasFeaturesGrid />
      <SaasMvpToScale />
      <SaasProcessTimeline />
      <SaasSecurity />
      <SaasTechStack />
      <SaasTargetAudience />
      <SaasProblemsSolutions />
      <SaasVsOffTheShelf />
      <SaasWhyUs />
      <SaasCostTimeline />
      <SaasMigration />
      <SaasChoosingGuide />
      <SaasFaqs />
      <SaasCta />
    </div>
  );
}
