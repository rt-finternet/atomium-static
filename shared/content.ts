// EuroclearN Portal Content Data
// All terminology follows UNITS protocol standards

export const SITE_CONFIG = {
  title: "Atomium",
  subtitle: "EuroclearN Proposal Portal",
  tagline: "A Euroclear-operated identity, tokenisation and interoperability layer for all Euroclearable assets",
  poweredBy: "Built on the UNITS Protocol Stack, designed in partnership with Finternet Labs",
};

export const KEY_FIGURES = {
  assetsUnderCustody: "EUR 37.6T",
  annualTransactionValue: "EUR 1,071T",
  participants: "2,000+",
  countries: "90+",
  currencies: "50+",
  csds: "7",
};

export interface DeepDiveItem {
  slug: string;
  title: string;
  subtitle: string;
  category: "protocol" | "asset-class" | "infrastructure";
  readingTime: string;
}

export const DEEP_DIVES: DeepDiveItem[] = [
  { slug: "units-protocol", title: "UNITS Protocol", subtitle: "Unified Token Infrastructure and Standards, the three-plane architecture powering EuroclearN", category: "protocol", readingTime: "12 min" },
  { slug: "tokenisation-mechanics", title: "Tokenisation Mechanics", subtitle: "How securities become tokets: proxy mode, native mode, and the Private Ledger Adapter", category: "protocol", readingTime: "10 min" },
  { slug: "token-programs", title: "Token Programs & Lifecycle", subtitle: "Programmable logic governing toket issuance, coupon, maturity, and compliance", category: "protocol", readingTime: "11 min" },
  { slug: "dvp-settlement", title: "DvP Settlement (UILP)", subtitle: "Unified Institutional Liquidity Protocol for cross-CSD atomic delivery-versus-payment", category: "protocol", readingTime: "9 min" },
  { slug: "collateral-highway", title: "Collateral Highway", subtitle: "Real-time collateral mobilisation, substitution, and haircut adjustment across the network", category: "infrastructure", readingTime: "10 min" },
  { slug: "regulatory-alignment", title: "Regulatory Alignment", subtitle: "CSDR, MiFID II, SFDR, and how EuroclearN embeds compliance by construction", category: "infrastructure", readingTime: "8 min" },
  { slug: "participants-roles", title: "Participants & Roles", subtitle: "Issuers, investors, custodians, and the credential model that governs access", category: "infrastructure", readingTime: "7 min" },
  { slug: "structured-notes", title: "Structured Notes", subtitle: "USD 7T+ market transformed: programmable payoffs, EUR 1K minimums, distributor empowerment", category: "asset-class", readingTime: "12 min" },
  { slug: "commercial-paper", title: "Commercial Paper", subtitle: "EUR 700B+ market: T+0 issuance, automated rollover, continuous discount accrual", category: "asset-class", readingTime: "9 min" },
  { slug: "certificates-of-deposit", title: "Certificates of Deposit", subtitle: "EUR 1.5T+ market: fractional CDs from EUR 100, automated laddering", category: "asset-class", readingTime: "8 min" },
  { slug: "repo-securities-lending", title: "Repo & Securities Lending", subtitle: "EUR 12.4T+ market: atomic intraday repos, real-time haircut adjustment", category: "asset-class", readingTime: "11 min" },
  { slug: "p-toket-vs-etf", title: "P-Toket vs ETF/UCITS", subtitle: "How portfolio tokets solve the same problem as funds, at the infrastructure layer", category: "asset-class", readingTime: "13 min" },
  { slug: "cbdc-integration", title: "CBDC / Digital Euro", subtitle: "ECB timeline, 3 settlement models, 6 DvP scenarios, multi-CBDC corridor", category: "infrastructure", readingTime: "10 min" },
  { slug: "credential-model", title: "Credential Model & Identity", subtitle: "VC-01 through VC-06: the six verifiable credentials anchoring trust on EuroclearN", category: "protocol", readingTime: "9 min" },
];

