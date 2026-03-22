import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";

export default function SNValueCalculator() {
  const [notional, setNotional] = useState(100); // EUR millions
  const [ticketSize, setTicketSize] = useState(1000); // EUR
  const [distributors, setDistributors] = useState(50);
  const [feeReduction, setFeeReduction] = useState(40); // %

  const results = useMemo(() => {
    const currentFee = notional * 0.002; // 20bps
    const newFee = currentFee * (1 - feeReduction / 100);
    const feeSaving = currentFee - newFee;
    const investorReach = Math.floor((notional * 1_000_000) / ticketSize);
    const distributorRevenue = distributors * notional * 0.0005; // 5bps per distributor
    return { currentFee, newFee, feeSaving, investorReach, distributorRevenue };
  }, [notional, ticketSize, distributors, feeReduction]);

  return (
    <div className="max-w-2xl space-y-6">
      <div className="ec-glass rounded-xl p-5">
        <label className="text-sm font-medium text-foreground mb-2 block">Issuance Notional (EUR M)</label>
        <Slider value={[notional]} onValueChange={([v]) => setNotional(v)} min={10} max={500} step={10} className="mb-2" />
        <p className="text-xl font-bold text-primary">EUR {notional}M</p>
      </div>
      <div className="ec-glass rounded-xl p-5">
        <label className="text-sm font-medium text-foreground mb-2 block">Minimum Ticket Size (EUR)</label>
        <Slider value={[ticketSize]} onValueChange={([v]) => setTicketSize(v)} min={100} max={100000} step={100} className="mb-2" />
        <p className="text-xl font-bold text-primary">EUR {ticketSize.toLocaleString()}</p>
      </div>
      <div className="ec-glass rounded-xl p-5">
        <label className="text-sm font-medium text-foreground mb-2 block">Number of Distributors</label>
        <Slider value={[distributors]} onValueChange={([v]) => setDistributors(v)} min={5} max={200} step={5} className="mb-2" />
        <p className="text-xl font-bold text-primary">{distributors}</p>
      </div>
      <div className="ec-glass rounded-xl p-5">
        <label className="text-sm font-medium text-foreground mb-2 block">Fee Reduction (%)</label>
        <Slider value={[feeReduction]} onValueChange={([v]) => setFeeReduction(v)} min={10} max={80} step={5} className="mb-2" />
        <p className="text-xl font-bold text-primary">{feeReduction}%</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="ec-glass rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Potential Investor Reach</p>
          <p className="text-3xl font-bold text-primary">{results.investorReach.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">at EUR {ticketSize.toLocaleString()} minimum</p>
        </div>
        <div className="ec-glass rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Annual Fee Saving</p>
          <p className="text-3xl font-bold text-primary">EUR {results.feeSaving.toFixed(2)}M</p>
          <p className="text-xs text-muted-foreground">vs current 20bps structure</p>
        </div>
        <div className="ec-glass rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Distributor Revenue Pool</p>
          <p className="text-3xl font-bold text-primary">EUR {results.distributorRevenue.toFixed(2)}M</p>
          <p className="text-xs text-muted-foreground">across {distributors} distributors at 5bps</p>
        </div>
        <div className="brand-card p-5 border-l-4 border-l-primary">
          <p className="text-xs text-muted-foreground mb-1">New Fee (post-reduction)</p>
          <p className="text-3xl font-bold text-primary">EUR {results.newFee.toFixed(2)}M</p>
          <p className="text-xs text-muted-foreground">down from EUR {results.currentFee.toFixed(2)}M</p>
        </div>
      </div>
    </div>
  );
}
