import { expect, it } from "vitest";
import { googleReviewCount } from "./ReviewsSection";

it("uses the user-supplied Google review total", () => {
  expect(googleReviewCount).toBe(25);
});