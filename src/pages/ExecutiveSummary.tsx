import { useEffect, useRef, useState } from "react";
import PortalLayout from "@/components/PortalLayout";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Shield, Zap, Globe, Clock, DollarSign, ChevronDown, CheckCircle2 } from "lucide-react";

// ─── Animated Counter Hook ───────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── Intersection Observer Hook ──────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Animated Stat Card ───────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, prefix = "", value, suffix = "", color, delay = 0, inView }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  prefix?: string;
  value: number;
  suffix?: string;
  color: string;
  delay?: number;
  inView: boolean;
}) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setStarted(true), delay);
      return () => clearTimeout(t);
    }
  }, [inView, delay]);
  const count = useCountUp(value, 1800, started);
  return (
    <div className={`brand-card p-5 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <Icon className={`w-5 h-5 ${color} mb-3`} />
      <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-xl font-bold font-sans ${color}`}>
        {prefix}{count.toLocaleString()}{suffix}
      </p>
    </div>
  );
}

// ─── Scroll Section ───────────────────────────────────────────────────────────
function ScrollSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView(0.1);
  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

const CHALLENGES = [
  {
    title: "Settlement takes 48 hours",
    description: "EUR 1,071T in annual transaction value exposed to counterparty risk during T+2 settlement windows.",
    stat: "T+2",
  },
  {
    title: "Collateral is trapped",
    description: "End-of-day batch processing means collateral cannot be optimised in real-time, locking up hundreds of billions.",
    stat: "EUR 300B+",
  },
  {
    title: "7+ intermediaries per transaction",
    description: "Each adding cost, latency, and operational risk to post-trade processing.",
    stat: "7+",
  },
  {
    title: "EUR 100K+ minimum tickets",
    description: "Institutional-grade products remain inaccessible to the vast majority of investors.",
    stat: "EUR 100K",
  },
  {
    title: "Funds solve a technology problem",
    description: "ETFs and UCITS exist because infrastructure cannot support direct ownership of diversified portfolios.",
    stat: "20bps",
  },
];

const PLANES = [
  {
    label: "Identity & Credential",
    color: "border-t-primary",
    accent: "text-primary",
    description: "LEI-anchored identity. 6 Verifiable Credentials (VC-01 to VC-06) governing access, eligibility, and tax status. Compliance embedded at the infrastructure layer.",
  },
  {
    label: "Token State & Policy",
    color: "border-t-[#CC3333]",
    accent: "text-[#CC3333]",
    description: "Securities become tokets — programmable digital representations with embedded lifecycle logic. Token Programs automate issuance, coupon, maturity, and compliance.",
  },
  {
    label: "Interoperability",
    color: "border-t-[#D4A017]",
    accent: "text-[#D4A017]",
    description: "UILP enables cross-CSD atomic DvP. Private Ledger Adapter bridges legacy systems. Multi-CBDC corridor for digital euro integration.",
  },
];

const MIGRATION_PHASES = [
  {
    phase: "Phase 1",
    period: "Months 0-12",
    title: "Foundation",
    color: "border-l-primary",
    accentColor: "text-primary",
    description: "Government bonds in proxy mode. Commercial paper and CDs. Proof-of-value pilot. Existing securities represented as tokets while legal ownership stays in legacy systems.",
    items: ["Government bonds (proxy mode)", "Commercial paper & CDs", "Proof-of-value pilot", "6 pilot institutions"],
  },
  {
    phase: "Phase 2",
    period: "Months 12-24",
    title: "Expansion",
    color: "border-l-[#CC3333]",
    accentColor: "text-[#CC3333]",
    description: "Corporate bonds, structured notes, repo. Native issuance begins. Securities issued directly as tokets on EuroclearN.",
    items: ["Corporate bonds & structured notes", "Repo & securities financing", "Native issuance begins", "Cross-CSD settlement live"],
  },
  {
    phase: "Phase 3",
    period: "Months 24-48",
    title: "Scale",
    color: "border-l-[#D4A017]",
    accentColor: "text-[#D4A017]",
    description: "P-Tokets live. CBDC integration. Full cross-CSD settlement. EuroclearN becomes the primary interface for institutional securities.",
    items: ["P-Tokets live", "CBDC integration", "Full cross-CSD settlement", "Platform revenue streams active"],
  },
];

