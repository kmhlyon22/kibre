import { describe, expect, it } from "vitest";
import { getPageSeo, publicPaths, SITE_URL } from "./seo";
import { serviceDetails } from "./service-details";
import { ventures, getVentureForProject, getVenturesForService } from "./ventures";

describe("public search discovery", () => {
  it.each(publicPaths)("uses a self-referencing canonical for %s", path => {
    const page = getPageSeo(path);
    expect(page.canonical).toBe(`${SITE_URL}${path}`);
    expect(page.indexable).toBe(true);
  });
  it("does not index unknown URLs", () => {
    expect(getPageSeo("/missing-page").indexable).toBe(false);
    expect(getPageSeo("/missing-page").canonical).toBeUndefined();
  });
  it("normalizes trailing slashes without changing the page identity", () => {
    expect(getPageSeo("/services/").canonical).toBe(`${SITE_URL}/services`);
  });
  it("includes every service detail page in the sitemap source", () => {
    for (const slug of Object.keys(serviceDetails)) {
      expect(publicPaths).toContain(`/${slug}`);
    }
  });
  it("includes every venture page in the sitemap source", () => {
    for (const venture of ventures) expect(publicPaths).toContain(venture.path);
  });
});

describe("ALULA venture links", () => {
  const alula = ventures.find(venture => venture.slug === "alula-gym-management-system");
  it("links to the clean alulagms.com address with no redirect or tracking parameters", () => {
    expect(alula?.url).toBe("https://alulagms.com");
  });
  it("credits ALULA on the MTM Gym ERP project", () => {
    expect(getVentureForProject(3)?.name).toBe("ALULA Gym Management System");
    expect(getVentureForProject(4)).toBeUndefined();
  });
  it("is spotlighted on the ERP service page only", () => {
    expect(getVenturesForService("erp-development-ethiopia")).toContain(alula);
    expect(getVenturesForService("website-development-ethiopia")).toHaveLength(0);
  });
});
