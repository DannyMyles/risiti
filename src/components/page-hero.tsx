export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  imagePosition,
}: {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  image?: string
  imageAlt?: string
  imagePosition?: string
}) {
  if (!image) {
    return (
      <section className="band-night pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="container-page text-center">
          <p className="eyebrow text-brand-soft">{eyebrow}</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-[2.2rem] leading-[1.1] text-white sm:text-[2.7rem]">{title}</h1>
          {text && <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/70">{text}</p>}
        </div>
      </section>
    )
  }

  return (
    <section className="band-night pb-16 sm:pb-20">
      <div className="lg:grid lg:grid-cols-[minmax(0,36rem)_1fr] lg:items-stretch">
        <div className="px-4 pt-40 sm:px-8 sm:pt-48 lg:pl-[clamp(3rem,calc((100vw-84rem)/2+3rem),8rem)] lg:pr-12">
          <p className="eyebrow text-brand-soft">{eyebrow}</p>
          <h1 className="mt-4 text-[2.2rem] leading-[1.1] text-white sm:text-[2.7rem]">{title}</h1>
          {text && <p className="mt-5 text-[1.05rem] leading-relaxed text-white/70">{text}</p>}
          {/* contained, stacked below the text on narrow screens */}
          <div className="relative mt-10 overflow-hidden rounded-sm shadow-lift lg:hidden">
            <img
              src={image}
              alt={imageAlt ?? ""}
              className="aspect-[4/3] w-full object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
        </div>
        {/* fills every remaining pixel to the true viewport edge, from lg up */}
        <div className="relative hidden lg:block">
          <img
            src={image}
            alt={imageAlt ?? ""}
            className="absolute inset-0 h-full w-full object-cover"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night to-transparent lg:w-32" />
          {/* keeps the floating nav readable over a light part of the photo */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-night/70 to-transparent" />
        </div>
      </div>
    </section>
  )
}
