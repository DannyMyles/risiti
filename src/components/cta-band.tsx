import { ButtonLink } from "./button"
import { Reveal } from "./reveal"
import { site, whatsappLink, joinPilot } from "@/content/site"

/** Closing call-to-action band, as on the Quality Care template: light background, centred, two buttons, a phone line. */
export function CtaBand() {
  return (
    <section className="cta-band bg-paper py-20 sm:py-24">
      <div className="container-page text-center">
        <Reveal className="mx-auto max-w-xl">
          <p className="eyebrow">Pilot spots for Q1 2027</p>
          <h2 className="mx-auto mt-3 max-w-xl text-[1.9rem] sm:text-[2.3rem]">See your eTIMS exposure before KRA does.</h2>
          <p className="mx-auto mt-4 max-w-md text-[1.05rem] leading-relaxed text-muted">
            A short call, one month of your ledger reconciled by hand, and a clear number — in KES — of what's at risk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/join-the-pilot/" variant="primary">Join the pilot</ButtonLink>
            <ButtonLink href={whatsappLink(joinPilot.text)} variant="outline" external>Chat on WhatsApp</ButtonLink>
          </div>
          <p className="mt-6 text-sm text-muted">
            Or call <a href={site.phone.href} className="font-semibold text-ink underline decoration-brand/40 underline-offset-4">{site.phone.display}</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
