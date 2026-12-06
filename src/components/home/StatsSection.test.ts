import { expect, it } from "vitest";
import { completedProjects } from "./StatsSection";

it("uses the user-supplied completed-project total", () => {
  expect(completedProjects).toBe(30);
});