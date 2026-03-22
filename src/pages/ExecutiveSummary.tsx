import PortalLayout from "@/components/PortalLayout";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Shield, Zap, Globe, Clock, DollarSign } from "lucide-react";

const CHALLENGES = [
  {
    title: "Settlement takes 48 hours",
    description: "EUR 1,071T in annual transaction value exposed to counterparty risk during T+2 settlement windows.",
  },
  {
    title: "Collateral is trapped",
    description: "End-of-day batch processing means collateral cannot be optimised in real-time, locking up hundreds of billions.",
  },
  {
    title: "7+ intermediaries per transaction",
    description: "Each adding cost, latency, and operational risk to post-trade processing.",
  },
  {
    title: "EUR 100K+ minimum tickets",
    description: "Institutional-grade products remain inaccessible to the vast majority of investors.",
  },
  {
    title: "Funds solve a technology problem",
    description: "ETFs and UCITS exist because infrastructure cannot support direct ownership of diversified portfolios.",
  },
];

const VALUE_HEADLINES = [
  { icon: Clock, label: "Settlement", value: "T+2 → Seconds", color: "text-[#CC3333]" },
  { icon: Shield, label: "Collateral freed", value: "EUR 300-500B", color: "text-[#CC3333]" },
  { icon: DollarSign, label: "Annual savings", value: "EUR 5-10B", color: "text-[#CC3333]" },
  { icon: Globe, label: "Minimum ticket", value: "EUR 100K → EUR 1K", color: "text-[#CC3333]" },
  { icon: TrendingUp, label: "Revenue per investor", value: "5-10x uplift", color: "text-[#CC3333]" },
  { icon: Zap, label: "New revenue lines", value: "3-5 streams", color: "text-[#CC3333]" },
];

