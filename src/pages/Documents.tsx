import PortalLayout from "@/components/PortalLayout";
import { FileText, Download, Lock } from "lucide-react";

const DOCUMENTS = [
  { title: "EuroclearN: Executive Summary", type: "PDF", pages: 12, classification: "Restricted", available: true },
  { title: "UNITS Protocol Technical Specification", type: "PDF", pages: 84, classification: "Restricted", available: true },
  { title: "Credential Model Deep Dive", type: "PDF", pages: 28, classification: "Restricted", available: true },
  { title: "Token Program Architecture", type: "PDF", pages: 36, classification: "Restricted", available: true },
  { title: "Migration Roadmap & Timeline", type: "PDF", pages: 18, classification: "Restricted", available: true },
  { title: "Commercial Framework & Revenue Model", type: "PDF", pages: 22, classification: "Highly Restricted", available: false },
  { title: "Proof of Value Analysis", type: "PDF", pages: 30, classification: "Restricted", available: true },
  { title: "Structured Notes: 10 UNITS-Enabled Opportunities", type: "PDF", pages: 16, classification: "Restricted", available: true },
  { title: "P-Toket vs ETF: Comparative Analysis", type: "PDF", pages: 14, classification: "Restricted", available: true },
  { title: "CBDC Integration Strategy", type: "PDF", pages: 20, classification: "Restricted", available: true },
];

export default function Documents() {
  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Documents</h1>
          <p className="text-muted-foreground font-sans">Reference materials and technical specifications.</p>
          <div className="ec-divider mt-4" />
        </div>

        <div className="space-y-3 max-w-3xl">
          {DOCUMENTS.map((doc, i) => (
            <div key={i} className="brand-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground truncate font-sans">{doc.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground font-sans">{doc.type} · {doc.pages} pages</span>
                  <span className={`reading-badge font-sans ${
                    doc.classification === "Highly Restricted"
                      ? "bg-[#CC3333]/10 text-[#CC3333]"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {doc.classification}
                  </span>
                </div>
              </div>
              {doc.available ? (
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground" title="Download">
                  <Download className="w-4 h-4" />
                </button>
              ) : (
                <div className="p-2 text-muted-foreground/40" title="Access restricted">
                  <Lock className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-6 max-w-3xl font-sans">
          All documents are subject to confidentiality agreements. Distribution outside authorised recipients is prohibited.
          Document downloads are logged for audit purposes.
        </p>
      </div>
    </PortalLayout>
  );
}
