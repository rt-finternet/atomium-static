import { useState } from "react";

const PHASES = [
  {
    id: 1,
    title: "Phase 1: Foundation",
    timeline: "Months 0-12",
    color: "bg-blue-500",
    items: [
      { title: "Credential Infrastructure", desc: "Deploy VC-01 through VC-06 issuance and verification" },
      { title: "Token Program Framework", desc: "Core lifecycle engine for issuance, coupon, maturity" },
      { title: "Private Ledger Adapter", desc: "Two-way bridge to legacy CSD systems" },
      { title: "Pilot Asset Class", desc: "Commercial Paper (simplest lifecycle, highest frequency)" },
    ],
  },
  {
    id: 2,
    title: "Phase 2: Expansion",
    timeline: "Months 12-24",
    color: "bg-primary",
    items: [
      { title: "Government Bonds (Proxy)", desc: "Belgian, French, Dutch government bonds in proxy mode" },
      { title: "UILP Settlement", desc: "Cross-CSD atomic DvP between Euroclear Belgium and France" },
      { title: "Collateral Integration", desc: "Real-time collateral operations on tokenised assets" },
      { title: "Structured Notes Pilot", desc: "First autocallable notes with programmable payoffs" },
    ],
  },
  {
    id: 3,
    title: "Phase 3: Scale",
    timeline: "Months 24-36",
    color: "bg-emerald-500",
    items: [
      { title: "Native Issuance", desc: "First securities issued natively as tokets" },
      { title: "Multi-CSD UILP", desc: "Extend to all Euroclear CSDs" },
      { title: "CBDC Integration", desc: "Digital euro trigger solution for settlement" },
      { title: "P-Toket Launch", desc: "Portfolio tokets as ETF alternative" },
    ],
  },
  {
    id: 4,
    title: "Phase 4: Transformation",
    timeline: "Months 36-60",
    color: "bg-amber-500",
    items: [
      { title: "Full Asset Coverage", desc: "All Euroclearable asset classes on EuroclearN" },
      { title: "Legacy Decommission", desc: "Progressive migration from proxy to native mode" },
      { title: "Multi-CBDC Corridor", desc: "Cross-currency atomic settlement via multiple CBDCs" },
      { title: "Global Interoperability", desc: "Connection to non-Euroclear CSDs and infrastructures" },
    ],
  },
];

export default function MigrationRoadmap() {
  const [activePhase, setActivePhase] = useState(1);

  return (
    <div className="max-w-3xl space-y-6">
      {/* Phase selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {PHASES.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePhase(p.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activePhase === p.id
                ? "bg-[#CC3333] text-white"
                : "border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Timeline bar */}
      <div className="brand-card p-4">
        <div className="flex gap-1 h-3 rounded-full overflow-hidden bg-secondary">
          {PHASES.map((p) => (
            <div
              key={p.id}
              className={`flex-1 rounded-full transition-all ${
                p.id <= activePhase ? p.color : "bg-border/30"
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Month 0</span>
          <span>Month 12</span>
          <span>Month 24</span>
          <span>Month 36</span>
          <span>Month 60</span>
        </div>
      </div>

      {/* Active phase detail */}
      {PHASES.filter((p) => p.id === activePhase).map((phase) => (
        <div key={phase.id} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${phase.color}`} />
            <div>
              <h3 className="text-lg font-semibold text-foreground">{phase.title}</h3>
              <p className="text-sm text-muted-foreground">{phase.timeline}</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {phase.items.map((item, i) => (
              <div key={i} className="brand-card p-4">
                <h4 className="text-sm font-semibold text-foreground mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
