import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy/" } }

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="18 December 2026">
      <p>
        {site.name} is pre-launch: we are validating the product with a small number of pilot businesses ahead of an
        MVP release. This page covers the website you are reading now, not the Risiti platform itself — a separate,
        fuller privacy notice and data-processing agreement will apply once pilot clients connect real accounting
        data.
      </p>
      <h2>What this website collects</h2>
      <p>This website sets no cookies and runs no analytics or advertising trackers. The only personal data it collects is what you choose to submit through the "Join the pilot" form:</p>
      <ul>
        <li>Name, company name, email address and, if given, phone number.</li>
        <li>Which segment best describes your business, and any free-text message you add.</li>
      </ul>
      <p>
        That information is used only to contact you about the pilot programme — never sold, shared with advertisers,
        or used for anything else. If you WhatsApp or call the number on this site, that conversation is subject to
        WhatsApp's or your phone carrier's own privacy terms, not ours.
      </p>
      <h2>Where it's kept</h2>
      <p>
        Submissions are stored securely and kept only as long as useful for running the pilot programme. Write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> at any time to see what we hold about you, correct it, or
        ask us to delete it.
      </p>
      <h2>The Data Protection Act, 2019</h2>
      <p>
        We intend to register with the Office of the Data Protection Commissioner (ODPC) before any client connects
        live financial data, and to publish a full data-processing agreement covering sub-processors (such as
        WhatsApp and our hosting provider), retention and security at that point.
      </p>
      <h2>Contact</h2>
      <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  )
}
