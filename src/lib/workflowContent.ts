export interface WorkflowStep {
  title: string;
  description: string;
  details?: string[];
  participants?: string[];
}

export interface WorkflowContentItem {
  overview: string;
  steps: WorkflowStep[];
  outcome: string;
}

export const workflowContent: Record<string, WorkflowContentItem> = {
  "bond-issuance": {
    overview: "End-to-end lifecycle of a bond from issuance through coupon payments to maturity, fully automated via Token Programs on EuroclearN.",
    steps: [
      { title: "Issuer Onboarding", description: "Issuer presents LEI and supporting documentation. Euroclear verifies identity and issues VC-01 (Entity Identity), VC-02 (Regulatory Status), and VC-03 (Operational Capability).", details: ["LEI verification against GLEIF registry", "Regulatory license validation", "Operational capability assessment"], participants: ["Issuer", "Euroclear"] },
      { title: "Token Program Creation", description: "Issuer defines the bond terms in a Token Program: nominal value, coupon rate, frequency, day count convention, maturity date, and compliance constraints.", details: ["Coupon calculation logic encoded", "Maturity redemption rules set", "Compliance checks embedded (VC-04 eligibility)"], participants: ["Issuer", "Lead Manager"] },
      { title: "Primary Distribution", description: "Token Program creates tokets representing the bond. Investors with valid VC-04 (Product Eligibility) can subscribe. Settlement is atomic via UILP.", details: ["Investor credential verification (VC-01, VC-02, VC-04)", "Atomic DvP: tokets delivered simultaneously with cash", "T+0 settlement possible"], participants: ["Issuer", "Investors", "Distributors"] },
      { title: "Coupon Payment", description: "At each coupon date, the Token Program automatically calculates the coupon amount, reads each holder's VC-06 (Tax Residency), applies withholding tax, and distributes payments.", details: ["Automatic coupon calculation", "VC-06 withholding tax application", "Simultaneous distribution to all holders"], participants: ["Token Program", "Holders"] },
      { title: "Secondary Trading", description: "Tokets trade on secondary markets with real-time settlement. Each transfer verifies buyer credentials before execution.", details: ["Pre-trade credential verification", "Atomic DvP settlement via UILP", "Continuous Economic Entitlement accrual"], participants: ["Buyers", "Sellers"] },
      { title: "Maturity & Redemption", description: "At maturity, the Token Program automatically redeems all outstanding tokets, calculates final interest, applies withholding tax, and distributes proceeds.", details: ["Automatic redemption at maturity date", "Final interest calculation", "Toket retirement and record archival"], participants: ["Token Program", "Holders", "Issuer"] },
    ],
    outcome: "A bond lifecycle that currently requires 7+ intermediaries and weeks of processing is reduced to an automated, atomic process managed entirely by the Token Program, with compliance embedded at every step.",
  },

  "collateral-mobilisation": {
    overview: "Real-time collateral pledge, valuation, substitution, and release on EuroclearN, replacing batch-processed end-of-day cycles.",
    steps: [
      { title: "Collateral Requirement Triggered", description: "A margin call, initial margin requirement, or regulatory obligation triggers a collateral demand. The system identifies the required amount and eligible asset types.", details: ["Real-time margin calculation", "Eligible collateral types identified via VC-05", "Haircut schedules applied automatically"], participants: ["Collateral Taker", "System"] },
      { title: "Eligibility Verification", description: "The system checks the collateral giver's holdings against VC-05 (Collateral Eligibility) to identify which tokets can serve as collateral.", details: ["VC-05 credential verification", "Asset-level eligibility check", "Concentration limits validated"], participants: ["Collateral Giver", "System"] },
      { title: "Optimal Selection", description: "Algorithm selects the optimal collateral basket: minimising haircuts, maximising reuse potential, and respecting concentration limits.", details: ["Cheapest-to-deliver optimisation", "Cross-CSD collateral sourcing via UILP", "Reuse chain tracking"], participants: ["System"] },
      { title: "Atomic Pledge", description: "Selected tokets are pledged atomically. The collateral giver retains economic ownership (coupon entitlements) while the taker receives a security interest.", details: ["Atomic pledge execution", "Continuous mark-to-market begins", "Coupon entitlements continue to accrue to giver"], participants: ["Collateral Giver", "Collateral Taker"] },
      { title: "Continuous Monitoring", description: "Collateral is valued continuously. If market movements cause the collateral to fall below required levels, automatic margin calls are triggered.", details: ["Real-time mark-to-market", "Automatic haircut adjustment", "Margin call generation"], participants: ["System"] },
      { title: "Substitution", description: "Collateral giver can substitute pledged assets atomically. The Token Program verifies the replacement meets VC-05 eligibility before executing the swap.", details: ["Atomic substitution: new collateral in, old collateral out", "VC-05 re-verification for replacement", "No settlement gap"], participants: ["Collateral Giver"] },
      { title: "Release", description: "When the obligation is satisfied, collateral is released atomically back to the giver's EuroclearWallet.", details: ["Automatic release on obligation satisfaction", "Immediate availability for redeployment"], participants: ["Collateral Taker", "Collateral Giver"] },
    ],
    outcome: "Collateral mobilisation transforms from a batch-processed, end-of-day operation into a real-time, continuously optimised process with an estimated 15-25% improvement in collateral utilisation.",
  },

  "cross-csd-settlement": {
    overview: "Atomic delivery-versus-payment settlement between participants in different Euroclear CSDs, eliminating bridge settlement and counterparty risk.",
    steps: [
      { title: "Trade Execution", description: "A participant in Euroclear Belgium sells a Belgian government bond to a participant in Euroclear France. The trade is matched and confirmed.", details: ["Trade matching and confirmation", "Both parties' credentials verified", "Settlement instruction generated"], participants: ["Seller (EB)", "Buyer (EF)"] },
      { title: "UILP Coordination", description: "UILP receives the settlement instruction and coordinates with both CSDs. It verifies that the seller has the bond tokets and the buyer has sufficient cash tokets.", details: ["Cross-CSD balance verification", "Liquidity check on both legs", "Atomic settlement preparation"], participants: ["UILP", "Euroclear Belgium", "Euroclear France"] },
      { title: "Atomic Execution", description: "UILP executes both legs simultaneously: bond tokets move from seller to buyer, cash tokets move from buyer to seller. Both transfers are atomic — all or nothing.", details: ["Simultaneous bond and cash transfer", "Zero settlement risk", "Near-real-time completion"], participants: ["UILP"] },
      { title: "Confirmation & Reporting", description: "Both participants receive immediate confirmation. Regulatory reports are generated automatically as a byproduct of the atomic settlement.", details: ["Instant settlement confirmation", "Automatic regulatory reporting", "Audit trail created"], participants: ["All Parties"] },
    ],
    outcome: "Cross-CSD settlement that currently requires T+2, Euroclear Bank intermediation, and bridge settlement is reduced to near-real-time atomic execution with zero counterparty risk.",
  },

  "tri-party-repo": {
    overview: "Automated tri-party repo lifecycle with real-time collateral selection, substitution, and close-out on EuroclearN.",
    steps: [
      { title: "Repo Initiation", description: "Cash provider and collateral provider agree on repo terms: amount, rate, tenor, and eligible collateral types. The tri-party agent (Euroclear) receives the instruction.", details: ["Repo terms agreed", "Eligible collateral schedule defined", "Tri-party agent instruction received"], participants: ["Cash Provider", "Collateral Provider", "Euroclear"] },
      { title: "Collateral Allocation", description: "Euroclear's algorithm selects optimal collateral from the provider's holdings, applying haircuts and verifying VC-05 eligibility.", details: ["Cheapest-to-deliver selection", "VC-05 eligibility verification", "Haircut application"], participants: ["Euroclear", "Collateral Provider"] },
      { title: "Atomic Opening Leg", description: "Cash and collateral are exchanged atomically via UILP. The cash provider receives collateral, the collateral provider receives cash.", details: ["Atomic DvP execution", "Both legs settle simultaneously", "T+0 opening possible"], participants: ["UILP"] },
      { title: "Lifecycle Management", description: "During the repo tenor, the Token Program manages continuous mark-to-market, automatic margin calls, and collateral substitution.", details: ["Continuous valuation", "Automatic margin calls if collateral value drops", "Collateral substitution available at any time"], participants: ["Token Program", "Both Parties"] },
      { title: "Close-Out", description: "At maturity, the Token Program executes the closing leg atomically: cash plus interest returned, collateral released.", details: ["Automatic close-out at maturity", "Interest calculation and payment", "Collateral release to provider"], participants: ["Token Program"] },
    ],
    outcome: "Tri-party repo transforms from an overnight-minimum, batch-processed operation into an intraday-capable, continuously-managed, atomic process.",
  },

  "participant-journey": {
    overview: "The complete journey of a new participant onboarding to EuroclearN, from initial application to first transaction.",
    steps: [
      { title: "Application", description: "Prospective participant submits their LEI, regulatory licenses, and operational documentation through the EuroclearN onboarding portal.", details: ["LEI submission and GLEIF verification", "Regulatory license documentation", "Operational capability evidence"], participants: ["Applicant"] },
      { title: "Identity Verification", description: "Euroclear verifies the applicant's identity against authoritative sources and issues VC-01 (Entity Identity).", details: ["LEI cross-reference with GLEIF", "Sanctions screening", "VC-01 issuance"], participants: ["Euroclear", "Applicant"] },
      { title: "Credential Issuance", description: "Based on the applicant's regulatory status and operational capabilities, Euroclear issues the appropriate Verifiable Credentials (VC-02 through VC-06).", details: ["VC-02: Regulatory Status based on licenses", "VC-03: Operational Capability based on infrastructure", "VC-04: Product Eligibility based on regulatory permissions", "VC-05: Collateral Eligibility if applicable", "VC-06: Tax Residency for withholding tax"], participants: ["Euroclear"] },
      { title: "EuroclearWallet Activation", description: "Upon credential issuance, the participant's EuroclearWallet is automatically activated. BYOW (Bring Your Own Wallet) option available for participants with existing infrastructure.", details: ["Automatic wallet activation", "BYOW integration if requested", "Wallet connected to credential set"], participants: ["Euroclear", "Participant"] },
      { title: "First Transaction", description: "Participant executes their first transaction on EuroclearN. The system verifies all required credentials before execution.", details: ["Full credential verification", "Transaction execution via UILP", "Confirmation and reporting"], participants: ["Participant", "System"] },
    ],
    outcome: "Participant onboarding is reduced from weeks of manual documentation processing to hours of structured credential issuance, with immediate transactional capability upon activation.",
  },

  "securities-financing": {
    overview: "Securities lending and borrowing on EuroclearN with Continuous Economic Entitlement, eliminating manufactured dividends.",
    steps: [
      { title: "Lending Availability", description: "Lender makes tokets available for lending through their EuroclearWallet. Lending parameters (fee, duration, eligible borrowers) are set.", details: ["Lending pool configuration", "Fee schedule and minimum duration", "Eligible borrower criteria via credentials"], participants: ["Lender"] },
      { title: "Borrow Request", description: "Borrower requests specific tokets. The system matches the request against available lending pools, verifying borrower credentials.", details: ["Credential verification (VC-01, VC-02, VC-03)", "Best-rate matching across lending pools", "Collateral requirement calculation"], participants: ["Borrower", "System"] },
      { title: "Atomic Lending", description: "Tokets are transferred from lender to borrower, collateral is pledged by borrower, all atomically via UILP.", details: ["Atomic toket transfer", "Simultaneous collateral pledge", "Lending fee accrual begins"], participants: ["UILP"] },
      { title: "Continuous Entitlement", description: "During the loan, Continuous Economic Entitlement ensures that coupon payments and other entitlements accrue to the lender, not the borrower. No manufactured dividends required.", details: ["Entitlements accrue to lender automatically", "No manufactured dividend calculation", "No tax complications from manufactured payments"], participants: ["Token Program"] },
      { title: "Return & Close", description: "Borrower returns tokets, collateral is released, lending fee is settled. All atomic.", details: ["Atomic toket return", "Collateral release", "Fee settlement"], participants: ["Borrower", "Lender", "UILP"] },
    ],
    outcome: "Securities lending transforms from a complex, manufactured-dividend-laden process into a clean, atomic operation where Continuous Economic Entitlement eliminates the most complex aspect of the current workflow.",
  },

  "structured-notes-lifecycle": {
    overview: "Complete lifecycle of a structured note on EuroclearN, from issuance through observation, coupon payment, and potential early redemption.",
    steps: [
      { title: "Product Design", description: "Issuer designs the structured note: underlying reference, barrier levels, coupon conditions, observation dates, and maturity terms. All encoded in a Token Program.", details: ["Payoff formula encoded", "Barrier levels and observation schedule set", "Early redemption (autocall) conditions defined"], participants: ["Issuer"] },
      { title: "Issuance & Distribution", description: "Token Program creates tokets. Distributors access the product via the multi-issuer shelf. VC-04 suitability checks are automatic.", details: ["Minimum ticket from EUR 1,000", "Automatic MiFID II suitability via VC-04", "Multi-issuer comparison available"], participants: ["Issuer", "Distributors", "Investors"] },
      { title: "Continuous Observation", description: "Token Program monitors the underlying reference continuously, not just on scheduled observation dates. Barrier breaches are detected in real-time.", details: ["Real-time underlying monitoring", "Barrier breach detection", "Coupon condition evaluation"], participants: ["Token Program"] },
      { title: "Coupon Payment", description: "When coupon conditions are met, the Token Program calculates the amount, applies VC-06 withholding tax, and distributes payments atomically.", details: ["Automatic coupon calculation", "VC-06 tax application", "Atomic distribution to all holders"], participants: ["Token Program", "Holders"] },
      { title: "Autocall Check", description: "On observation dates, the Token Program checks autocall conditions. If triggered, early redemption is executed automatically.", details: ["Autocall barrier evaluation", "Early redemption at par or premium", "Automatic notification to holders"], participants: ["Token Program"] },
      { title: "Maturity", description: "At maturity, the Token Program calculates the final payoff based on the underlying's performance, applies any capital protection, and distributes proceeds.", details: ["Final payoff calculation", "Capital protection application if applicable", "Atomic redemption and distribution"], participants: ["Token Program", "Holders"] },
    ],
    outcome: "A structured note lifecycle that currently requires calculation agents, paying agents, and weeks of manual processing becomes a fully automated, transparent, self-executing process.",
  },

  "continuous-entitlement": {
    overview: "How Continuous Economic Entitlement works on EuroclearN, replacing record-date-based entitlement with real-time accrual.",
    steps: [
      { title: "Entitlement Accrual Begins", description: "From the moment a toket is held, economic entitlements (coupon interest, dividends) begin accruing continuously to the holder's EuroclearWallet.", details: ["Per-second accrual calculation", "No dependency on record dates", "Transparent accrual visible in wallet"], participants: ["Token Program", "Holder"] },
      { title: "Transfer with Accrued Entitlement", description: "When a toket is transferred, the accrued entitlement up to the transfer moment is settled to the seller. The buyer begins accruing from the transfer moment.", details: ["Clean transfer: no accrued interest negotiation", "Seller receives accrued amount automatically", "Buyer accrual starts immediately"], participants: ["Seller", "Buyer", "Token Program"] },
      { title: "Lending with Entitlement", description: "When a toket is lent, entitlements continue accruing to the lender, not the borrower. This eliminates manufactured dividends entirely.", details: ["Lender retains economic ownership", "No manufactured dividend calculation", "No tax complications"], participants: ["Lender", "Borrower", "Token Program"] },
      { title: "Payment Distribution", description: "At scheduled payment dates, the Token Program distributes accumulated entitlements to all current and former holders based on their accrual periods.", details: ["Pro-rata distribution based on holding period", "VC-06 withholding tax applied per holder", "Atomic distribution to all entitled parties"], participants: ["Token Program", "All Entitled Holders"] },
    ],
    outcome: "Continuous Economic Entitlement eliminates ex-dates, record dates, manufactured dividends, and accrued interest negotiations, replacing them with a clean, transparent, per-second accrual model.",
  },
};
