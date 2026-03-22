import { useState, useEffect, useRef } from "react";

interface Node {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  type: "hub" | "csd" | "external";
  assets: string;
  country: string;
  color: string;
}

interface Link {
  from: string;
  to: string;
  label: string;
  active?: boolean;
}

const NODES: Node[] = [
  {
    id: "uilp",
    label: "UILP",
    sublabel: "Universal Interoperability Layer",
    x: 50,
    y: 50,
    type: "hub",
    assets: "Cross-CSD Settlement Engine",
    country: "Protocol Layer",
    color: "#CC3333",
  },
  {
    id: "eb",
    label: "Euroclear Bank",
    sublabel: "EB",
    x: 20,
    y: 22,
    type: "csd",
    assets: "EUR 37.6T AUC",
    country: "Belgium (International)",
    color: "#002FA7",
  },
  {
    id: "ef",
    label: "Euroclear France",
    sublabel: "EF",
    x: 78,
    y: 22,
    type: "csd",
    assets: "EUR 4.2T AUC",
    country: "France",
    color: "#002FA7",
  },
  {
    id: "nbb",
    label: "NBB-SSS",
    sublabel: "National Bank Belgium",
    x: 20,
    y: 78,
    type: "csd",
    assets: "EUR 0.5T AUC",
    country: "Belgium (Domestic)",
    color: "#002FA7",
  },
  {
    id: "eses",
    label: "Euroclear ESES",
    sublabel: "BE/FR/NL",
    x: 78,
    y: 78,
    type: "csd",
    assets: "EUR 5.1T AUC",
    country: "Belgium / France / Netherlands",
    color: "#002FA7",
  },
  {
    id: "emx",
    label: "Euroclear EMX",
    sublabel: "UK & Ireland",
    x: 50,
    y: 15,
    type: "csd",
    assets: "EUR 8.9T AUC",
    country: "United Kingdom & Ireland",
    color: "#002FA7",
  },
  {
    id: "swift",
    label: "SWIFT",
    sublabel: "Messaging Network",
    x: 10,
    y: 50,
    type: "external",
    assets: "ISO 20022 / MT",
    country: "Global",
    color: "#6B7280",
  },
  {
    id: "cbdc",
    label: "Central Banks",
    sublabel: "CBDC / Settlement Cash",
    x: 90,
    y: 50,
    type: "external",
    assets: "Digital Cash Settlement",
    country: "ECB / BoE / NBB",
    color: "#6B7280",
  },
];

const LINKS: Link[] = [
  { from: "uilp", to: "eb", label: "UNITS Protocol" },
  { from: "uilp", to: "ef", label: "UNITS Protocol" },
  { from: "uilp", to: "nbb", label: "UNITS Protocol" },
  { from: "uilp", to: "eses", label: "UNITS Protocol" },
  { from: "uilp", to: "emx", label: "UNITS Protocol" },
  { from: "swift", to: "uilp", label: "ISO 20022" },
  { from: "cbdc", to: "uilp", label: "Cash Leg" },
  { from: "eb", to: "ef", label: "Cross-CSD" },
  { from: "eb", to: "emx", label: "Cross-CSD" },
];

const FLOW_SCENARIOS = [
  {
    id: "bond-issuance",
    label: "Bond Issuance",
    description: "Kingdom of Belgium issues EUR 5bn OLO via EB → tokenised at UILP → distributed to EF & EMX",
    steps: ["eb", "uilp", "ef", "emx"],
  },
  {
    id: "cross-csd",
    label: "Cross-CSD Settlement",
    description: "French investor buys Belgian OLO: EF initiates → UILP routes → EB settles → DVP atomic",
    steps: ["ef", "uilp", "eb", "nbb"],
  },
  {
    id: "collateral",
    label: "Collateral Mobilisation",
    description: "Deutsche Bank mobilises BUND collateral: EB → UILP → ESES → cash released via CBDCs",
    steps: ["eb", "uilp", "eses", "cbdc"],
  },
  {
    id: "repo",
    label: "Tri-Party Repo",
    description: "SocGen ↔ AXA IM intraday repo: ESES → UILP → EB → cash via Central Bank",
    steps: ["eses", "uilp", "eb", "cbdc"],
  },
];

