import SddDashboard from "./_components/SddDashboard";
import { specsData, learningEvents, gateEffectiveness } from "./data";

export default function DashboardPage() {
  return (
    <SddDashboard
      specsData={specsData}
      learningEvents={learningEvents}
      gateEffectiveness={gateEffectiveness}
    />
  );
}