export default function ExecutiveSummary() {
  return (
    <PortalLayout>
      {/* Hero */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-4xl">
          <div className="ec-divider mb-8" />
          <h1 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            EuroclearN: A Euroclear-Operated Identity, Tokenisation and Interoperability Layer
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-4 font-sans">
            A proposal to transform Euroclear's <span className="ec-stat">EUR 37.6 trillion</span> infrastructure into a programmable, 
            identity-anchored platform — built on the UNITS Protocol, designed in partnership with Finternet Labs.
          </p>
          <p className="amber-tagline text-base font-sans">
            "Imagination &gt; Knowledge" — Rajeev Tummala
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Problem</h2>
          <p className="text-muted-foreground mb-8 font-sans">
            Europe's post-trade infrastructure was designed for a paper-based world. Five structural limitations 
            constrain Euroclear's ability to serve the next generation of capital markets.
          </p>
          <div className="space-y-4">
            {CHALLENGES.map((c, i) => (
              <div key={i} className="brand-card p-6">
                <div className="flex items-start gap-4">
                  <span className="text-[#CC3333] font-bold text-lg font-sans shrink-0">{i + 1}.</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 font-sans">{c.title}</h3>
                    <p className="text-sm text-muted-foreground font-sans">{c.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Solution: EuroclearN</h2>
          <div className="mt-6" />
          <p className="text-muted-foreground mb-4 font-sans leading-relaxed">
            EuroclearN is not a replacement for Euroclear. It is an <strong className="text-foreground">extension</strong> — 
            a new layer that sits alongside existing infrastructure, enabling Euroclear to offer programmable, 
            identity-anchored securities services while preserving every existing revenue stream.
          </p>
          <p className="text-muted-foreground mb-8 font-sans leading-relaxed">
            Built on the <strong className="text-foreground">UNITS Protocol</strong> (Unified Token Infrastructure and Standards), 
            EuroclearN organises capabilities into three planes: <strong className="text-foreground">Identity & Credential</strong> (who you are), 
            <strong className="text-foreground"> Token State</strong> (what you own), and <strong className="text-foreground">Interoperability</strong> (how value moves).
          </p>

          {/* Three Planes */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="brand-card p-6 border-t-2 border-t-primary">
              <h4 className="font-semibold text-foreground mb-2 font-sans text-sm">Identity & Credential</h4>
              <p className="text-xs text-muted-foreground font-sans">
                LEI-anchored identity. 6 Verifiable Credentials (VC-01 to VC-06) governing access, eligibility, and tax status. 
                Compliance embedded at the infrastructure layer.
              </p>
            </div>
            <div className="brand-card p-6 border-t-2 border-t-[#CC3333]">
              <h4 className="font-semibold text-foreground mb-2 font-sans text-sm">Token State</h4>
              <p className="text-xs text-muted-foreground font-sans">
                Securities become tokets — programmable digital representations with embedded lifecycle logic. 
                Token Programs automate issuance, coupon, maturity, and compliance.
              </p>
            </div>
            <div className="brand-card p-6 border-t-2 border-t-[#D4A017]">
              <h4 className="font-semibold text-foreground mb-2 font-sans text-sm">Interoperability</h4>
              <p className="text-xs text-muted-foreground font-sans">
                UILP enables cross-CSD atomic DvP. Private Ledger Adapter bridges legacy systems. 
                Multi-CBDC corridor for digital euro integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Headlines */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 ec-section-header">The Value</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUE_HEADLINES.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="brand-card p-5">
                  <Icon className={`w-5 h-5 ${v.color} mb-3`} />
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">{v.label}</p>
                  <p className={`text-lg font-bold font-sans ${v.color}`}>{v.value}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link href="/proof-of-value">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-sans font-medium text-sm hover:bg-primary/90 transition-colors">
                Full Proof of Value Analysis
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* P-Toket Spotlight */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <div className="featured-card p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#CC3333] font-bold text-sm font-sans uppercase tracking-wider">Featured Concept</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
              The Portfolio Toket (P-Toket)
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              The most transformative concept for a depository. A P-toket is a composite toket representing 
              a basket of underlying tokets with direct ownership of each component. No fund wrapper. No NAV delay. 
              No creation/redemption window.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Today: ETF/UCITS</p>
                <p className="text-sm text-foreground font-sans">1 fund unit = 1 custody position</p>
                <p className="text-sm text-foreground font-sans">Cost: ~20bps</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#CC3333]/20">
                <p className="text-xs text-[#CC3333] font-sans uppercase tracking-wider mb-1">With P-Tokets</p>
                <p className="text-sm text-foreground font-sans font-medium">1 P-toket = 50 custody positions</p>
                <p className="text-sm text-foreground font-sans font-medium">Cost: ~5bps</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-sans mb-4">
              Revenue per investor increases 5-10x. The depository transforms from a settlement utility 
              into a portfolio infrastructure layer.
            </p>
            <Link href="/p-toket">
              <span className="inline-flex items-center gap-2 text-[#CC3333] font-sans font-medium text-sm hover:underline">
                Explore the P-Toket thesis
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Migration */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Migration Path</h2>
          <p className="text-muted-foreground font-sans mb-8">
            EuroclearN does not require a big-bang migration. A three-phase approach protects existing revenue 
            while progressively unlocking new capabilities.
          </p>
          <div className="space-y-4">
            <div className="brand-card p-6 border-l-4 border-l-primary">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold text-primary font-sans uppercase tracking-wider">Phase 1 · Months 0-12</span>
              </div>
              <h3 className="font-semibold text-foreground font-sans mb-1">Foundation</h3>
              <p className="text-sm text-muted-foreground font-sans">
                Government bonds in proxy mode. Commercial paper and CDs. Proof-of-value pilot. 
                Existing securities represented as tokets while legal ownership stays in legacy systems.
              </p>
            </div>
            <div className="brand-card p-6 border-l-4 border-l-[#CC3333]">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold text-[#CC3333] font-sans uppercase tracking-wider">Phase 2 · Months 12-24</span>
              </div>
              <h3 className="font-semibold text-foreground font-sans mb-1">Expansion</h3>
              <p className="text-sm text-muted-foreground font-sans">
                Corporate bonds, structured notes, repo. Native issuance begins. 
                Securities issued directly as tokets on EuroclearN.
              </p>
            </div>
            <div className="brand-card p-6 border-l-4 border-l-[#D4A017]">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold text-[#D4A017] font-sans uppercase tracking-wider">Phase 3 · Months 24-36+</span>
              </div>
              <h3 className="font-semibold text-foreground font-sans mb-1">Convergence</h3>
              <p className="text-sm text-muted-foreground font-sans">
                P-toket launch. CBDC integration. Full ecosystem. 
                ETF/UCITS migration to P-tokets as the infrastructure-layer alternative.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Ask */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 ec-section-header">The Ask</h2>
          <div className="brand-card p-8 border-l-4 border-l-[#CC3333]">
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              Finternet Labs proposes a <strong className="text-foreground">12-month Proof of Value engagement</strong> with 
              Euroclear to demonstrate EuroclearN capabilities on a live pilot asset class (government bonds or commercial paper).
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4">
              The engagement would validate the UNITS Protocol architecture, demonstrate the Private Ledger Adapter 
              for legacy coexistence, and quantify the operational savings and revenue uplift from tokenisation.
            </p>
            <p className="text-foreground font-sans font-medium">
              The question is not whether securities infrastructure will be tokenised. 
              The question is whether Euroclear will lead the transformation or respond to it.
            </p>
          </div>
        </div>
      </section>

      {/* Reading Paths */}
      <section className="py-12 bg-secondary/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">Where to Go Next</h2>
          <p className="text-muted-foreground font-sans mb-8">
            Choose a path based on your role and interest.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/proof-of-value">
              <div className="brand-card p-5 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-primary font-sans font-medium uppercase tracking-wider mb-1">5 min read</p>
                    <h3 className="font-semibold text-foreground font-sans">Proof of Value</h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">Quantified value drivers and savings estimates</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Link>
            <Link href="/p-toket">
              <div className="brand-card p-5 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#CC3333] font-sans font-medium uppercase tracking-wider mb-1">13 min read</p>
                    <h3 className="font-semibold text-foreground font-sans">P-Toket Deep Dive</h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">How portfolio tokets transform the depository</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-[#CC3333] transition-colors" />
                </div>
              </div>
            </Link>
            <Link href="/deep-dives/units-protocol">
              <div className="brand-card p-5 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-primary font-sans font-medium uppercase tracking-wider mb-1">12 min read</p>
                    <h3 className="font-semibold text-foreground font-sans">UNITS Protocol Architecture</h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">The three-plane technical architecture</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Link>
            <Link href="/chat">
              <div className="brand-card p-5 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-primary font-sans font-medium uppercase tracking-wider mb-1">Interactive</p>
                    <h3 className="font-semibold text-foreground font-sans">Ask the AI Assistant</h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">Get instant answers about any aspect of EuroclearN</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </PortalLayout>
  );
}
