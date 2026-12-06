import { expect, it } from "vitest";
import { completedProjects } from "@/data/business-stats";

it("uses the user-supplied completed-project total", () => {
  expect(completedProjects).toBe(30);
});