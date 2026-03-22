import { useParams, Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { DEEP_DIVES } from "@shared/content";
import { ArrowLeft, ArrowRight, Clock, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deepDiveContent } from "@/lib/deepDiveContent";
import UnitsThreePlanes from "@/components/UnitsThreePlanes";
import EuroclearNetworkMap from "@/components/EuroclearNetworkMap";

export default function DeepDive() {
  const { slug } = useParams<{ slug: string }>();
  const dd = DEEP_DIVES.find((d) => d.slug === slug);
  const currentIndex = DEEP_DIVES.findIndex((d) => d.slug === slug);
  const prev = currentIndex > 0 ? DEEP_DIVES[currentIndex - 1] : null;
  const next = currentIndex < DEEP_DIVES.length - 1 ? DEEP_DIVES[currentIndex + 1] : null;

  if (!dd) {
    return (
      <PortalLayout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4 font-sans">Deep Dive Not Found</h1>
          <Link href="/deep-dives">
            <Button variant="outline" className="rounded-full font-sans">Back to Deep Dives</Button>
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const content = deepDiveContent[dd.slug] || null;

  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-4xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-sans">
          <Link href="/deep-dives">
            <span className="hover:text-[#CC3333] transition-colors">Deep Dives</span>
          </Link>
          <span>/</span>
          <span className="text-foreground">{dd.title}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className={`reading-badge font-sans ${
              dd.category === "protocol"
                ? "bg-[#CC3333]/10 text-[#CC3333]"
                : dd.category === "asset-class"
                ? "bg-[#CC3333]/10 text-[#CC3333]"
                : "bg-[#D4A017]/10 text-[#D4A017]"
            }`}>
              {dd.category === "asset-class" ? "Asset Class" : dd.category === "protocol" ? "Protocol" : "Infrastructure"}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground font-sans">
              <Clock className="w-3 h-3" /> {dd.readingTime}
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">{dd.title}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-sans">{dd.subtitle}</p>
          <div className="ec-divider mt-6" />
        </div>

        {/* Euroclear Network Map: injected for DvP Settlement and Collateral Highway */}
        {(slug === "dvp-settlement" || slug === "collateral-highway") && (
          <div className="max-w-4xl mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2 font-sans">
              <span className="w-7 h-7 rounded-lg bg-[#CC3333]/10 flex items-center justify-center text-[#CC3333] text-sm font-bold shrink-0">⬡</span>
              Euroclear Group Network — Interactive Topology
            </h2>
            <EuroclearNetworkMap />
          </div>
        )}

        {/* UNITS Protocol: Three Planes Interactive Component */}
        {slug === "units-protocol" && (
          <div className="max-w-4xl mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2 font-sans">
              <span className="w-7 h-7 rounded-lg bg-[#CC3333]/10 flex items-center justify-center text-[#CC3333] text-sm font-bold shrink-0">▲</span>
              The Three-Plane Architecture — Interactive Explorer
            </h2>
            <UnitsThreePlanes />
          </div>
        )}

        {/* Content */}
        <div className="max-w-3xl">
          {content ? (
            <div>
              {content.sections.map((section, i) => (
                <div key={i} className="mb-10">
                  <h2 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2 font-sans">
                    <span className="w-7 h-7 rounded-lg bg-[#CC3333]/10 flex items-center justify-center text-[#CC3333] text-sm font-bold shrink-0">
                      {i + 1}
                    </span>
                    {section.title}
                  </h2>
                  <div className="text-muted-foreground leading-relaxed space-y-3">
                    {section.paragraphs.map((p, j) => (
                      <p key={j} className="text-sm font-sans">{p}</p>
                    ))}
                  </div>
                  {section.highlights && (
                    <div className="mt-4 brand-card p-4">
                      <ul className="space-y-2">
                        {section.highlights.map((h, k) => (
                          <li key={k} className="flex items-start gap-2 text-sm font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#CC3333] mt-1.5 shrink-0" />
                            <span className="text-muted-foreground">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {section.table && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-sm border border-border rounded-xl overflow-hidden font-sans">
                        <thead>
                          <tr className="bg-[#CC3333] text-white">
                            {section.table.headers.map((h, k) => (
                              <th key={k} className="px-4 py-2.5 text-left font-medium">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, k) => (
                            <tr key={k} className={k % 2 === 0 ? "bg-white" : "bg-secondary/30"}>
                              {row.map((cell, l) => (
                                <td key={l} className="px-4 py-2.5 text-muted-foreground border-t border-border/50">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}

              {content.keyTakeaway && (
                <div className="brand-card p-6 border-l-4 border-l-[#CC3333] mt-8">
                  <h3 className="text-base font-semibold text-foreground mb-2 font-sans">Key Takeaway</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-sans">{content.keyTakeaway}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="brand-card p-8 text-center">
              <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground font-sans">Content for this deep dive is being prepared.</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border max-w-3xl">
          {prev ? (
            <Link href={`/deep-dives/${prev.slug}`}>
              <Button variant="ghost" className="gap-2 text-sm font-sans">
                <ArrowLeft className="w-4 h-4" />
                {prev.title}
              </Button>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link href={`/deep-dives/${next.slug}`}>
              <Button variant="ghost" className="gap-2 text-sm font-sans">
                {next.title}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
