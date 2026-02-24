"use client";

import { useState } from "react";
import { C, FONT_STACK } from "./theme";
import type { DashboardProps, TabId } from "./types";
import Header from "./Header";
import PipelineTab from "./PipelineTab";
import MetricsTab from "./MetricsTab";
import Footer from "./Footer";

export default function SddDashboard({
  specsData,
  learningEvents,
  gateEffectiveness,
}: DashboardProps) {
  const [tab, setTab] = useState<TabId>("pipeline");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily: FONT_STACK,
        color: C.text,
      }}
    >
      <Header tab={tab} onTabChange={setTab} />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "20px 28px 50px",
        }}
      >
        {tab === "pipeline" ? (
          <PipelineTab />
        ) : (
          <MetricsTab
            specsData={specsData}
            learningEvents={learningEvents}
            gateEffectiveness={gateEffectiveness}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}