export default function EuroclearNetworkMap() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [animStep, setAnimStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scenario = FLOW_SCENARIOS.find((s) => s.id === activeScenario);

  function startScenario(id: string) {
    if (animRef.current) clearInterval(animRef.current);
    setActiveScenario(id);
    setAnimStep(0);
    setIsAnimating(true);
    const sc = FLOW_SCENARIOS.find((s) => s.id === id)!;
    let step = 0;
    animRef.current = setInterval(() => {
      step++;
      if (step >= sc.steps.length) {
        clearInterval(animRef.current!);
        setIsAnimating(false);
        setAnimStep(sc.steps.length - 1);
      } else {
        setAnimStep(step);
      }
    }, 900);
  }

  useEffect(() => {
    return () => {
      if (animRef.current) clearInterval(animRef.current);
    };
  }, []);

  function isNodeActive(nodeId: string) {
    if (!scenario) return false;
    return scenario.steps.slice(0, animStep + 1).includes(nodeId);
  }

  function isLinkActive(from: string, to: string) {
    if (!scenario) return false;
    const steps = scenario.steps;
    for (let i = 0; i < animStep; i++) {
      if (
        (steps[i] === from && steps[i + 1] === to) ||
        (steps[i] === to && steps[i + 1] === from)
      ) return true;
    }
    return false;
  }

  // SVG coordinate helpers (percentage-based)
  function nodePos(id: string) {
    const n = NODES.find((n) => n.id === id)!;
    return { x: n.x, y: n.y };
  }

  return (
    <div className="brand-card overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="text-lg font-bold text-foreground font-sans">Euroclear Group Network</h3>
            <p className="text-sm text-muted-foreground font-sans mt-0.5">
              Five CSDs connected via UILP — EUR 56T+ in assets under custody
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#CC3333]" />
              <span className="text-xs text-muted-foreground font-sans">UILP Hub</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#002FA7]" />
              <span className="text-xs text-muted-foreground font-sans">CSD Node</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span className="text-xs text-muted-foreground font-sans">External</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="px-6 pt-4 pb-2">
        <p className="text-xs font-semibold text-muted-foreground font-sans uppercase tracking-wider mb-2">Simulate a Flow</p>
        <div className="flex flex-wrap gap-2">
          {FLOW_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              onClick={() => startScenario(sc.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-all border ${
                activeScenario === sc.id
                  ? "bg-[#CC3333] text-white border-[#CC3333]"
                  : "border-border text-muted-foreground hover:border-[#CC3333] hover:text-[#CC3333]"
              }`}
            >
              {sc.label}
            </button>
          ))}
          {activeScenario && (
            <button
              onClick={() => { setActiveScenario(null); setAnimStep(0); setIsAnimating(false); }}
              className="px-3 py-1.5 rounded-full text-xs font-sans font-medium border border-border text-muted-foreground hover:border-gray-400 transition-all"
            >
              Reset
            </button>
          )}
        </div>
        {scenario && (
          <div className="mt-3 p-3 rounded-lg bg-[#CC3333]/5 border border-[#CC3333]/20">
            <p className="text-xs text-[#CC3333] font-sans font-medium">{scenario.label}</p>
            <p className="text-xs text-muted-foreground font-sans mt-0.5">{scenario.description}</p>
            {/* Step progress */}
            <div className="flex items-center gap-1.5 mt-2">
              {scenario.steps.map((step, i) => {
                const node = NODES.find((n) => n.id === step)!;
                return (
                  <div key={i} className="flex items-center gap-1">
                    <div className={`px-2 py-0.5 rounded text-[10px] font-sans font-semibold transition-all ${
                      i <= animStep ? "bg-[#CC3333] text-white" : "bg-gray-100 text-gray-400"
                    }`}>
                      {node.sublabel || node.label}
                    </div>
                    {i < scenario.steps.length - 1 && (
                      <span className={`text-[10px] transition-colors ${i < animStep ? "text-[#CC3333]" : "text-gray-300"}`}>→</span>
                    )}
                  </div>
                );
              })}
              {isAnimating && (
                <div className="w-3 h-3 border border-[#CC3333] border-t-transparent rounded-full animate-spin ml-1" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* SVG Network Map */}
      <div className="px-6 pb-6 pt-2">
        <div className="relative w-full" style={{ paddingBottom: "65%" }}>
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 70"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Background grid */}
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f0f0f0" strokeWidth="0.3" />
              </pattern>
              <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#CC3333" />
              </marker>
              <marker id="arrow-gray" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#D1D5DB" />
              </marker>
            </defs>
            <rect width="100" height="70" fill="url(#grid)" />

            {/* Links */}
            {LINKS.map((link, i) => {
              const from = nodePos(link.from);
              const to = nodePos(link.to);
              const active = isLinkActive(link.from, link.to);
              // Scale to viewBox
              const x1 = from.x;
              const y1 = from.y * 0.7;
              const x2 = to.x;
              const y2 = to.y * 0.7;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={active ? "#CC3333" : "#E5E7EB"}
                  strokeWidth={active ? "0.8" : "0.4"}
                  strokeDasharray={active ? "none" : "2,2"}
                  markerEnd={active ? "url(#arrow)" : undefined}
                  className="transition-all duration-500"
                />
              );
            })}

            {/* Nodes */}
            {NODES.map((node) => {
              const cx = node.x;
              const cy = node.y * 0.7;
              const active = isNodeActive(node.id);
              const isHub = node.type === "hub";
              const r = isHub ? 5.5 : node.type === "external" ? 3.5 : 4.5;
              const isSelected = selectedNode?.id === node.id;

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedNode(isSelected ? null : node)}
                  style={{ cursor: "pointer" }}
                  className="transition-all duration-300"
                >
                  {/* Pulse ring for active nodes */}
                  {active && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r + 2}
                      fill="none"
                      stroke={node.color}
                      strokeWidth="0.5"
                      opacity="0.4"
                      className="animate-ping"
                    />
                  )}
                  {/* Node circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={active || isSelected ? node.color : "white"}
                    stroke={node.color}
                    strokeWidth={isHub ? "1.2" : "0.8"}
                    className="transition-all duration-300"
                  />
                  {/* Label */}
                  <text
                    x={cx}
                    y={cy + r + 2.5}
                    textAnchor="middle"
                    fontSize="2.8"
                    fontWeight={isHub ? "700" : "600"}
                    fill={active ? node.color : "#374151"}
                    fontFamily="sans-serif"
                    className="transition-colors duration-300"
                  >
                    {node.sublabel || node.label}
                  </text>
                  {/* Hub label inside */}
                  {isHub && (
                    <text
                      x={cx}
                      y={cy + 1}
                      textAnchor="middle"
                      fontSize="2.5"
                      fontWeight="700"
                      fill={active || isSelected ? "white" : node.color}
                      fontFamily="sans-serif"
                    >
                      UILP
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Detail */}
        {selectedNode && (
          <div className="mt-3 p-4 rounded-xl border border-border bg-background animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedNode.color }} />
                  <span className="text-sm font-bold text-foreground font-sans">{selectedNode.label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-sans font-medium ${
                    selectedNode.type === "hub" ? "bg-[#CC3333]/10 text-[#CC3333]" :
                    selectedNode.type === "csd" ? "bg-[#002FA7]/10 text-[#002FA7]" :
                    "bg-gray-100 text-gray-500"
                  }`}>
                    {selectedNode.type === "hub" ? "Protocol Hub" : selectedNode.type === "csd" ? "CSD" : "External"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-sans mt-1">{selectedNode.country}</p>
              </div>
              <button onClick={() => setSelectedNode(null)} className="text-muted-foreground hover:text-foreground text-xs font-sans">✕</button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-lg bg-secondary/50">
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Assets / Role</p>
                <p className="text-xs font-semibold text-foreground font-sans mt-0.5">{selectedNode.assets}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-secondary/50">
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Sublabel</p>
                <p className="text-xs font-semibold text-foreground font-sans mt-0.5">{selectedNode.sublabel}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats bar */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: "CSDs Connected", value: "5" },
            { label: "Assets Under Custody", value: "EUR 56T+" },
            { label: "Settlement Markets", value: "40+" },
          ].map((stat) => (
            <div key={stat.label} className="p-3 rounded-xl bg-secondary/40 text-center">
              <p className="text-lg font-bold text-[#CC3333] font-sans">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground font-sans mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