export interface WorkflowItem {
  slug: string;
  title: string;
  subtitle: string;
  steps: number;
}

export const WORKFLOWS: WorkflowItem[] = [
  { slug: "bond-issuance", title: "Bond Issuance & Lifecycle", subtitle: "From mandate to maturity: how a bond lives on EuroclearN", steps: 8 },
  { slug: "collateral-mobilisation", title: "Collateral Mobilisation", subtitle: "Real-time pledge, substitution, and release across the Collateral Highway", steps: 6 },
  { slug: "cross-csd-settlement", title: "Cross-CSD Settlement", subtitle: "Atomic DvP across Euroclear CSDs via UILP", steps: 7 },
  { slug: "tri-party-repo", title: "Tri-Party Repo", subtitle: "Intraday repo with continuous collateral management", steps: 5 },
  { slug: "participant-journey", title: "Participant Journey", subtitle: "From onboarding to first trade: credential issuance and EuroclearWallet activation", steps: 6 },
  { slug: "securities-financing", title: "Securities Financing", subtitle: "Lending, borrowing, and margin management with Token Programs", steps: 7 },
  { slug: "structured-notes-lifecycle", title: "Structured Notes Lifecycle", subtitle: "Issuance, observation, coupon, autocall, and maturity automation", steps: 9 },
  { slug: "continuous-entitlement", title: "Continuous Entitlement", subtitle: "Eliminating record dates: real-time coupon accrual and atomic entitlement splitting", steps: 5 },
];

export interface ToolItem {
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
}

export const INTERACTIVE_TOOLS: ToolItem[] = [
  { slug: "value-calculator", title: "Value Calculator", subtitle: "Quantify the operational savings from EuroclearN adoption", icon: "calculator" },
  { slug: "sn-value-calculator", title: "SN Value Calculator", subtitle: "Structured Notes specific value and distribution analysis", icon: "chart" },
  { slug: "migration-roadmap", title: "Migration Roadmap", subtitle: "Three-phase journey from proxy mode to full convergence", icon: "map" },
  { slug: "distributor-portal", title: "Distributor Portal", subtitle: "Prototype: how private banks interact with EuroclearN", icon: "layout" },
  { slug: "credential-simulator", title: "Credential Issuance Simulator", subtitle: "Watch all 6 Verifiable Credentials being issued step-by-step for any participant type", icon: "shield" },
];

