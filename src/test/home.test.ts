import { describe, expect, it } from "vitest";

import { faqGroups } from "@/data/faq";
import { matchAgents, recommendAgents } from "@/lib/finder";

describe("homepage FAQ", () => {
  it("has 27 different questions in 7 topics", () => {
    const questions = faqGroups.flatMap((g) => g.items.map(([q]) => q));
    expect(faqGroups).toHaveLength(7);
    expect(new Set(questions).size).toBe(27);
  });
});

describe("AI Zone", () => {
  it("finds agents for the visitor's own words", () => {
    expect(matchAgents("hotel")[0]?.categorySlug).toBe("hotel-hospitality");
    expect(matchAgents("a tea stall")[0]?.id).toBe("chaichampa");
    expect(matchAgents("zzzzqq")).toEqual([]);
  });

  it("recommends only available agents inside the chosen budget", () => {
    const free = recommendAgents("street-vendor-mobile-commerce", "free");
    expect(free.length).toBeGreaterThan(0);
    expect(free.every((a) => a.plan === "free" && !a.upcoming)).toBe(true);
    expect(recommendAgents("street-vendor-mobile-commerce", "paid").every((a) => a.plan !== "free")).toBe(true);
  });
});
