/**
 * Risiti — working name for the eTIMS Compliance Platform (see eTIMS_Platform_Requirements_v1).
 * Pre-launch pilot-signup site: validation phase runs 4 Jan – 26 Feb 2027, MVP Mar–Apr 2027, first
 * filing season May–Jun 2027. Every figure on this site comes from the requirements/financial-model
 * documents; nothing is invented. Pricing is explicitly labelled "proposed" because the spec itself
 * marks it "to validate".
 */

export const site = {
  name: "Risiti",
  tagline: "eTIMS expense compliance, sorted before you file",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://risiti.co.ke",
  description:
    "Risiti finds every purchase KRA will disallow because it isn't backed by a valid eTIMS invoice, gets your suppliers to fix it over WhatsApp, and proves it to KRA. Now accepting pilot businesses for the 2026 year-of-income filing season.",
  purpose: "Find every shilling of eTIMS exposure. Fix it before you file.",
  email: "hello@risiti.co.ke",
  phone: { display: "+254 7XX XXX XXX", short: "07XX XXX XXX", href: "tel:+2547XXXXXXXX" },
  /** WhatsApp: international format without "+". Placeholder until a business line is set up. */
  whatsapp: "2547XXXXXXXX",
}

export const whatsappLink = (text?: string) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export const nav = [
  { label: "How it works", href: "/how-it-works/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Join the pilot", href: "/join-the-pilot/" },
]

export const joinPilot = { label: "Join the pilot", text: "Hello Risiti, I'd like to join the pilot programme. My company and sector: " }

/** The one-sentence brief from the requirements document (Section: "In one sentence"). */
export const oneLiner =
  "Risiti finds every business purchase that KRA will refuse as a tax-deductible expense because it isn't backed by a valid eTIMS invoice carrying your PIN, gets suppliers to fix it over WhatsApp and SMS, and issues buyer-initiated or reverse invoices for the farmers, fundis and small traders who can't invoice themselves — then proves all of it to KRA."

/** Hard facts behind the problem (Section 1.1 of the requirements spec; financial model p.1). */
export const facts = [
  { value: "Sh1.6 trillion", label: "in expenses currently under KRA review for missing eTIMS backing" },
  { value: "Sh200 billion", label: "KRA's own estimate of tax revenue recoverable from that review" },
  { value: "30 Jun 2027", label: "filing deadline for the 2026 year of income — the first year nothing is grandfathered" },
  { value: "750,915", label: "taxpayers already on eTIMS (KRA, Jul 2026) — and still rising" },
]

export const deadline = {
  eyebrow: "Why now",
  title: "2025 was the grace year. 2026 is not.",
  body: "KRA accepted unsupported expenses for the 2025 year of income only. From the 2026 year of income, every declared expense must be backed by an eTIMS invoice carrying your correct PIN — matched automatically against what your suppliers transmit. Returns for December year-ends are due 30 June 2027.",
}

export type SegmentId = "sme" | "large" | "accountants" | "agri" | "government" | "suppliers"

export type Segment = {
  id: SegmentId
  title: string
  pain: string
  value: string
  icon: "building" | "landmark" | "calculator" | "sprout" | "shield" | "users"
}

/** Target customers and value (requirements spec, Section 1.2). */
export const segments: Segment[] = [
  {
    id: "sme",
    title: "Mid-size & small companies",
    pain: "Informal suppliers — hardware, construction, hospitality, distribution, transport, manufacturing — leave expenses unbacked. That's 30% tax on every shilling, plus penalties.",
    value: "KES exposure found every month and reduced before you file.",
    icon: "building",
  },
  {
    id: "large",
    title: "Large taxpayers",
    pain: "Around 2,089 large taxpayers carry the bulk of the Sh829bn medium/large review, with thousands of suppliers each.",
    value: "Evidence packs and supplier remediation at scale.",
    icon: "landmark",
  },
  {
    id: "accountants",
    title: "Accounting & tax practices",
    pain: "Validation failures surface at filing time, as unpaid rework against a deadline that doesn't move.",
    value: "One multi-client dashboard, white-label reports, a resale margin.",
    icon: "calculator",
  },
  {
    id: "agri",
    title: "Agro-processors & co-operatives",
    pain: "Tea factories, coffee co-ops and milk processors must invoice thousands of farmers who can't invoice themselves — and pass KRA's reverse-invoicing KYC to do it.",
    value: "KYC-ready reverse invoicing straight from your collection data.",
    icon: "sprout",
  },
  {
    id: "government",
    title: "Government suppliers",
    pain: "IFMIS payments depend on a valid eTIMS invoice being on file.",
    value: "Invoice checks before you submit, not after you're queried.",
    icon: "shield",
  },
  {
    id: "suppliers",
    title: "Small & informal suppliers",
    pain: "Buyers are quietly dropping suppliers who can't issue eTIMS invoices.",
    value: "Free. Accept a buyer-initiated invoice with one WhatsApp reply.",
    icon: "users",
  },
]

export type Step = { title: string; text: string }

/** Workflow W1 (onboarding) + W3 (supplier remediation), written for a first-time visitor. */
export const steps: Step[] = [
  {
    title: "Upload your ledger, see your exposure the same day",
    text: "Connect QuickBooks or Tally, or upload a CSV/Excel purchase ledger and your iTax expense schedule. Risiti maps your accounts and matches every line against eTIMS purchase data for your PIN — usually within hours, not days.",
  },
  {
    title: "We chase your suppliers, not you",
    text: "Every supplier missing from eTIMS, or missing your PIN, gets a WhatsApp or SMS naming the exact invoices and a 3-step fix — in English or Swahili. No app for them to install, no account to create.",
  },
  {
    title: "Can't invoice themselves? We invoice for them",
    text: "Non-VAT suppliers get a buyer-initiated invoice (BII) they accept with one reply. Agro-processors get KYC-ready reverse invoicing straight from collection and weighbridge data.",
  },
  {
    title: "File with a defence pack, not a guess",
    text: "A year-end filing pack and a KRA-review defence pack, per supplier, with every invoice, message and response — signed off by your licensed tax agent, not by us.",
  },
]

