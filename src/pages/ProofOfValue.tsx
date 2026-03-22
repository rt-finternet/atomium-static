import PortalLayout from "@/components/PortalLayout";
import { TrendingUp, Clock, Shield, DollarSign, Users, Zap, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const VALUE_DRIVERS = [
  {
    icon: Clock,
    title: "Settlement Time Reduction",
    current: "T+2 (48 hours)",
    future: "Near real-time (seconds)",
    impact: "Eliminates 48 hours of counterparty risk per transaction",
    saving: "EUR 2-3B annually in failed settlement penalties across Europe",
  },
  {
    icon: Shield,
    title: "Collateral Efficiency",
    current: "End-of-day batch processing",
    future: "Real-time continuous optimisation",
    impact: "15-25% improvement in collateral utilisation",
    saving: "EUR 300-500B in freed collateral across the network",
  },
  {
    icon: DollarSign,
    title: "Operational Cost Reduction",
    current: "7+ intermediaries per transaction",
    future: "Atomic execution via Token Programs",
    impact: "30-60% reduction in post-trade processing costs",
    saving: "EUR 5-10B annually across European fixed income",
  },
  {
    icon: Users,
    title: "Market Access Expansion",
    current: "EUR 100K+ minimum tickets",
    future: "EUR 1,000 minimum tickets",
    impact: "100x increase in addressable investor base",
    saving: "EUR 500B+ new addressable market for structured notes alone",
  },
  {
    icon: Zap,
    title: "Revenue per Position (P-Toket)",
    current: "1 fund unit = 1 custody position",
    future: "1 P-toket = 50 custody positions",
    impact: "5-10x increase in revenue per investor",
    saving: "Significant custody revenue uplift from P-toket adoption",
    featured: true,
  },
  {
    icon: TrendingUp,
    title: "New Revenue Streams",
    current: "Custody and settlement fees",
    future: "Token Program hosting, credential issuance, data services",
    impact: "3-5 new revenue lines for Euroclear",
    saving: "Platform economics replacing transaction economics",
  },
];

export default function ProofOfValue() {
  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Proof of Value</h1>
          <p className="text-muted-foreground max-w-2xl font-sans">
            Quantified value drivers for EuroclearN adoption across settlement, collateral, operations,
            market access, and revenue.
          </p>
          <div className="ec-divider mt-4" />
        </div>

        {/* Summary stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <div className="brand-card p-5 text-center">
            <p className="text-2xl font-bold text-[#CC3333] font-sans">EUR 2-3B</p>
            <p className="text-xs text-muted-foreground font-sans mt-1">Annual Settlement Savings</p>
          </div>
          <div className="brand-card p-5 text-center">
            <p className="text-2xl font-bold text-[#CC3333] font-sans">EUR 300-500B</p>
            <p className="text-xs text-muted-foreground font-sans mt-1">Freed Collateral</p>
          </div>
          <div className="brand-card p-5 text-center border-2 border-[#CC3333]/20">
            <p className="text-2xl font-bold text-[#CC3333] font-sans">P-Toket</p>
            <p className="text-xs text-muted-foreground font-sans mt-1">New Revenue Stream</p>
          </div>
        </div>

        <div className="space-y-4 max-w-4xl">
          {VALUE_DRIVERS.map((vd, i) => {
            const Icon = vd.icon;
            return (
              <div key={i} className={`brand-card p-6 ${"featured" in vd && vd.featured ? "border-2 border-[#CC3333]/20" : ""}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#CC3333]/5 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#CC3333]" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground font-sans">{vd.title}</h3>
                  {"featured" in vd && vd.featured && (
                    <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">Transformative</span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div className="p-4 rounded-xl bg-secondary/50">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2 font-sans">Today</p>
                    <p className="text-sm text-muted-foreground font-sans">{vd.current}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#CC3333]/5 border border-[#CC3333]/10">
                    <p className="text-[10px] text-[#CC3333] uppercase tracking-wider mb-2 font-sans">With EuroclearN</p>
                    <p className="text-sm text-foreground font-sans">{vd.future}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-sans">
                    <span className="font-medium text-foreground">Impact:</span>{" "}
                    <span className="text-muted-foreground">{vd.impact}</span>
                  </p>
                  <p className="text-sm text-[#CC3333] font-medium font-sans">{vd.saving}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="brand-card p-6 border-l-4 border-l-[#CC3333] mt-8 max-w-4xl">
          <h3 className="text-base font-semibold text-foreground mb-2 font-sans">The Compounding Effect</h3>
          <p className="text-sm text-muted-foreground leading-relaxed font-sans">
            These value drivers are not additive — they are compounding. Faster settlement enables better collateral efficiency.
            Better collateral efficiency reduces operational costs. Lower costs enable smaller ticket sizes. Smaller tickets
            expand the market. A larger market generates more revenue. EuroclearN creates a virtuous cycle where each
            improvement amplifies the others.
          </p>
        </div>

        {/* CTA */}
        <div className="brand-card p-6 mt-6 text-center max-w-4xl">
          <p className="text-muted-foreground font-sans mb-4">
            Explore the interactive Value Calculator to model these savings with your own parameters.
          </p>
          <Link href="/tools/value-calculator">
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full ec-red-gradient text-white font-sans font-medium text-sm hover:opacity-90 transition-opacity shadow-sm">
              Open Value Calculator <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </PortalLayout>
  );
}
