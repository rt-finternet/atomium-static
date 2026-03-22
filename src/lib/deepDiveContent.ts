export interface DeepDiveSection {
  title: string;
  paragraphs: string[];
  highlights?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface DeepDiveContentItem {
  sections: DeepDiveSection[];
  keyTakeaway: string;
}

export const deepDiveContent: Record<string, DeepDiveContentItem> = {
  "units-protocol": {
    sections: [
      {
        title: "What is UNITS?",
        paragraphs: [
          "UNITS (Unified Token Infrastructure and Standards) is an open-source technology stack developed by Finternet Labs under the Networks for Humanity Foundation. It provides institutional-grade tokenisation, identity and interoperability systems designed specifically for regulated financial markets.",
          "Unlike public blockchain protocols, UNITS is built from the ground up for the requirements of central securities depositories, central banks, and regulated financial institutions. It operates on the principle that financial infrastructure must be identity-anchored, policy-governed, and interoperable across jurisdictions.",
        ],
      },
      {
        title: "The Three-Plane Architecture",
        paragraphs: [
          "UNITS organises its capabilities into three distinct but interconnected planes, each addressing a fundamental requirement of modern securities infrastructure.",
        ],
        table: {
          headers: ["Plane", "Function", "Key Components"],
          rows: [
            ["Identity & Credential", "Anchors all participants and assets to verified identities", "LEI integration, 6 Verifiable Credential types (VC-01 through VC-06), Role Registry"],
            ["Token State & Policy", "Manages the lifecycle of all digital securities (tokets) with embedded policy enforcement", "Toket issuance, Token Programs, Dependency Pointers, tokenPool, pre/post-hook callbacks"],
            ["Policy Enforcement", "Programmatic rules embedded at the token layer — not an external overlay", "Jurisdictional rule sets, Delegation Credentials, Usage Ledger, State Commitments"],
            ["Interoperability", "Enables cross-system settlement and legacy coexistence", "UILP (cross-CSD atomic DvP), Private Ledger Adapter, multi-CBDC corridor"],
          ],
        },
      },
      {
        title: "Identity & Credential Plane",
        paragraphs: [
          "The foundation of UNITS is its identity layer. Every entity, every asset, and every action on the network is anchored to a verified identity. This is not optional, it is architectural. The principle of No Orphan Value means nothing exists without a known owner, issuer, and custodian.",
          "Six Verifiable Credential types govern access and capability across the network. VC-01 establishes Entity Identity, VC-02 encodes Regulatory Status, VC-03 defines Operational Capability, VC-04 specifies Product Eligibility, VC-05 determines Collateral Eligibility, and VC-06 carries Tax Residency information.",
        ],
        highlights: [
          "LEI-anchored identity for all participants",
          "Verifiable Credentials enable automated compliance checks",
          "VC-06 enables automatic withholding tax calculation at point of payment",
          "Credential revocation provides real-time access control",
        ],
      },
      {
        title: "Token State Plane",
        paragraphs: [
          "The Token State Plane manages the full lifecycle of tokets, the programmable digital representations of financial instruments on EuroclearN. Each toket is governed by a Token Program that encodes the rules for its entire lifecycle: issuance conditions, coupon calculation, maturity handling, and compliance constraints.",
          "Token Programs replace the manual, multi-party processes that currently govern securities lifecycle events. A coupon payment that today requires coordination between payment agents, registrars, and custodians becomes an atomic operation executed by the Token Program at the programmed time.",
        ],
      },
      {
        title: "Interoperability Plane",
        paragraphs: [
          "The Interoperability Plane solves the critical challenge of connecting EuroclearN to existing infrastructure. The Private Ledger Adapter provides a two-way bridge between EuroclearN and legacy CSD systems, enabling securities to exist in both worlds during the migration period.",
          "UILP (Unified Institutional Liquidity Protocol) enables atomic delivery-versus-payment settlement across different CSDs. When a Belgian government bond held in Euroclear Belgium needs to settle against cash in Euroclear France, UILP ensures both legs complete simultaneously or neither does.",
        ],
      },
      {
        title: "Policy Enforcement: Embedded, Not Overlaid",
        paragraphs: [
          "A critical design principle of UNITS is that compliance is not an external check applied after a transaction is proposed — it is embedded in the token itself via the Token Program. Every Token Program defines pre-hook callbacks (invoked before a transfer to evaluate eligibility) and post-hook callbacks (invoked after settlement for notification, fee settlement via the Usage Ledger, and audit).",
          "Dependency Pointers extend this model: a toket can carry a reference to another token or Verifiable Credential whose validity is a precondition for transferability. If a holder's KYC credential expires, their tokets cannot be transferred until the credential is renewed. This creates a continuous, automated compliance state rather than a point-in-time check.",
        ],
        highlights: [
          "Token Programs define transfer eligibility at registration time",
          "Dependency Pointers enforce conditions: expired credential blocks transfer",
          "Jurisdictional rule sets are versioned and updatable without changing the token",
          "Usage Ledger provides auditable record of every credential verification",
          "User policies can only be more restrictive than Token Manager policies — never less",
        ],
      },
      {
        title: "Delegation, Accounts, and the Finternet App",
        paragraphs: [
          "UNITS introduces a layered account and delegation model. A Finternet Account is the top-level identity and asset container for any participant — individual, institution, application, or agent. The account address is the single identifier; underlying addresses (LEI, bank account) are internal implementation details.",
          "Authority over a Finternet Account is managed through Delegation Credentials — digitally signed artefacts that grant specific applications or agents the right to act within a defined scope. Critically, delegations can only be narrowed as they pass down the chain, never widened. The Finternet App serves as the reference Controller App: the primary application holding master delegation authority for a user's account. EuroclearWallet is built on this architecture.",
        ],
        highlights: [
          "Finternet Account = single top-level identity container per participant",
          "Delegation Credentials grant scoped authority to apps and agents",
          "Delegations can only narrow — never widen — as they pass down the chain",
          "Controller App (Finternet App / EuroclearWallet) holds master delegation authority",
          "Multi-device key management and recovery handled at the app layer",
        ],
      },
    ],
    keyTakeaway: "UNITS is not a blockchain. It is an institutional-grade protocol stack with four interlocking planes: Identity & Credential, Token State & Policy, Policy Enforcement, and Interoperability. Its defining characteristic is that compliance is embedded in the token, not bolted on externally — making it the first protocol stack designed from the ground up for regulated financial markets.",
  },

  "tokenisation-mechanics": {
    sections: [
      {
        title: "From Securities to Tokets",
        paragraphs: [
          "Tokenisation on EuroclearN transforms traditional book-entry securities into programmable tokets. A toket is not merely a digital copy of a security, it is a fundamentally enhanced representation that carries its own lifecycle logic, compliance rules, and settlement capabilities.",
          "The transformation follows two distinct paths: Proxy Mode for existing securities and Native Mode for new issuances. This dual approach ensures that the EUR 37.6 trillion in assets currently held by Euroclear can be progressively migrated without disruption.",
        ],
      },
      {
        title: "Proxy Mode: The Bridge",
        paragraphs: [
          "In Proxy Mode, existing securities remain in their current legal form within legacy systems. A corresponding toket is created on EuroclearN that represents the economic interest in the underlying security. The Private Ledger Adapter maintains a real-time, bidirectional link between the legacy record and the toket.",
          "This approach is critical for Phase 1 of the migration. It allows participants to begin experiencing the benefits of programmable securities, such as real-time settlement, automated coupon processing, and fractional ownership, without requiring any change to the legal framework governing the underlying instruments.",
        ],
        highlights: [
          "Legal ownership remains in legacy systems",
          "Toket represents economic interest",
          "Private Ledger Adapter maintains real-time synchronisation",
          "No change to existing legal framework required",
          "Participants can trade tokets while underlying settles traditionally",
        ],
      },
      {
        title: "Native Mode: The Destination",
        paragraphs: [
          "In Native Mode, securities are issued directly as tokets on EuroclearN. The toket is the security, not a representation of it. This eliminates the need for the Private Ledger Adapter and unlocks the full potential of programmable securities.",
          "Native issuance enables capabilities that are impossible in proxy mode: continuous economic entitlement, atomic multi-leg settlement, real-time collateral substitution, and programmable corporate actions. The Token Program becomes the definitive source of truth for all lifecycle events.",
        ],
      },
      {
        title: "The Private Ledger Adapter",
        paragraphs: [
          "The Private Ledger Adapter is the engineering component that makes coexistence possible. It operates as a two-way bridge, ensuring that any state change on EuroclearN is reflected in the legacy system and vice versa.",
          "For government bonds in proxy mode, the Adapter ensures that a transfer of tokets on EuroclearN triggers the corresponding book-entry transfer in the national CSD. Settlement finality is achieved when both systems confirm the transaction.",
        ],
      },
    ],
    keyTakeaway: "The dual-mode approach (proxy then native) is not a compromise, it is a strategy. It allows Euroclear to deliver immediate value to participants while building toward the full vision of programmable securities infrastructure.",
  },

  "token-programs": {
    sections: [
      {
        title: "What Are Token Programs?",
        paragraphs: [
          "Token Programs are the programmable logic layer that governs every aspect of a toket's lifecycle. They replace the manual, multi-party processes that currently manage securities events such as coupon payments, maturity redemptions, corporate actions, and compliance checks.",
          "Unlike traditional smart contracts on public blockchains, Token Programs are designed for regulated financial markets. They operate within the policy framework defined by the credential model, ensuring that every action is compliant with applicable regulations before execution.",
        ],
      },
      {
        title: "Lifecycle Coverage",
        paragraphs: [
          "A Token Program encodes the complete lifecycle of a financial instrument, from issuance to maturity or redemption.",
        ],
        table: {
          headers: ["Lifecycle Event", "Current Process", "With Token Programs"],
          rows: [
            ["Issuance", "Multi-day process involving lead managers, legal counsel, CSDs", "Atomic issuance with embedded terms, T+0 possible"],
            ["Coupon Payment", "Payment agent calculates, CSD distributes, 5-7 day process", "Automatic calculation and distribution at programmed time"],
            ["Corporate Actions", "Manual notification, election, processing across multiple parties", "Automated execution based on programmed rules"],
            ["Maturity", "Redemption agent coordinates with CSD, 2-3 day settlement", "Atomic redemption and cash distribution"],
            ["Compliance", "Post-trade checks by multiple parties", "Pre-trade validation embedded in Token Program"],
          ],
        },
      },
      {
        title: "Programmable Payoffs",
        paragraphs: [
          "For structured notes, Token Programs enable programmable payoffs that were previously impossible to automate. An autocallable note on the Euro Stoxx 50, for example, can have its observation dates, barrier levels, coupon conditions, and early redemption triggers all encoded in the Token Program.",
          "The Token Program monitors the underlying index continuously, calculates whether barriers have been breached, determines coupon amounts, and executes payments, all without human intervention. This transforms structured products from opaque, manually-processed instruments into transparent, self-executing ones.",
        ],
      },
      {
        title: "Compliance by Construction",
        paragraphs: [
          "Every Token Program operates within the policy framework established by the credential model. Before any action is executed, the Token Program verifies that all participants hold the required Verifiable Credentials. A transfer cannot complete if the buyer lacks VC-04 (Product Eligibility) for that asset class. A coupon payment automatically applies the correct withholding tax rate based on the holder's VC-06 (Tax Residency).",
        ],
        highlights: [
          "Pre-trade credential verification prevents non-compliant transactions",
          "Automatic withholding tax calculation via VC-06",
          "MiFID II suitability checks embedded in Token Programs",
          "Real-time regulatory reporting as a byproduct of execution",
        ],
      },
    ],
    keyTakeaway: "Token Programs are not smart contracts. They are institutional-grade lifecycle engines that embed compliance, automate operations, and eliminate the multi-party coordination that currently costs the European fixed income market billions annually.",
  },

  "dvp-settlement": {
    sections: [
      {
        title: "The Settlement Challenge",
        paragraphs: [
          "Settlement in today's securities markets involves multiple intermediaries, time zones, and systems. A cross-border bond trade can take T+2 or longer to settle, with each step introducing counterparty risk, operational complexity, and cost. Failed settlements in Europe alone cost an estimated EUR 2-3 billion annually in penalties and operational overhead.",
        ],
      },
      {
        title: "UILP: Unified Institutional Liquidity Protocol",
        paragraphs: [
          "UILP is the settlement engine of EuroclearN. It enables atomic delivery-versus-payment across different CSDs, currencies, and asset classes. Atomic means that all legs of a transaction either complete simultaneously or none do, there is no partial execution, no settlement risk.",
          "When a participant in Euroclear Belgium sells a Belgian government bond to a participant in Euroclear France, UILP coordinates the simultaneous transfer of the bond toket and the cash toket across both systems. The entire operation completes in seconds, not days.",
        ],
      },
      {
        title: "Settlement Models",
        paragraphs: [
          "UILP supports three settlement models, each designed for different use cases and regulatory environments.",
        ],
        table: {
          headers: ["Model", "Description", "Use Case"],
          rows: [
            ["Real-Time Gross", "Each transaction settles individually and immediately", "High-value trades, urgent settlements"],
            ["Netting", "Multiple transactions are netted before settlement", "High-volume markets, cost optimisation"],
            ["Scheduled", "Transactions settle at predetermined times", "Regulatory compliance, market conventions"],
          ],
        },
      },
      {
        title: "Cross-CSD Settlement",
        paragraphs: [
          "The most transformative capability of UILP is cross-CSD atomic settlement. Today, settling a trade between Euroclear Belgium and Euroclear France requires the involvement of Euroclear Bank as an intermediary. With UILP, the settlement occurs directly between the two CSDs, with atomicity guaranteed by the protocol.",
          "This eliminates the need for bridge settlement, reduces settlement time from T+2 to near-real-time, and removes the counterparty risk that exists during the settlement window.",
        ],
      },
    ],
    keyTakeaway: "UILP transforms settlement from a multi-day, multi-party coordination exercise into an atomic, near-instantaneous operation. The elimination of settlement risk and the reduction in settlement time represent one of the most significant operational improvements in EuroclearN.",
  },

  "collateral-highway": {
    sections: [
      {
        title: "The Collateral Challenge",
        paragraphs: [
          "Euroclear's Collateral Highway is already the world's largest collateral management platform, mobilising over EUR 2 trillion in collateral daily. However, the current system operates on batch processing, end-of-day cycles, and manual substitution workflows that limit its efficiency.",
        ],
      },
      {
        title: "Real-Time Collateral with Tokets",
        paragraphs: [
          "On EuroclearN, collateral operations become real-time. A toket pledged as collateral can be valued continuously, with haircuts adjusted in real-time based on market movements. When a margin call is triggered, the Token Program can automatically identify eligible collateral, execute the pledge, and confirm the operation, all within seconds.",
          "Substitution, which currently requires manual coordination between collateral givers, takers, and triparty agents, becomes an atomic operation. The Token Program identifies the optimal substitution, verifies eligibility via VC-05, and executes the swap simultaneously.",
        ],
        highlights: [
          "Continuous mark-to-market replaces end-of-day valuations",
          "Automatic haircut adjustment based on real-time market data",
          "Atomic collateral substitution via Token Programs",
          "VC-05 (Collateral Eligibility) governs all collateral operations",
          "Cross-CSD collateral mobilisation via UILP",
        ],
      },
      {
        title: "Intraday Liquidity Optimisation",
        paragraphs: [
          "The combination of real-time collateral operations and atomic settlement creates new possibilities for intraday liquidity management. Participants can pledge collateral for minutes rather than overnight, release it when no longer needed, and redeploy it elsewhere, all within the same trading day.",
          "This transforms collateral from a static, locked resource into a dynamic, continuously optimised pool. The estimated efficiency gain is 15-25% improvement in collateral utilisation across the network.",
        ],
      },
    ],
    keyTakeaway: "EuroclearN transforms the Collateral Highway from a batch-processed, end-of-day system into a real-time, continuously optimised collateral management platform, unlocking an estimated 15-25% improvement in collateral utilisation.",
  },

  "regulatory-alignment": {
    sections: [
      {
        title: "Compliance by Construction",
        paragraphs: [
          "EuroclearN does not bolt compliance on after the fact. It embeds regulatory requirements into the infrastructure itself. The credential model, Token Programs, and settlement protocol are designed to ensure that every transaction is compliant before it executes, not after.",
        ],
      },
      {
        title: "Regulatory Framework Alignment",
        paragraphs: [
          "EuroclearN is designed to operate within existing regulatory frameworks, not to circumvent them.",
        ],
        table: {
          headers: ["Regulation", "Current Compliance", "EuroclearN Approach"],
          rows: [
            ["CSDR", "Manual reporting, penalty calculations", "Real-time settlement discipline, automatic penalty calculation"],
            ["MiFID II", "Post-trade reporting, best execution analysis", "Pre-trade suitability via VC-04, real-time transaction reporting"],
            ["SFDR", "Periodic ESG disclosure", "Continuous ESG data embedded in toket metadata"],
            ["EMIR", "Trade reporting, margin requirements", "Automatic trade reporting, real-time margin calculation"],
            ["PRIIPs", "KID document production", "Dynamic KID generation from Token Program parameters"],
          ],
        },
      },
      {
        title: "The Credential Advantage",
        paragraphs: [
          "The six Verifiable Credential types create a comprehensive compliance framework. When a participant attempts to trade a structured note, the system automatically verifies: VC-01 (is this a known entity?), VC-02 (are they regulated to trade this?), VC-03 (do they have the operational capability?), VC-04 (are they eligible for this product?), and VC-06 (what is their tax status?).",
          "This multi-credential check happens in milliseconds, replacing weeks of manual onboarding and ongoing compliance monitoring.",
        ],
      },
    ],
    keyTakeaway: "EuroclearN does not create new regulatory requirements. It makes existing requirements cheaper, faster, and more reliable to meet by embedding compliance into the infrastructure layer rather than treating it as a post-trade afterthought.",
  },

  "participants-roles": {
    sections: [
      {
        title: "The EuroclearN Ecosystem",
        paragraphs: [
          "EuroclearN serves a diverse ecosystem of participants, each with distinct roles, capabilities, and credential requirements. The credential model ensures that each participant can only perform actions appropriate to their role and regulatory status.",
        ],
      },
      {
        title: "Participant Categories",
        paragraphs: [],
        table: {
          headers: ["Role", "Function", "Required Credentials"],
          rows: [
            ["Issuer", "Creates and manages tokets representing financial instruments", "VC-01, VC-02, VC-03"],
            ["Investor", "Holds and trades tokets, receives entitlements", "VC-01, VC-02, VC-04, VC-06"],
            ["Custodian", "Safekeeps tokets on behalf of clients, provides custody services", "VC-01, VC-02, VC-03"],
            ["Distributor", "Distributes tokets to end investors, provides advisory services", "VC-01, VC-02, VC-03, VC-04"],
            ["Collateral Agent", "Manages collateral operations, triparty services", "VC-01, VC-02, VC-03, VC-05"],
            ["Regulator", "Monitors and supervises market activity", "VC-01, VC-02 (supervisory)"],
          ],
        },
      },
      {
        title: "The Onboarding Journey",
        paragraphs: [
          "Participant onboarding on EuroclearN follows a credential-first approach. Instead of the current multi-week process involving paper documentation, manual verification, and system configuration, onboarding becomes a structured credential issuance process.",
          "The participant provides their LEI and supporting documentation. Euroclear verifies the information and issues the appropriate Verifiable Credentials. Once credentials are active, the participant's EuroclearWallet is activated and they can begin transacting immediately.",
        ],
        highlights: [
          "Onboarding reduced from weeks to hours",
          "Credential-based access control replaces manual system configuration",
          "EuroclearWallet activation is automatic upon credential issuance",
          "BYOW (Bring Your Own Wallet) option for participants with existing infrastructure",
        ],
      },
    ],
    keyTakeaway: "The credential model transforms participant management from a manual, document-heavy process into a structured, automated system where access rights are encoded in verifiable credentials that can be issued, verified, and revoked in real-time.",
  },

  "structured-notes": {
    sections: [
      {
        title: "The Structured Notes Opportunity",
        paragraphs: [
          "The global structured notes market exceeds USD 7 trillion in outstanding notional. These instruments, which combine fixed income with derivative payoffs, are among the most complex securities in the market. They are also among the most manually intensive to process, with lifecycle events requiring coordination between issuers, calculation agents, paying agents, custodians, and distributors.",
        ],
      },
      {
        title: "Programmable Payoffs",
        paragraphs: [
          "On EuroclearN, a structured note's entire payoff logic is encoded in its Token Program. Consider a Citi autocallable note on the Euro Stoxx 50: the Token Program continuously monitors the index level, checks barrier conditions on observation dates, calculates coupon amounts based on the programmed formula, and executes payments automatically.",
          "This eliminates the calculation agent, the paying agent, and the multi-day settlement process for each coupon event. The Token Program is the calculation agent, the paying agent, and the settlement engine, all in one.",
        ],
      },
      {
        title: "Distributor Transformation",
        paragraphs: [
          "The most significant impact is on distribution. Today, private banks and wealth managers are passive distributors of structured products created by investment banks. Minimum ticket sizes of EUR 100,000+ limit distribution to high-net-worth clients.",
          "On EuroclearN, minimum tickets drop to EUR 1,000. Distributors gain access to a multi-issuer product shelf where they can compare, customise, and distribute structured notes directly. They become active portfolio constructors, not passive intermediaries.",
        ],
        highlights: [
          "Minimum ticket reduction from EUR 100K+ to EUR 1,000",
          "10 UNITS-enabled opportunities for distributors",
          "Real-time pricing and transparent fee structures",
          "Automated suitability checks via VC-04",
          "Continuous observation replaces periodic calculation agent reports",
        ],
      },
      {
        title: "10 UNITS-Enabled Opportunities",
        paragraphs: [
          "EuroclearN creates ten distinct opportunities for structured note distributors: fractional access, real-time pricing, automated suitability, continuous observation, programmable payoffs, multi-issuer comparison, secondary market liquidity, automated tax handling, portfolio-level analytics, and white-label issuance capability.",
        ],
      },
    ],
    keyTakeaway: "Structured notes on EuroclearN transform from opaque, manually-processed instruments into transparent, self-executing products with EUR 1,000 minimum tickets, opening the mass-affluent market to a USD 7T+ asset class.",
  },

  "commercial-paper": {
    sections: [
      {
        title: "The Commercial Paper Market",
        paragraphs: [
          "The European commercial paper market exceeds EUR 700 billion in outstanding volume. CP is a short-term unsecured debt instrument typically issued by corporations and financial institutions to fund working capital. Despite its simplicity, the current issuance and settlement process is remarkably inefficient.",
        ],
      },
      {
        title: "T+0 Issuance",
        paragraphs: [
          "Today, CP issuance typically settles on T+2, meaning an issuer who needs funding today must have initiated the process two days ago. On EuroclearN, CP issuance becomes atomic: the issuer creates the toket, the investor's EuroclearWallet receives it, and the cash leg settles simultaneously. T+0 issuance becomes the standard.",
          "This transforms CP from a planned funding instrument into a real-time liquidity tool. Treasurers can issue CP in the morning and redeem it in the afternoon, matching their actual cash flow needs with precision.",
        ],
      },
      {
        title: "Automated Rollover",
        paragraphs: [
          "CP programs typically involve continuous rollover: as one tranche matures, a new one is issued. Today, each rollover requires manual coordination between the issuer, dealer, and CSD. The Token Program automates this entirely, rolling maturing CP into new issuances based on pre-programmed parameters.",
        ],
        highlights: [
          "T+0 issuance replaces T+2 settlement",
          "Minimum ticket reduction from EUR 500K+ to EUR 1,000",
          "Automated rollover eliminates manual renewal",
          "Continuous discount accrual replaces fixed-date settlement",
          "Real-time secondary market liquidity",
        ],
      },
    ],
    keyTakeaway: "EuroclearN transforms commercial paper from a T+2, high-minimum, manually-rolled instrument into a T+0, fractional, automatically-rolling real-time liquidity tool, opening the EUR 700B+ market to a broader investor base.",
  },

  "certificates-of-deposit": {
    sections: [
      {
        title: "The CD Market Opportunity",
        paragraphs: [
          "The global negotiable CD market exceeds EUR 1.5 trillion in outstanding volume. CDs are time deposits issued by banks, offering a fixed interest rate for a specified period. Despite their simplicity, CDs remain largely inaccessible to smaller investors due to high minimum denominations (typically EUR 100,000+).",
        ],
      },
      {
        title: "Fractional CDs",
        paragraphs: [
          "On EuroclearN, CDs can be issued with minimum denominations as low as EUR 100. A bank issuing a EUR 10 million CD can divide it into 100,000 tokets of EUR 100 each, each carrying the same interest rate and maturity terms. The Token Program handles all coupon calculations and payments automatically.",
          "This fractionalisation opens the CD market to retail and mass-affluent investors who currently have no access to bank-issued term deposits at institutional rates.",
        ],
      },
      {
        title: "Automated Laddering",
        paragraphs: [
          "CD laddering, the practice of staggering CD maturities to balance yield and liquidity, currently requires manual management. On EuroclearN, Token Programs can automate laddering strategies: as one CD matures, the proceeds are automatically reinvested in a new CD at the optimal maturity point.",
        ],
        highlights: [
          "Minimum denomination from EUR 100K+ to EUR 100",
          "Automated CD laddering via Token Programs",
          "Daily or weekly coupon payments become viable",
          "Secondary market liquidity for traditionally illiquid instruments",
          "Transparent pricing and real-time yield comparison",
        ],
      },
    ],
    keyTakeaway: "EuroclearN democratises the EUR 1.5T+ CD market by enabling fractional denominations from EUR 100, automated laddering, and frequent coupon payments, transforming CDs from institutional-only instruments into accessible savings products.",
  },

  "repo-securities-lending": {
    sections: [
      {
        title: "The Repo Market",
        paragraphs: [
          "The European repo market exceeds EUR 12.4 trillion in outstanding volume. Repo (repurchase agreements) and securities lending are the plumbing of financial markets, providing liquidity, enabling short selling, and supporting market making. Yet the current infrastructure is built on overnight cycles, manual processes, and complex manufactured dividend calculations.",
        ],
      },
      {
        title: "Atomic Intraday Repos",
        paragraphs: [
          "On EuroclearN, repo transactions become atomic and can operate on intraday timeframes. A participant needing liquidity for two hours can execute a repo, receive cash, and return the collateral, all within the same trading day. The Token Program manages the entire lifecycle: collateral delivery, cash payment, interest accrual, and close-out.",
          "This transforms repo from an overnight instrument into a real-time liquidity management tool. The minimum repo duration drops from overnight to minutes.",
        ],
      },
      {
        title: "Eliminating Manufactured Dividends",
        paragraphs: [
          "One of the most complex aspects of securities lending is manufactured dividends: when a security is on loan during a dividend payment, the borrower must manufacture an equivalent payment to the lender. This creates tax complications, operational overhead, and dispute risk.",
          "Continuous Economic Entitlement eliminates manufactured dividends entirely. Because entitlements accrue continuously to the actual holder, there is no need to manufacture payments. The Token Program tracks entitlements in real-time, regardless of lending or borrowing activity.",
        ],
        highlights: [
          "Intraday repos (minutes vs overnight minimum)",
          "Real-time haircut adjustment based on market movements",
          "Continuous collateral substitution via Token Programs",
          "Manufactured dividends eliminated by Continuous Economic Entitlement",
          "Fractional lending: lend 0.3 of a bond position",
          "Automatic margin calls and close-out via Token Programs",
        ],
      },
    ],
    keyTakeaway: "EuroclearN transforms the EUR 12.4T+ repo market by enabling atomic intraday repos, eliminating manufactured dividends through Continuous Economic Entitlement, and automating the entire collateral management lifecycle.",
  },

  "p-toket-vs-etf": {
    sections: [
      {
        title: "The Fund Problem",
        paragraphs: [
          "ETFs and UCITS funds are legal wrappers that solve a technology problem. Investors want diversified exposure to multiple securities, but the infrastructure does not support efficient direct ownership of hundreds of individual positions. Funds pool capital, buy the underlying securities, and issue units that represent proportional ownership.",
          "This creates a layer of intermediation that adds cost (management fees, custody fees, index licensing), introduces lag (NAV calculation delay, creation/redemption windows), and reduces transparency (investors do not see underlying holdings in real-time).",
        ],
      },
      {
        title: "P-Tokets: The Infrastructure Solution",
        paragraphs: [
          "P-tokets (portfolio tokets) solve the same problem at the infrastructure layer. A P-toket is a composite toket representing a basket of underlying tokets, with direct ownership of each component. There is no fund wrapper, no NAV calculation delay, no creation/redemption window.",
          "The investor holds a single P-toket that gives them direct, transparent ownership of 50 underlying bond tokets. Rebalancing is atomic. Fee transparency is complete. And the cost drops from 20bps (typical ETF) to approximately 5bps.",
        ],
      },
      {
        title: "The Migration Path",
        paragraphs: [
          "The transition from funds to P-tokets will not happen overnight. It follows a four-phase migration path.",
        ],
        table: {
          headers: ["Phase", "Description", "Timeline"],
          rows: [
            ["Mirror", "P-tokets created in proxy mode, mirroring existing fund holdings", "Year 1-2"],
            ["Transparent Wrapper", "Fund units become transparent, showing underlying toket composition", "Year 2-3"],
            ["Unbundling", "Investors can choose between fund units and direct P-toket ownership", "Year 3-5"],
            ["Eventuality", "P-tokets become the default for new portfolio construction", "Year 5-10"],
          ],
        },
      },
      {
        title: "Revenue Impact for Euroclear",
        paragraphs: [
          "The revenue impact for Euroclear is significant. Today, a fund investor holding one fund unit generates one custody position. With P-tokets, the same investor holding 50 underlying tokets generates 50 custody positions. Revenue per investor position increases 5-10x.",
          "The coexistence period is estimated at 5-10 years due to regulatory moats: UCITS passport, ETF listing rules, and tax treaties all protect the current fund structure. But the economic logic of P-tokets at 5bps versus ETFs at 20bps will eventually prevail.",
        ],
      },
    ],
    keyTakeaway: "P-tokets are not a new product. They are the infrastructure-layer solution to the problem that funds were created to solve. The death knell for traditional funds triggers when distributors can offer P-tokets at 5bps versus ETF's 20bps with the same risk profile.",
  },

  "cbdc-integration": {
    sections: [
      {
        title: "The Digital Euro Timeline",
        paragraphs: [
          "The European Central Bank is progressing toward a digital euro through two phases: Appia (2025-2026 preparation) and Pontes (2027-2028 pilot), with potential launch in 2028-2029. EuroclearN is designed to integrate with the digital euro from day one, providing the securities leg for CBDC-settled transactions.",
        ],
      },
      {
        title: "Three Settlement Models",
        paragraphs: [
          "EuroclearN supports three models for CBDC-based settlement, each suited to different regulatory and technical environments.",
        ],
        table: {
          headers: ["Model", "Description", "Complexity"],
          rows: [
            ["Trigger Solution", "Legacy systems trigger CBDC transfers via API, minimal infrastructure change", "Low"],
            ["DLT-Interoperability", "EuroclearN and CBDC platform communicate via interoperability protocol", "Medium"],
            ["Full On-Ledger", "Both securities and cash settle on the same infrastructure", "High"],
          ],
        },
      },
      {
        title: "Multi-CBDC Corridor",
        paragraphs: [
          "EuroclearN's multi-currency capability extends naturally to a multi-CBDC corridor. Cross-border settlement between EUR, SEK, DKK, and GBP can occur atomically via UILP, with each currency leg settled in its respective CBDC. This eliminates the need for correspondent banking in cross-currency settlement.",
        ],
      },
      {
        title: "Euroclear's Transformed Role",
        paragraphs: [
          "The digital euro transforms Euroclear's role in seven key functions: settlement (from batch to atomic), collateral management (from end-of-day to real-time), corporate actions (from manual to automated), custody (from book-entry to toket-based), reporting (from periodic to continuous), risk management (from model-based to real-time), and participant services (from manual to credential-based).",
        ],
      },
    ],
    keyTakeaway: "EuroclearN positions Euroclear at the intersection of two transformative trends: securities tokenisation and central bank digital currencies. The multi-CBDC corridor capability could make Euroclear the settlement infrastructure for a digital single market in Europe.",
  },

  "credential-model": {
    sections: [
      {
        title: "The Six Verifiable Credentials",
        paragraphs: [
          "The credential model is the foundation of trust on EuroclearN. Six Verifiable Credential types, issued by authorised credential issuers and held in participants' EuroclearWallets, govern all access and capability on the network.",
        ],
        table: {
          headers: ["Credential", "Name", "Purpose"],
          rows: [
            ["VC-01", "Entity Identity", "Anchors an organisation's legal identity (LEI) to its EuroclearN presence"],
            ["VC-02", "Regulatory Status", "Encodes regulatory permissions, licenses, and supervisory relationships"],
            ["VC-03", "Operational Capability", "Defines what operations an entity can perform (trading, custody, issuance)"],
            ["VC-04", "Product Eligibility", "Specifies which asset classes and products an entity can access"],
            ["VC-05", "Collateral Eligibility", "Determines which assets can serve as collateral and under what conditions"],
            ["VC-06", "Tax Residency", "Carries tax residency information for automatic withholding tax calculation"],
          ],
        },
      },
      {
        title: "How Credentials Work",
        paragraphs: [
          "Credentials are issued by authorised issuers (Euroclear, regulators, or delegated entities), held in the participant's EuroclearWallet, and verified by Token Programs before any action is executed. A credential can be revoked in real-time, immediately restricting the participant's capabilities.",
          "The credential model replaces the current system of static account configurations, manual compliance checks, and periodic KYC reviews with a dynamic, real-time, cryptographically verifiable trust framework.",
        ],
      },
      {
        title: "Withholding Tax Automation",
        paragraphs: [
          "VC-06 (Tax Residency) is particularly transformative. Today, withholding tax on cross-border coupon payments requires manual identification of beneficial owners, application of treaty rates, and complex reclaim processes. With VC-06, the Token Program reads the holder's tax residency at the point of coupon payment and automatically applies the correct rate.",
          "For Asian CSD partnerships, this is especially powerful. Dubai (DFSA, 0% WHT), Singapore (MAS, 0% on most instruments), and Hong Kong (SFC, 0% on most instruments) are ideal first movers for VC-06 implementation.",
        ],
      },
    ],
    keyTakeaway: "The credential model transforms participant management from a static, document-based process into a dynamic, real-time, cryptographically verifiable trust framework that enables automated compliance, instant onboarding, and real-time access control.",
  },
};
