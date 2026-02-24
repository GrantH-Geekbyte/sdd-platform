export interface SpecData {
  id: string;
  title: string;
  aiMin: number;
  humanLow: number;
  humanHigh: number;
  sLow: number;
  sHigh: number;
  tier: string;
  status: string;
  fp: boolean | null;
  gated: boolean;
  gateNote?: string;
  note?: string;
  flag?: string;
  hasCatch?: boolean;
}

export interface LearningEvent {
  type: "escape" | "catch" | "gap";
  id: string;
  spec: string;
  desc: string;
  gate: string;
  sev?: string;
  impact: string;
}

export interface GateEffectivenessData {
  gate: string;
  rate: number;
  pass: string;
  note: string;
}

export interface DashboardProps {
  specsData: SpecData[];
  learningEvents: LearningEvent[];
  gateEffectiveness: GateEffectivenessData[];
}

export type TabId = "pipeline" | "metrics";
