import type { Metadata } from "next"
import { Mail, Phone } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { PilotForm } from "@/components/pilot-form"
import { WhatsAppIcon } from "@/components/icons"
import { joinPilot, pilotPhase, site, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Join the pilot",
  description: "Request a pilot call — a short interview and a hand-reconciled look at one month of your purchase ledger against eTIMS.",
  alternates: { canonical: "/join-the-pilot/" },
}

const whatToExpect = [
  "A 20–30 minute call about your suppliers, accounting system and how exposed you think you are.",
  "One month of your purchase ledger reconciled against eTIMS data, by hand, with a real KES figure.",
  "If it's a fit: early access ahead of the June 2027 filing season, at a pilot rate.",
]

export default function JoinThePilotPage() {
  return (
    <>
      {/* Photo: Olumide Adekunle, Unsplash License (free) — unsplash.com/photos/lKW_550eT5Q */}
      <PageHero
        eyebrow={pilotPhase.eyebrow}
        title={pilotPhase.title}
        text={pilotPhase.body}
        image="/images/photos/market-oranges.jpg"
        imageAlt="A market trader — exactly the kind of informal supplier the pilot is built around"
        imagePosition="center 15%"
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-[1.6rem]">What to expect</h2>
            <ol className="mt-7 space-y-6">
              {whatToExpect.map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-brand-100 font-serif text-sm font-bold text-brand-800">{i + 1}</span>
                  <p className="text-[0.97rem] leading-relaxed text-muted">{t}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-3 border-t border-line pt-8">
              <a href={site.phone.href} className="flex items-center gap-3 text-[0.95rem] font-semibold text-ink hover:text-brand-800">
                <Phone className="size-4 text-brand-600" aria-hidden /> {site.phone.display}
              </a>
              <a href={whatsappLink(joinPilot.text)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[0.95rem] font-semibold text-ink hover:text-brand-800">
                <WhatsAppIcon className="size-4 text-brand-600" /> WhatsApp us directly
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-[0.95rem] font-semibold text-ink hover:text-brand-800 [overflow-wrap:anywhere]">
                <Mail className="size-4 shrink-0 text-brand-600" aria-hidden /> {site.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PilotForm />
          </div>
        </div>
      </section>
    </>
  )
}
