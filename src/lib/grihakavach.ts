export type CityTier = "metro" | "tier2" | "tier3";
export type HouseholdType = "joint" | "nuclear";

export interface HouseholdInputs {
  cityTier: CityTier;
  hasChildren: boolean;
  childAge: number;
  hasElders: boolean;
  isGraduate: boolean;
  householdType: HouseholdType;
  spouseCoverLakhs: number;
}

export interface DemoScenario {
  key: string;
  label: string;
  inputs: HouseholdInputs;
}

export interface HouseholdMetrics {
  cityMultiplier: number;
  childMonthlyCare: number;
  elderMonthlyCare: number;
  homeMonthlyCare: number;
  adjustedChildMonthlyCare: number;
  adjustedElderMonthlyCare: number;
  adjustedHomeMonthlyCare: number;
  baseMonthlyCare: number;
  adjustedMonthlyCare: number;
  dependencyTerm: number;
  rawHlv: number;
  safeSpouseLakhs: number;
  spouseCover: number;
  parityCap: number;
  cappedHlv: number;
  approvedCover: number;
  annualPremium: number;
  monthlyPremium: number;
  coverJumpPct: number;
  childPct: number;
  elderPct: number;
  homePct: number;
}

export const DEFAULT_HOUSEHOLD: HouseholdInputs = {
  cityTier: "tier2",
  hasChildren: true,
  childAge: 4,
  hasElders: true,
  isGraduate: true,
  householdType: "joint",
  spouseCoverLakhs: 100,
};

export const DEMO_SCENARIOS: DemoScenario[] = [
  { key: "benchmark", label: "Tier-2 Joint Family", inputs: DEFAULT_HOUSEHOLD },
  {
    key: "metro",
    label: "Metro Nuclear Family",
    inputs: {
      cityTier: "metro",
      hasChildren: true,
      childAge: 2,
      hasElders: false,
      isGraduate: true,
      householdType: "nuclear",
      spouseCoverLakhs: 150,
    },
  },
  {
    key: "tier3",
    label: "Tier-3 Standalone Graduate",
    inputs: {
      cityTier: "tier3",
      hasChildren: false,
      childAge: 6,
      hasElders: true,
      isGraduate: true,
      householdType: "joint",
      spouseCoverLakhs: 50,
    },
  },
];

export function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function calculateHousehold(inputs: HouseholdInputs): HouseholdMetrics {
  const cityMultipliers: Record<CityTier, number> = { metro: 1.3, tier2: 1, tier3: 0.8 };
  const cityMultiplier = cityMultipliers[inputs.cityTier];
  const childAge = clampNumber(inputs.childAge, 0, 17, 4);
  const safeSpouseLakhs = clampNumber(inputs.spouseCoverLakhs, 25, 500, 100);
  const childMonthlyCare = inputs.hasChildren ? 15_000 : 0;
  const elderMonthlyCare = inputs.hasElders ? 10_000 : 0;
  const homeMonthlyCare = inputs.householdType === "joint" ? 10_000 : 8_000;
  const adjustedChildMonthlyCare = Math.round(childMonthlyCare * cityMultiplier);
  const adjustedElderMonthlyCare = Math.round(elderMonthlyCare * cityMultiplier);
  const adjustedHomeMonthlyCare = Math.round(homeMonthlyCare * cityMultiplier);
  const baseMonthlyCare = childMonthlyCare + elderMonthlyCare + homeMonthlyCare;
  const adjustedMonthlyCare = Math.round(baseMonthlyCare * cityMultiplier);
  const dependencyTerm = inputs.hasChildren ? Math.min(20, Math.max(10, 22 - childAge)) : 12;
  const rawHlv = Math.round(adjustedMonthlyCare * 12 * dependencyTerm * 0.85);
  const spouseCover = safeSpouseLakhs * 100_000;
  const parityCap = Math.max(spouseCover * 0.75, inputs.isGraduate ? 5_000_000 : 0);
  const cappedHlv = Math.min(rawHlv, parityCap);
  const approvedCover = Math.max(1_500_000, Math.ceil(cappedHlv / 100_000) * 100_000);
  const annualPremium = Math.round((approvedCover / 100_000) * 120);
  const monthlyPremium = Math.round(annualPremium / 12);
  const coverJumpPct = Math.round((approvedCover / spouseCover) * 100);
  const childPct = Math.round((childMonthlyCare / baseMonthlyCare) * 100);
  const elderPct = Math.round((elderMonthlyCare / baseMonthlyCare) * 100);
  const homePct = 100 - childPct - elderPct;

  return {
    cityMultiplier,
    childMonthlyCare,
    elderMonthlyCare,
    homeMonthlyCare,
    adjustedChildMonthlyCare,
    adjustedElderMonthlyCare,
    adjustedHomeMonthlyCare,
    baseMonthlyCare,
    adjustedMonthlyCare,
    dependencyTerm,
    rawHlv,
    safeSpouseLakhs,
    spouseCover,
    parityCap,
    cappedHlv,
    approvedCover,
    annualPremium,
    monthlyPremium,
    coverJumpPct,
    childPct,
    elderPct,
    homePct,
  };
}

export function calculateScaleImpact(
  adoptionRate: number,
  conversionRate: number,
  approvedCover: number,
  annualPremium: number,
) {
  const safeAdoptionRate = clampNumber(adoptionRate, 5, 40, 15);
  const safeConversionRate = clampNumber(conversionRate, 10, 50, 25);
  const newPolicies = Math.round(1_200_000 * (safeAdoptionRate / 100) * (safeConversionRate / 100));
  const incrementalSumAssuredCr = Math.round(newPolicies * (approvedCover / 10_000_000));
  const incrementalAPECr = ((newPolicies * annualPremium) / 10_000_000).toFixed(1);
  const persistencyLift = (2.4 + safeConversionRate * 0.072).toFixed(1);

  return {
    newPolicies,
    incrementalSumAssuredCr,
    incrementalAPECr,
    persistencyLift,
  };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);
}