// Composed views
export { SddDashboard } from "./views/SddDashboard.js";
export type { SddDashboardProps } from "./views/SddDashboard.js";
export { SddMetricsView } from "./views/SddMetricsView.js";
export type { SddMetricsViewProps } from "./views/SddMetricsView.js";
export { SddPipelineView } from "./views/SddPipelineView.js";

// Individual chart components (data-driven)
export { SummaryCards } from "./components/SummaryCards.js";
export { GateCorrelation } from "./components/GateCorrelation.js";
export { StandardTierBreakout } from "./components/StandardTierBreakout.js";
export { SpeedupChart } from "./components/SpeedupChart.js";
export { TimeComparison } from "./components/TimeComparison.js";
export { GateEffectivenessChart } from "./components/GateEffectivenessChart.js";
export { LearningEvents } from "./components/LearningEvents.js";
export { MetricsTable } from "./components/MetricsTable.js";

// Methodology components (static)
export { PipelineDiagram } from "./components/PipelineDiagram.js";
export { LoopAndEscape } from "./components/LoopAndEscape.js";
export { TierScale } from "./components/TierScale.js";
export { CorePrinciples } from "./components/CorePrinciples.js";
export { AdoptionTimeline } from "./components/AdoptionTimeline.js";

// Shared primitives
export { TierBadge, Tooltip, Card } from "./components/shared.js";

// Theme and helpers
export { C, FONT_STACK, tierColor, fmt, fmtRange } from "./theme.js";
export {
  displayTier,
  displayStatus,
  displayGateName,
  fpToBoolean,
  getGateDisplayRate,
  getGatePassString,
} from "./helpers.js";

// Types
export type {
  Annotations,
  SpecAnnotation,
  GateAnnotation,
  DashboardConfig,
  TabId,
} from "./types.js";
