import type { Metadata } from "next"
import { Building2, Calculator, Check, Gift, Landmark, Users } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ButtonLink } from "@/components/button"
import { cn } from "@/components/cn"
import { CtaBand } from "@/components/cta-band"
import { IconBox } from "@/components/icons"
import { Reveal } from "@/components/reveal"
import { pricingPlans, suppliersFree } from "@/content/site"

const planIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Business: Building2,
  "Large company": Landmark,
  "Accounting firm": Calculator,
  "Co-operative / processor": Users,
}
function planIcon(name: string) {
  const Icon = planIcons[name] ?? Building2
  return <Icon aria-hidden />
}

export const metadata: Metadata = {
  title: "Pricing",
  description: "Proposed pricing for Risiti, the eTIMS expense-compliance platform — validating with pilot clients ahead of a public launch.",
  alternates: { canonical: "/pricing/" },
}

export default function PricingPage() {
  return (
    <>
      {/* Photo: Muhammad-Taha Ibrahim, Unsplash License (free) — unsplash.com/photos/iLv6fkrr6Jk */}
      <PageHero
        eyebrow="Pricing"
        title="Proposed pricing — being validated with pilot clients"
        text="We haven't fixed a public price yet. These are the ranges we're testing; pilot businesses lock in a rate before anyone else sees one."
        image="/images/photos/shop-owner.jpg"
        imageAlt="A small shop owner — the kind of business most exposed to missing eTIMS invoices"
        imagePosition="center 30%"
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pricingPlans.map((p, i) => (
              <Reveal
                as="div"
                key={p.name}
                delay={i * 70}
                className={cn(
                  "relative flex flex-col rounded-sm bg-white p-7 pt-8 transition-[box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:shadow-lift",
                  p.featured ? "border-2 border-gold shadow-lift" : "border border-line shadow-soft",
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-sm bg-gold px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink shadow-soft">
                    Most popular
                  </span>
                )}
                <IconBox icon={planIcon(p.name)} />
                <h3 className="mt-5 text-lg font-bold text-ink">{p.name}</h3>
                <p className="mt-3 font-serif text-[1.9rem] font-bold leading-none text-ink">{p.price}</p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{p.unit}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {p.includes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col items-center gap-5 rounded-sm bg-brand-100 p-8 text-center sm:flex-row sm:gap-7 sm:text-left">
            <IconBox icon={<Gift aria-hidden />} className="bg-white" />
            <p className="flex-1 text-[1.02rem] font-semibold text-brand-800">{suppliersFree}</p>
            <ButtonLink href="/join-the-pilot/" variant="primary" className="shrink-0">Lock in a pilot rate</ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
