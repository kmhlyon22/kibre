import { describe, expect, it } from "vitest";
import { getServiceFaqs, getServiceFaqSchema } from "./service-faqs";

describe("service FAQ structured data", () => {
  it.each(["website-development-ethiopia", "erp-development-ethiopia"])(
    "uses the same questions and answers as the visible FAQ on %s",
    slug => {
      const canonical = `https://example.com/${slug}`;
      const faqs = getServiceFaqs(slug);
      const schema = getServiceFaqSchema(slug, canonical);
      expect(faqs.length).toBeGreaterThan(0);
      expect(schema?.["@type"]).toBe("FAQPage");
      expect(schema?.["@id"]).toBe(`${canonical}#faq`);
      expect(schema?.isPartOf["@id"]).toBe(`${canonical}#webpage`);
      expect(schema?.mainEntity).toEqual(faqs.map(faq => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })));
    },
  );

  it.each(["mobile-app-development-ethiopia", "missing-service"])(
    "omits FAQ schema where there is no visible FAQ: %s",
    slug => {
      expect(getServiceFaqs(slug)).toEqual([]);
      expect(getServiceFaqSchema(slug, `https://example.com/${slug}`)).toBeUndefined();
    },
  );
});