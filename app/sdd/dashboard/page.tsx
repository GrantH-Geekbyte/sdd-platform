// WHY: This is the demo page for the open-source @geekbyte/sdd-metrics/dashboard
// component. It showcases the SddDashboard with sample data. GeekByte-specific
// branding and narrative live in the GeekByte website repo (separate project).

"use client";

import { SddDashboard } from "@geekbyte/sdd-metrics/dashboard";
import { sampleReport, sampleAnnotations } from "../../../sdd-metrics/examples/sample-report";

export default function DashboardPage() {
  return (
    <SddDashboard
      report={sampleReport}
      annotations={sampleAnnotations}
      config={{
        projectName: "SDD Sample Project",
        subtitle: "Open-source dashboard demo with sample data",
      }}
    />
  );
}
