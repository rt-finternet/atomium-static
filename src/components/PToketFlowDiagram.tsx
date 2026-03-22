import { useState, useEffect } from "react";
import { ArrowRight, ArrowDown, Zap, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type Mode = "idle" | "split" | "merge" | "rebalance";

const BASE_ASSETS = [
  { id: "BUND", label: "German Bund", isin: "DE0001102580", value: "EUR 30,000", color: "#002FA7", pct: 30 },
  { id: "OAT", label: "French OAT", isin: "FR0013131877", value: "EUR 25,000", color: "#CC3333", pct: 25 },
  { id: "BTP", label: "Italian BTP", isin: "IT0005436693", value: "EUR 20,000", color: "#D4A017", pct: 20 },
  { id: "GILT", label: "UK Gilt", isin: "GB00BFX0ZL78", value: "EUR 15,000", color: "#059669", pct: 15 },
  { id: "SPGB", label: "Spanish Bono", isin: "ES0000012B39", value: "EUR 10,000", color: "#7C3AED", pct: 10 },
];

const REBALANCED_ASSETS = [
  { id: "BUND", label: "German Bund", isin: "DE0001102580", value: "EUR 35,000", color: "#002FA7", pct: 35 },
  { id: "OAT", label: "French OAT", isin: "FR0013131877", value: "EUR 20,000", color: "#CC3333", pct: 20 },
  { id: "BTP", label: "Italian BTP", isin: "IT0005436693", value: "EUR 20,000", color: "#D4A017", pct: 20 },
  { id: "GILT", label: "UK Gilt", isin: "GB00BFX0ZL78", value: "EUR 15,000", color: "#059669", pct: 15 },
  { id: "SPGB", label: "Spanish Bono", isin: "ES0000012B39", value: "EUR 10,000", color: "#7C3AED", pct: 10 },
];

function BarChart({ assets, label }: { assets: typeof BASE_ASSETS; label: string }) {
  return (
    <div className="space-y-1.5">
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans mb-2">{label}</div>
      {assets.map((a) => (
        <div key={a.id} className="flex items-center gap-2">
          <div className="w-12 text-xs font-mono text-muted-foreground shrink-0">{a.id}</div>
          <div className="flex-1 h-5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${a.pct}%`, backgroundColor: a.color }}
            />
          </div>
          <div className="w-8 text-xs text-right font-mono text-muted-foreground shrink-0">{a.pct}%</div>
        </div>
      ))}
    </div>
  );
}

export default function PToketFlowDiagram() {
  const [mode, setMode] = useState<Mode>("idle");
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);

  const totalSteps: Record<Mode, number> = { idle: 0, split: 4, merge: 4, rebalance: 3 };

  async function runAnimation(newMode: Mode) {
    if (animating) return;
    setMode(newMode);
    setStep(0);
    setAnimating(true);
    const steps = totalSteps[newMode];
    for (let i = 1; i <= steps; i++) {
      await new Promise((r) => setTimeout(r, 600));
      setStep(i);
    }
    setAnimating(false);
  }

  function reset() {
    setMode("idle");
    setStep(0);
    setAnimating(false);
  }

  const showPToket = mode === "split" && step >= 2;
  const showBaseAssets = mode === "split" && step >= 3;
  const showMergeAssets = mode === "merge" && step >= 1;
  const showMergedPToket = mode === "merge" && step >= 3;
  const showRebalanceBefore = mode === "rebalance" && step >= 1;
  const showRebalanceAfter = mode === "rebalance" && step >= 3;

  return (
    <div className="space-y-6">
      {/* Control Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button
          size="sm"
          onClick={() => runAnimation("split")}
          disabled={animating}
          className="gap-2 rounded-full font-sans text-xs"
          style={{ backgroundColor: "#002FA7", color: "white" }}
        >
          <Zap className="w-3.5 h-3.5" />
          Split P-Toket into Base Assets
        </Button>
        <Button
          size="sm"
          onClick={() => runAnimation("merge")}
          disabled={animating}
          className="gap-2 rounded-full font-sans text-xs"
          style={{ backgroundColor: "#CC3333", color: "white" }}
        >
          <Zap className="w-3.5 h-3.5" />
          Merge Assets into P-Toket
        </Button>
        <Button
          size="sm"
          onClick={() => runAnimation("rebalance")}
          disabled={animating}
          className="gap-2 rounded-full font-sans text-xs"
          style={{ backgroundColor: "#D4A017", color: "white" }}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Atomic Rebalance
        </Button>
        {mode !== "idle" && !animating && (
          <Button size="sm" variant="ghost" onClick={reset} className="gap-2 rounded-full font-sans text-xs text-muted-foreground">
            Reset
          </Button>
        )}
      </div>

      {/* Idle State */}
      {mode === "idle" && (
        <div className="brand-card p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#CC3333]/10 flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-[#CC3333]" />
          </div>
          <h3 className="text-base font-semibold text-foreground font-sans mb-2">P-Toket Flow Simulator</h3>
          <p className="text-sm text-muted-foreground font-sans max-w-sm mx-auto">
            Choose an operation above to see how P-Tokets are constructed, decomposed, or rebalanced — all atomically at the depository layer.
          </p>
        </div>
      )}

      {/* SPLIT Animation */}
      {mode === "split" && (
        <div className="space-y-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Split: P-Toket → Individual Base Asset Tokets
          </div>

          {/* P-Toket Box */}
          <div
            className={`brand-card p-5 border-2 transition-all duration-500 ${step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            style={{ borderColor: "#CC3333" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-bold text-[#CC3333] uppercase tracking-wider font-sans mb-1">P-Toket</div>
                <div className="text-base font-bold text-foreground font-sans">EuroclearN Sovereign Bond Portfolio</div>
                <div className="text-xs text-muted-foreground font-mono">PT-BNY-MELLON-EUR-2026-001</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-[#CC3333] font-sans">EUR 100,000</div>
                <div className="text-xs text-muted-foreground font-sans">5 positions</div>
              </div>
            </div>
            {/* Composition bar */}
            <div className="h-4 rounded-full overflow-hidden flex">
              {BASE_ASSETS.map((a) => (
                <div
                  key={a.id}
                  className="h-full transition-all duration-700"
                  style={{ width: `${a.pct}%`, backgroundColor: a.color }}
                  title={`${a.label}: ${a.pct}%`}
                />
              ))}
            </div>
            <div className="flex gap-3 mt-2 flex-wrap">
              {BASE_ASSETS.map((a) => (
                <div key={a.id} className="flex items-center gap-1 text-xs font-sans text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }} />
                  {a.id} {a.pct}%
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          {step >= 2 && (
            <div className="flex items-center justify-center gap-2 py-1 transition-all duration-300">
              <ArrowDown className="w-5 h-5 text-[#CC3333] animate-bounce" />
              <span className="text-xs text-muted-foreground font-sans">Atomic split — single transaction, no intermediary</span>
            </div>
          )}

          {/* Base Asset Tokets */}
          {showBaseAssets && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BASE_ASSETS.map((asset, i) => (
                <div
                  key={asset.id}
                  className="rounded-xl border-2 p-3 text-center transition-all duration-500"
                  style={{
                    borderColor: asset.color,
                    backgroundColor: `${asset.color}08`,
                    animationDelay: `${i * 100}ms`,
                    opacity: step >= 3 ? 1 : 0,
                    transform: step >= 3 ? "translateY(0)" : "translateY(8px)",
                    transition: `all 0.4s ease ${i * 80}ms`,
                  }}
                >
                  <div
                    className="text-xs font-bold font-mono px-2 py-0.5 rounded mx-auto mb-1.5 inline-block"
                    style={{ backgroundColor: asset.color, color: "white" }}
                  >
                    BAT
                  </div>
                  <div className="text-xs font-bold text-foreground font-sans">{asset.id}</div>
                  <div className="text-xs text-muted-foreground font-sans leading-tight mt-0.5">{asset.label}</div>
                  <div className="text-xs font-semibold font-sans mt-1.5" style={{ color: asset.color }}>{asset.value}</div>
                  <div className="text-[9px] font-mono text-muted-foreground mt-0.5 break-all">{asset.isin.slice(0, 12)}</div>
                </div>
              ))}
            </div>
          )}

          {step >= 4 && (
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-sans font-semibold p-3 bg-emerald-50/60 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              Split complete. Investor now holds 5 individual Base Asset Tokets. Depository records 5 custody positions.
            </div>
          )}
        </div>
      )}

      {/* MERGE Animation */}
      {mode === "merge" && (
        <div className="space-y-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Merge: Individual Tokets → P-Toket Portfolio
          </div>

          {/* Individual Assets */}
          {showMergeAssets && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BASE_ASSETS.map((asset, i) => (
                <div
                  key={asset.id}
                  className="rounded-xl border-2 p-3 text-center transition-all duration-500"
                  style={{
                    borderColor: asset.color,
                    backgroundColor: `${asset.color}08`,
                    opacity: step >= 1 ? 1 : 0,
                    transform: step >= 1 ? "translateY(0)" : "translateY(8px)",
                    transition: `all 0.4s ease ${i * 80}ms`,
                  }}
                >
                  <div
                    className="text-xs font-bold font-mono px-2 py-0.5 rounded mx-auto mb-1.5 inline-block"
                    style={{ backgroundColor: asset.color, color: "white" }}
                  >
                    BAT
                  </div>
                  <div className="text-xs font-bold text-foreground font-sans">{asset.id}</div>
                  <div className="text-xs font-semibold font-sans mt-1" style={{ color: asset.color }}>{asset.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Arrow */}
          {step >= 2 && (
            <div className="flex items-center justify-center gap-2 py-1">
              <ArrowDown className="w-5 h-5 text-[#002FA7] animate-bounce" />
              <span className="text-xs text-muted-foreground font-sans">Atomic merge — Token Program validates eligibility</span>
            </div>
          )}

          {/* Merged P-Toket */}
          {showMergedPToket && (
            <div
              className="brand-card p-5 border-2 transition-all duration-500"
              style={{ borderColor: "#002FA7", backgroundColor: "#002FA708" }}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-xs font-bold text-[#002FA7] uppercase tracking-wider font-sans mb-1">P-Toket Created</div>
                  <div className="text-base font-bold text-foreground font-sans">EuroclearN Sovereign Bond Portfolio</div>
                  <div className="text-xs text-muted-foreground font-mono">PT-INVESTOR-EUR-2026-NEW</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-[#002FA7] font-sans">EUR 100,000</div>
                  <div className="text-xs text-muted-foreground font-sans">5 positions bundled</div>
                </div>
              </div>
              <div className="h-4 rounded-full overflow-hidden flex">
                {BASE_ASSETS.map((a) => (
                  <div key={a.id} className="h-full" style={{ width: `${a.pct}%`, backgroundColor: a.color }} />
                ))}
              </div>
            </div>
          )}

          {step >= 4 && (
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-sans font-semibold p-3 bg-emerald-50/60 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              Merge complete. P-Toket minted. Portfolio integrity guaranteed at depository level. Investor owns the underlying assets directly.
            </div>
          )}
        </div>
      )}

      {/* REBALANCE Animation */}
      {mode === "rebalance" && (
        <div className="space-y-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Atomic Rebalance: Adjust allocation without leaving the P-Toket
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Before */}
            {showRebalanceBefore && (
              <div className="brand-card p-4 border-2 border-border">
                <BarChart assets={BASE_ASSETS} label="Before — Current Allocation" />
              </div>
            )}

            {/* After */}
            {showRebalanceAfter && (
              <div className="brand-card p-4 border-2" style={{ borderColor: "#D4A017" }}>
                <BarChart assets={REBALANCED_ASSETS} label="After — Rebalanced (BUND +5%)" />
              </div>
            )}
          </div>

          {step === 2 && (
            <div className="flex items-center justify-center gap-2 py-2">
              <RefreshCw className="w-4 h-4 text-[#D4A017] animate-spin" />
              <span className="text-xs text-muted-foreground font-sans">Executing atomic swap: OAT -5% → BUND +5%...</span>
            </div>
          )}

          {step >= 3 && (
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-sans font-semibold p-3 bg-emerald-50/60 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              Rebalance complete in a single atomic transaction. No fund manager. No T+2 delay. No reconciliation. VC-06 tax applied at source.
            </div>
          )}
        </div>
      )}

      {/* Key Insight */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {[
          { label: "Portfolio Integrity", value: "Depository-level", desc: "Not fund-level — Euroclear guarantees composition", color: "#CC3333" },
          { label: "Revenue Impact", value: "5-10×", desc: "Custody positions per investor vs 1 today", color: "#002FA7" },
          { label: "Settlement", value: "Atomic", desc: "Split, merge, rebalance — all single transactions", color: "#D4A017" },
        ].map((m, i) => (
          <div key={i} className="brand-card p-4 text-center border-t-2" style={{ borderTopColor: m.color }}>
            <div className="text-xl font-bold font-sans" style={{ color: m.color }}>{m.value}</div>
            <div className="text-xs font-semibold text-foreground font-sans mt-0.5">{m.label}</div>
            <div className="text-xs text-muted-foreground font-sans mt-1 leading-tight">{m.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
