import { useState, useEffect, useRef } from "react";
import { CheckCircle2, Circle, Loader2, Shield, User, Building2, Briefcase, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Types ────────────────────────────────────────────────────────────────────
type ParticipantType = "issuer" | "investor" | "custodian" | "distributor";

interface VC {
  id: string;
  name: string;
  description: string;
  issuer: string;
  unlocks: string[];
  fields: Record<string, string>;
  relevantFor: ParticipantType[];
}

// ─── VC Definitions ───────────────────────────────────────────────────────────
const ALL_VCS: VC[] = [
  {
    id: "VC-01",
    name: "Legal Entity Identity",
    description: "Establishes the legal identity of the participant, anchored to their LEI and jurisdiction of incorporation.",
    issuer: "Euroclear Identity Registry",
    unlocks: ["Platform access", "Account opening", "KYC baseline"],
    fields: {
      "LEI": "5493001KJTIIGC8Y1R12",
      "Entity Name": "{{entityName}}",
      "Jurisdiction": "{{jurisdiction}}",
      "Incorporation Date": "{{incDate}}",
      "Status": "ACTIVE",
    },
    relevantFor: ["issuer", "investor", "custodian", "distributor"],
  },
  {
    id: "VC-02",
    name: "Regulatory Authorisation",
    description: "Confirms the participant holds the required regulatory licence to operate in their capacity (e.g., MiFID II, AIFMD, CSD Regulation).",
    issuer: "National Competent Authority",
    unlocks: ["Securities issuance", "Custody services", "Distribution"],
    fields: {
      "Licence Type": "{{licenceType}}",
      "Regulator": "{{regulator}}",
      "Licence Number": "{{licenceNo}}",
      "Valid Until": "2027-12-31",
      "Scope": "{{scope}}",
    },
    relevantFor: ["issuer", "custodian", "distributor"],
  },
  {
    id: "VC-03",
    name: "Investor Eligibility",
    description: "Classifies the investor under MiFID II (Retail, Professional, Eligible Counterparty) and confirms AML/KYC completion.",
    issuer: "Euroclear Compliance Engine",
    unlocks: ["Token purchase", "P-Toket access", "Restricted instrument eligibility"],
    fields: {
      "MiFID II Classification": "{{mifidClass}}",
      "AML Status": "CLEARED",
      "KYC Level": "ENHANCED",
      "Eligible For": "{{eligibility}}",
      "Risk Profile": "{{riskProfile}}",
    },
    relevantFor: ["investor"],
  },
  {
    id: "VC-04",
    name: "Tax Status",
    description: "Encodes the participant's tax residency, withholding tax rates, and treaty entitlements for automated tax processing at the token level.",
    issuer: "Tax Authority / Euroclear Tax Engine",
    unlocks: ["Automated WHT processing", "Treaty benefits", "Coupon entitlement"],
    fields: {
      "Tax Residency": "{{taxResidency}}",
      "WHT Rate": "{{whtRate}}",
      "Treaty Applicable": "YES",
      "FATCA Status": "{{fatcaStatus}}",
      "CRS Reportable": "YES",
    },
    relevantFor: ["issuer", "investor", "custodian", "distributor"],
  },
  {
    id: "VC-05",
    name: "Custody Authorisation",
    description: "Authorises the participant to hold, transfer, and manage tokets on behalf of clients. Required for custodians and sub-custodians.",
    issuer: "Euroclear CSD Operations",
    unlocks: ["Toket custody", "Client account management", "Settlement instruction submission"],
    fields: {
      "Custody Tier": "{{custodyTier}}",
      "Max AUC": "{{maxAuc}}",
      "Settlement Access": "DvP + FoP",
      "Cross-CSD": "{{crossCsd}}",
      "Collateral Eligible": "YES",
    },
    relevantFor: ["custodian"],
  },
  {
    id: "VC-06",
    name: "Delegation Credential",
    description: "Enables a Controller App (Finternet App) to act on behalf of the participant for specific operations, with scoped permissions and time limits.",
    issuer: "Participant (self-issued, countersigned by Euroclear)",
    unlocks: ["Finternet App integration", "Automated portfolio rebalancing", "Third-party instruction submission"],
    fields: {
      "Delegatee": "FinternetApp-v2.1",
      "Scope": "{{delegationScope}}",
      "Valid Until": "2026-12-31T23:59:59Z",
      "Revocable": "YES",
      "Audit Log": "ENABLED",
    },
    relevantFor: ["issuer", "investor", "custodian", "distributor"],
  },
];

// ─── Participant Profiles ─────────────────────────────────────────────────────
const PARTICIPANTS: Record<ParticipantType, {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  entityName: string;
  jurisdiction: string;
  incDate: string;
  licenceType: string;
  regulator: string;
  licenceNo: string;
  scope: string;
  mifidClass: string;
  eligibility: string;
  riskProfile: string;
  taxResidency: string;
  whtRate: string;
  fatcaStatus: string;
  custodyTier: string;
  maxAuc: string;
  crossCsd: string;
  delegationScope: string;
}> = {
  issuer: {
    label: "Bond Issuer",
    icon: Building2,
    description: "A sovereign or corporate entity issuing securities natively on EuroclearN. Requires identity, regulatory authorisation, tax status, and delegation credentials.",
    entityName: "Kingdom of Belgium",
    jurisdiction: "BE",
    incDate: "1830-07-21",
    licenceType: "Sovereign Issuer",
    regulator: "Belgian Debt Agency",
    licenceNo: "BDA-2024-001",
    scope: "Government Bond Issuance",
    mifidClass: "N/A",
    eligibility: "N/A",
    riskProfile: "N/A",
    taxResidency: "BE",
    whtRate: "0% (Sovereign)",
    fatcaStatus: "EXEMPT",
    custodyTier: "N/A",
    maxAuc: "N/A",
    crossCsd: "N/A",
    delegationScope: "Issuance, Coupon, Maturity",
  },
  investor: {
    label: "Institutional Investor",
    icon: Briefcase,
    description: "A professional investor purchasing P-Tokets or individual tokets. Requires identity, investor eligibility, tax status, and delegation credentials.",
    entityName: "BNY Mellon Asset Management",
    jurisdiction: "US",
    incDate: "1784-02-01",
    licenceType: "N/A",
    regulator: "N/A",
    licenceNo: "N/A",
    scope: "N/A",
    mifidClass: "Eligible Counterparty",
    eligibility: "All instruments incl. restricted",
    riskProfile: "INSTITUTIONAL",
    taxResidency: "US",
    whtRate: "15% (US-BE Treaty)",
    fatcaStatus: "COMPLIANT",
    custodyTier: "N/A",
    maxAuc: "N/A",
    crossCsd: "N/A",
    delegationScope: "Portfolio rebalancing, P-Toket split/merge",
  },
  custodian: {
    label: "Global Custodian",
    icon: Shield,
    description: "A custodian holding tokets on behalf of clients. Requires all 6 credentials including custody authorisation and delegation.",
    entityName: "State Street Bank",
    jurisdiction: "US",
    incDate: "1792-07-04",
    licenceType: "CSD Participant / Custodian",
    regulator: "ECB / Federal Reserve",
    licenceNo: "ECB-CSD-2024-0042",
    scope: "Custody, Settlement, Collateral",
    mifidClass: "Eligible Counterparty",
    eligibility: "All instruments",
    riskProfile: "INSTITUTIONAL",
    taxResidency: "US",
    whtRate: "15% (US-BE Treaty)",
    fatcaStatus: "COMPLIANT",
    custodyTier: "TIER-1 GLOBAL",
    maxAuc: "EUR 500B",
    crossCsd: "EB, EF, EMX, ESES, NBB-SSS",
    delegationScope: "Settlement, collateral, reporting",
  },
  distributor: {
    label: "Distributor / Finternet App",
    icon: User,
    description: "A platform distributing P-Tokets to end investors via a Finternet App. Requires identity, regulatory authorisation, tax status, and delegation credentials.",
    entityName: "Finternet Distribution Platform",
    jurisdiction: "LU",
    incDate: "2024-01-01",
    licenceType: "MiFID II Investment Firm",
    regulator: "CSSF Luxembourg",
    licenceNo: "CSSF-2024-0187",
    scope: "P-Toket distribution, retail access",
    mifidClass: "N/A",
    eligibility: "N/A",
    riskProfile: "N/A",
    taxResidency: "LU",
    whtRate: "0% (EU Directive)",
    fatcaStatus: "COMPLIANT",
    custodyTier: "N/A",
    maxAuc: "N/A",
    crossCsd: "N/A",
    delegationScope: "Client onboarding, order routing, reporting",
  },
};

// ─── Helper: resolve field values ─────────────────────────────────────────────
function resolveFields(fields: Record<string, string>, profile: typeof PARTICIPANTS[ParticipantType]): Record<string, string> {
  const map: Record<string, string> = {
    "{{entityName}}": profile.entityName,
    "{{jurisdiction}}": profile.jurisdiction,
    "{{incDate}}": profile.incDate,
    "{{licenceType}}": profile.licenceType,
    "{{regulator}}": profile.regulator,
    "{{licenceNo}}": profile.licenceNo,
    "{{scope}}": profile.scope,
    "{{mifidClass}}": profile.mifidClass,
    "{{eligibility}}": profile.eligibility,
    "{{riskProfile}}": profile.riskProfile,
    "{{taxResidency}}": profile.taxResidency,
    "{{whtRate}}": profile.whtRate,
    "{{fatcaStatus}}": profile.fatcaStatus,
    "{{custodyTier}}": profile.custodyTier,
    "{{maxAuc}}": profile.maxAuc,
    "{{crossCsd}}": profile.crossCsd,
    "{{delegationScope}}": profile.delegationScope,
  };
  return Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, map[v] ?? v])
  );
}

