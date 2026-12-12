import { describe, expect, it } from "vitest";

import {
  calculateHousehold,
  calculateScaleImpact,
  DEFAULT_HOUSEHOLD,
  clampNumber,
} from "@/lib/grihakavach";

describe("GrihaKavach illustrative calculations", () => {
  it("matches the supplied Tier-2 benchmark values", () => {
    const result = calculateHousehold(DEFAULT_HOUSEHOLD);

    expect(result.baseMonthlyCare).toBe(35_000);
    expect(result.dependencyTerm).toBe(18);
    expect(result.rawHlv).toBe(6_426_000);
    expect(result.parityCap).toBe(7_500_000);
    expect(result.approvedCover).toBe(6_500_000);
    expect(result.annualPremium).toBe(7_800);
    expect(result.monthlyPremium).toBe(650);
    expect(result.childPct + result.elderPct + result.homePct).toBe(100);
  });

  it("keeps numeric inputs within their stated guardrails", () => {
    expect(clampNumber(-20, 0, 17, 4)).toBe(0);
    expect(clampNumber(800, 25, 500, 100)).toBe(500);
    expect(clampNumber(Number.NaN, 25, 500, 100)).toBe(100);
  });

  it("matches the supplied scale simulator baseline", () => {
    expect(calculateScaleImpact(15, 25, 6_500_000, 7_800)).toEqual({
      newPolicies: 45_000,
      incrementalSumAssuredCr: 29_250,
      incrementalAPECr: "35.1",
      persistencyLift: "4.2",
    });
  });
});