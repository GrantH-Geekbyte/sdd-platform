import { useState, useEffect } from "react";

// ============================================================
// SDD Pipeline Presentation — GeekByte LLC
// PE CTO Meeting | February 2026 | v3
// ============================================================

const C = {
  bg: "#0B1120",
  bgCard: "#111827",
  border: "#1E3A5F",
  primary: "#1F4E79",
  primaryMed: "#2E75B6",
  accent: "#4A90D9",
  accentBright: "#60A5FA",
  amber: "#F59E0B",
  amberDark: "#D97706",
  amberLight: "#FCD34D",
  green: "#10B981",
  greenDark: "#059669",
  red: "#EF4444",
  redDark: "#DC2626",
  text: "#E2E8F0",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  white: "#FFFFFF",
  trivial: "#6B7280",
  standard: "#2E75B6",
  complex: "#F97316",
  critical: "#EF4444",
};

// ============================================================
// DATA — from velocity-baseline.md (Feb 2026)
// ============================================================
const specsData = [
  { id: "SPEC-001", title: "Fix About Page 404", aiMin: 35, humanLow: 360, humanHigh: 510, sLow: 10, sHigh: 15, tier: "Standard", status: "Deployed", fp: null, gated: true, note: "Pre-SDD (retroactive)" },
  { id: "SPEC-002", title: "Playwright Test Framework", aiMin: 68, humanLow: 750, humanHigh: 990, sLow: 11, sHigh: 15, tier: "Standard", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-003", title: "GitHub Projects Board", aiMin: 26, humanLow: 135, humanHigh: 180, sLow: 5, sHigh: 7, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-004", title: "Calibrate Playwright Tests", aiMin: 13, humanLow: 90, humanHigh: 120, sLow: 7, sHigh: 9, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-005", title: "Support Ticket Integration", aiMin: 25, humanLow: 180, humanHigh: 240, sLow: 7, sHigh: 10, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-006", title: "Work Assignment Workflow", aiMin: 26, humanLow: 150, humanHigh: 180, sLow: 6, sHigh: 7, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-007", title: "CI/CD Pipeline Integration", aiMin: 30, humanLow: 360, humanHigh: 450, sLow: 12, sHigh: 15, tier: "Standard", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-008", title: "Auto-Issue on Smoke Fail", aiMin: 12, humanLow: 150, humanHigh: 210, sLow: 12, sHigh: 17, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-009", title: "Slack Notifications", aiMin: 33, humanLow: 270, humanHigh: 330, sLow: 8, sHigh: 10, tier: "Trivial", status: "Deployed", fp: true, gated: true },
  { id: "SPEC-015", title: "GA4 Integration", aiMin: 190, humanLow: 345, humanHigh: 465, sLow: 1.8, sHigh: 2.4, tier: "Standard", status: "Deployed", fp: false, gated: false, gateNote: "Arch gate present but didn't catch vercel.json config conflict across specs. Gate was weak, not skipped — review didn't verify config file interactions." },
  { id: "SPEC-016", title: "Fix Vercel Auto-Deployment", aiMin: 90, humanLow: 135, humanHigh: 210, sLow: 2, sHigh: 2.5, tier: "Standard", status: "Deployed", fp: true, gated: true, flag: "Investigation-heavy" },
  { id: "SPEC-017", title: "Remove CEO Brief Gate", aiMin: 90, humanLow: 330, humanHigh: 435, sLow: 4, sHigh: 5, tier: "Standard", status: "Deployed", fp: false, gated: true, hasCatch: true },
  { id: "SPEC-019", title: "Contact Form (Vercel+Resend)", aiMin: 225, humanLow: 345, humanHigh: 420, sLow: 1.5, sHigh: 2, tier: "Standard", status: "Deployed", fp: false, gated: false, gateNote: "Originally classified Trivial — arch gate skipped per tier rules. Spec gate missed that Vercel Forms doesn't exist. Tier later upgraded to Standard, but upstream damage was done. Only High-severity production escape came from this spec." },
  { id: "SPEC-021", title: "SDD Methodology Landing Page", aiMin: 80, humanLow: 780, humanHigh: 1080, sLow: 10, sHigh: 14, tier: "Standard", status: "Deployed", fp: true, gated: true },
];

const learningEvents = [
  { type: "escape", id: "INC-019-002", spec: "SPEC-019", desc: "FormData vs JSON content-type bug", gate: "QA Gate", sev: "High", impact: "Contact form broken ~12 hours" },
  { type: "escape", id: "ESC-CSS-001", spec: "Pre-SDD", desc: "Missing -webkit-backdrop-filter for Safari/iOS", gate: "QA Gate", sev: "Cosmetic", impact: "Blur effects not rendering on Safari" },
  { type: "escape", id: "ESC-CSS-002", spec: "Pre-SDD", desc: "Mobile hero layout — desktop CSS specificity leak", gate: "QA Gate", sev: "Cosmetic", impact: "Wrong order/alignment on mobile" },
  { type: "catch", id: "CATCH-014-001", spec: "SPEC-017", desc: "Missing test file update on feature removal", gate: "CI/CD", impact: "Caught pre-merge by pipeline" },
  { type: "catch", id: "CATCH-015-001", spec: "SPEC-015", desc: "vercel.json routing conflicts block deploy", gate: "Staging", impact: "Caught by smoke tests before users" },
  { type: "catch", id: "CATCH-019-001", spec: "SPEC-019", desc: "Assumed Vercel Forms existed; pivoted to serverless", gate: "Dev", impact: "Architecture pivot before implementation" },
  { type: "gap", id: "GAP-019-003", spec: "SPEC-019", desc: "API key exposure risk in conversation", gate: "Spec Gate", impact: "No NFR for secrets management" },
  { type: "gap", id: "GAP-021-001", spec: "SPEC-021", desc: "Tests run without local dev server (188 false failures)", gate: "QA Gate", impact: "Wasted debugging time" },
  { type: "gap", id: "GAP-021-002", spec: "SPEC-021", desc: "Feature branch created after implementation", gate: "Deploy Gate", impact: "Working directory conflicts" },
];

const gateEffectiveness = [
  { gate: "Spec Gate", rate: 93, pass: "13/14", note: "Missed platform assumption (SPEC-019)" },
  { gate: "Arch Gate", rate: 100, pass: "14/14", note: "Caught routing conflicts, SEO decisions" },
  { gate: "QA Gate", rate: 79, pass: "11/14", note: "Strongest catch rate — 3 pre-prod catches" },
  { gate: "Deploy Gate", rate: 86, pass: "12/14", note: "Config issues in SPEC-015/016" },
];

// ============================================================
// HELPERS
// ============================================================
const fmt = (m) => m >= 60 ? `${Math.floor(m/60)}h${m%60 ? ` ${m%60}m` : ""}` : `${m}m`;
const fmtRange = (lo, hi) => {
  const f = (m) => { const h = m/60; return h%1===0 ? `${h}` : `${h.toFixed(1)}`; };
  return `${f(lo)}–${f(hi)}h`;
};
const tierColor = (t) => ({Trivial:C.trivial,Standard:C.standard,Complex:C.complex,Critical:C.critical})[t]||C.textDim;

function TierBadge({tier, small}) {
  const c = tierColor(tier);
  return <span style={{display:"inline-block",padding:small?"1px 7px":"2px 10px",borderRadius:4,fontSize:small?9:11,fontWeight:600,letterSpacing:"0.05em",textTransform:"uppercase",background:c+"22",color:c,border:`1px solid ${c}44`}}>{tier}</span>;
}

function Tooltip({children, text}) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({x:0,y:0});

  const handleEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({x: rect.left + rect.width/2, y: rect.top});
    setShow(true);
  };

  return (
    <span
      onMouseEnter={handleEnter}
      onMouseLeave={() => setShow(false)}
      style={{cursor:"help",position:"relative",display:"inline-flex",alignItems:"center"}}
    >
      {children}
      {show && (
        <span style={{
          position:"fixed",
          left: Math.min(Math.max(pos.x - 150, 8), typeof window !== 'undefined' ? window.innerWidth - 320 : 600),
          top: pos.y - 8,
          transform:"translateY(-100%)",
          zIndex:9999,
          width:300,
          padding:"10px 14px",
          borderRadius:8,
          background:"#1a2332",
          border:`1px solid ${C.amber}55`,
          color:C.text,
          fontSize:11,
          lineHeight:1.5,
          boxShadow:"0 8px 24px rgba(0,0,0,0.5)",
          pointerEvents:"none",
        }}>
          <span style={{display:"block",fontWeight:600,color:C.amberLight,marginBottom:4,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>Gate Discipline Note</span>
          {text}
        </span>
      )}
    </span>
  );
}

function Card({label,value,sub,color,icon}) {
  return (
    <div style={{background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:12,padding:"18px 20px",flex:1,minWidth:160}}>
      <div style={{fontSize:11,color:C.textMuted,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>{icon&&<span style={{marginRight:5}}>{icon}</span>}{label}</div>
      <div style={{fontSize:28,fontWeight:700,color:color||C.white,lineHeight:1.1}}>{value}</div>
      {sub&&<div style={{fontSize:11,color:C.textDim,marginTop:5}}>{sub}</div>}
    </div>
  );
}

// ============================================================
// SECTION 1: PIPELINE
// ============================================================
function PipelineDiagram() {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 200); }, []);

  const stages = [
    {label:"PM-Spec\nAgent",ai:true},
    {label:"Spec\nGate",ai:false},
    {label:"Architect\nReview",ai:true},
    {label:"Arch\nGate",ai:false},
    {label:"Implement\n& Test",ai:true},
    {label:"QA\nGate",ai:false},
    {label:"Deploy",ai:true},
    {label:"Deploy\nGate",ai:false},
    {label:"Production",ai:true,final:true},
  ];

  return (
    <div style={{overflowX:"auto",padding:"10px 0"}}>
      <div style={{
        display:"flex",alignItems:"center",justifyContent:"center",
        gap:0,minWidth:820,padding:"16px 8px",
        opacity:show?1:0,transform:show?"translateY(0)":"translateY(10px)",
        transition:"all 0.6s ease-out",
      }}>
        {stages.map((s,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center"}}>
            {s.ai ? (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                <div style={{
                  padding:"10px 14px",borderRadius:9,minWidth:90,textAlign:"center",
                  background:`linear-gradient(135deg, ${C.primary}, ${C.primaryMed})`,
                  boxShadow:`0 3px 16px ${C.primary}55`,
                  border:`1px solid ${C.accent}33`,
                  ...(s.final ? {background:`linear-gradient(135deg, ${C.greenDark}, ${C.green})`,boxShadow:`0 3px 16px ${C.green}44`,border:`1px solid ${C.green}55`} : {}),
                }}>
                  <span style={{fontSize:11,fontWeight:600,color:C.white,whiteSpace:"pre-line",lineHeight:1.3}}>{s.label}</span>
                </div>
                <span style={{fontSize:8,color:s.final?C.green:C.accent,textTransform:"uppercase",letterSpacing:"0.1em"}}>{s.final?"Live":"AI Agent"}</span>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                <div style={{
                  width:40,height:40,borderRadius:"50%",
                  background:`linear-gradient(135deg, ${C.amber}, ${C.amberDark})`,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  boxShadow:`0 0 16px ${C.amber}44`,border:`2px solid ${C.amberLight}55`,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.bg} strokeWidth="2.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <span style={{fontSize:9,color:C.amberLight,fontWeight:600,textAlign:"center",whiteSpace:"pre-line",lineHeight:1.3,maxWidth:65}}>{s.label}</span>
                <span style={{fontSize:8,color:C.amber,textTransform:"uppercase",letterSpacing:"0.1em"}}>Human</span>
              </div>
            )}
            {i < stages.length - 1 && (
              <svg width="24" height="10" viewBox="0 0 24 10" style={{margin:"0 1px",flexShrink:0}}>
                <line x1="0" y1="5" x2="18" y2="5" stroke={C.accent} strokeWidth="1.5" strokeOpacity="0.5"/>
                <polygon points="16,1.5 24,5 16,8.5" fill={C.accent} opacity="0.6"/>
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function LoopAndEscape() {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 900); }, []);
  return (
    <div style={{opacity:show?1:0,transition:"opacity 0.8s",marginTop:8}}>
      <div style={{display:"flex",justifyContent:"center",gap:20,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 16px",borderRadius:8,background:C.green+"12",border:`1px solid ${C.green}33`}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="2" strokeLinecap="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
          <span style={{fontSize:11,color:C.green}}>Learning Loop: Gates → Pattern Libraries → Improved Future Specs</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 16px",borderRadius:8,background:C.red+"12",border:`1px solid ${C.red}33`}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.red} strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span style={{fontSize:11,color:C.red}}>Escape Path: Production → Trace to Origin Gate → Root Cause → Pattern Update</span>
        </div>
      </div>
    </div>
  );
}

function TierScale() {
  const tiers = [
    {name:"Trivial",color:C.trivial,desc:"Config, copy, dependency bumps",gates:"Spec gate only",bars:1},
    {name:"Standard",color:C.standard,desc:"Bug fixes, small features, integrations",gates:"All gates (inline arch/deploy)",bars:3},
    {name:"Complex",color:C.complex,desc:"New features, major refactors",gates:"All gates, full checklists",bars:4},
    {name:"Critical",color:C.critical,desc:"Security, payments, PII, core domain",gates:"Enhanced + 2nd reviewer",bars:5},
  ];
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,margin:"16px 0"}}>
      {tiers.map((t)=>(
        <div key={t.name} style={{background:C.bgCard,borderRadius:10,border:`1px solid ${t.color}44`,padding:14,textAlign:"center",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:`${t.bars*20}%`,background:`linear-gradient(to top, ${t.color}18, transparent)`}}/>
          <div style={{fontSize:13,fontWeight:700,color:t.color,marginBottom:3,position:"relative"}}>{t.name}</div>
          <div style={{fontSize:9.5,color:C.textMuted,marginBottom:6,position:"relative",lineHeight:1.4}}>{t.desc}</div>
          <div style={{display:"flex",justifyContent:"center",gap:2,marginBottom:4,position:"relative"}}>
            {Array.from({length:t.bars}).map((_,j)=>(
              <div key={j} style={{width:5,height:14+j*3,borderRadius:2,background:t.color,opacity:0.55+j*0.1}}/>
            ))}
          </div>
          <div style={{fontSize:8.5,color:C.textDim,position:"relative"}}>{t.gates}</div>
        </div>
      ))}
    </div>
  );
}

function PEBridge() {
  const points = [
    {icon:"🔄",title:"M&A Integration",desc:"Pattern libraries and specs capture institutional knowledge. New teams inherit process, not tribal knowledge. Day-one productivity on integrations."},
    {icon:"👤",title:"CTO Transitions",desc:"Gate ownership + documented patterns = transferable process. When leadership changes, the methodology and its encoded decisions persist."},
    {icon:"📊",title:"Due Diligence Signal",desc:"Velocity metrics (escape rate, first-pass rate, cycle time by tier) give real signal on engineering health — not vanity metrics."},
  ];
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.accent}33`,padding:18,marginTop:16}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.accentBright,margin:"0 0 12px"}}>Why This Matters for Portfolio Companies</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
        {points.map((p,i)=>(
          <div key={i} style={{padding:"10px 12px",borderRadius:8,background:C.primary+"15",border:`1px solid ${C.primary}33`}}>
            <div style={{fontSize:16,marginBottom:4}}>{p.icon}</div>
            <div style={{fontSize:11,fontWeight:600,color:C.accent,marginBottom:4}}>{p.title}</div>
            <div style={{fontSize:10.5,color:C.textMuted,lineHeight:1.5}}>{p.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdoptionTimeline() {
  const phases = [
    {label:"Foundation",weeks:"Wk 1–2",desc:"Fork patterns, assign gate owners, configure agents. Zero delivery impact.",color:C.accent,active:false},
    {label:"Parallel",weeks:"Wk 3–8",desc:"Run SDD alongside Scrum. 2–3 pilot specs. Sprint commitments intact.",color:C.green,active:false},
    {label:"Ceremony Reduction",weeks:"Wk 9–16",desc:"Replace planning with spec review. Standups → exception-based.",color:C.amber,active:false},
    {label:"Full SDD",weeks:"Ongoing",desc:"SDD primary process. Retained ceremonies serve SDD purposes.",color:C.accentBright,active:false},
  ];
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginTop:12}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 4px"}}>Adoption: No Delivery Pause Required</h3>
      <p style={{fontSize:10.5,color:C.textDim,margin:"0 0 12px"}}>SDD runs alongside existing Scrum — parallel operation keeps sprint commitments intact</p>
      <div style={{display:"flex",gap:6}}>
        {phases.map((p,i)=>(
          <div key={i} style={{flex:1,position:"relative"}}>
            <div style={{padding:"10px 10px",borderRadius:8,background:p.color+"12",border:`1px solid ${p.color}33`,height:"100%"}}>
              <div style={{fontSize:10,color:p.color,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:2}}>{p.label}</div>
              <div style={{fontSize:9,color:p.color,opacity:0.7,marginBottom:4}}>{p.weeks}</div>
              <div style={{fontSize:9.5,color:C.textMuted,lineHeight:1.4}}>{p.desc}</div>
            </div>
            {i < phases.length - 1 && (
              <div style={{position:"absolute",right:-5,top:"50%",transform:"translateY(-50%)",zIndex:2}}>
                <svg width="8" height="10" viewBox="0 0 8 10"><polygon points="0,0 8,5 0,10" fill={C.textDim} opacity="0.4"/></svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div>
      <div style={{textAlign:"center",marginBottom:20}}>
        <h2 style={{fontSize:24,fontWeight:700,color:C.white,margin:0,letterSpacing:"-0.02em"}}>SDD Pipeline Architecture</h2>
        <p style={{fontSize:13,color:C.textMuted,margin:"6px 0 0"}}>AI agents execute. Humans judge. Every gate generates organizational knowledge.</p>
      </div>

      <div style={{background:C.bgCard,borderRadius:14,border:`1px solid ${C.border}`,padding:"24px 16px 16px",marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"center",gap:20,marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:12,height:12,borderRadius:3,background:`linear-gradient(135deg, ${C.primary}, ${C.primaryMed})`}}/>
            <span style={{fontSize:10,color:C.textMuted}}>AI Execution Stage</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:12,height:12,borderRadius:"50%",background:`linear-gradient(135deg, ${C.amber}, ${C.amberDark})`}}/>
            <span style={{fontSize:10,color:C.textMuted}}>Human Judgment Gate</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:12,height:12,borderRadius:3,background:`linear-gradient(135deg, ${C.greenDark}, ${C.green})`}}/>
            <span style={{fontSize:10,color:C.textMuted}}>Production</span>
          </div>
        </div>
        <PipelineDiagram />
        <LoopAndEscape />
      </div>

      <div style={{textAlign:"center",marginBottom:10}}>
        <h3 style={{fontSize:15,fontWeight:600,color:C.text,margin:0}}>Adaptive Depth: Process Scales with Risk</h3>
        <p style={{fontSize:11,color:C.textDim,margin:"3px 0 0"}}>Trivial tasks move fast. Critical changes get rigorous review. No one-size-fits-all.</p>
      </div>
      <TierScale />

      <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginTop:16}}>
        <h3 style={{fontSize:13,fontWeight:600,color:C.accentBright,margin:"0 0 12px"}}>Core Principles</h3>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
          {[
            {title:"Specification as Contract",desc:"AI can't infer intent. Structured specs make execution deterministic — no creative interpretation."},
            {title:"Verification Over Trust",desc:"Every AI output passes human judgment gates with evidence-of-engagement requirements. Not bureaucracy — quality assurance."},
            {title:"Self-Improving System",desc:"Every gate event feeds learning loops. Pattern libraries update. The methodology gets measurably better with each spec."},
          ].map((x,i)=>(
            <div key={i} style={{padding:"10px 12px",borderRadius:8,background:C.primary+"15",border:`1px solid ${C.primary}33`}}>
              <div style={{fontSize:11,fontWeight:600,color:C.accent,marginBottom:5}}>{x.title}</div>
              <div style={{fontSize:10.5,color:C.textMuted,lineHeight:1.5}}>{x.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <PEBridge />
      <AdoptionTimeline />

      <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginTop:12}}>
        <h3 style={{fontSize:13,fontWeight:600,color:C.amberLight,margin:"0 0 10px"}}>The Core Insight</h3>
        <p style={{fontSize:12,color:C.textMuted,lineHeight:1.7,margin:0}}>
          The scarce resource in AI-native development is <span style={{color:C.white,fontWeight:600}}>not code generation</span> — it's <span style={{color:C.amberLight,fontWeight:600}}>human judgment</span> about what to build, how to verify it, and when to deploy it. SDD concentrates human attention where it has the highest leverage and delegates execution to AI agents in a structured, verified pipeline. More AI tooling without this structure just generates more low-quality output faster.
        </p>
      </div>
    </div>
  );
}

// ============================================================
// SECTION 2: METRICS
// ============================================================

function GateCorrelation() {
  const gated = specsData.filter(s=>s.gated);
  const skipped = specsData.filter(s=>!s.gated);
  const avg = (arr) => arr.reduce((a,s)=>a+(s.sLow+s.sHigh)/2,0)/arr.length;
  const avgG = avg(gated);
  const avgS = avg(skipped);

  return (
    <div style={{background:`linear-gradient(135deg, ${C.primary}22, ${C.amber}11)`,borderRadius:12,border:`1px solid ${C.amber}44`,padding:22,marginBottom:16}}>
      <h3 style={{fontSize:15,fontWeight:700,color:C.amberLight,margin:"0 0 14px",textAlign:"center"}}>Gate Discipline Directly Correlates with Speedup</h3>
      <div style={{display:"flex",gap:20,justifyContent:"center",alignItems:"stretch"}}>
        <div style={{flex:1,maxWidth:260,padding:18,borderRadius:10,background:C.green+"15",border:`1px solid ${C.green}44`,textAlign:"center"}}>
          <div style={{fontSize:10,color:C.green,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Gates Enforced ({gated.length} specs)</div>
          <div style={{fontSize:34,fontWeight:800,color:C.green}}>{avgG.toFixed(1)}x</div>
          <div style={{fontSize:11,color:C.textMuted,marginTop:3}}>avg speedup (range 4–17x)</div>
          <div style={{fontSize:10,color:C.greenDark,marginTop:7,fontWeight:600}}>Escapes (High+): 0</div>
        </div>
        <div style={{flex:1,maxWidth:260,padding:18,borderRadius:10,background:C.red+"12",border:`1px solid ${C.red}44`,textAlign:"center"}}>
          <div style={{fontSize:10,color:C.red,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Gates Skipped/Weak ({skipped.length} specs)</div>
          <div style={{fontSize:34,fontWeight:800,color:C.red}}>{avgS.toFixed(1)}x</div>
          <div style={{fontSize:11,color:C.textMuted,marginTop:3}}>avg speedup (range 1.5–2.4x)</div>
          <div style={{fontSize:10,color:C.redDark,marginTop:7,fontWeight:600}}>1 High escape (FormData bug)</div>
        </div>
      </div>
      <p style={{fontSize:11,color:C.textMuted,textAlign:"center",margin:"14px 0 0",lineHeight:1.5}}>
        Human judgment gates are what makes AI execution reliable — not more AI tooling.
      </p>
      <p style={{fontSize:10,color:C.textDim,textAlign:"center",margin:"6px 0 0",lineHeight:1.5,fontStyle:"italic"}}>
        "Skipped/Weak" includes: under-classification bypassing gates (SPEC-019 was Trivial → arch gate skipped) and gate reviews that didn't catch cross-spec config interactions (SPEC-015). Both generated learning events that updated patterns.
      </p>
    </div>
  );
}

function StandardTierBreakout() {
  const standard = specsData.filter(s => s.tier === "Standard");
  const trivial = specsData.filter(s => s.tier === "Trivial");
  const avgStd = standard.reduce((a,s) => a + (s.sLow+s.sHigh)/2, 0) / standard.length;
  const avgTriv = trivial.reduce((a,s) => a + (s.sLow+s.sHigh)/2, 0) / trivial.length;
  const stdFP = standard.filter(s => s.fp === true).length;

  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginBottom:16}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 4px"}}>Speedup by Tier — The Real Engineering Story</h3>
      <p style={{fontSize:10,color:C.textDim,margin:"0 0 14px"}}>Standard tier represents meaningful engineering work. Trivial tier is pipeline setup and config.</p>
      <div style={{display:"flex",gap:14}}>
        <div style={{flex:1,padding:14,borderRadius:10,background:C.standard+"12",border:`1px solid ${C.standard}40`,textAlign:"center"}}>
          <div style={{fontSize:10,color:C.standard,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4,fontWeight:600}}>Standard ({standard.length} specs)</div>
          <div style={{fontSize:30,fontWeight:800,color:C.standard}}>{avgStd.toFixed(1)}x</div>
          <div style={{fontSize:10,color:C.textMuted,marginTop:3}}>avg speedup (1.5–15x range)</div>
          <div style={{fontSize:10,color:C.textDim,marginTop:6}}>{stdFP}/{standard.length} first-pass ({((stdFP/standard.length)*100).toFixed(0)}%)</div>
          <div style={{fontSize:9.5,color:C.textDim,marginTop:3,fontStyle:"italic"}}>Includes test frameworks, CI/CD, integrations, landing pages</div>
        </div>
        <div style={{flex:1,padding:14,borderRadius:10,background:C.trivial+"12",border:`1px solid ${C.trivial}40`,textAlign:"center"}}>
          <div style={{fontSize:10,color:C.trivial,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4,fontWeight:600}}>Trivial ({trivial.length} specs)</div>
          <div style={{fontSize:30,fontWeight:800,color:C.trivial}}>{avgTriv.toFixed(1)}x</div>
          <div style={{fontSize:10,color:C.textMuted,marginTop:3}}>avg speedup (5–17x range)</div>
          <div style={{fontSize:10,color:C.textDim,marginTop:6}}>6/6 first-pass (100%)</div>
          <div style={{fontSize:9.5,color:C.textDim,marginTop:3,fontStyle:"italic"}}>GitHub config, labels, templates, workflow setup</div>
        </div>
      </div>
    </div>
  );
}

function SpeedupChart() {
  const sorted = [...specsData].sort((a,b)=>((b.sLow+b.sHigh)/2)-((a.sLow+a.sHigh)/2));
  const max = Math.max(...specsData.map(s=>s.sHigh));

  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginBottom:16}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 3px"}}>Speedup Factor by Spec</h3>
      <p style={{fontSize:10,color:C.textDim,margin:"0 0 12px"}}>Sorted by speedup · Color = tier · <span style={{color:C.red}}>⚠ = gates skipped/weak (hover for detail)</span></p>
      {sorted.map(s=>{
        const avg = (s.sLow+s.sHigh)/2;
        const w = (avg/max)*100;
        const tc = tierColor(s.tier);
        const barC = s.gated ? tc : C.red+"AA";
        return (
          <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
            <div style={{width:80,fontSize:9.5,color:C.textMuted,textAlign:"right",flexShrink:0,fontFamily:"monospace"}}>{s.id}</div>
            <div style={{flex:1,height:20,background:C.bg,borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:3,width:`${w}%`,background:`linear-gradient(90deg, ${barC}, ${barC}CC)`,display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:6,transition:"width 0.8s ease-out"}}>
                <span style={{fontSize:9.5,fontWeight:700,color:C.white}}>{s.sLow===s.sHigh?`${s.sLow}x`:`${s.sLow}–${s.sHigh}x`}</span>
              </div>
            </div>
            <TierBadge tier={s.tier} small />
            {!s.gated&&<Tooltip text={s.gateNote||"Gates skipped or weak enforcement"}><span style={{fontSize:9,color:C.red,fontWeight:600}}>⚠</span></Tooltip>}
          </div>
        );
      })}
    </div>
  );
}

function TimeComparison() {
  const maxH = Math.max(...specsData.map(s=>s.humanHigh));
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 12px"}}>AI Time vs Human Estimate</h3>
      {specsData.map(s=>(
        <div key={s.id} style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
          <div style={{width:72,fontSize:9,color:C.textMuted,textAlign:"right",flexShrink:0,fontFamily:"monospace"}}>{s.id}</div>
          <div style={{flex:1,position:"relative",height:16}}>
            <div style={{position:"absolute",top:0,left:0,height:"100%",width:`${(s.humanHigh/maxH)*100}%`,background:C.textDim+"33",borderRadius:2}}/>
            <div style={{position:"absolute",top:2,left:0,height:12,width:`${Math.max((s.aiMin/maxH)*100,0.5)}%`,background:`linear-gradient(90deg, ${C.accent}, ${C.accentBright})`,borderRadius:2,minWidth:3}}/>
          </div>
          <div style={{width:48,fontSize:8.5,color:C.textDim,textAlign:"right",flexShrink:0}}>{fmt(s.aiMin)}</div>
        </div>
      ))}
      <div style={{display:"flex",gap:14,marginTop:10,justifyContent:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <div style={{width:10,height:6,borderRadius:1,background:C.accent}}/><span style={{fontSize:9.5,color:C.textMuted}}>AI Time</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <div style={{width:10,height:6,borderRadius:1,background:C.textDim+"44"}}/><span style={{fontSize:9.5,color:C.textMuted}}>Human Estimate</span>
        </div>
      </div>
      <div style={{marginTop:10,padding:"8px 10px",borderRadius:6,background:C.primary+"12",border:`1px solid ${C.primary}25`}}>
        <p style={{fontSize:9.5,color:C.textDim,lineHeight:1.5,margin:0}}>
          <span style={{fontWeight:600,color:C.textMuted}}>Methodology note:</span> Human estimates based on detailed task breakdowns assuming focused, uninterrupted work by an experienced developer. Organizational overhead (context-switching, reviews, meetings) typically adds 1.5–2x — making these baselines conservative.
        </p>
      </div>
    </div>
  );
}

function GateEffectivenessChart() {
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 12px"}}>Gate Effectiveness</h3>
      {gateEffectiveness.map(g=>{
        const barC = g.rate>=90?C.green:g.rate>=80?C.amber:C.red;
        return (
          <div key={g.gate} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{fontSize:11,color:C.text,fontWeight:600}}>{g.gate}</span>
              <span style={{fontSize:11,color:barC,fontWeight:700,fontFamily:"monospace"}}>{g.pass} ({g.rate}%)</span>
            </div>
            <div style={{height:8,background:C.bg,borderRadius:4,overflow:"hidden",marginBottom:2}}>
              <div style={{height:"100%",width:`${g.rate}%`,background:`linear-gradient(90deg, ${barC}CC, ${barC})`,borderRadius:4,transition:"width 0.8s ease-out"}}/>
            </div>
            <div style={{fontSize:9.5,color:C.textDim}}>{g.note}</div>
          </div>
        );
      })}
    </div>
  );
}

function LearningEvents() {
  const cfg = {
    escape:{label:"Production Escape",color:C.red,icon:"⚠"},
    catch:{label:"Pre-Prod Catch",color:C.green,icon:"✓"},
    gap:{label:"Process Gap",color:C.amber,icon:"◆"},
  };
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 3px"}}>Learning Events</h3>
      <p style={{fontSize:10,color:C.textDim,margin:"0 0 12px"}}>Three-category taxonomy: every event improves future specs</p>
      <div style={{display:"flex",gap:10,marginBottom:14}}>
        {Object.entries(cfg).map(([k,v])=>{
          const n = learningEvents.filter(e=>e.type===k).length;
          return (
            <div key={k} style={{flex:1,padding:"8px 10px",borderRadius:8,background:v.color+"12",border:`1px solid ${v.color}33`,textAlign:"center"}}>
              <div style={{fontSize:20,fontWeight:700,color:v.color}}>{n}</div>
              <div style={{fontSize:9,color:v.color,opacity:0.85}}>{v.label}s</div>
            </div>
          );
        })}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:6,maxHeight:260,overflowY:"auto"}}>
        {learningEvents.map(ev=>{
          const c = cfg[ev.type];
          return (
            <div key={ev.id} style={{display:"flex",gap:10,padding:"8px 12px",borderRadius:7,background:C.bg+"66",border:`1px solid ${C.border}44`,alignItems:"flex-start"}}>
              <div style={{width:20,height:20,borderRadius:"50%",flexShrink:0,background:c.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:c.color,fontWeight:700,marginTop:1}}>{c.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",marginBottom:2}}>
                  <span style={{fontSize:9.5,fontFamily:"monospace",color:c.color,fontWeight:600}}>{ev.id}</span>
                  {ev.spec!=="—"&&<span style={{fontSize:8.5,color:C.textDim}}>({ev.spec})</span>}
                  {ev.sev&&<span style={{fontSize:8,padding:"0px 5px",borderRadius:3,background:ev.sev==="High"?C.red+"22":C.textDim+"22",color:ev.sev==="High"?C.red:C.textDim}}>{ev.sev}</span>}
                </div>
                <div style={{fontSize:11,color:C.text,marginBottom:1}}>{ev.desc}</div>
                <div style={{fontSize:9.5,color:C.textDim}}>{ev.impact}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Limitations() {
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.amber}33`,padding:18,marginTop:16}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.amberLight,margin:"0 0 10px"}}>What We Haven't Proven Yet</h3>
      <p style={{fontSize:10.5,color:C.textDim,margin:"0 0 12px"}}>Intellectual honesty about where validation stands — and the roadmap to close gaps.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {[
          {gap:"Complex / Critical Tiers",detail:"All 14 validated specs are Trivial or Standard. The tiers where gate discipline matters most are untested.",path:"First portfolio pilot targets Complex-tier work."},
          {gap:"Team-Scale Execution",detail:"Validation is solo operator on a greenfield marketing site. Multi-developer, multi-gate-owner dynamics are unproven.",path:"Gate ownership model and role mapping designed for teams from day one."},
          {gap:"Legacy Codebase",detail:"Greenfield work avoids existing tech debt, tribal knowledge gaps, and cross-team dependencies.",path:"Pattern libraries capture institutional knowledge — designed for exactly this problem."},
        ].map((l,i)=>(
          <div key={i} style={{padding:"10px 12px",borderRadius:8,background:C.amber+"08",border:`1px solid ${C.amber}22`}}>
            <div style={{fontSize:11,fontWeight:600,color:C.amberLight,marginBottom:4}}>{l.gap}</div>
            <div style={{fontSize:10,color:C.textMuted,lineHeight:1.5,marginBottom:6}}>{l.detail}</div>
            <div style={{fontSize:9.5,color:C.green,lineHeight:1.4}}>→ {l.path}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricsTable() {
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,overflowX:"auto"}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 10px"}}>Full Spec Metrics — 14 Deployed Specs in 17 Days</h3>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:10.5}}>
        <thead>
          <tr style={{borderBottom:`1px solid ${C.border}`}}>
            {["Spec","Description","AI Time","Human Est.","Speedup","Tier","1st Pass","Status"].map(h=>(
              <th key={h} style={{padding:"7px 8px",textAlign:"left",color:C.textDim,fontWeight:600,fontSize:9.5,textTransform:"uppercase",letterSpacing:"0.05em"}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specsData.map((s,i)=>{
            const avg = (s.sLow+s.sHigh)/2;
            return (
              <tr key={s.id} style={{borderBottom:`1px solid ${C.border}22`,background:i%2===0?"transparent":C.bg+"44"}}>
                <td style={{padding:"6px 8px",fontFamily:"monospace",color:C.accentBright,fontWeight:600}}>{s.id}</td>
                <td style={{padding:"6px 8px",color:C.text}}>{s.title}</td>
                <td style={{padding:"6px 8px",color:C.text,fontFamily:"monospace"}}>{fmt(s.aiMin)}</td>
                <td style={{padding:"6px 8px",color:C.textMuted,fontFamily:"monospace"}}>{fmtRange(s.humanLow,s.humanHigh)}</td>
                <td style={{padding:"6px 8px",fontWeight:700,fontFamily:"monospace",color:!s.gated?C.amber:avg>=7?C.green:C.text}}>
                  {s.sLow===s.sHigh?`${s.sLow}x`:`${s.sLow}–${s.sHigh}x`}
                  {!s.gated&&<Tooltip text={s.gateNote||"Gates skipped or weak enforcement"}><span style={{fontSize:8,color:C.red,marginLeft:3}}>⚠</span></Tooltip>}
                </td>
                <td style={{padding:"6px 8px"}}><TierBadge tier={s.tier} small/></td>
                <td style={{padding:"6px 8px",color:s.fp===true?C.green:s.fp===false?C.amber:C.textDim,fontSize:10}}>{s.fp===true?"Yes":s.fp===false?"No":"N/A"}</td>
                <td style={{padding:"6px 8px",color:s.status==="Deployed"?C.green:C.text,fontSize:10}}>{s.status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function KeyFindings() {
  const findings = [
    {label:"Standard tier averages 6x on real engineering work",detail:"Test frameworks, CI/CD pipelines, integrations, landing pages. Investigation-heavy specs (debugging, env issues) pull the average down; greenfield features hit 10–15x.",color:C.accent},
    {label:"Trivial specs are reliable and fast",detail:"100% first-pass, 8–10x avg. Pipeline overhead is minimal — but these aren't the specs that test the methodology.",color:C.green},
    {label:"Gate enforcement is the variable that matters",detail:"Not AI model quality, not developer skill — gate discipline. Enforced gates avg 9x with zero High+ escapes. Weak gates avg 1.8x with the only functional production escape.",color:C.amberLight},
    {label:"Investigation resists speedup",detail:"When the bottleneck is understanding an environment (Vercel config, deployment debugging), AI speed gains are modest (1.5–2.5x). The methodology surfaces this honestly.",color:C.amber},
    {label:"The system catches its own failures",detail:"3 pre-production catches, 3 process gaps documented, 2 pattern updates applied. Every event made the next spec better.",color:C.green},
  ];
  return (
    <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,marginTop:16}}>
      <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 12px"}}>Key Findings</h3>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {findings.map((f,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:f.color,marginTop:5,flexShrink:0}}/>
            <div>
              <span style={{fontSize:11.5,color:C.white,fontWeight:600}}>{f.label}: </span>
              <span style={{fontSize:11.5,color:C.textMuted,lineHeight:1.5}}>{f.detail}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section2() {
  const totalAi = specsData.reduce((a,s)=>a+s.aiMin,0);
  const totalHuLo = specsData.reduce((a,s)=>a+s.humanLow,0);
  const totalHuHi = specsData.reduce((a,s)=>a+s.humanHigh,0);
  const avgSpd = specsData.reduce((a,s)=>a+(s.sLow+s.sHigh)/2,0)/specsData.length;
  const highEscapes = learningEvents.filter(e=>e.type==="escape"&&e.sev!=="Cosmetic").length;

  return (
    <div>
      <div style={{textAlign:"center",marginBottom:20}}>
        <h2 style={{fontSize:24,fontWeight:700,color:C.white,margin:0,letterSpacing:"-0.02em"}}>GeekByte Dogfooding Metrics</h2>
        <p style={{fontSize:13,color:C.textMuted,margin:"6px 0 0"}}>SDD validated on geekbyte.biz — 14 specs deployed in 17 days</p>
      </div>

      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <Card label="Specs Deployed" value="14" sub="17 days · ~0.82 specs/day" color={C.accentBright} icon="📋"/>
        <Card label="Aggregate Speedup" value={`${avgSpd.toFixed(1)}x`} sub="Range: 1.5–17x" color={C.green} icon="⚡"/>
        <Card label="Total AI Time" value={fmt(totalAi)} sub={`vs ${fmtRange(totalHuLo,totalHuHi)} human est.`} color={C.accent} icon="🤖"/>
        <Card label="Escape Rate (High+)" value={`${((highEscapes/14)*100).toFixed(1)}%`} sub={`${highEscapes} of 14 · 2 cosmetic excluded`} color={highEscapes<=1?C.green:C.amber} icon="🛡️"/>
      </div>

      <GateCorrelation />
      <StandardTierBreakout />
      <SpeedupChart />

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
        <TimeComparison />
        <GateEffectivenessChart />
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:0}}>
        <LearningEvents />
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.border}`,padding:18,flex:1}}>
            <h3 style={{fontSize:13,fontWeight:600,color:C.text,margin:"0 0 8px"}}>The Honest Story</h3>
            <p style={{fontSize:11,color:C.textMuted,lineHeight:1.6,margin:0}}>
              SDD doesn't hide failures. <span style={{color:C.white,fontWeight:500}}>1.5x to 17x</span> range proves the measurement captures real friction, not just best cases. Investigation-heavy specs drag the average down — and that's the point. When the methodology surfaces where AI struggles, it creates actionable intelligence for process improvement.
            </p>
            <p style={{fontSize:11,color:C.textMuted,lineHeight:1.6,margin:"8px 0 0"}}>
              <span style={{color:C.amberLight,fontWeight:500}}>3 production escapes</span> — 1 functional (High), 2 cosmetic. All traced to root cause. All generated pattern updates. The methodology works <em>because</em> it measures honestly.
            </p>
          </div>
          <div style={{background:C.bgCard,borderRadius:12,border:`1px solid ${C.green}33`,padding:18}}>
            <h3 style={{fontSize:13,fontWeight:600,color:C.green,margin:"0 0 8px"}}>From Validation to Portfolio</h3>
            <div style={{display:"flex",gap:6,marginBottom:10}}>
              {[
                {label:"Solo Greenfield",status:"Proven",color:C.green},
                {label:"Team Greenfield",status:"Next",color:C.amber},
                {label:"Team + Legacy",status:"Planned",color:C.textDim},
                {label:"Enterprise",status:"Target",color:C.textDim},
              ].map((s,i)=>(
                <div key={i} style={{flex:1,textAlign:"center"}}>
                  <div style={{height:4,borderRadius:2,background:s.color,opacity:s.status==="Proven"?1:0.35,marginBottom:5}}/>
                  <div style={{fontSize:9,fontWeight:600,color:s.color}}>{s.label}</div>
                  <div style={{fontSize:8,color:s.status==="Proven"?s.color:C.textDim,marginTop:2}}>{s.status}</div>
                </div>
              ))}
            </div>
            <p style={{fontSize:10,color:C.textMuted,lineHeight:1.5,margin:0}}>
              Architecture designed for teams from day one: gate ownership model, pattern libraries, role mapping, Scrum migration path. Portfolio pilot validates the scaling story.
            </p>
          </div>
        </div>
      </div>

      <MetricsTable />
      <KeyFindings />
      <Limitations />

      {/* Engagement model footer */}
      <div style={{marginTop:16,padding:"14px 18px",borderRadius:10,background:`linear-gradient(90deg, ${C.primary}22, ${C.accent}11)`,border:`1px solid ${C.accent}33`,textAlign:"center"}}>
        <p style={{fontSize:12,color:C.text,margin:0,lineHeight:1.6}}>
          <span style={{fontWeight:600,color:C.accentBright}}>GeekByte provides advisory guidance and technical leadership</span> — your team implements, we show them what good looks like.
          <span style={{color:C.textMuted}}> 4 exits, 27+ M&A integrations as CTO/SVP at PE portfolio companies.</span>
        </p>
      </div>
    </div>
  );
}

// ============================================================
// MAIN
// ============================================================
export default function SDDPresentation() {
  const [tab, setTab] = useState("pipeline");

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Geist','SF Pro Display',-apple-system,BlinkMacSystemFont,sans-serif",color:C.text}}>
      {/* Header */}
      <div style={{background:`linear-gradient(180deg, ${C.primary}33 0%, ${C.bg} 100%)`,borderBottom:`1px solid ${C.border}`,padding:"20px 28px 0"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div>
              <div style={{fontSize:10,color:C.accent,textTransform:"uppercase",letterSpacing:"0.12em",fontWeight:600,marginBottom:5}}>GeekByte LLC — Technical Leadership Advisory</div>
              <h1 style={{fontSize:28,fontWeight:800,color:C.white,margin:0,letterSpacing:"-0.03em",lineHeight:1.15}}>Spec-Driven Development</h1>
              <p style={{fontSize:14,color:C.textMuted,margin:"4px 0 0"}}>An AI-native methodology that makes delivery metrics move</p>
            </div>
            <div style={{textAlign:"right",paddingTop:6}}>
              <div style={{fontSize:10,color:C.textDim}}>SDD v3.1 · February 2026</div>
              <div style={{fontSize:10,color:C.textDim,marginTop:2}}>Grant Howe, Managing Partner</div>
            </div>
          </div>

          <div style={{padding:"10px 18px",borderRadius:"9px 9px 0 0",background:`linear-gradient(90deg, ${C.amber}15, ${C.red}10)`,border:`1px solid ${C.amber}33`,borderBottom:"none",marginBottom:-1}}>
            <div style={{fontSize:12,color:C.amberLight,fontWeight:600,marginBottom:2}}>The AI Productivity Paradox</div>
            <div style={{fontSize:11.5,color:C.textMuted,lineHeight:1.5}}>
              Your engineering team is using AI. Your delivery metrics haven't moved.
              <span style={{color:C.text,fontWeight:500}}> AI → +21% individual tasks, +98% PRs merged, organizational delivery flat.</span>
              {" "}The bottleneck moved downstream. SDD fixes the pipeline, not the tooling.
            </div>
          </div>

          <div style={{display:"flex",gap:0}}>
            {[{id:"pipeline",label:"Pipeline Architecture"},{id:"metrics",label:"Validation Metrics"}].map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{
                padding:"10px 22px",
                background:tab===t.id?C.bgCard:"transparent",
                border:`1px solid ${tab===t.id?C.border:"transparent"}`,
                borderBottom:tab===t.id?`1px solid ${C.bgCard}`:`1px solid ${C.border}`,
                borderRadius:"7px 7px 0 0",
                color:tab===t.id?C.white:C.textDim,
                fontSize:12,fontWeight:600,cursor:"pointer",letterSpacing:"0.02em",transition:"all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"20px 28px 50px"}}>
        {tab==="pipeline"?<Section1/>:<Section2/>}
      </div>

      <div style={{borderTop:`1px solid ${C.border}`,padding:"14px 28px",textAlign:"center",background:C.bgCard}}>
        <span style={{fontSize:9.5,color:C.textDim}}>Confidential · GeekByte LLC © 2026 · Spec-Driven Development is proprietary methodology of GeekByte LLC</span>
      </div>
    </div>
  );
}
