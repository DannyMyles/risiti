import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ButtonLink } from "@/components/button"
import { SectionHeading } from "@/components/section-heading"
import { CtaBand } from "@/components/cta-band"
import { Reveal } from "@/components/reveal"
import { FaqJsonLd } from "@/components/faq-json-ld"
import { IconBox, reasonIcon, segmentIcon } from "@/components/icons"
import { RemediationIllustration } from "@/components/illustrations"
import { cn } from "@/components/cn"
import { complianceBoundary, deadline, facts, faqs, oneLiner, pilotPhase, reasons, segments, steps } from "@/content/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="band-night pb-20 sm:pb-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,36rem)_1fr] lg:items-stretch">
          <div className="px-4 pt-40 sm:px-8 sm:pt-48 lg:pl-[clamp(3rem,calc((100vw-84rem)/2+3rem),8rem)] lg:pr-12">
            <p className="eyebrow text-brand-soft">{pilotPhase.title}</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.08] text-white sm:text-[3rem]">
              Every shilling you claim, <span className="text-brand-soft">backed by eTIMS.</span>
            </h1>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-white/70">{oneLiner}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/join-the-pilot/" variant="light">Join the pilot</ButtonLink>
              <ButtonLink href="/how-it-works/" variant="outline-light">See how it works</ButtonLink>
            </div>
            {/* contained, stacked below the text on narrow screens */}
            <div className="relative mt-10 overflow-hidden rounded-sm shadow-lift lg:hidden">
              {/* Photo: Amos Kamau, Unsplash License (free) — unsplash.com/photos/OdhkoQ8bkyI */}
              <Image
                src="/images/photos/market-basket.jpg"
                alt="A market trader in Nairobi — the informal suppliers eTIMS now requires to invoice"
                width={900}
                height={675}
                priority
                className="aspect-[4/3] w-full animate-kenburns object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
          </div>
          {/* fills every remaining pixel to the true viewport edge, from lg up */}
          <div className="relative hidden overflow-hidden lg:block">
            <Image
              src="/images/photos/market-basket.jpg"
              alt="A market trader in Nairobi — the informal suppliers eTIMS now requires to invoice"
              fill
              priority
              sizes="54vw"
              className="object-cover animate-kenburns"
              style={{ objectPosition: "center 20%" }}
            />
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night to-transparent lg:w-32" />
            {/* keeps the floating nav readable over a light part of the photo */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-night/70 to-transparent" />
          </div>
        </div>

        <div className="container-page">
          <dl className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-12 sm:grid-cols-4 sm:gap-5">
            {facts.map((f, i) => (
              <div key={f.label} className={cn("rounded-sm p-5 sm:p-6", i % 2 === 0 ? "bg-brand-soft/10" : "bg-gold-soft/10")}>
                <dt className={cn("font-serif text-[1.7rem] font-bold leading-none sm:text-[2rem]", i % 2 === 0 ? "text-brand-soft" : "text-gold-soft")}>
                  {f.value}
                </dt>
                <dd className="mt-3 text-sm leading-snug text-white/65">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why now */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={deadline.eyebrow} title={deadline.title} />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[1.05rem] leading-relaxed text-muted">{deadline.body}</p>
          </div>
        </div>
      </section>

      {/* Segments */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Who it's for" title="Built for every link in the chain" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((s, i) => (
              <Reveal
                as="div"
                key={s.id}
                delay={(i % 3) * 70}
                className="group card border border-line p-7 transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift"
              >
                <IconBox icon={segmentIcon(s.icon)} className="transition-colors duration-300 group-hover:bg-brand group-hover:text-white" />
                <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.pain}</p>
                <p className="mt-4 inline-flex rounded-sm bg-brand-100 px-3 py-1.5 text-[0.82rem] font-semibold leading-snug text-brand-800">{s.value}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where exposure lives */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who it reaches"
              title="All the way to the market stall and the farm gate"
              text="Most eTIMS exposure doesn't sit in an office — it sits with the informal suppliers your business already buys from every week. Buyer-initiated and reverse invoicing reach them directly, with nothing for them to install."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal className="relative pb-10 pr-10 sm:pb-14 sm:pr-14">
              {/* Photo: Muhammad-Taha Ibrahim, Unsplash License (free) — unsplash.com/photos/iLv6fkrr6Jk */}
              <div className="overflow-hidden rounded-sm shadow-soft">
                <img
                  src="/images/photos/shop-owner.jpg"
                  alt="A small shopkeeper — the kind of informal supplier eTIMS now requires to invoice"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: "center 30%" }}
                />
              </div>
              {/* Photo: Ali Mkumbwa, Unsplash License (free) — unsplash.com/photos/s8Kzx7C6yqo */}
              <div className="absolute bottom-0 right-0 w-2/5 overflow-hidden rounded-sm shadow-lift ring-4 ring-mist">
                <img
                  src="/images/photos/grain-hands.jpg"
                  alt="A smallholder farmer's harvest — the kind reverse invoicing covers"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Risiti */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Why Risiti" title="Not generic software, and not a spreadsheet" />
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 60} className="flex gap-5 py-6 first:pt-0 last:pb-0">
                  <IconBox icon={reasonIcon(r.icon)} />
                  <span>
                    <span className="block font-bold text-ink">{r.title}</span>
                    <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{r.text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works preview */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="From ledger to evidence pack" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={(i % 4) * 70} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-brand-100 font-serif text-sm font-bold text-brand-800">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold leading-snug text-ink">{s.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="hidden lg:col-span-4 lg:block">
              <RemediationIllustration className="mx-auto max-w-[280px]" />
            </Reveal>
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/how-it-works/" variant="text">Read the full workflow</ButtonLink>
          </div>
        </div>
      </section>

      {/* Works with what you already use */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container-page">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-muted">Works with what you already use — no migration, no new login</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {["QuickBooks", "Tally", "iTax", "Excel / CSV"].map((name, i) => (
              <Reveal
                key={name}
                delay={i * 60}
                className="rounded-sm border border-line bg-white px-7 py-4 font-serif text-lg font-bold text-ink shadow-soft"
              >
                {name}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance boundary */}
      <section className="bg-night py-20 text-white sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={complianceBoundary.eyebrow} title={complianceBoundary.title} tone="dark" />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[1.05rem] leading-relaxed text-white/70">{complianceBoundary.body}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="container-page max-w-3xl">
          <FaqJsonLd faqs={faqs} />
          <SectionHeading eyebrow="Questions" title="Before you reach out" />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.02rem] font-semibold text-ink transition-colors [&::-webkit-details-marker]:hidden group-hover:text-brand-800">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-sm bg-brand-100 text-base font-bold text-brand-800 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            More on pricing: <Link href="/pricing/" className="font-semibold text-brand-800 underline decoration-brand/40 underline-offset-4">see the plans</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
