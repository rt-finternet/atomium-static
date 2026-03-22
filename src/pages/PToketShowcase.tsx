import PortalLayout from "@/components/PortalLayout";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Layers, DollarSign, Clock, Users, BarChart3, Shield, Lock, Zap } from "lucide-react";
import PToketFlowDiagram from "@/components/PToketFlowDiagram";

const COMPARISON_ROWS = [
  { dimension: "Ownership", etf: "Indirect (fund units)", ptoket: "Direct (underlying tokets)" },
  { dimension: "Transparency", etf: "End-of-day NAV", ptoket: "Real-time composition" },
  { dimension: "Rebalancing", etf: "Fund manager discretion", ptoket: "Atomic, investor-controlled" },
  { dimension: "Cost", etf: "~20bps (TER)", ptoket: "~5bps" },
  { dimension: "Minimum", etf: "1 unit (~EUR 50-500)", ptoket: "Fractional from EUR 100" },
  { dimension: "Custody positions", etf: "1 per investor", ptoket: "50 per investor" },
  { dimension: "Revenue to depository", etf: "1x", ptoket: "5-10x per investor" },
  { dimension: "Coupon/dividend", etf: "Accumulated in fund", ptoket: "Direct to holder via Token Program" },
  { dimension: "Tax efficiency", etf: "Fund-level withholding", ptoket: "VC-06 individual rate at source" },
  { dimension: "Regulatory wrapper", etf: "UCITS/ETF regulation", ptoket: "Infrastructure-layer, no wrapper needed" },
];

const MIGRATION_PHASES = [
  {
    phase: "Mirror",
    timeline: "Year 1-2",
    description: "P-tokets created in proxy mode, mirroring existing fund holdings. Investors see the same portfolio through a new lens.",
    color: "border-l-primary",
  },
  {
    phase: "Transparent Wrapper",
    timeline: "Year 2-3",
    description: "Fund units become transparent, showing underlying toket composition. Investors can see exactly what they own.",
    color: "border-l-[#76A5F4]",
  },
  {
    phase: "Unbundling",
    timeline: "Year 3-5",
    description: "Investors choose between fund units and direct P-toket ownership. The two models coexist.",
    color: "border-l-[#CC3333]",
  },
  {
    phase: "Eventuality",
    timeline: "Year 5-10",
    description: "P-tokets become the default for new portfolio construction. Funds persist only where regulatory moats protect them.",
    color: "border-l-[#D4A017]",
  },
];

