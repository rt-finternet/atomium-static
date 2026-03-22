import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, Filter, ArrowUpDown } from "lucide-react";

const PRODUCTS = [
  { id: 1, issuer: "Citi", name: "Euro Stoxx 50 Autocallable", underlying: "SX5E", barrier: "60%", coupon: "8.5%", maturity: "3Y", minTicket: "EUR 1,000", risk: "Medium" },
  { id: 2, issuer: "BNP Paribas", name: "S&P 500 Phoenix", underlying: "SPX", barrier: "65%", coupon: "7.2%", maturity: "5Y", minTicket: "EUR 1,000", risk: "Medium" },
  { id: 3, issuer: "Goldman Sachs", name: "DAX Capital Protected", underlying: "DAX", barrier: "N/A", coupon: "4.5%", maturity: "2Y", minTicket: "EUR 1,000", risk: "Low" },
  { id: 4, issuer: "JP Morgan", name: "Nikkei 225 Reverse Convertible", underlying: "NKY", barrier: "70%", coupon: "12.0%", maturity: "1Y", minTicket: "EUR 1,000", risk: "High" },
  { id: 5, issuer: "Barclays", name: "FTSE 100 Digital", underlying: "UKX", barrier: "75%", coupon: "6.8%", maturity: "18M", minTicket: "EUR 1,000", risk: "Medium" },
  { id: 6, issuer: "SG", name: "Multi-Index Worst-Of", underlying: "Multi", barrier: "55%", coupon: "10.5%", maturity: "3Y", minTicket: "EUR 1,000", risk: "High" },
];

export default function DistributorPortal() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");

  const filtered = PRODUCTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.issuer.toLowerCase().includes(search.toLowerCase());
    const matchRisk = riskFilter === "All" || p.risk === riskFilter;
    return matchSearch && matchRisk;
  });

  return (
    <div className="max-w-4xl space-y-6">
      <div className="brand-card p-4">
        <p className="text-xs text-muted-foreground mb-3">
          This is a prototype of the multi-issuer product shelf available to EuroclearN distributors.
          All products shown are illustrative.
        </p>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[200px] bg-secondary rounded-xl px-3 py-2 border border-border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products or issuers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            {["All", "Low", "Medium", "High"].map((r) => (
              <button
                key={r}
                onClick={() => setRiskFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  riskFilter === r ? "bg-[#CC3333] text-white" : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {["Issuer", "Product", "Underlying", "Barrier", "Coupon", "Maturity", "Min Ticket", "Risk", ""].map((h) => (
                <th key={h} className="px-3 py-3 text-left font-medium text-muted-foreground text-xs">
                  <span className="flex items-center gap-1">
                    {h}
                    {h && <ArrowUpDown className="w-3 h-3" />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-border hover:bg-secondary transition-colors">
                <td className="px-3 py-3 text-foreground font-medium">{p.issuer}</td>
                <td className="px-3 py-3 text-foreground">{p.name}</td>
                <td className="px-3 py-3 text-muted-foreground">{p.underlying}</td>
                <td className="px-3 py-3 text-muted-foreground">{p.barrier}</td>
                <td className="px-3 py-3 text-[#CC3333] font-medium">{p.coupon}</td>
                <td className="px-3 py-3 text-muted-foreground">{p.maturity}</td>
                <td className="px-3 py-3 text-muted-foreground">{p.minTicket}</td>
                <td className="px-3 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    p.risk === "Low" ? "bg-emerald-100 text-emerald-700" :
                    p.risk === "Medium" ? "bg-amber-100 text-amber-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {p.risk}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => alert("This is a prototype. In production, this would open the subscription flow.")}>
                    Subscribe
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8 text-muted-foreground text-sm">
          No products match your search criteria.
        </div>
      )}
    </div>
  );
}
