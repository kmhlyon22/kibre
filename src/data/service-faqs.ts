import type { ServiceSlug } from "./service-details";

export type ServiceFaq = { question: string; answer: string };

const serviceFaqs: Partial<Record<ServiceSlug, readonly ServiceFaq[]>> = {
  "website-development-ethiopia": [
    {
      question: "How much does website development in Ethiopia cost?",
      answer: "The cost depends on your page count, content, design requirements and integrations. Share your business goals and any reference websites with United Tech's Addis Ababa team so we can discuss the scope before development starts.",
    },
    {
      question: "How long does it take to build a business website?",
      answer: "Timing depends on the agreed scope and how ready your text, images and other content are. We plan the pages and requirements with you before development, rather than promising the same delivery date for every website.",
    },
    {
      question: "Will my website work on phones and load quickly?",
      answer: "Our website development includes layouts for phones and desktops and optimized images. Performance also depends on the content and third-party services used, so we consider those choices when planning your site.",
    },
    {
      question: "Does website development include SEO?",
      answer: "We include search titles, descriptions, clear headings and crawlable page structure. These foundations help search engines understand your website, but they do not guarantee a particular ranking, traffic level or number of enquiries.",
    },
    {
      question: "Can you help maintain my website after launch?",
      answer: "We can help organize your service content and maintain your website as your business grows. Discuss the updates and support you need with our team so they can be included in your project scope.",
    },
  ],
  "erp-development-ethiopia": [
    {
      question: "What kinds of ERP systems does United Tech develop in Ethiopia?",
      answer: "We develop systems around business workflows such as sales, inventory, reporting and operational records. Our portfolio includes gym operations, school management and construction management systems, with modules selected to fit each business.",
    },
    {
      question: "How much does a custom ERP system cost, and how long does implementation take?",
      answer: "Cost and timing depend on your departments, users, branches, reports, existing data and integrations. We first map your workflows and define the scope, then plan development in stages and review working screens with you.",
    },
    {
      question: "Can an ERP system support multiple branches?",
      answer: "Branch-level workflows can be part of the agreed ERP scope. For example, ALULA Gym Management System, a United Tech Ethiopia venture, powers three active branches at MTM Muaythai Gym in Addis Ababa with biometric check-in, POS, inventory and automated membership management.",
    },
    {
      question: "How are staff access and permissions planned?",
      answer: "We define user permissions alongside your modules and reports, based on the tasks each team member needs to perform. Role-based access and secure data handling are part of planning the system around your operations.",
    },
    {
      question: "What should we prepare before discussing an ERP project?",
      answer: "List the tasks that are manual or disconnected, the departments and branches involved, and the reports your team needs. Share any existing data and integration requirements so we can identify a practical starting point and discuss ongoing support.",
    },
  ],
};

export function getServiceFaqs(slug: string): readonly ServiceFaq[] {
  return serviceFaqs[slug as ServiceSlug] ?? [];
}

export function getServiceFaqSchema(slug: string, canonical: string) {
  const faqs = getServiceFaqs(slug);
  if (faqs.length === 0) return undefined;

  return {
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    isPartOf: { "@id": `${canonical}#webpage` },
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}