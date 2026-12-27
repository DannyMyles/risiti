import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { Logo } from "./logo"
import { WhatsAppIcon } from "./icons"
import { nav, site, whatsappLink, joinPilot } from "@/content/site"

const explore = [{ label: "Home", href: "/" }, ...nav]
const legal = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms", href: "/terms/" },
]

export function Footer() {
  return (
    <footer className="mt-24 bg-night text-white/75">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-xl font-semibold leading-snug text-white">{site.purpose}</p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            An eTIMS expense-compliance and supplier-invoicing platform for Kenyan businesses, accountants and
            agro-processors — currently in pilot ahead of the June 2027 filing season.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="eyebrow text-brand-soft">Explore</h2>
          <ul className="mt-5 space-y-2.5">
            {explore.map((i) => (
              <li key={i.href}><Link href={i.href} className="transition-colors hover:text-white">{i.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="eyebrow text-brand-soft">Get in touch</h2>
          <ul className="mt-5 space-y-3">
            <li><a href={site.phone.href} className="flex items-center gap-3 transition-colors hover:text-white"><Phone className="size-4 shrink-0 text-brand-soft" aria-hidden /> {site.phone.display}</a></li>
            <li><a href={whatsappLink(joinPilot.text)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white"><WhatsAppIcon className="size-4 shrink-0 text-brand-soft" /> WhatsApp us</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-white [overflow-wrap:anywhere]"><Mail className="size-4 shrink-0 text-brand-soft" aria-hidden /> {site.email}</a></li>
          </ul>
          <p className="mt-6 text-sm text-white/55">Risiti is software, not a licensed tax agent — see "What Risiti is" on the How it works page.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 pb-7 pt-7 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