export default function PToketShowcase() {
  return (
    <PortalLayout>
      {/* Hero */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">Featured Concept</span>
            <span className="reading-badge bg-secondary text-muted-foreground font-sans">13 min read</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            The Portfolio Toket
          </h1>
          <div className="ec-divider mb-6" />
          <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-4">
            The most transformative concept for a depository. P-tokets solve the same problem as ETFs and UCITS funds — 
            diversified portfolio exposure — but at the <strong className="text-foreground">infrastructure layer</strong>, 
            eliminating the fund wrapper entirely.
          </p>
          <p className="text-lg text-muted-foreground font-sans leading-relaxed">
            For Euroclear, this is not just a product innovation. It is a <strong className="text-foreground">revenue model transformation</strong>: 
            from 1 custody position per investor to 50.
          </p>
        </div>
      </section>

      {/* The Fund Problem */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">Why Funds Exist</h2>
          <div className="brand-card p-6 mb-6">
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              ETFs and UCITS funds are <strong className="text-foreground">legal wrappers that solve a technology problem</strong>. 
              Investors want diversified exposure to multiple securities, but the infrastructure does not support 
              efficient direct ownership of hundreds of individual positions.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Funds pool capital, buy the underlying securities, and issue units that represent proportional ownership. 
              This creates a layer of intermediation that adds cost (management fees, custody fees, index licensing), 
              introduces lag (NAV calculation delay, creation/redemption windows), and reduces transparency 
              (investors do not see underlying holdings in real-time).
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="brand-card p-5 text-center">
              <DollarSign className="w-6 h-6 text-[#CC3333] mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground font-sans">~20bps</p>
              <p className="text-xs text-muted-foreground font-sans mt-1">Typical ETF cost (TER)</p>
            </div>
            <div className="brand-card p-5 text-center">
              <Clock className="w-6 h-6 text-[#CC3333] mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground font-sans">T+1 to T+3</p>
              <p className="text-xs text-muted-foreground font-sans mt-1">Creation/redemption lag</p>
            </div>
            <div className="brand-card p-5 text-center">
              <Users className="w-6 h-6 text-[#CC3333] mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground font-sans">1</p>
              <p className="text-xs text-muted-foreground font-sans mt-1">Custody position per investor</p>
            </div>
          </div>
        </div>
      </section>

      {/* The P-Toket Solution */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">The P-Toket Solution</h2>
          <div className="featured-card p-8 mb-8">
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              A P-toket (portfolio toket) is a <strong className="text-foreground">composite toket representing a basket of 
              underlying tokets, with direct ownership of each component</strong>. There is no fund wrapper, no NAV 
              calculation delay, no creation/redemption window.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              The investor holds a single P-toket that gives them direct, transparent ownership of 50 underlying 
              bond tokets. Rebalancing is atomic. Fee transparency is complete. And the cost drops from 20bps 
              to approximately 5bps.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white rounded-xl p-4 border border-[#CC3333]/20 text-center">
                <p className="text-3xl font-bold text-[#CC3333] font-sans">50</p>
                <p className="text-xs text-muted-foreground font-sans mt-1">Custody positions per P-toket</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#CC3333]/20 text-center">
                <p className="text-3xl font-bold text-[#CC3333] font-sans">~5bps</p>
                <p className="text-xs text-muted-foreground font-sans mt-1">Cost (vs 20bps ETF)</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#CC3333]/20 text-center">
                <p className="text-3xl font-bold text-[#CC3333] font-sans">5-10x</p>
                <p className="text-xs text-muted-foreground font-sans mt-1">Revenue uplift per investor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* P-Toket Flow Diagram */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">Split, Merge & Rebalance</h2>
          <p className="text-muted-foreground font-sans mb-6 text-sm">
            P-Tokets can be atomically split into their component Base Asset Tokets, merged from individual tokets, 
            or rebalanced — all in a single transaction at the depository layer. Portfolio integrity is guaranteed by Euroclear, not a fund manager.
          </p>
          <PToketFlowDiagram />
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">ETF/UCITS vs P-Toket</h2>
          <div className="brand-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-sans">
                <thead>
                  <tr className="bg-[#CC3333] text-white">
                    <th className="text-left p-4 font-medium">Dimension</th>
                    <th className="text-left p-4 font-medium">ETF / UCITS</th>
                    <th className="text-left p-4 font-medium">P-Toket</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}>
                      <td className="p-4 font-medium text-foreground">{row.dimension}</td>
                      <td className="p-4 text-muted-foreground">{row.etf}</td>
                      <td className="p-4 text-foreground font-medium">{row.ptoket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Impact */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">Revenue Impact for Euroclear</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="brand-card p-6">
              <BarChart3 className="w-6 h-6 text-muted-foreground mb-3" />
              <h3 className="font-semibold text-foreground font-sans mb-2">Today</h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                An investor holding one ETF unit generates <strong className="text-foreground">one custody position</strong> for 
                Euroclear. The portfolio manager holds the underlying securities at the depository — but they are consolidated into a single opaque fund position, invisible to the investor.
              </p>
            </div>
            <div className="brand-card p-6 border-2 border-[#CC3333]/20">
              <TrendingUp className="w-6 h-6 text-[#CC3333] mb-3" />
              <h3 className="font-semibold text-foreground font-sans mb-2">With P-Tokets</h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                The same investor holding a P-toket with 50 underlying tokets generates 
                <strong className="text-[#CC3333]"> 50 custody positions</strong>. Revenue per investor increases 5-10x.
              </p>
            </div>
          </div>
          <div className="brand-card p-6 border-l-4 border-l-[#D4A017]">
            <p className="text-sm text-muted-foreground font-sans leading-relaxed">
              <strong className="text-foreground">The coexistence period is estimated at 5-10 years</strong> due to regulatory moats: 
              UCITS passport, ETF listing rules, and tax treaties all protect the current fund structure. 
              But the economic logic of P-tokets at 5bps versus ETFs at 20bps will eventually prevail. 
              The death knell for traditional funds triggers when distributors can offer P-tokets at 5bps 
              versus ETF's 20bps with the same risk profile.
            </p>
          </div>
        </div>
      </section>

      {/* Migration Path */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">The Migration Path</h2>
          <div className="space-y-4">
            {MIGRATION_PHASES.map((p, i) => (
              <div key={i} className={`brand-card p-6 ${p.color} border-l-4`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-muted-foreground font-sans uppercase tracking-wider">
                    Phase {i + 1} · {p.timeline}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground font-sans mb-1">{p.phase}</h3>
                <p className="text-sm text-muted-foreground font-sans">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depository-Level Integrity: New Section */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">Security Integrity at the Depository Level</h2>
          <p className="text-muted-foreground font-sans mb-6 text-sm">
            The most important distinction between a P-Toket and a fund: the portfolio's integrity is guaranteed by the depository itself — not a fund manager, not an index provider, not a third-party administrator.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="brand-card p-5">
              <Shield className="w-6 h-6 text-[#002FA7] mb-3" />
              <h3 className="text-sm font-bold text-foreground font-sans mb-2">Depository Guarantee</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                Every P-Toket composition is verified and maintained by Euroclear at the custody layer. The depository is the source of truth — not a fund manager's spreadsheet.
              </p>
            </div>
            <div className="brand-card p-5">
              <TrendingUp className="w-6 h-6 text-[#CC3333] mb-3" />
              <h3 className="text-sm font-bold text-foreground font-sans mb-2">Marginal Revenue</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                Each underlying BAT is a separate custody position generating fees. A P-Toket with 50 positions generates 50x the custody revenue of a single ETF unit — at near-zero marginal cost.
              </p>
            </div>
            <div className="brand-card p-5">
              <Lock className="w-6 h-6 text-[#16A34A] mb-3" />
              <h3 className="text-sm font-bold text-foreground font-sans mb-2">Investor Trust</h3>
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                Investors see their exact holdings in real-time, with each position backed by Euroclear's settlement guarantee. No NAV lag. No counterparty risk to a fund manager.
              </p>
            </div>
          </div>

          {/* The UNITS Open Standard Box */}
          <div className="brand-card p-6 border-l-4 border-l-[#002FA7] mb-6">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-[#002FA7] mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-foreground font-sans mb-2">UNITS Protocol: An Open Standard</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">
                  The UNITS Protocol is open-source. Any Financial Market Infrastructure — DTCC, Clearstream, SIX, or an emerging-market CSD — can implement their own version of P-Tokets on the same standard. This is not a proprietary Euroclear product; it is a first-mover advantage on an open infrastructure layer.
                </p>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  Euroclear's advantage is not exclusivity — it is scale, regulatory trust, and the EUR 56T+ in assets already under custody. The depository that moves first captures the institutional investor base before interoperability makes switching costless.
                </p>
              </div>
            </div>
          </div>

          {/* Live Wallet Demo CTA */}
          <div className="featured-card p-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm font-bold text-foreground font-sans">See It Live: EuroclearWallet Demo</p>
              <p className="text-xs text-muted-foreground font-sans mt-1">
                Watch real-time coupon accrual per second, VC credential verification, and depository-level portfolio integrity in action.
              </p>
            </div>
            <Link href="/wallet-demo">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full ec-red-gradient text-white font-sans font-medium text-sm hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap">
                Open Wallet Demo
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Takeaway */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="featured-card p-8 text-center">
            <Layers className="w-8 h-8 text-[#CC3333] mx-auto mb-4" />
            <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-4">Key Takeaway</h2>
            <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto">
              P-tokets are not a new product. They are the <strong className="text-foreground">infrastructure-layer solution</strong> to 
              the problem that funds were created to solve. For Euroclear, this transforms the revenue model from 
              settlement utility to portfolio infrastructure platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <Link href="/deep-dives/p-toket-vs-etf">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full ec-red-gradient text-white font-sans font-medium text-sm hover:opacity-90 transition-opacity shadow-sm">
                  Full Technical Deep Dive
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/tools/value-calculator">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-sans font-medium text-sm hover:bg-accent transition-colors">
                  Calculate the Value
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PortalLayout>
  );
}
