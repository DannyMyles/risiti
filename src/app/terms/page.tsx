import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms/" } }

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="18 December 2026">
      <p>
        {site.name} is a working name for a pre-launch product described in this site's requirements and financial
        planning documents. Nothing on this site is an offer of a finished product, and no feature described here is
        guaranteed until it ships.
      </p>
      <h2>What {site.name} is — and isn't</h2>
      <p>
        {site.name} is planned as compliance software: it will help a business find and evidence purchases that KRA
        may disallow for lacking a valid eTIMS invoice. It is not, and will not act as, a KRA-licensed tax agent.
        Return preparation, tax advice and any recovery-based fee will be delivered only through a licensed tax-agent
        partner, outside the software, as Kenyan law requires.
      </p>
      <h2>Using this website</h2>
      <p>
        You're welcome to browse this site and submit the pilot sign-up form. Please don't submit anyone else's
        personal information without their permission, or attempt to probe, scan or disrupt the site.
      </p>
      <h2>The pilot programme</h2>
      <p>
        Joining the pilot is not a binding contract. Scope, pricing and timelines for pilot participants will be set
        out in writing before any data is connected or any payment is requested.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms as the product and pilot programme develop. Contact <a href={`mailto:${site.email}`}>{site.email}</a> with any questions.</p>
    </LegalPage>
  )
}