// ─── VC Card ──────────────────────────────────────────────────────────────────
function VCCard({ vc, profile, state, onIssue }: {
  vc: VC;
  profile: typeof PARTICIPANTS[ParticipantType];
  state: "pending" | "issuing" | "issued";
  onIssue: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const fields = resolveFields(vc.fields, profile);

  return (
    <div className={`rounded-xl border transition-all duration-500 overflow-hidden ${
      state === "issued"
        ? "border-green-300 bg-green-50/40"
        : state === "issuing"
        ? "border-blue-300 bg-blue-50/30 animate-pulse"
        : "border-border bg-white"
    }`}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {state === "issued" ? (
              <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            ) : state === "issuing" ? (
              <Loader2 className="w-5 h-5 text-blue-500 shrink-0 animate-spin" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold font-mono text-[#CC3333]">{vc.id}</span>
                <span className="text-sm font-semibold text-foreground font-sans">{vc.name}</span>
              </div>
              <p className="text-xs text-muted-foreground font-sans mt-0.5">Issuer: {vc.issuer}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {state === "pending" && (
              <Button size="sm" variant="outline" className="text-xs h-7 rounded-full" onClick={onIssue}>
                Issue
              </Button>
            )}
            {state === "issued" && (
              <button
                className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {expanded ? "Hide" : "View"}
              </button>
            )}
          </div>
        </div>

        {state !== "pending" && (
          <p className="text-xs text-muted-foreground font-sans mt-2 ml-8">{vc.description}</p>
        )}

        {/* Unlocks */}
        {state === "issued" && (
          <div className="ml-8 mt-2 flex flex-wrap gap-1">
            {vc.unlocks.map((u) => (
              <span key={u} className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5 font-sans">
                {u}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Expanded credential fields */}
      {expanded && state === "issued" && (
        <div className="border-t border-green-200 bg-[#0d1117] p-4 font-mono text-xs">
          <p className="text-green-400 mb-2">// Verifiable Credential — {vc.id}</p>
          <p className="text-gray-400">{"{"}</p>
          <p className="text-gray-400 ml-4">"@context": "https://units.finternetlab.io/v1",</p>
          <p className="text-gray-400 ml-4">"type": ["{vc.id}", "VerifiableCredential"],</p>
          <p className="text-gray-400 ml-4">"credentialSubject": {"{"}</p>
          {Object.entries(fields).map(([k, v]) => (
            <p key={k} className="ml-8 text-cyan-300">
              "{k}": <span className="text-yellow-300">"{v}"</span>,
            </p>
          ))}
          <p className="text-gray-400 ml-4">{"}"}</p>
          <p className="text-gray-400 ml-4">"proof": {"{"}</p>
          <p className="text-gray-400 ml-8">"type": "Ed25519Signature2020",</p>
          <p className="text-gray-400 ml-8">"verificationMethod": "did:euroclear:registry#key-1",</p>
          <p className="text-gray-400 ml-8">"proofValue": "z5...{vc.id.replace("-", "")}...Kp"</p>
          <p className="text-gray-400 ml-4">{"}"}</p>
          <p className="text-gray-400">{"}"}</p>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CredentialSimulator() {
  const [selectedType, setSelectedType] = useState<ParticipantType | null>(null);
  const [vcStates, setVcStates] = useState<Record<string, "pending" | "issuing" | "issued">>({});
  const [log, setLog] = useState<string[]>([]);
  const [issuingAll, setIssuingAll] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const profile = selectedType ? PARTICIPANTS[selectedType] : null;
  const relevantVCs = selectedType
    ? ALL_VCS.filter((vc) => vc.relevantFor.includes(selectedType))
    : [];

  const allIssued = relevantVCs.length > 0 && relevantVCs.every((vc) => vcStates[vc.id] === "issued");

  function addLog(msg: string) {
    setLog((prev) => [...prev, `[${new Date().toISOString().slice(11, 23)}] ${msg}`]);
  }

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

  function selectParticipant(type: ParticipantType) {
    setSelectedType(type);
    setVcStates({});
    setLog([]);
    setIssuingAll(false);
    addLog(`Participant type selected: ${PARTICIPANTS[type].label}`);
    addLog(`Entity: ${PARTICIPANTS[type].entityName}`);
    addLog(`Initiating credential issuance workflow...`);
  }

  function issueVC(vcId: string) {
    setVcStates((prev) => ({ ...prev, [vcId]: "issuing" }));
    addLog(`Requesting ${vcId} from issuing authority...`);
    setTimeout(() => {
      setVcStates((prev) => ({ ...prev, [vcId]: "issued" }));
      const vc = ALL_VCS.find((v) => v.id === vcId)!;
      addLog(`${vcId} issued by: ${vc.issuer}`);
      addLog(`${vcId} stored in participant wallet. Unlocks: ${vc.unlocks.join(", ")}.`);
    }, 1200 + Math.random() * 600);
  }

  async function issueAll() {
    setIssuingAll(true);
    addLog(`Auto-issuing all ${relevantVCs.length} credentials...`);
    for (let i = 0; i < relevantVCs.length; i++) {
      const vc = relevantVCs[i];
      if (vcStates[vc.id] === "issued") continue;
      await new Promise<void>((resolve) => {
        setVcStates((prev) => ({ ...prev, [vc.id]: "issuing" }));
        addLog(`Requesting ${vc.id}...`);
        setTimeout(() => {
          setVcStates((prev) => ({ ...prev, [vc.id]: "issued" }));
          addLog(`${vc.id} issued. Unlocks: ${vc.unlocks.join(", ")}.`);
          resolve();
        }, 900 + Math.random() * 400);
      });
    }
    addLog(`All credentials issued. ${profile?.entityName} is fully onboarded on EuroclearN.`);
    setIssuingAll(false);
  }

  function reset() {
    setSelectedType(null);
    setVcStates({});
    setLog([]);
    setIssuingAll(false);
  }

  const issuedCount = relevantVCs.filter((vc) => vcStates[vc.id] === "issued").length;
  const progressPct = relevantVCs.length > 0 ? Math.round((issuedCount / relevantVCs.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Step 1: Select participant */}
      {!selectedType ? (
        <div>
          <h3 className="text-base font-semibold text-foreground font-sans mb-1">Step 1: Select Participant Type</h3>
          <p className="text-sm text-muted-foreground font-sans mb-4">
            Choose a participant type to see which Verifiable Credentials are required for onboarding on EuroclearN.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {(Object.entries(PARTICIPANTS) as [ParticipantType, typeof PARTICIPANTS[ParticipantType]][]).map(([type, p]) => {
              const Icon = p.icon;
              return (
                <button
                  key={type}
                  onClick={() => selectParticipant(type)}
                  className="brand-card p-5 text-left hover:border-[#CC3333]/40 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#CC3333]/10 flex items-center justify-center group-hover:bg-[#CC3333]/20 transition-colors">
                      <Icon className="w-4 h-4 text-[#CC3333]" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground font-sans text-sm">{p.label}</p>
                      <p className="text-xs text-muted-foreground font-sans mt-0.5 leading-relaxed">{p.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold font-sans uppercase tracking-wider text-[#CC3333]">
                  {profile!.label}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-sans">{profile!.entityName} · {profile!.jurisdiction}</p>
            </div>
            <button
              onClick={reset}
              className="text-xs text-muted-foreground hover:text-foreground font-sans border border-border rounded-full px-3 py-1 transition-colors"
            >
              Change participant
            </button>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-sans text-muted-foreground">Credential issuance progress</span>
              <span className="text-xs font-bold font-sans text-foreground">{issuedCount}/{relevantVCs.length} issued</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-[#CC3333] rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Issue All button */}
          {!allIssued && (
            <Button
              onClick={issueAll}
              disabled={issuingAll}
              className="rounded-full bg-[#CC3333] hover:bg-[#aa2222] text-white text-sm"
            >
              {issuingAll ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Issuing credentials...
                </>
              ) : (
                "Issue All Credentials"
              )}
            </Button>
          )}

          {allIssued && (
            <div className="flex items-center gap-2 text-green-600 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <p className="text-sm font-sans font-medium">
                {profile!.entityName} is fully credentialed and onboarded on EuroclearN.
              </p>
            </div>
          )}

          {/* VC Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground font-sans">
              Required Credentials ({relevantVCs.length})
            </h3>
            {relevantVCs.map((vc) => (
              <VCCard
                key={vc.id}
                vc={vc}
                profile={profile!}
                state={vcStates[vc.id] ?? "pending"}
                onIssue={() => issueVC(vc.id)}
              />
            ))}
          </div>

          {/* Execution Log */}
          {log.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-foreground font-sans mb-2">Issuance Log</h3>
              <div
                ref={logRef}
                className="bg-[#0d1117] rounded-xl p-4 font-mono text-xs h-36 overflow-y-auto space-y-1"
              >
                {log.map((entry, i) => (
                  <p key={i} className={`${i === log.length - 1 ? "text-green-400" : "text-gray-400"}`}>
                    {entry}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