export default function ExecutiveSummary() {
  // Hero metrics section
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsInView, setMetricsInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMetricsInView(true); },
      { threshold: 0.2 }
    );
    if (metricsRef.current) observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, []);

  // Hero counter
  const [heroStarted, setHeroStarted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroStarted(true), 600);
    return () => clearTimeout(t);
  }, []);
  const heroCount = useCountUp(376, 1600, heroStarted);

  return (
    <PortalLayout>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-red-50/20 pointer-events-none" />
        <div className="container max-w-4xl relative">
          <div className="ec-divider mb-8" />
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#CC3333] font-semibold mb-4">
            A Proposal by Finternet Labs
          </p>
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Euroclear<span className="text-[#CC3333]">N</span>
          </h1>
          <p className="text-lg lg:text-2xl text-muted-foreground leading-relaxed mb-2 font-sans max-w-3xl">
            A Euroclear-operated identity, tokenisation and interoperability layer — transforming{" "}
            <span className="text-[#CC3333] font-bold">
              EUR {heroCount < 376 ? heroCount.toString().padStart(3, "0") : "37.6"}
              {heroCount < 376 ? "B" : "T"}
            </span>{" "}
            in assets under custody into programmable, identity-anchored securities infrastructure.
          </p>
          <p className="amber-tagline text-base font-sans mb-10">
            "Imagination &gt; Knowledge" — Rajeev Tummala
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/proof-of-value">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#CC3333] text-white font-sans font-medium text-sm hover:bg-[#aa2222] transition-colors cursor-pointer">
                Proof of Value
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/p-toket">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-sans font-medium text-sm hover:bg-secondary transition-colors cursor-pointer">
                The P-Toket
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          {/* Scroll indicator */}
          <div className="mt-16 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
            <span className="text-xs font-sans uppercase tracking-widest">Scroll to explore</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </section>

      {/* ── KEY METRICS ──────────────────────────────────────────────── */}
      <section className="py-16 bg-secondary/30" ref={metricsRef}>
        <div className="container max-w-4xl">
          <ScrollSection>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Numbers</h2>
            <p className="text-muted-foreground font-sans mb-8">The quantified case for EuroclearN.</p>
          </ScrollSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard icon={Clock} label="Settlement time" prefix="" value={2} suffix=" seconds" color="text-[#CC3333]" delay={0} inView={metricsInView} />
            <StatCard icon={Shield} label="Collateral freed" prefix="EUR " value={400} suffix="B" color="text-[#CC3333]" delay={100} inView={metricsInView} />
            <StatCard icon={DollarSign} label="Annual savings" prefix="EUR " value={7} suffix="B" color="text-[#CC3333]" delay={200} inView={metricsInView} />
            <StatCard icon={Globe} label="Min. ticket" prefix="EUR " value={1} suffix="K" color="text-[#CC3333]" delay={300} inView={metricsInView} />
            <StatCard icon={TrendingUp} label="Revenue per investor" prefix="" value={10} suffix="x uplift" color="text-[#CC3333]" delay={400} inView={metricsInView} />
            <StatCard icon={Zap} label="New revenue streams" prefix="" value={5} suffix=" lines" color="text-[#CC3333]" delay={500} inView={metricsInView} />
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <ScrollSection>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Problem</h2>
            <p className="text-muted-foreground mb-10 font-sans">
              Europe's post-trade infrastructure was designed for a paper-based world. Five structural limitations 
              constrain Euroclear's ability to serve the next generation of capital markets.
            </p>
          </ScrollSection>
          <div className="space-y-4">
            {CHALLENGES.map((c, i) => {
              const { ref, inView } = useInView(0.15);
              return (
                <div
                  key={i}
                  ref={ref}
                  className={`brand-card p-6 transition-all duration-600 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-full bg-[#CC3333]/10 flex items-center justify-center">
                      <span className="text-[#CC3333] font-bold text-sm font-sans">{c.stat}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 font-sans">{c.title}</h3>
                      <p className="text-sm text-muted-foreground font-sans">{c.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── THE SOLUTION ─────────────────────────────────────────────── */}
      <section className="py-16 bg-secondary/30">
        <div className="container max-w-4xl">
          <ScrollSection>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Solution: EuroclearN</h2>
            <p className="text-muted-foreground mb-6 font-sans leading-relaxed">
              EuroclearN is not a replacement for Euroclear. It is an <strong className="text-foreground">extension</strong> — 
              a new layer that sits alongside existing infrastructure, enabling Euroclear to offer programmable, 
              identity-anchored securities services while preserving every existing revenue stream.
            </p>
            <p className="text-muted-foreground mb-10 font-sans leading-relaxed">
              Built on the <strong className="text-foreground">UNITS Protocol</strong> (Unified Token Infrastructure and Standards), 
              EuroclearN organises capabilities into four planes: Identity, Token State, Policy Enforcement, and Interoperability.
            </p>
          </ScrollSection>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {PLANES.map((plane, i) => {
              const { ref, inView } = useInView(0.1);
              return (
                <div
                  key={i}
                  ref={ref}
                  className={`brand-card p-6 border-t-2 ${plane.color} transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <h4 className={`font-semibold mb-2 font-sans text-sm ${plane.accent}`}>{plane.label}</h4>
                  <p className="text-xs text-muted-foreground font-sans leading-relaxed">{plane.description}</p>
                </div>
              );
            })}
          </div>
          <ScrollSection>
            <div className="brand-card p-5 border-l-4 border-l-[#D4A017] bg-amber-50/30">
              <p className="text-sm font-sans text-foreground">
                <strong>Policy Enforcement (4th plane):</strong> Compliance is embedded in the token via Token Programs and Dependency Pointers — not bolted on externally. An expired credential automatically blocks transfer.
              </p>
            </div>
          </ScrollSection>
        </div>
      </section>

      {/* ── P-TOKET SPOTLIGHT ────────────────────────────────────────── */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <ScrollSection>
            <div className="featured-card p-8 lg:p-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#CC3333] font-bold text-xs font-sans uppercase tracking-wider">Featured Concept</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
                The Portfolio Toket (P-Toket)
              </h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-6">
                The most transformative concept for a depository. A P-Toket is a composite toket representing 
                a basket of underlying tokets — with direct, depository-guaranteed ownership of each component. 
                No fund wrapper. No NAV delay. No creation/redemption window.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-border">
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Today: ETF/UCITS</p>
                  <p className="text-sm text-foreground font-sans font-medium">1 fund unit = 1 custody position</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Cost: ~20bps. Underlying securities held at depository but consolidated into one opaque position.</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-[#CC3333]/20">
                  <p className="text-xs text-[#CC3333] font-sans uppercase tracking-wider mb-1">With P-Tokets</p>
                  <p className="text-sm text-foreground font-sans font-medium">1 P-Toket = 50 custody positions</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Cost: ~5bps. Revenue per investor increases 5-10x.</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-primary/20">
                  <p className="text-xs text-primary font-sans uppercase tracking-wider mb-1">Depository Guarantee</p>
                  <p className="text-sm text-foreground font-sans font-medium">Portfolio integrity at the depository level</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Investor trusts the composition. Additional marginal revenue for Euroclear.</p>
                </div>
              </div>
              <Link href="/p-toket">
                <span className="inline-flex items-center gap-2 text-[#CC3333] font-sans font-medium text-sm hover:underline cursor-pointer">
                  Explore the P-Toket thesis
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </ScrollSection>
        </div>
      </section>

      {/* ── MIGRATION PATH ───────────────────────────────────────────── */}
      <section className="py-16 bg-secondary/30">
        <div className="container max-w-4xl">
          <ScrollSection>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">The Migration Path</h2>
            <p className="text-muted-foreground font-sans mb-10">
              EuroclearN does not require a big-bang migration. A three-phase approach protects existing revenue 
              while progressively unlocking new capabilities.
            </p>
          </ScrollSection>
          <div className="space-y-4">
            {MIGRATION_PHASES.map((phase, i) => {
              const { ref, inView } = useInView(0.1);
              return (
                <div
                  key={i}
                  ref={ref}
                  className={`brand-card p-6 border-l-4 ${phase.color} transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs font-bold font-sans uppercase tracking-wider ${phase.accentColor}`}>
                      {phase.phase} · {phase.period}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground font-sans mb-2">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground font-sans mb-3">{phase.description}</p>
                  <div className="grid grid-cols-2 gap-1">
                    {phase.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-3 h-3 shrink-0 ${phase.accentColor}`} />
                        <span className="text-xs text-muted-foreground font-sans">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── THE ASK ──────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <ScrollSection>
            <div className="brand-card p-8 lg:p-10 text-center">
              <div className="ec-divider mx-auto mb-6 w-16" />
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">The Ask</h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-6 max-w-2xl mx-auto">
                A 90-day co-creation engagement to validate the EuroclearN proposition with Euroclear's 
                technology, legal, and business teams. No commitment to build. No IP transfer. 
                A structured exploration of what is possible.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
                <div className="bg-secondary/50 rounded-xl p-4">
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Days 1-30</p>
                  <p className="text-sm font-semibold text-foreground font-sans">Discovery</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Architecture review, regulatory mapping, stakeholder alignment</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4">
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Days 31-60</p>
                  <p className="text-sm font-semibold text-foreground font-sans">Design</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Technical blueprint, commercial model, pilot scope definition</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4">
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Days 61-90</p>
                  <p className="text-sm font-semibold text-foreground font-sans">Decision</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1">Board-ready business case, go/no-go recommendation</p>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/co-creation">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#CC3333] text-white font-sans font-medium text-sm hover:bg-[#aa2222] transition-colors cursor-pointer">
                    Co-Creation Framework
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/deep-dives">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-sans font-medium text-sm hover:bg-secondary transition-colors cursor-pointer">
                    Explore Deep Dives
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </ScrollSection>
        </div>
      </section>
    </PortalLayout>
  );
}
