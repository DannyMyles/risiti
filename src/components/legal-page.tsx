export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="py-32 sm:py-40">
      <div className="container-page max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 text-[2.1rem]">{title}</h1>
        <p className="mt-2 text-sm text-muted">Last updated {updated}</p>
        <div className="prose-risiti mt-10 text-[0.98rem] text-slate">{children}</div>
      </div>
    </section>
  )
}
