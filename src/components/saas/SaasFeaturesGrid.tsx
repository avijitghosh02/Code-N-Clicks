import { 
  Users, 
  CreditCard, 
  Settings, 
  Link2, 
  LineChart 
} from "lucide-react";
import Section from "@/components/shared/Section";

const features = [
  {
    icon: Users,
    title: "Customer & Account Management",
    points: [
      "Sign up and authentication",
      "Organization/workspace creation",
      "Team invitations",
      "User management",
      "Customer onboarding",
      "Account settings"
    ]
  },
  {
    icon: CreditCard,
    title: "Subscription & Billing",
    points: [
      "Subscription plans",
      "Free trials",
      "Recurring payments",
      "Upgrade and downgrade flows",
      "Usage-based billing",
      "Invoices and payment status"
    ]
  },
  {
    icon: Settings,
    title: "Product Administration",
    points: [
      "Admin dashboard",
      "Tenant management",
      "User and role management",
      "Usage monitoring",
      "Product configuration",
      "Operational controls"
    ]
  },
  {
    icon: Link2,
    title: "Integrations",
    points: [
      "REST APIs",
      "Webhooks",
      "Payment gateways",
      "CRM integrations",
      "ERP integrations",
      "Email and communication services"
    ]
  },
  {
    icon: LineChart,
    title: "Product Intelligence",
    points: [
      "Usage analytics",
      "Customer activity",
      "Feature usage",
      "Reports",
      "Dashboards",
      "Operational insights"
    ]
  }
];

export default function SaasFeaturesGrid() {
  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
              CORE MODULES
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-graphite leading-none">
              The SaaS Features Customers Expect From a Modern Product
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm font-sans text-brand-graphite/70 leading-relaxed">
              The difference between a demo and a commercial SaaS product usually shows up in the details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="p-8 bg-brand-mist border border-brand-border rounded-3xl hover:border-brand-blue hover:bg-white hover:shadow-premium transition-all duration-300 group cursor-default"
            >
              <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center mb-6 group-hover:border-brand-blue group-hover:bg-brand-blue/5 transition-colors">
                <feature.icon className="w-6 h-6 text-brand-graphite group-hover:text-brand-blue transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-bold text-brand-graphite mb-4">
                {feature.title}
              </h3>
              <ul className="space-y-2">
                {feature.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm font-sans text-brand-graphite/70 leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0"></div>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
