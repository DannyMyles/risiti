import { ButtonLink } from "@/components/button"

export default function NotFound() {
  return (
    <section className="band-night flex min-h-[70vh] items-center py-32">
      <div className="container-page text-center">
        <p className="eyebrow text-brand-soft">404</p>
        <h1 className="mx-auto mt-4 max-w-md text-[2rem] text-white">That page isn't here.</h1>
        <p className="mx-auto mt-4 max-w-sm text-white/70">It may have moved, or the link is out of date.</p>
        <div className="mt-8">
          <ButtonLink href="/" variant="light">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  )
}
