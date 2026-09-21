import Section from "@/components/shared/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does a SaaS development company do?",
    answer: "A SaaS development company designs and builds software delivered over the internet, including the product interface, backend, database, authentication, multi-tenant architecture, billing, integrations and cloud infrastructure required to operate the product."
  },
  {
    question: "What is SaaS development?",
    answer: "SaaS development is the process of building software that customers access online, commonly through subscriptions or usage-based pricing. Unlike a one-off application, a SaaS product needs systems for customer accounts, data isolation, onboarding, billing and continuous updates."
  },
  {
    question: "Can you build a multi-tenant SaaS application?",
    answer: "Yes. We can design multi-tenant SaaS architecture around your customer model, data-isolation requirements, organizations, roles and expected scale."
  },
  {
    question: "Can you build a SaaS MVP?",
    answer: "Yes. We can start with the core workflow and essential product capabilities needed to put the MVP in front of real users, while keeping the architecture ready for future iterations."
  },
  {
    question: "How much does it cost to build a SaaS product?",
    answer: "The cost depends on the product scope, workflows, integrations, tenancy model, billing requirements, security needs and infrastructure. A focused MVP and an enterprise SaaS platform should not be expected to have the same development cost."
  },
  {
    question: "How long does SaaS development take?",
    answer: "The timeline depends on scope and complexity. A focused MVP can be delivered much sooner than a large SaaS platform with complex workflows, integrations, billing and enterprise requirements."
  },
  {
    question: "Can you integrate Stripe or Razorpay?",
    answer: "Yes. Subscription plans, recurring payments, upgrades, cancellations, invoices and payment events can be integrated based on the payment provider and billing model your product requires."
  },
  {
    question: "Can you modernize an existing SaaS application?",
    answer: "Yes. We can assess the existing frontend, backend, APIs, database and infrastructure and create a staged modernization or migration plan instead of assuming everything needs to be rebuilt."
  },
  {
    question: "Can you add AI features to SaaS software?",
    answer: "Yes. AI assistants, intelligent search, document processing, recommendations and workflow automation can be integrated where they solve a real product or operational problem."
  },
  {
    question: "Who owns the SaaS source code?",
    answer: "Source-code ownership should be clearly defined in the project agreement. We believe the ownership, repository access and infrastructure responsibilities should be transparent from the beginning."
  }
];

export default function SaasFaqs() {
  return (
    <Section className="bg-white border-b-2 border-brand-graphite py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-brand-blue text-sm font-mono font-bold tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-graphite leading-tight">
            Common Questions About SaaS Development
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-brand-mist border-2 border-brand-graphite rounded-2xl px-6 overflow-hidden data-[state=open]:shadow-flat transition-all"
              >
                <AccordionTrigger className="text-left font-heading font-bold text-lg text-brand-graphite hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-brand-graphite/80 font-sans leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
  );
}
