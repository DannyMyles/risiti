import Link from "next/link"
import { cn } from "./cn"

type Tone = "dark" | "light"

/**
 * Mark: a folded-corner receipt tile with a torn bottom edge and a bold check cut across it —
 * "a receipt, verified". One solid-colour mark (not tone-dependent) so it reads the same on
 * light and dark backgrounds; the inline SVG keeps colours on the theme tokens, no asset pipeline.
 */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9 shrink-0", className)} aria-hidden>
      <path d="M8 4H25L32 11V32l-3.2-2.4L25.6 32l-3.2-2.4L19.2 32 16 29.6 12.8 32 9.6 29.6 8 32V4Z" className="fill-brand" />
      <path d="M25 4H32V11Z" className="fill-brand-800" />
      <circle cx="16" cy="29.6" r="1.5" className="fill-gold-soft" />
      <path
        d="M12.8 19.6l5 5 10.4-13.2"
        fill="none"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Logo({ tone = "dark", tagline = false, className }: { tone?: Tone; tagline?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Risiti, home">
      <Mark />
      <span className="flex flex-col leading-none">
        <span className="inline-flex items-start">
          <span className={cn("font-serif text-[1.45rem] font-bold tracking-[-0.01em]", tone === "light" ? "text-white" : "text-ink")}>
            Risiti
          </span>
          {/* signature mark: the name, sealed */}
          <span className="relative -top-0.5 ml-[3px] inline-flex size-[0.62rem] shrink-0 items-center justify-center rounded-full bg-gold">
            <svg viewBox="0 0 10 10" className="size-[0.4rem]" aria-hidden>
              <path d="M2 5.3l1.9 1.9L8 3" fill="none" stroke="#0a2420" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
        <span className={cn("mt-1 border-b border-dashed", tone === "light" ? "border-gold-soft/45" : "border-gold/40")} aria-hidden />
        {tagline && (
          <span className={cn("mt-1.5 text-[0.68rem] font-medium italic tracking-wide", tone === "light" ? "text-white/60" : "text-muted")}>
            Every expense, eTIMS-proof
          </span>
        )}
      </span>
    </Link>
  )
}