export const GLOSSARY_TERMS: { term: string; definition: string }[] = [
  { term: "Toket", definition: "A programmable digital representation of a financial instrument on EuroclearN. Always 'toket', never 'token' when referring to EuroclearN assets." },
  { term: "Token Program", definition: "Programmable logic governing toket lifecycle: issuance, coupon, maturity, compliance. Never 'smart contract'." },
  { term: "P-Toket", definition: "Portfolio toket, a composite toket representing a basket of underlying tokets. Always 'P-toket', never 'portfolio token'." },
  { term: "EuroclearWallet", definition: "A participant's identity-anchored wallet on EuroclearN. One word, capital W." },
  { term: "BYOW", definition: "Bring Your Own Wallet, allowing participants to use external wallets with EuroclearN." },
  { term: "UNITS", definition: "Unified Token Infrastructure and Standards, the open-source protocol stack powering EuroclearN." },
  { term: "UILP", definition: "Unified Institutional Liquidity Protocol, enabling cross-CSD atomic delivery-versus-payment settlement." },
  { term: "VC-01", definition: "Entity Identity credential, anchoring an organization's legal identity to its EuroclearN presence." },
  { term: "VC-02", definition: "Regulatory Status credential, encoding an entity's regulatory permissions and licenses." },
  { term: "VC-03", definition: "Operational Capability credential, defining what operations an entity can perform." },
  { term: "VC-04", definition: "Product Eligibility credential, specifying which asset classes an entity can access." },
  { term: "VC-05", definition: "Collateral Eligibility credential, determining which assets can serve as collateral." },
  { term: "VC-06", definition: "Tax Residency credential, enabling automatic withholding tax calculation at point of payment." },
  { term: "Proxy Mode", definition: "Phase 1 migration: existing securities represented as tokets while legal ownership stays in legacy systems." },
  { term: "Native Mode", definition: "Phase 2+ migration: securities issued directly as tokets on EuroclearN." },
  { term: "Private Ledger Adapter", definition: "Two-way bridge between EuroclearN and legacy CSD systems, enabling coexistence during migration." },
  { term: "Continuous Economic Entitlement", definition: "Real-time coupon/dividend accrual that eliminates record dates, ex-dates, pay dates, and cum dates." },
  { term: "Collateral Highway", definition: "Euroclear's existing cross-border collateral mobilisation service, enhanced with real-time toket-based operations." },
  { term: "DvP", definition: "Delivery versus Payment, the simultaneous exchange of securities and cash to eliminate settlement risk." },
  { term: "Atomic Settlement", definition: "Settlement where all legs of a transaction succeed or fail together, with no partial execution." },
  { term: "Token Program Lifecycle", definition: "The full sequence: issuance, trading, coupon/dividend, corporate actions, maturity/redemption." },
  { term: "Finternet Labs", definition: "The technology partner designing EuroclearN in collaboration with Euroclear, operating under the Networks for Humanity Foundation." },
  { term: "CSDR", definition: "Central Securities Depositories Regulation, the EU framework governing CSD operations." },
  { term: "MiFID II", definition: "Markets in Financial Instruments Directive II, governing investment services across the EU." },
  { term: "SFDR", definition: "Sustainable Finance Disclosure Regulation, requiring ESG transparency in financial products." },
  { term: "LEI", definition: "Legal Entity Identifier, the global standard for identifying legal entities in financial transactions." },
  { term: "ICSD", definition: "International Central Securities Depository, Euroclear Bank's role serving international securities." },
  { term: "CSD", definition: "Central Securities Depository, the infrastructure holding securities and enabling settlement." },
  { term: "Eurobond", definition: "A bond issued in a currency other than the currency of the country where it is issued, typically settled through an ICSD." },
  { term: "Haircut", definition: "The percentage reduction applied to the market value of collateral to account for risk." },
  { term: "Manufactured Dividend", definition: "A payment made by a securities borrower to the lender to replicate dividends received during the loan period. Eliminated by Continuous Economic Entitlement." },
];

export const AI_SUGGESTED_PROMPTS = [
  // Strategy & Business
  "What is EuroclearN and how does it differ from Euroclear's current infrastructure?",
  "Explain the commercial case for EuroclearN, what revenue opportunities does it create?",
  "How does EuroclearN protect Euroclear's existing revenue while enabling new growth?",
  "What is the competitive threat if Euroclear does not adopt tokenisation?",
  // Protocol & Architecture
  "Explain the UNITS protocol three-plane architecture",
  "How do Token Programs replace traditional post-trade processes?",
  "What is the difference between proxy mode and native mode?",
  "How does the Private Ledger Adapter enable coexistence with legacy systems?",
  "Explain the credential model, what are VC-01 through VC-06?",
  // Asset Classes
  "How would structured notes work on EuroclearN?",
  "Explain the commercial paper opportunity, what changes with T+0 issuance?",
  "How do P-tokets compare to ETFs and UCITS funds?",
  "What happens to repo and securities lending on EuroclearN?",
  "How does EuroclearN handle certificates of deposit?",
  // Settlement & Operations
  "Explain UILP and how cross-CSD atomic settlement works",
  "What is Continuous Economic Entitlement and why is it revolutionary?",
  "How does the Collateral Highway work with tokets?",
  "Walk me through a bond issuance on EuroclearN",
  // Migration & Implementation
  "What is the three-phase migration roadmap?",
  "Which asset classes should be migrated first and why?",
  "What are the gate criteria for moving between migration phases?",
  "How do participants onboard to EuroclearN?",
  // Regulatory & Compliance
  "How does EuroclearN align with CSDR requirements?",
  "How are MiFID II obligations handled through Token Programs?",
  "Explain the withholding tax automation via VC-06",
  // CBDC & Digital Currency
  "How does EuroclearN integrate with the Digital Euro?",
  "What are the three CBDC settlement models?",
  "Explain the multi-CBDC corridor concept",
  // Distribution & Wealth
  "How does the Distributor Portal transform private banking?",
  "What does EUR 100 minimum ticket size mean for wealth management?",
  "How do distributors become active portfolio constructors?",
  // Quantitative
  "What are the estimated annual savings from Continuous Economic Entitlement?",
  "How does revenue per investor position change with tokets vs fund units?",
  "What is the EUR 2.5B+ savings estimate based on?",
  // Comparative
  "How does EuroclearN compare to what DTCC is doing?",
  "What advantages does Euroclear have over competitors in tokenisation?",
  "Why is Euroclear uniquely positioned to operate this infrastructure?",
];

