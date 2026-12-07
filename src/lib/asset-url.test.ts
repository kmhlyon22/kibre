import { describe, expect, it } from "vitest";
import { assetUrl } from "./asset-url";
import { projects } from "@/data/projects";

describe("portable image delivery", () => {
  it("maps CDN pointers to the same path emitted into deployment output", () => {
    expect(assetUrl({ url: "/__l5e/assets-v1/example/image.webp" })).toBe("/media/example/image.webp");
    expect(assetUrl({ url: "/assets/logo.webp" })).toBe("/assets/logo.webp");
  });
  it("serves all active portfolio thumbnails locally as WebP", () => {
    expect(projects.length).toBeGreaterThan(0);
    for (const project of projects) {
      expect(project.thumbnail).toMatch(/^\/media\/[^/]+\/[^/]+\.webp$/);
    }
  });
});