export type PricingPlan = { name: string; price: string; unit: string; includes: string[]; featured?: boolean }

/** Pricing and packaging — requirements spec Section 1.4. Explicitly "proposed, to validate". */
export const pricingPlans: PricingPlan[] = [
  {
    name: "Business",
    price: "8,000 – 30,000",
    unit: "KES / month, by purchase-invoice volume",
    includes: ["Ledger ingest & matching", "Monthly exposure report", "Supplier remediation (WhatsApp/SMS)", "Buyer-initiated invoicing", "Evidence pack"],
  },
  {
    name: "Large company",
    price: "~40,000",
    unit: "KES / month",
    includes: ["Everything in Business", "Multi-entity consolidation", "API access", "Priority support"],
    featured: true,
  },
  {
    name: "Accounting firm",
    price: "15,000 – 40,000",
    unit: "KES / month, multi-client",
    includes: ["Portfolio dashboard, every client", "White-label reports", "One subscription, many clients"],
  },
  {
    name: "Co-operative / processor",
    price: "3 – 10 / invoice",
    unit: "KES, plus ~100,000 KES one-off KYC setup",
    includes: ["Farmer register & consent capture", "Batch reverse invoicing", "Credit notes & notifications"],
  },
]

export const suppliersFree = "Suppliers never pay. Accepting or fixing an invoice is free, always — that's how the network grows."

/** The tax-agent boundary — BR-04 / CMP-01. Load-bearing; never soften this on the site. */
export const complianceBoundary = {
  eyebrow: "What Risiti is — and isn't",
  title: "Software, not a tax agent.",
  body:
    "Risiti finds and evidences your eTIMS exposure. It never files a return or gives tax advice on your behalf. Advisory work, return preparation and any recovery-based fee are handled only through our KRA-licensed tax-agent partner, as required by the Tax Procedures Act and the Tax Agents Regulations 2020.",
}

export const faqs = [
  {
    q: "Is this an official KRA system?",
    a: "No. Risiti is independent compliance software that reads the same eTIMS purchase data KRA does, so you can see and fix a problem before KRA raises it. All KRA-facing submissions go through a KRA-certified integrator.",
  },
  {
    q: "Doesn't KRA already provide eTIMS for free?",
    a: "Yes — KRA's own channels (the Online Portal, eTIMS Client, and eTIMS Lite on eCitizen, USSD or mobile) cost nothing to register and use. Risiti doesn't replace them or charge for eTIMS itself. It closes the gap KRA leaves open: finding which of your purchases and suppliers aren't eTIMS-compliant yet, chasing the fix, and proving it — across every supplier, every month, without you doing it by hand.",
  },
  {
    q: "Do my suppliers need to install anything?",
    a: "No. Suppliers act through a secure link sent by WhatsApp or SMS — no account, no app, no cost to them.",
  },
  {
    q: "What if a supplier can't issue an eTIMS invoice at all?",
    a: "If they're not VAT-registered — KRA's own rule is that where a seller's annual turnover is under KES 5 million, the buyer issues the tax invoice on their behalf — Risiti drafts a buyer-initiated invoice (BII) you send in their name. They approve or reject it within 30 days; no response counts as a rejection. Once approved, it's eTIMS-backed and transmitted to KRA in real time.",
  },
  {
    q: "Can Risiti file my return or give me tax advice?",
    a: "No — by design. Risiti is software, not a licensed tax agent. Advisory work and return preparation go through our licensed tax-agent partner, who reviews and signs off your filing pack.",
  },
  {
    q: "What does the pilot involve?",
    a: "A short interview, a hand-reconciled first look at one month of your purchase ledger against eTIMS, and — if it's a fit — early access ahead of the June 2027 filing season at a pilot rate.",
  },
  {
    q: "What does \"pricing is proposed\" mean?",
    a: "We're validating prices with real businesses and accountants before the MVP ships. Pilot clients lock in a rate before any public price is set.",
  },
]

export type ReasonIcon = "rules" | "human" | "free" | "trace" | "fast"

/** Why Risiti, not generic software or a spreadsheet — each one a real design decision from the spec. */
export const reasons: { icon: ReasonIcon; title: string; text: string }[] = [
  { icon: "rules", title: "Built for KRA's actual rules", text: "Tax rates, exclusion categories and matching tolerances are versioned by year of income — not hard-coded, so this year's rule never silently rewrites last year's result." },
  { icon: "human", title: "A human signs off everything", text: "AI suggests a column mapping or a match. It never auto-approves an invoice or a message that touches your tax position — that's always a person, on record." },
  { icon: "free", title: "Suppliers never pay, ever", text: "No account, no app, no fee. A supplier fixes an invoice with one WhatsApp reply — that's the only way the network of fixed suppliers grows." },
  { icon: "trace", title: "You own the evidence", text: "Every exposure figure traces back to the import file, the matching rule version and the line it came from — so you can defend it, not just believe it." },
  { icon: "fast", title: "Value in a day, not a quarter", text: "Upload a ledger and your iTax schedule; see a KES exposure number the same day, before you commit to anything." },
]

export const pilotPhase = {
  eyebrow: "Where we are",
  title: "Taking a small number of pilot businesses now",
  body: "We're validating the product with real purchase ledgers through February 2027, ahead of an MVP release in time for the June 2027 filing season. Pilot clients get hands-on onboarding, a direct line to the founder, and early pricing.",
}