export const EUROCLEAR_CSDS = [
  { name: "Euroclear Bank", market: "International (ICSD)", assets: "Eurobonds, international securities" },
  { name: "Euroclear Belgium", market: "Belgium", assets: "Belgian government bonds, equities" },
  { name: "Euroclear France", market: "France", assets: "French OATs, equities" },
  { name: "Euroclear Nederland", market: "Netherlands", assets: "Dutch government bonds" },
  { name: "Euroclear UK & International", market: "UK, Ireland", assets: "Gilts, equities, money market" },
  { name: "Euroclear Finland", market: "Finland", assets: "Finnish securities" },
  { name: "Euroclear Sweden", market: "Sweden", assets: "Swedish securities" },
];

export const MIGRATION_PHASES = [
  {
    phase: 1,
    title: "Foundation",
    timeline: "Months 0-12",
    focus: "Government bonds (proxy mode), CP, CDs, PoV pilot",
    assets: ["Government Bonds", "Commercial Paper", "Certificates of Deposit"],
    mode: "Proxy Mode",
  },
  {
    phase: 2,
    title: "Expansion",
    timeline: "Months 12-24",
    focus: "Corporate bonds, structured notes, repo, native issuance",
    assets: ["Corporate Bonds", "Structured Notes", "Repo"],
    mode: "Native Mode begins",
  },
  {
    phase: 3,
    title: "Convergence",
    timeline: "Months 24-36+",
    focus: "ETF/UCITS migration to P-tokets, CBDC integration, full ecosystem",
    assets: ["P-Tokets", "CBDC Integration", "Full Ecosystem"],
    mode: "Full Native",
  },
];

export const READING_PATHS = [
  { name: "Strategy & Business", pages: ["units-protocol", "participants-roles", "p-toket-vs-etf"] },
  { name: "Technology & Architecture", pages: ["units-protocol", "tokenisation-mechanics", "token-programs", "dvp-settlement"] },
  { name: "Risk, Legal & Compliance", pages: ["regulatory-alignment", "credential-model", "cbdc-integration"] },
  { name: "Operations & Product", pages: ["collateral-highway", "participants-roles", "structured-notes"] },
  { name: "Global Custody & Fixed Income", pages: ["dvp-settlement", "collateral-highway", "repo-securities-lending"] },
  { name: "Money Markets & Treasury", pages: ["commercial-paper", "certificates-of-deposit", "repo-securities-lending"] },
  { name: "Migration & Implementation", pages: ["tokenisation-mechanics", "participants-roles"] },
  { name: "Structured Products & Distribution", pages: ["structured-notes", "p-toket-vs-etf"] },
  { name: "Repo, Lending & Collateral", pages: ["repo-securities-lending", "collateral-highway"] },
  { name: "CBDC & Digital Currency", pages: ["cbdc-integration", "dvp-settlement"] },
];
