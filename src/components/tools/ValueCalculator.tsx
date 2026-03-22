import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";

const METRICS = [
  { key: "settlementCost", label: "Settlement Cost Reduction", unit: "%", min: 10, max: 80, default: 40, impact: (v: number, auc: number) => auc * 0.00002 * (v / 100) },
  { key: "collateralEfficiency", label: "Collateral Efficiency Gain", unit: "%", min: 5, max: 30, default: 15, impact: (v: number, auc: number) => auc * 0.0001 * (v / 100) },
  { key: "operationalSaving", label: "Operational Savings", unit: "%", min: 10, max: 60, default: 30, impact: (v: number, auc: number) => auc * 0.00001 * (v / 100) },
  { key: "revenueUplift", label: "New Revenue (Fractional, P-Tokets)", unit: "bps", min: 1, max: 10, default: 3, impact: (v: number, auc: number) => auc * (v / 10000) },
];

export default function ValueCalculator() {
  const [auc, setAuc] = useState(37600);
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(METRICS.map((m) => [m.key, m.default]))
  );

  const results = useMemo(() => {
    return METRICS.map((m) => ({
      ...m,
      value: values[m.key],
      saving: m.impact(values[m.key], auc),
    }));
  }, [values, auc]);

  const totalSaving = results.reduce((sum, r) => sum + r.saving, 0);

  return (
    <div className="max-w-2xl space-y-6">
      <div className="brand-card p-6">
        <label className="text-sm font-medium text-foreground mb-2 block font-sans">
          Assets Under Custody (EUR billions)
        </label>
        <Slider
          value={[auc]}
          onValueChange={([v]) => setAuc(v)}
          min={1000}
          max={50000}
          step={100}
          className="mb-2"
        />
        <p className="text-2xl font-bold text-primary font-sans">EUR {auc.toLocaleString()}B</p>
      </div>

      <div className="space-y-4">
        {results.map((r) => (
          <div key={r.key} className="brand-card p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-foreground font-sans">{r.label}</label>
              <span className="text-sm font-bold text-primary font-sans">
                {r.value}{r.unit}
              </span>
            </div>
            <Slider
              value={[r.value]}
              onValueChange={([v]) => setValues((prev) => ({ ...prev, [r.key]: v }))}
              min={r.min}
              max={r.max}
              step={1}
              className="mb-2"
            />
            <p className="text-xs text-muted-foreground font-sans">
              Estimated annual value: <span className="text-foreground font-medium">EUR {r.saving.toFixed(1)}B</span>
            </p>
          </div>
        ))}
      </div>

      <div className="brand-card p-6 border-l-4 border-l-primary">
        <p className="text-sm text-muted-foreground mb-1 font-sans">Total Estimated Annual Value Creation</p>
        <p className="text-4xl font-bold text-primary font-sans">EUR {totalSaving.toFixed(1)}B</p>
        <p className="text-xs text-muted-foreground mt-2 font-sans">
          Based on EUR {auc.toLocaleString()}B AUC with selected efficiency parameters
        </p>
      </div>
    </div>
  );
}
