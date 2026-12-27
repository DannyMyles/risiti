import type { Metadata } from "next"
import { Check } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { SectionHeading } from "@/components/section-heading"
import { CtaBand } from "@/components/cta-band"
import { Reveal } from "@/components/reveal"
import { RemediationIllustration } from "@/components/illustrations"
import { complianceBoundary, steps } from "@/content/site"

export const metadata: Metadata = {
  title: "How it works",
  description: "From uploading your purchase ledger to a signed-off filing pack: how Risiti finds, fixes and evidences your eTIMS exposure.",
  alternates: { canonical: "/how-it-works/" },
}

const monthly = [
  { title: "Import", text: "Last month's ledger and eTIMS data come in — a CSV/Excel upload, or a QuickBooks/Tally sync." },
  { title: "Re-match", text: "Every line is re-matched against eTIMS. New gaps become tasks; fixed suppliers drop off the list." },
  { title: "Remediate", text: "A clerk prepares the supplier campaign and any buyer-initiated invoices; a finance manager approves — one person prepares, a different person approves, always." },
  { title: "Report", text: "A month-end report goes to management: exposure found, exposure fixed, and what's still open." },
]

const trust = [
  "Role-based access with maker-checker approval on anything sent to a supplier or KRA.",
  "Tenant data is isolated at the data-access layer, not only in the screen you see.",
  "Every supplier can opt out of messages at any time — STOP or ACHA — honoured within a minute, everywhere.",
  "All messages go through the official WhatsApp Business API and licensed SMS providers, never bulk spam tools.",
  "An append-only audit log records who did what, when — visible to you, not just to us.",
]

export default function HowItWorksPage() {
  return (
    <>
      {/* Photo: Cytonn Photography, Unsplash License (free) — unsplash.com/photos/l3MMvRYdPhc */}
      <PageHero
        eyebrow="How it works"
        title="From a spreadsheet to a defence pack"
        text="No new accounting system to learn. Risiti sits alongside what you already use and does the chasing for you."
        image="/images/photos/laptop-ledger.jpg"
        imageAlt="A finance clerk at a laptop in Nairobi — the kind of everyday ledger work Risiti sits alongside"
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <ol className="grid gap-12 sm:grid-cols-2 lg:col-span-8 lg:gap-x-16 lg:gap-y-14">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 80} className="flex gap-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-brand-100 font-serif text-base font-bold text-brand-800">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-ink">{s.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="hidden lg:col-span-4 lg:block">
            <RemediationIllustration className="mx-auto max-w-[280px]" />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Every month" title="A short, repeatable cycle — not a once-a-year scramble" align="center" className="mx-auto" />
          <ol className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {monthly.map((m, i) => (
              <Reveal
                as="li"
                key={m.title}
                delay={(i % 4) * 70}
                className="rounded-sm border border-line bg-white p-6 shadow-soft transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-serif text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-base font-bold leading-snug text-ink">{m.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={complianceBoundary.eyebrow} title={complianceBoundary.title} text={complianceBoundary.body} />
          </div>
          <div className="lg:col-span-7">
            <h3 className="eyebrow">How your data is handled</h3>
            <ul className="mt-5 space-y-4">
              {trust.map((t, i) => (
                <Reveal as="li" key={t} delay={i * 50} className="flex gap-3 text-[0.97rem] leading-relaxed text-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                  {t}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
