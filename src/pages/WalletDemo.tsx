import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { ArrowRight, Shield, Zap, TrendingUp, RefreshCw, ChevronDown, ChevronRight, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Wallet Data ────────────────────────────────────────────────────────────

const INVESTOR = {
  name: "BNY Mellon Asset Management",
  lei: "WFLLPEPC7PSZGY63Z78",
  wallet: "EW-BNY-EUR-0042",
  custodian: "Euroclear Bank",
  jurisdiction: "Belgium / USA",
};

const VCS = [
  { id: "VC-01", label: "Entity Identity", issuer: "Euroclear KYC", status: "active", expiry: "2027-03-15", color: "#002FA7" },
  { id: "VC-02", label: "Regulatory Status", issuer: "CSSF Luxembourg", status: "active", expiry: "2026-12-31", color: "#002FA7" },
  { id: "VC-03", label: "Operational Capability", issuer: "Euroclear Ops", status: "active", expiry: "2027-06-01", color: "#002FA7" },
  { id: "VC-04", label: "Product Eligibility", issuer: "Euroclear Compliance", status: "active", expiry: "2027-01-01", color: "#D4A017" },
  { id: "VC-05", label: "Collateral Eligibility", issuer: "Euroclear Risk", status: "active", expiry: "2026-09-30", color: "#D4A017" },
  { id: "VC-06", label: "Tax Residency", issuer: "Belgian Tax Authority", status: "active", expiry: "2026-12-31", color: "#16A34A" },
];

const BASE_ASSETS = [
  { id: "BAT-001", name: "Kingdom of Belgium OLO 2034", isin: "BE0000341597", type: "Sovereign Bond", weight: 30, value: 30000, couponRate: 3.75, accrualPerSec: 0.0356, color: "#CC3333" },
  { id: "BAT-002", name: "Republic of France OAT 2032", isin: "FR0013131877", type: "Sovereign Bond", weight: 25, value: 25000, couponRate: 2.50, accrualPerSec: 0.0198, color: "#002FA7" },
  { id: "BAT-003", name: "Republic of Italy BTP 2033", isin: "IT0005466013", type: "Sovereign Bond", weight: 20, value: 20000, couponRate: 4.35, accrualPerSec: 0.0276, color: "#D4A017" },
  { id: "BAT-004", name: "UK Gilt 2035", isin: "GB00BM8Z2S21", type: "Sovereign Bond", weight: 15, value: 15000, couponRate: 4.00, accrualPerSec: 0.0190, color: "#16A34A" },
  { id: "BAT-005", name: "Kingdom of Spain SPGB 2031", isin: "ES0000012B39", type: "Sovereign Bond", weight: 10, value: 10000, couponRate: 3.15, accrualPerSec: 0.0100, color: "#7C3AED" },
];

const TOTAL_VALUE = BASE_ASSETS.reduce((s, a) => s + a.value, 0);
const TOTAL_ACCRUAL_PER_SEC = BASE_ASSETS.reduce((s, a) => s + a.accrualPerSec, 0);

const EVENTS = [
  { time: "09:00:01", type: "entitlement", msg: "Coupon accrual: BAT-001 BUND +€0.0356 → Wallet balance updated" },
  { time: "09:00:03", type: "credential", msg: "VC-04 Product Eligibility verified for repo transaction" },
  { time: "09:00:07", type: "settlement", msg: "DvP settlement confirmed: Cross-CSD OLO transfer T+0" },
  { time: "09:00:12", type: "entitlement", msg: "Coupon accrual: BAT-002 OAT +€0.0198 → Wallet balance updated" },
  { time: "09:00:18", type: "collateral", msg: "BAT-003 BTP pledged as collateral: haircut 5% applied" },
  { time: "09:00:24", type: "entitlement", msg: "Coupon accrual: BAT-004 GILT +€0.0190 → Wallet balance updated" },
  { time: "09:00:31", type: "settlement", msg: "P-Toket composition verified by Euroclear — 5 positions confirmed" },
  { time: "09:00:38", type: "credential", msg: "VC-06 Tax Residency applied: withholding rate 15% confirmed" },
  { time: "09:00:45", type: "entitlement", msg: "Coupon accrual: BAT-005 SPGB +€0.0100 → Wallet balance updated" },
  { time: "09:00:52", type: "settlement", msg: "Atomic rebalance initiated: BUND 30% → 28%, OAT 25% → 27%" },
];

export default function WalletDemo() {
  const [totalAccrued, setTotalAccrued] = useState(0);
  const [perAssetAccrued, setPerAssetAccrued] = useState<Record<string, number>>({});
  const [isRunning, setIsRunning] = useState(false);
  const [expandedVC, setExpandedVC] = useState<string | null>(null);
  const [expandedBAT, setExpandedBAT] = useState<string | null>(null);
  const [log, setLog] = useState<typeof EVENTS>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setTotalAccrued((prev) => prev + TOTAL_ACCRUAL_PER_SEC * 0.1);
      setPerAssetAccrued((prev) => {
        const next = { ...prev };
        BASE_ASSETS.forEach((a) => {
          next[a.id] = (next[a.id] || 0) + a.accrualPerSec * 0.1;
        });
        return next;
      });
      setElapsed((e) => e + 0.1);
    }, 100);
    return () => clearInterval(intervalRef.current!);
  }, [isRunning]);

  // Add log events over time
  useEffect(() => {
    if (!isRunning) return;
    const t = setInterval(() => {
      setLogIndex((i) => {
        if (i < EVENTS.length) {
          setLog((prev) => [EVENTS[i], ...prev].slice(0, 12));
          return i + 1;
        }
        return i;
      });
    }, 5000);
    return () => clearInterval(t);
  }, [isRunning]);

  // Auto-scroll log
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = 0;
  }, [log]);

  function reset() {
    setIsRunning(false);
    setTotalAccrued(0);
    setPerAssetAccrued({});
    setElapsed(0);
    setLog([]);
    setLogIndex(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  const eventColor: Record<string, string> = {
    entitlement: "#16A34A",
    credential: "#002FA7",
    settlement: "#CC3333",
    collateral: "#D4A017",
  };

  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-5xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-sans">
          <Link href="/tools"><span className="hover:text-[#CC3333] transition-colors">Tools</span></Link>
          <span>/</span>
          <span className="text-foreground">EuroclearWallet Demo</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">Live Demo</span>
            <span className="reading-badge bg-[#002FA7]/10 text-[#002FA7] font-sans">Interactive</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">EuroclearWallet</h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-sans">
            A live simulation of an institutional investor's wallet on EuroclearN — showing a P-Toket, its underlying Base Asset Tokets, Verifiable Credentials, and real-time entitlement accrual per second.
          </p>
          <div className="ec-divider mt-6" />
        </div>

        {/* Investor Identity Card */}
        <div className="brand-card p-5 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-[#002FA7] flex items-center justify-center">
                  <span className="text-white text-xs font-bold font-sans">BNY</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground font-sans">{INVESTOR.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">LEI: {INVESTOR.lei}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="px-3 py-1.5 rounded-lg bg-secondary/60">
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Wallet ID</p>
                <p className="text-xs font-mono font-semibold text-foreground">{INVESTOR.wallet}</p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-secondary/60">
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Custodian</p>
                <p className="text-xs font-semibold text-foreground font-sans">{INVESTOR.custodian}</p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-secondary/60">
                <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">Jurisdiction</p>
                <p className="text-xs font-semibold text-foreground font-sans">{INVESTOR.jurisdiction}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left: P-Toket + BATs */}
          <div className="lg:col-span-2 space-y-4">

            {/* P-Toket Card */}
            <div className="brand-card overflow-hidden">
              <div className="p-4 border-b border-border bg-gradient-to-r from-[#CC3333]/5 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#CC3333] flex items-center justify-center">
                      <span className="text-white text-xs font-bold font-sans">P</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground font-sans">EuroclearN Sovereign Bond Portfolio</p>
                      <p className="text-xs text-muted-foreground font-mono">PT-BNY-MELLON-EUR-2026-001</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[#CC3333] font-sans">
                      EUR {(TOTAL_VALUE + totalAccrued).toLocaleString("en-EU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-muted-foreground font-sans">5 positions</p>
                  </div>
                </div>

                {/* Composition bar */}
                <div className="mt-3 h-2 rounded-full overflow-hidden flex">
                  {BASE_ASSETS.map((a) => (
                    <div key={a.id} style={{ width: `${a.weight}%`, backgroundColor: a.color }} className="transition-all" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-2">
                  {BASE_ASSETS.map((a) => (
                    <div key={a.id} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }} />
                      <span className="text-[10px] text-muted-foreground font-sans">{a.id.replace("BAT-00", "").replace("BAT-0", "")} {a.weight}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Base Asset Tokets */}
              <div className="divide-y divide-border">
                {BASE_ASSETS.map((asset) => (
                  <div key={asset.id}>
                    <button
                      className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors text-left"
                      onClick={() => setExpandedBAT(expandedBAT === asset.id ? null : asset.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-8 rounded-full" style={{ backgroundColor: asset.color }} />
                        <div>
                          <p className="text-xs font-semibold text-foreground font-sans">{asset.name}</p>
                          <p className="text-[10px] text-muted-foreground font-mono">{asset.isin} · {asset.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-bold text-foreground font-sans">
                            EUR {((asset.value + (perAssetAccrued[asset.id] || 0))).toLocaleString("en-EU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                          {isRunning && (
                            <p className="text-[10px] text-[#16A34A] font-mono animate-pulse">
                              +€{asset.accrualPerSec.toFixed(4)}/s
                            </p>
                          )}
                        </div>
                        <div className="w-5 h-5 flex items-center justify-center text-muted-foreground">
                          {expandedBAT === asset.id ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </div>
                      </div>
                    </button>
                    {expandedBAT === asset.id && (
                      <div className="px-4 pb-4 bg-secondary/20 animate-in slide-in-from-top-1 duration-150">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                          {[
                            { label: "Asset Type", value: asset.type },
                            { label: "Coupon Rate", value: `${asset.couponRate}%` },
                            { label: "Portfolio Weight", value: `${asset.weight}%` },
                            { label: "Accrual Rate", value: `€${asset.accrualPerSec.toFixed(4)}/s` },
                          ].map((item) => (
                            <div key={item.label} className="p-2.5 rounded-lg bg-white border border-border">
                              <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-wider">{item.label}</p>
                              <p className="text-xs font-semibold text-foreground font-sans mt-0.5">{item.value}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 p-2.5 rounded-lg bg-[#002FA7]/5 border border-[#002FA7]/20">
                          <p className="text-[10px] text-[#002FA7] font-sans font-semibold">Token Program</p>
                          <p className="text-[10px] text-muted-foreground font-sans mt-0.5">
                            TP-{asset.id}: Coupon accrual per second → VC-06 tax rate applied → direct to wallet. No fund manager intermediation.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Accrual Summary */}
            <div className="grid grid-cols-3 gap-3">
              <div className="brand-card p-4 text-center">
                <p className="text-xl font-bold text-[#16A34A] font-sans">
                  +€{totalAccrued.toFixed(4)}
                </p>
                <p className="text-[10px] text-muted-foreground font-sans mt-1">Total Accrued</p>
              </div>
              <div className="brand-card p-4 text-center">
                <p className="text-xl font-bold text-[#CC3333] font-sans">
                  €{TOTAL_ACCRUAL_PER_SEC.toFixed(4)}
                </p>
                <p className="text-[10px] text-muted-foreground font-sans mt-1">Per Second</p>
              </div>
              <div className="brand-card p-4 text-center">
                <p className="text-xl font-bold text-foreground font-sans">
                  {elapsed.toFixed(1)}s
                </p>
                <p className="text-[10px] text-muted-foreground font-sans mt-1">Elapsed</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3">
              {!isRunning ? (
                <Button
                  onClick={() => setIsRunning(true)}
                  className="rounded-full ec-red-gradient text-white border-0 font-sans gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Start Live Accrual
                </Button>
              ) : (
                <Button
                  onClick={() => setIsRunning(false)}
                  variant="outline"
                  className="rounded-full font-sans gap-2"
                >
                  Pause
                </Button>
              )}
              <Button onClick={reset} variant="outline" className="rounded-full font-sans gap-2">
                <RefreshCw className="w-4 h-4" />
                Reset
              </Button>
            </div>
          </div>

          {/* Right: VCs + Event Log */}
          <div className="space-y-4">

            {/* Verifiable Credentials */}
            <div className="brand-card overflow-hidden">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#002FA7]" />
                  <p className="text-sm font-bold text-foreground font-sans">Verifiable Credentials</p>
                </div>
                <p className="text-xs text-muted-foreground font-sans mt-0.5">6 active credentials in wallet</p>
              </div>
              <div className="divide-y divide-border">
                {VCS.map((vc) => (
                  <div key={vc.id}>
                    <button
                      className="w-full p-3 flex items-center justify-between hover:bg-secondary/30 transition-colors text-left"
                      onClick={() => setExpandedVC(expandedVC === vc.id ? null : vc.id)}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white font-sans" style={{ backgroundColor: vc.color }}>
                          {vc.id.replace("VC-0", "").replace("VC-", "")}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground font-sans">{vc.id}</p>
                          <p className="text-[10px] text-muted-foreground font-sans">{vc.label}</p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                    </button>
                    {expandedVC === vc.id && (
                      <div className="px-3 pb-3 bg-secondary/20 animate-in slide-in-from-top-1 duration-150">
                        <div className="space-y-1.5 mt-1">
                          <div className="flex justify-between text-[10px] font-sans">
                            <span className="text-muted-foreground">Issuer</span>
                            <span className="text-foreground font-medium">{vc.issuer}</span>
                          </div>
                          <div className="flex justify-between text-[10px] font-sans">
                            <span className="text-muted-foreground">Expiry</span>
                            <span className="text-foreground font-medium">{vc.expiry}</span>
                          </div>
                          <div className="flex justify-between text-[10px] font-sans">
                            <span className="text-muted-foreground">Status</span>
                            <span className="text-[#16A34A] font-semibold">Active ✓</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Event Log */}
            <div className="brand-card overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isRunning ? "bg-[#16A34A] animate-pulse" : "bg-gray-300"}`} />
                  <p className="text-sm font-bold text-foreground font-sans">Event Log</p>
                </div>
                {isRunning && <span className="text-[10px] text-[#16A34A] font-sans font-medium">LIVE</span>}
              </div>
              <div ref={logRef} className="h-64 overflow-y-auto bg-gray-950 p-3 font-mono text-[10px]">
                {log.length === 0 ? (
                  <p className="text-gray-500">Start accrual to see live events...</p>
                ) : (
                  log.map((event, i) => (
                    <div key={i} className="mb-2 animate-in fade-in duration-300">
                      <span className="text-gray-500">[{event.time}] </span>
                      <span style={{ color: eventColor[event.type] || "#9CA3AF" }}>
                        [{event.type.toUpperCase()}]
                      </span>
                      <span className="text-gray-300"> {event.msg}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Key Insight */}
            <div className="p-4 rounded-xl bg-[#CC3333]/5 border border-[#CC3333]/20">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-[#CC3333] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#CC3333] font-sans">Depository-Level Integrity</p>
                  <p className="text-xs text-muted-foreground font-sans mt-1 leading-relaxed">
                    Portfolio composition is guaranteed by Euroclear — not a fund manager. Each of the 5 BATs is a direct custody position, generating 5× the revenue per investor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 pt-8 border-t border-border flex flex-wrap gap-4">
          <Link href="/p-toket">
            <Button className="rounded-full ec-red-gradient text-white border-0 font-sans gap-2">
              <TrendingUp className="w-4 h-4" />
              P-Toket Deep Dive
            </Button>
          </Link>
          <Link href="/workflows/bond-issuance">
            <Button variant="outline" className="rounded-full font-sans gap-2">
              Bond Issuance Workflow
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </PortalLayout>
  );
}
