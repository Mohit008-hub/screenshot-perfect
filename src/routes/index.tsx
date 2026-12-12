import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Baby,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronRight,
  CircleCheck,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  House,
  Info,
  Landmark,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";

import {
  calculateHousehold,
  calculateScaleImpact,
  clampNumber,
  DEFAULT_HOUSEHOLD,
  DEMO_SCENARIOS,
  formatINR,
  formatNumber,
  type HouseholdInputs,
} from "@/lib/grihakavach";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SBI Life GrihaKavach — Homemaker Proxy Underwriting Co-Pilot" },
      {
        name: "description",
        content: "An illustrative household care-replacement and protection planning demo.",
      },
      {
        property: "og:title",
        content: "SBI Life GrihaKavach — Homemaker Proxy Underwriting Co-Pilot",
      },
      {
        property: "og:description",
        content: "An illustrative household care-replacement and protection planning demo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type ActiveTab = "advisor" | "scale";
type ModalName = "issuance" | "summary" | null;

function Index() {
  const [inputs, setInputs] = useState<HouseholdInputs>(DEFAULT_HOUSEHOLD);
  const [activeScenario, setActiveScenario] = useState("benchmark");
  const [activeTab, setActiveTab] = useState<ActiveTab>("advisor");
  const [modal, setModal] = useState<ModalName>(null);
  const [spouseCoverDraft, setSpouseCoverDraft] = useState("100");
  const [adoptionRate, setAdoptionRate] = useState(15);
  const [conversionRate, setConversionRate] = useState(25);

  const metrics = useMemo(() => calculateHousehold(inputs), [inputs]);
  const scale = useMemo(
    () =>
      calculateScaleImpact(
        adoptionRate,
        conversionRate,
        metrics.approvedCover,
        metrics.annualPremium,
      ),
    [adoptionRate, conversionRate, metrics.approvedCover, metrics.annualPremium],
  );

  useEffect(() => {
    if (!modal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [modal]);

  const updateInput = <K extends keyof HouseholdInputs>(key: K, value: HouseholdInputs[K]) => {
    setInputs((current) => ({ ...current, [key]: value }));
    setActiveScenario("custom");
  };

  const selectScenario = (key: string) => {
    const scenario = DEMO_SCENARIOS.find((item) => item.key === key);
    if (!scenario) return;
    setInputs(scenario.inputs);
    setSpouseCoverDraft(String(scenario.inputs.spouseCoverLakhs));
    setActiveScenario(scenario.key);
  };

  const saveSpouseCover = () => {
    const value = clampNumber(Number(spouseCoverDraft), 25, 500, metrics.safeSpouseLakhs);
    setSpouseCoverDraft(String(value));
    updateInput("spouseCoverLakhs", value);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="brand-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold tracking-tight text-brand-blue-foreground shadow-sm">
              GK
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="truncate text-base font-extrabold tracking-tight sm:text-lg">
                  SBI Life GrihaKavach
                </p>
                <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-blue">
                  Proxy Underwriting Co-Pilot
                </span>
              </div>
              <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                Household Dual-Shield Engine <span className="px-1 text-border">•</span> IRDAI 2047 Inclusion Initiative
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right md:block">
              <p className="text-xs font-bold text-foreground">Branch #4092 · Ahmedabad Hub</p>
              <p className="mt-1 flex items-center justify-end gap-1.5 text-[10px] font-semibold text-amber">
                <span className="size-1.5 rounded-full bg-amber" />
                ABHA & DigiLocker · demo only
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-amber/20 bg-amber-wash px-3 py-2 text-[10px] font-bold text-amber sm:text-xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-40" />
                <span className="relative inline-flex size-2 rounded-full bg-amber" />
              </span>
              Illustrative demo
            </div>
          </div>

          <nav aria-label="Workspace views" className="flex w-full justify-center">
            <div className="inline-flex max-w-full items-center gap-1 rounded-xl border border-border bg-secondary/70 p-1">
              <button
                type="button"
                aria-pressed={activeTab === "advisor"}
                onClick={() => setActiveTab("advisor")}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
                  activeTab === "advisor"
                    ? "bg-card text-brand-blue shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <HeartHandshake size={16} />
                <span>Advisor Co-Pilot <span className="hidden sm:inline">(Point of Sale)</span></span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === "scale"}
                onClick={() => setActiveTab("scale")}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
                  activeTab === "scale"
                    ? "bg-card text-brand-blue shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <BarChart3 size={16} />
                <span>Scale & Analytics <span className="hidden sm:inline">Simulator</span></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="app-grid-texture min-h-[calc(100vh-160px)]">
        <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-8 sm:py-8">
          {activeTab === "advisor" ? (
            <AdvisorWorkspace
              inputs={inputs}
              metrics={metrics}
              activeScenario={activeScenario}
              spouseCoverDraft={spouseCoverDraft}
              onScenario={selectScenario}
              onInput={updateInput}
              onSpouseDraft={setSpouseCoverDraft}
              onSaveSpouseCover={saveSpouseCover}
              onOpenModal={setModal}
            />
          ) : (
            <ScaleWorkspace
              adoptionRate={adoptionRate}
              conversionRate={conversionRate}
              onAdoptionRate={(value) => setAdoptionRate(clampNumber(value, 5, 40, 15))}
              onConversionRate={(value) => setConversionRate(clampNumber(value, 10, 50, 25))}
              scale={scale}
              approvedCover={metrics.approvedCover}
              annualPremium={metrics.annualPremium}
            />
          )}

          <footer className="mt-8 flex flex-col gap-2 border-t border-border/80 pt-5 text-[10px] leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>SBI Life GrihaKavach <span className="px-1">•</span> Built by Team LEGACY.DVLP for IdeationX 3.0</p>
            <p>Aligned with IRDAI “Insurance for All by 2047” <span className="px-1">•</span> Illustrative concept only</p>
          </footer>
        </div>
      </main>

      {modal && (
        <DemoModal
          name={modal}
          metrics={metrics}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

interface AdvisorWorkspaceProps {
  inputs: HouseholdInputs;
  metrics: ReturnType<typeof calculateHousehold>;
  activeScenario: string;
  spouseCoverDraft: string;
  onScenario: (key: string) => void;
  onInput: <K extends keyof HouseholdInputs>(key: K, value: HouseholdInputs[K]) => void;
  onSpouseDraft: (value: string) => void;
  onSaveSpouseCover: () => void;
  onOpenModal: (name: ModalName) => void;
}

function AdvisorWorkspace({
  inputs,
  metrics,
  activeScenario,
  spouseCoverDraft,
  onScenario,
  onInput,
  onSpouseDraft,
  onSaveSpouseCover,
  onOpenModal,
}: AdvisorWorkspaceProps) {
  return (
    <>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-blue">
            <Sparkles size={13} /> Advisor workspace <span className="text-border">/</span> Point of sale
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">A fairer measure of household value.</h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
            Model the economic value of unpaid care, then explore a complementary protection concept.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-amber/20 bg-amber-wash px-3.5 py-2.5 text-xs leading-5 text-amber">
          <Info size={15} className="shrink-0" />
          <span><strong>Simulation only.</strong> Not an insurance quote or underwriting decision.</span>
        </div>
      </div>

      <section aria-label="Quick demo presets" className="mb-5 rounded-2xl border border-border bg-card p-4 shadow-sm sm:px-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
              <Sparkles size={15} />
            </div>
            <div>
              <p className="text-xs font-extrabold">Quick demo presets</p>
              <p className="text-[10px] text-muted-foreground">Switch household profiles</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {DEMO_SCENARIOS.map((scenario, index) => (
              <button
                key={scenario.key}
                type="button"
                aria-pressed={activeScenario === scenario.key}
                onClick={() => onScenario(scenario.key)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                  activeScenario === scenario.key
                    ? "border-brand-blue bg-brand-blue text-brand-blue-foreground shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-brand-blue/40 hover:text-brand-blue"
                }`}
              >
                <span className={`flex size-4 items-center justify-center rounded-full text-[9px] ${activeScenario === scenario.key ? "bg-brand-blue-foreground/15" : "bg-secondary"}`}>
                  {index === 0 ? "01" : index === 1 ? "02" : "03"}
                </span>
                {scenario.label}
                {scenario.key === "benchmark" && <span className="hidden rounded-full bg-brand-blue-foreground/15 px-1.5 py-0.5 text-[8px] uppercase tracking-wider sm:inline">Benchmark</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-5">
        <HouseholdInputsCard
          inputs={inputs}
          metrics={metrics}
          spouseCoverDraft={spouseCoverDraft}
          onInput={onInput}
          onSpouseDraft={onSpouseDraft}
          onSaveSpouseCover={onSaveSpouseCover}
        />
        <HlvBreakdownCard metrics={metrics} />
        <QuoteCard metrics={metrics} onOpenModal={onOpenModal} />
      </div>
    </>
  );
}

interface HouseholdInputsCardProps {
  inputs: HouseholdInputs;
  metrics: ReturnType<typeof calculateHousehold>;
  spouseCoverDraft: string;
  onInput: AdvisorWorkspaceProps["onInput"];
  onSpouseDraft: (value: string) => void;
  onSaveSpouseCover: () => void;
}

function HouseholdInputsCard({
  inputs,
  metrics,
  spouseCoverDraft,
  onInput,
  onSpouseDraft,
  onSaveSpouseCover,
}: HouseholdInputsCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm xl:col-span-5">
      <CardHeading icon={<UsersRound size={17} />} number="01" title="Household care inputs" />
      <div className="space-y-5 p-4 sm:p-5">
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <label className="text-xs font-bold">City tier <span className="font-medium text-muted-foreground">(M_city)</span></label>
            <span className="mono-number rounded-md bg-secondary px-2 py-1 text-[10px] text-muted-foreground">{metrics.cityMultiplier.toFixed(1)}× multiplier</span>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-secondary/80 p-1">
            {([
              ["metro", "Metro", "1.3×"],
              ["tier2", "Tier-2 City", "1.0×"],
              ["tier3", "Tier-3 / Rural", "0.8×"],
            ] as const).map(([value, label, factor]) => (
              <button
                key={value}
                type="button"
                aria-pressed={inputs.cityTier === value}
                onClick={() => onInput("cityTier", value)}
                className={`rounded-lg px-1.5 py-2 text-center transition ${inputs.cityTier === value ? "bg-card text-brand-blue shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                <span className="block text-[10px] font-extrabold sm:text-xs">{label}</span>
                <span className="mt-0.5 block text-[9px]">{factor}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-3.5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              aria-pressed={inputs.hasChildren}
              onClick={() => onInput("hasChildren", !inputs.hasChildren)}
              className="flex min-w-0 items-center gap-3 text-left"
            >
              <ToggleIcon active={inputs.hasChildren} icon={<Baby size={16} />} />
              <span>
                <span className="block text-xs font-bold">Dependent children</span>
                <span className="mt-0.5 block text-[10px] text-muted-foreground">Under 18 years</span>
              </span>
            </button>
            <TogglePill active={inputs.hasChildren} />
          </div>
          {inputs.hasChildren && (
            <div className="mt-4 border-t border-border pt-3.5">
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="child-age" className="text-[10px] font-semibold text-muted-foreground">Youngest child age</label>
                <span className="rounded-full bg-magenta-wash px-2.5 py-1 text-[10px] font-bold text-magenta">Horizon (T_dep): {metrics.dependencyTerm} yrs</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="child-age"
                  aria-label="Youngest Child Age"
                  type="range"
                  min={0}
                  max={17}
                  step={1}
                  value={inputs.childAge}
                  onChange={(event) => onInput("childAge", clampNumber(Number(event.currentTarget.value), 0, 17, 4))}
                  className="h-1.5 w-full cursor-pointer accent-magenta"
                />
                <span className="mono-number w-12 shrink-0 text-right text-xs font-bold">{inputs.childAge} yrs</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <ToggleTile
            active={inputs.hasElders}
            title="Dependent elders"
            detail="+₹10,000/mo care value"
            icon={<HeartHandshake size={16} />}
            onClick={() => onInput("hasElders", !inputs.hasElders)}
            accent="amber"
          />
          <ToggleTile
            active={inputs.isGraduate}
            title="Graduate homemaker"
            detail="₹50L standalone floor"
            icon={<GraduationCap size={16} />}
            onClick={() => onInput("isGraduate", !inputs.isGraduate)}
            accent="emerald"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="min-w-0">
            <span className="mb-2 block text-[10px] font-bold text-muted-foreground">Household structure</span>
            <span className="relative block">
              <select
                aria-label="Household Structure"
                value={inputs.householdType}
                onChange={(event) => onInput("householdType", event.currentTarget.value as HouseholdInputs["householdType"])}
                className="h-10 w-full appearance-none rounded-lg border border-input bg-background px-3 pr-8 text-[10px] font-semibold outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 sm:text-xs"
              >
                <option value="joint">Joint family · ₹10k/mo</option>
                <option value="nuclear">Nuclear family · ₹8k/mo</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"><ChevronRight size={13} className="rotate-90" /></span>
            </span>
          </label>
          <label className="min-w-0">
            <span className="mb-2 block text-[10px] font-bold text-muted-foreground">Spouse cover (₹ lakhs)</span>
            <input
              aria-label="Spouse Cover in Lakhs"
              type="number"
              min={25}
              max={500}
              step={25}
              value={spouseCoverDraft}
              onChange={(event) => onSpouseDraft(event.currentTarget.value)}
              onBlur={onSaveSpouseCover}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              className="mono-number h-10 w-full rounded-lg border border-input bg-background px-3 text-xs outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
            />
          </label>
        </div>

        <div className="rounded-xl bg-quote px-3.5 py-3 text-quote-foreground">
          <p className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-quote-muted"><Activity size={11} /> Proxy HLV formula</p>
          <p className="mono-number text-[9px] leading-relaxed text-quote-foreground/90 sm:text-[10px]">
            HLV = [(C_child + C_elder + C_home) × M_city] × 12 × T_dep × 0.85
          </p>
        </div>
      </div>
    </section>
  );
}

interface HlvBreakdownCardProps {
  metrics: ReturnType<typeof calculateHousehold>;
}

function HlvBreakdownCard({ metrics }: HlvBreakdownCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm xl:col-span-4">
      <CardHeading icon={<Activity size={17} />} number="02" title="Economic replacement HLV" />
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-xl border border-brand-blue/10 bg-brand-blue/5 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Monthly unpaid care replacement</p>
              <p className="mono-number mt-1.5 text-2xl font-bold tracking-tight text-foreground">{formatINR(metrics.adjustedMonthlyCare)}<span className="ml-1 text-xs font-medium text-muted-foreground">/ mo</span></p>
            </div>
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-brand-blue shadow-sm"><WalletCards size={17} /></div>
          </div>
          <div className="mt-4 flex items-end justify-between border-t border-brand-blue/10 pt-3">
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground">Raw HLV · before guardrails</p>
              <p className="mono-number mt-1 text-lg font-bold">{formatINR(metrics.rawHlv)}</p>
            </div>
            <span className="rounded-md bg-card px-2 py-1 text-[9px] font-semibold text-brand-blue">{metrics.dependencyTerm}-year horizon</span>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            <span>Care value mix</span>
            <span>Monthly model</span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-secondary" aria-label="Care value mix">
            <span className="bg-brand-blue transition-all" style={{ width: `${metrics.childPct}%` }} />
            <span className="bg-magenta transition-all" style={{ width: `${metrics.elderPct}%` }} />
            <span className="bg-amber transition-all" style={{ width: `${metrics.homePct}%` }} />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-[9px] font-semibold text-muted-foreground">
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-brand-blue" /> Childcare {metrics.childPct}%</span>
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-magenta" /> Eldercare {metrics.elderPct}%</span>
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-amber" /> Home {metrics.homePct}%</span>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-border pt-4">
          <CareLine icon={<Baby size={14} />} title="Childcare & tutoring" amount={metrics.adjustedChildMonthlyCare} tone="blue" />
          <CareLine icon={<HeartHandshake size={14} />} title="Eldercare support" amount={metrics.adjustedElderMonthlyCare} tone="magenta" />
          <CareLine icon={<House size={14} />} title="Household operations" amount={metrics.adjustedHomeMonthlyCare} tone="amber" />
        </div>

        <div className="border-t border-border pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-extrabold">Moral-hazard & risk guardrails</h3>
            <span className="rounded-full bg-emerald-wash px-2 py-1 text-[9px] font-bold text-emerald">MODEL CHECKS</span>
          </div>
          <div className="space-y-2">
            <Guardrail icon={<ShieldCheck size={14} />} title={`Spouse cover parity · cap ${formatINR(metrics.parityCap)}`} detail="75% spouse link or ₹50L graduate floor calculated." />
            <Guardrail icon={<BadgeCheck size={14} />} title="Cash-flow persistency · ≤8% spend" detail="Illustrative threshold only; no account data is connected." />
            <Guardrail icon={<LockKeyhole size={14} />} title="ABHA + DigiLocker · conceptual flow" detail="No live verification or straight-through processing occurs." />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-2.5 text-[10px]">
          <span className="font-semibold text-muted-foreground">Acquisition cost · model assumption</span>
          <span className="font-extrabold text-foreground">₹0</span>
        </div>
      </div>
    </section>
  );
}

function QuoteCard({ metrics, onOpenModal }: HlvBreakdownCardProps & { onOpenModal: (name: ModalName) => void }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-quote p-5 text-quote-foreground shadow-lg xl:col-span-3 sm:p-6">
      <div className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full border border-quote-foreground/10" />
      <div className="pointer-events-none absolute -right-7 -top-7 size-28 rounded-full border border-quote-foreground/10" />
      <div className="relative">
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/20 bg-emerald/10 px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-wide text-emerald">
            <Check size={11} /> 0% GST model · no medicals assumed
          </span>
          <span className="rounded-md border border-quote-foreground/10 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-quote-muted">Demo</span>
        </div>

        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-quote-muted">Illustrative homemaker shield</p>
          <p className="mono-number mt-2 text-[2rem] font-bold leading-none tracking-tight sm:text-[2.4rem]">{formatINR(metrics.approvedCover)}</p>
          <p className="mt-2 text-xs text-quote-muted">Independent 20-year pure term concept</p>
        </div>

        <div className="rounded-xl border border-quote-foreground/10 bg-quote-foreground/5 p-4">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-quote-muted"><WalletCards size={14} /> Illustrative pricing</div>
          <div className="mt-4 space-y-3">
            <div className="flex items-end justify-between gap-2">
              <span className="text-xs text-quote-muted">Monthly premium</span>
              <span className="mono-number text-base font-bold">{formatINR(metrics.monthlyPremium)}<span className="ml-1 text-[10px] font-medium text-quote-muted">/mo</span></span>
            </div>
            <div className="flex items-end justify-between gap-2">
              <span className="text-xs text-quote-muted">Annual total · 0% GST assumption</span>
              <span className="mono-number text-sm font-bold">{formatINR(metrics.annualPremium)}<span className="ml-1 text-[10px] font-medium text-quote-muted">/yr</span></span>
            </div>
            <div className="flex items-end justify-between gap-2 border-t border-quote-foreground/10 pt-3">
              <span className="text-xs text-quote-muted">Household cover jump</span>
              <span className="mono-number text-sm font-bold text-emerald">+{metrics.coverJumpPct}%</span>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={() => onOpenModal("issuance")}
            className="brand-gradient flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-extrabold text-brand-blue-foreground shadow-md transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <FileCheck2 size={15} /> Simulate Bundle & e-Sign <ArrowUpRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal("summary")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-quote-foreground/20 bg-quote-foreground/5 px-4 py-3 text-xs font-bold text-quote-foreground transition hover:bg-quote-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quote-foreground"
          >
            Preview family protection summary <ChevronRight size={14} />
          </button>
        </div>
        <p className="mt-4 flex items-start gap-1.5 text-[9px] leading-relaxed text-quote-muted"><Info size={11} className="mt-0.5 shrink-0" /> Estimates are fictional model outputs, not an offer, policy, or financial advice.</p>
      </div>
    </section>
  );
}

function ScaleWorkspace({
  adoptionRate,
  conversionRate,
  onAdoptionRate,
  onConversionRate,
  scale,
  approvedCover,
  annualPremium,
}: {
  adoptionRate: number;
  conversionRate: number;
  onAdoptionRate: (value: number) => void;
  onConversionRate: (value: number) => void;
  scale: ReturnType<typeof calculateScaleImpact>;
  approvedCover: number;
  annualPremium: number;
}) {
  return (
    <>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-blue"><BarChart3 size={13} /> Scale model <span className="text-border">/</span> Pan-India scenario</div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">What could a dual-shield model unlock?</h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">Adjust adoption assumptions to explore a hypothetical distribution opportunity across SBI Life&apos;s network.</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-amber/20 bg-amber-wash px-3.5 py-2.5 text-xs leading-5 text-amber"><Info size={15} className="shrink-0" /><span><strong>Scenario model.</strong> Results are not forecasts or actual business data.</span></div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon={<UsersRound size={17} />} label="New dual-shield policies" value={formatNumber(scale.newPolicies)} suffix="policies / yr" accent="blue" detail="from 12L eligible policy baseline" />
        <KpiCard icon={<ShieldCheck size={17} />} label="Incremental sum assured" value={`₹${formatNumber(scale.incrementalSumAssuredCr)} Cr`} suffix="annual modelled volume" accent="magenta" detail={`at ${formatINR(approvedCover)} shield per policy`} />
        <KpiCard icon={<WalletCards size={17} />} label="Incremental APE" value={`₹${scale.incrementalAPECr} Cr`} suffix="annualized premium equivalent" accent="amber" detail={`using ${formatINR(annualPremium)} annual premium`} />
        <KpiCard icon={<Activity size={17} />} label="13th-month persistency lift" value={`+${scale.persistencyLift}%`} suffix="modelled percentage points" accent="emerald" detail="illustrative relationship only" />
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Activity size={18} /></div>
            <div><h2 className="text-sm font-extrabold">Tune adoption assumptions</h2><p className="mt-0.5 text-[10px] text-muted-foreground">Live model · 12,00,000 eligible policies / year</p></div>
          </div>
          <RateSlider
            id="adoption-rate"
            label="Branch & agent adoption rate"
            detail="Network participation assumption"
            value={adoptionRate}
            min={5}
            max={40}
            onChange={onAdoptionRate}
          />
          <RateSlider
            id="conversion-rate"
            label="Point-of-sale dual-shield conversion"
            detail="Eligible policy conversion assumption"
            value={conversionRate}
            min={10}
            max={50}
            onChange={onConversionRate}
          />
          <div className="mt-5 grid grid-cols-2 gap-3">
            <NetworkStat icon={<BriefcaseBusiness size={15} />} number="3,10,486" label="agents · brief baseline" />
            <NetworkStat icon={<Landmark size={15} />} number="40,000+" label="partner branches · brief baseline" />
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-secondary/70 p-3 text-[10px] leading-relaxed text-muted-foreground"><Info size={13} className="mt-0.5 shrink-0 text-brand-blue" />The 12 lakh eligible-policy baseline and network counts are scenario assumptions supplied in the brief, not verified live SBI Life data.</div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-wash text-emerald"><Building2 size={18} /></div>
              <div><h2 className="text-sm font-extrabold">Illustrative rollout roadmap</h2><p className="mt-0.5 text-[10px] text-muted-foreground">A phased concept for discussion</p></div>
            </div>
            <span className="hidden rounded-full border border-border px-2.5 py-1 text-[9px] font-bold text-muted-foreground sm:inline-flex">12 MONTHS</span>
          </div>
          <div className="space-y-3">
            <RoadmapPhase number="01" period="M1–M3" title="Tier-2 / Tier-3 pilot" detail="500 branches · validate advisor workflow and household assumptions" tone="blue" status="PILOT CONCEPT" />
            <RoadmapPhase number="02" period="M4–M6" title="Bancassurance expansion" detail="Top 5,000 hubs · refine distribution training and customer journey" tone="magenta" status="EXPANSION CONCEPT" />
            <RoadmapPhase number="03" period="M7–M12" title="Pan-India agent rollout" detail="3.10L agent network · contingent on approvals and verified operating model" tone="emerald" status="SCALE CONCEPT" />
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber/20 bg-amber-wash p-3 text-[10px] leading-relaxed text-amber"><LockKeyhole size={13} className="mt-0.5 shrink-0" />This roadmap is a workshop illustration, not an approved SBI Life implementation plan.</div>
        </section>
      </div>
    </>
  );
}

function DemoModal({ name, metrics, onClose }: { name: Exclude<ModalName, null>; metrics: ReturnType<typeof calculateHousehold>; onClose: () => void }) {
  const isIssuancePreview = name === "issuance";
  const title = isIssuancePreview ? "Household Dual-Shield preview ready" : "Family protection summary";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-quote/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="demo-modal-title" className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl">
        <div className="relative overflow-hidden bg-quote px-6 pb-6 pt-7 text-quote-foreground sm:px-8">
          <button type="button" aria-label="Close dialog" onClick={onClose} className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full border border-quote-foreground/15 text-quote-muted transition hover:bg-quote-foreground/10 hover:text-quote-foreground"><X size={16} /></button>
          <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-emerald/15 text-emerald"><CircleCheck size={25} /></div>
          <span className="rounded-full border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.13em] text-emerald">{isIssuancePreview ? "Demo flow · no application submitted" : "Illustrative household certificate"}</span>
          <h2 id="demo-modal-title" className="mt-4 max-w-md text-2xl font-extrabold tracking-tight">{title}</h2>
          <p className="mt-2 max-w-md text-xs leading-5 text-quote-muted">{isIssuancePreview ? "This preview does not contact an insurer, verify identity, send an e-sign request, or issue a policy." : "A clear snapshot of the model inputs and the household protection concept they produce."}</p>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          {isIssuancePreview ? (
            <>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/50 p-4">
                <div><p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Simulated preview reference</p><p className="mono-number mt-1 text-sm font-bold">#SIM-GK-2026-8841</p></div>
                <div className="flex size-9 items-center justify-center rounded-full bg-emerald-wash text-emerald"><FileCheck2 size={17} /></div>
              </div>
              <div>
                <p className="mb-3 text-xs font-extrabold">Illustrative household cover snapshot</p>
                <div className="flex items-center gap-3 rounded-xl bg-secondary/60 p-4">
                  <div className="min-w-0 flex-1"><p className="text-[9px] font-semibold text-muted-foreground">Spouse cover model</p><p className="mono-number mt-1 text-sm font-bold">{formatINR(metrics.spouseCover)}</p></div>
                  <ArrowUpRight size={17} className="shrink-0 text-brand-blue" />
                  <div className="min-w-0 flex-1 text-right"><p className="text-[9px] font-semibold text-muted-foreground">Combined modelled cover</p><p className="mono-number mt-1 text-sm font-bold text-brand-blue">{formatINR(metrics.spouseCover + metrics.approvedCover)}</p></div>
                </div>
              </div>
              <div className="rounded-xl border border-amber/20 bg-amber-wash p-3.5 text-[10px] leading-relaxed text-amber"><Info size={13} className="mr-1.5 inline align-[-2px]" />No policy has been issued. The ID, e-sign journey, and processing time are not real.</div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <SummaryMetric label="Monthly care replacement" value={`${formatINR(metrics.adjustedMonthlyCare)} / mo`} />
                <SummaryMetric label="Modelled care HLV" value={formatINR(metrics.rawHlv)} />
                <SummaryMetric label="Illustrative shield" value={formatINR(metrics.approvedCover)} />
                <SummaryMetric label="Annual premium assumption" value={`${formatINR(metrics.annualPremium)} / yr`} />
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="mb-3 text-xs font-extrabold">Replacement care breakdown</p>
                <CareLine icon={<Baby size={14} />} title="Childcare & tutoring" amount={metrics.adjustedChildMonthlyCare} tone="blue" />
                <div className="my-2.5"><CareLine icon={<HeartHandshake size={14} />} title="Eldercare support" amount={metrics.adjustedElderMonthlyCare} tone="magenta" /></div>
                <CareLine icon={<House size={14} />} title="Household operations" amount={metrics.adjustedHomeMonthlyCare} tone="amber" />
              </div>
              <div className="rounded-xl bg-emerald-wash p-4">
                <p className="mb-2.5 flex items-center gap-2 text-xs font-extrabold text-emerald"><ShieldCheck size={15} /> Model guardrails</p>
                <ul className="space-y-2 text-[10px] leading-relaxed text-foreground/80">
                  <li className="flex gap-2"><Check size={13} className="mt-0.5 shrink-0 text-emerald" />Spouse cover parity cap: {formatINR(metrics.parityCap)}</li>
                  <li className="flex gap-2"><Check size={13} className="mt-0.5 shrink-0 text-emerald" />Graduate standalone floor: {metrics.approvedCover >= 5_000_000 ? "modelled" : "not applied"}</li>
                  <li className="flex gap-2"><Check size={13} className="mt-0.5 shrink-0 text-emerald" />0% GST is a model assumption; eligibility and actual pricing are unverified.</li>
                </ul>
              </div>
              <p className="text-[10px] leading-relaxed text-muted-foreground">Illustrative concept only. Not a policy document, financial advice, or an offer of insurance.</p>
            </>
          )}
          <button type="button" onClick={onClose} className="w-full rounded-xl bg-brand-blue px-4 py-3 text-xs font-extrabold text-brand-blue-foreground transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
            {isIssuancePreview ? "Back to Co-Pilot Calculator" : "Close Preview"}
          </button>
        </div>
      </section>
    </div>
  );
}

function CardHeading({ icon, number, title }: { icon: ReactNode; number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-5">
      <div className="flex size-9 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">{icon}</div>
      <div className="min-w-0">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-brand-blue">{number} / CO-PILOT</p>
        <h2 className="mt-0.5 text-sm font-extrabold">{title}</h2>
      </div>
      <span className="ml-auto flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground"><ChevronRight size={13} /></span>
    </div>
  );
}

function ToggleIcon({ active, icon }: { active: boolean; icon: ReactNode }) {
  return <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition ${active ? "bg-brand-blue/10 text-brand-blue" : "bg-secondary text-muted-foreground"}`}>{icon}</span>;
}

function TogglePill({ active }: { active: boolean }) {
  return <span className={`relative h-5 w-9 shrink-0 rounded-full transition ${active ? "bg-brand-blue" : "bg-border"}`}><span className={`absolute top-0.5 size-4 rounded-full bg-card shadow-sm transition-all ${active ? "left-[18px]" : "left-0.5"}`} /></span>;
}

function ToggleTile({ active, title, detail, icon, onClick, accent }: { active: boolean; title: string; detail: string; icon: ReactNode; onClick: () => void; accent: "amber" | "emerald" }) {
  const accentText = accent === "amber" ? "text-amber" : "text-emerald";
  const accentWash = accent === "amber" ? "bg-amber-wash" : "bg-emerald-wash";
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`rounded-xl border p-3 text-left transition ${active ? "border-brand-blue/25 bg-brand-blue/5" : "border-border bg-background hover:bg-secondary/50"}`}>
      <div className="mb-2 flex items-center justify-between gap-1"><span className={`flex size-8 items-center justify-center rounded-lg ${active ? `${accentWash} ${accentText}` : "bg-secondary text-muted-foreground"}`}>{icon}</span><TogglePill active={active} /></div>
      <span className="block text-[10px] font-extrabold leading-tight sm:text-[11px]">{title}</span>
      <span className="mt-1 block text-[9px] leading-4 text-muted-foreground">{detail}</span>
    </button>
  );
}

function CareLine({ icon, title, amount, tone }: { icon: ReactNode; title: string; amount: number; tone: "blue" | "magenta" | "amber" }) {
  const toneClass = tone === "blue" ? "text-brand-blue" : tone === "magenta" ? "text-magenta" : "text-amber";
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex min-w-0 items-center gap-2 text-[10px] font-semibold text-muted-foreground"><span className={toneClass}>{icon}</span><span className="truncate">{title}</span></span>
      <span className="mono-number shrink-0 text-[10px] font-bold text-foreground">{formatINR(amount)}<span className="ml-1 font-sans font-medium text-muted-foreground">/mo</span></span>
    </div>
  );
}

function Guardrail({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-emerald/10 bg-emerald-wash/55 px-3 py-2.5">
      <span className="mt-0.5 text-emerald">{icon}</span>
      <span><span className="block text-[10px] font-bold leading-4">{title}</span><span className="mt-0.5 block text-[9px] leading-4 text-muted-foreground">{detail}</span></span>
    </div>
  );
}

function KpiCard({ icon, label, value, suffix, accent, detail }: { icon: ReactNode; label: string; value: string; suffix: string; accent: "blue" | "magenta" | "amber" | "emerald"; detail: string }) {
  const iconClass = accent === "blue" ? "bg-brand-blue/10 text-brand-blue" : accent === "magenta" ? "bg-magenta-wash text-magenta" : accent === "amber" ? "bg-amber-wash text-amber" : "bg-emerald-wash text-emerald";
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold text-muted-foreground">{label}</p><p className="mono-number mt-3 text-2xl font-bold tracking-tight sm:text-[1.7rem]">{value}</p></div><div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>{icon}</div></div>
      <p className="mt-1 text-[9px] font-semibold text-muted-foreground">{suffix}</p>
      <p className="mt-3 border-t border-border pt-3 text-[9px] leading-4 text-muted-foreground">{detail}</p>
    </section>
  );
}

function RateSlider({ id, label, detail, value, min, max, onChange }: { id: string; label: string; detail: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  const percentage = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-start justify-between gap-3">
        <label htmlFor={id}><span className="block text-xs font-bold">{label}</span><span className="mt-1 block text-[9px] text-muted-foreground">{detail}</span></label>
        <span className="mono-number rounded-lg bg-brand-blue/10 px-2.5 py-1.5 text-sm font-bold text-brand-blue">{value}%</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) => onChange(clampNumber(Number(event.currentTarget.value), min, max, value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-brand-blue"
        style={{ background: `linear-gradient(to right, var(--color-brand-blue) ${percentage}%, var(--color-secondary) ${percentage}%)` }}
      />
      <div className="mt-1 flex justify-between text-[9px] font-medium text-muted-foreground"><span>{min}%</span><span>{max}%</span></div>
    </div>
  );
}

function NetworkStat({ icon, number, label }: { icon: ReactNode; number: string; label: string }) {
  return <div className="rounded-xl border border-border bg-background p-3"><div className="mb-2 flex items-center gap-1.5 text-brand-blue">{icon}<span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Network reference</span></div><p className="mono-number text-sm font-bold">{number}</p><p className="mt-0.5 text-[9px] text-muted-foreground">{label}</p></div>;
}

function RoadmapPhase({ number, period, title, detail, tone, status }: { number: string; period: string; title: string; detail: string; tone: "blue" | "magenta" | "emerald"; status: string }) {
  const toneClass = tone === "blue" ? "bg-brand-blue text-brand-blue-foreground" : tone === "magenta" ? "bg-magenta text-brand-blue-foreground" : "bg-emerald text-brand-blue-foreground";
  const connectorClass = tone === "blue" ? "bg-brand-blue/25" : tone === "magenta" ? "bg-magenta/25" : "bg-emerald/25";
  return (
    <div className="relative flex gap-3 rounded-xl border border-border bg-background p-4">
      <div className="flex flex-col items-center"><span className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold ${toneClass}`}>{number}</span>{number !== "03" && <span className={`mt-2 h-full min-h-4 w-px ${connectorClass}`} />}</div>
      <div className="min-w-0 flex-1 pb-1">
        <div className="mb-1 flex flex-wrap items-center gap-2"><span className="rounded-full bg-secondary px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-muted-foreground">{period}</span><span className="text-[8px] font-bold uppercase tracking-wider text-brand-blue">{status}</span></div>
        <p className="text-xs font-extrabold">{title}</p>
        <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{detail}</p>
      </div>
      {number === "03" ? <ArrowUpRight size={15} className="mt-1 shrink-0 text-muted-foreground" /> : <ArrowDownRight size={15} className="mt-1 shrink-0 text-muted-foreground" />}
    </div>
  );
}

function SummaryMetric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-border bg-background p-3"><p className="text-[9px] font-semibold text-muted-foreground">{label}</p><p className="mono-number mt-1.5 text-xs font-bold">{value}</p></div>;
}