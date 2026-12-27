import { WhatsAppIcon } from "./icons"

/**
 * Original illustrations, inline SVG, built on the same receipt-and-seal visual language as the
 * logo mark (see logo.tsx). Nothing here is a KRA screenshot or asset — nothing to reproduce from
 * KRA exists anyway; their own pages carry no usable product imagery.
 */

const RECEIPT_PATH = "M0 0h230v252l-28-21-14 21-28-21-14 21-28-21-14 21-28-21-14 21-28-21-14 21V0Z"
const RECEIPT_PATH_SMALL = "M0 0h150v168l-18-14-9 14-18-14-9 14-18-14-9 14-18-14-9 14-18-14-9 14V0Z"

/** Hero visual: a verified eTIMS invoice — line items, a QR block, a PIN bar, a gold seal. */
export function ExposureIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 380" className={className} aria-hidden>
      <g transform="translate(46 54) rotate(-7)">
        <path d={RECEIPT_PATH} className="fill-white/8" />
      </g>
      <g transform="translate(78 26)">
        <path d={RECEIPT_PATH} className="fill-white" />
        <path d={RECEIPT_PATH} fill="none" strokeWidth="1" className="stroke-ink/10" />
        <rect x="26" y="30" width="120" height="11" rx="2.5" className="fill-brand-800/75" />
        <rect x="26" y="50" width="178" height="6" rx="2" className="fill-ink/12" />
        {[82, 104, 126].map((y, i) => (
          <g key={y}>
            <rect x="26" y={y} width={178 - i * 18} height="6" rx="2" className="fill-ink/10" />
            <rect x="178" y={y} width="26" height="6" rx="2" className="fill-brand-600/30" />
          </g>
        ))}
        <rect x="26" y="162" width="52" height="52" rx="5" className="fill-ink" />
        <g className="fill-white">
          {[0, 1, 2, 3, 4].flatMap((r) =>
            [0, 1, 2, 3, 4].map(
              (c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={30 + c * 9} y={166 + r * 9} width="6.5" height="6.5" />,
            ),
          )}
        </g>
        <rect x="90" y="166" width="104" height="7" rx="2" className="fill-ink/15" />
        <rect x="90" y="182" width="80" height="7" rx="2" className="fill-brand-600/40" />
        <rect x="90" y="198" width="60" height="9" rx="2.5" className="fill-gold/50" />
      </g>
      <g transform="translate(276 6)">
        <circle cx="34" cy="34" r="38" className="fill-night" />
        <circle cx="34" cy="34" r="38" fill="none" strokeWidth="2" className="stroke-gold-soft/60" />
        <path d="M18 35l11 11 22-24" fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-gold-soft" />
      </g>
      <circle cx="54" cy="322" r="5" className="animate-float fill-brand-soft/70" />
      <circle cx="372" cy="300" r="4" className="fill-gold-soft/60" />
      <circle cx="360" cy="86" r="3.5" className="fill-white/40" />
    </svg>
  )
}

/**
 * Hero visual: a verified invoice printing out of a laptop screen, mid-transmission — the same
 * "device + paper" energy as a product-launch poster, in Risiti's own teal/gold, not KRA's red.
 */
export function DeviceInvoiceIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -70 440 500" className={className} aria-hidden>
      {/* laptop base, in perspective */}
      <path d="M48 300h344l26 34H22Z" className="fill-night" />
      <path d="M48 300h344l26 34H22Z" fill="none" strokeWidth="1" className="stroke-white/10" />
      <rect x="180" y="300" width="80" height="5" rx="2.5" className="fill-white/15" />
      {/* laptop screen */}
      <rect x="70" y="86" width="300" height="214" rx="14" className="fill-brand-800" />
      <rect x="70" y="86" width="300" height="214" rx="14" fill="none" strokeWidth="1.5" className="stroke-white/10" />
      <rect x="92" y="108" width="256" height="170" rx="6" className="fill-night" />
      {/* mini dashboard inside the screen */}
      <g transform="translate(112 128)">
        <rect width="100" height="9" rx="2.5" className="fill-brand-soft/80" />
        <rect y="24" width="150" height="6" rx="2" className="fill-white/20" />
        <rect y="40" width="110" height="6" rx="2" className="fill-white/12" />
        <g transform="translate(0 64)">
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i * 76} width="64" height="46" rx="5" className={i === 1 ? "fill-brand/25" : "fill-white/8"} />
          ))}
          <rect x="10" y="10" width="40" height="7" rx="2" className="fill-white/35" />
          <rect x="86" y="10" width="40" height="7" rx="2" className="fill-gold-soft" />
          <rect x="162" y="10" width="40" height="7" rx="2" className="fill-white/35" />
          <rect x="10" y="24" width="28" height="6" rx="2" className="fill-white/15" />
          <rect x="86" y="24" width="28" height="6" rx="2" className="fill-gold-soft/50" />
          <rect x="162" y="24" width="28" height="6" rx="2" className="fill-white/15" />
        </g>
      </g>
      {/* invoice, printing upward out of the screen's top edge */}
      <g transform="translate(148 -18) rotate(-4)">
        <path d={RECEIPT_PATH_SMALL} className="fill-white" />
        <path d={RECEIPT_PATH_SMALL} fill="none" strokeWidth="1" className="stroke-ink/10" />
        <rect x="16" y="20" width="76" height="9" rx="2.5" className="fill-brand-800/75" />
        <rect x="16" y="36" width="118" height="5" rx="2" className="fill-ink/12" />
        {[56, 72].map((y, i) => (
          <g key={y}>
            <rect x="16" y={y} width={118 - i * 14} height="5" rx="2" className="fill-ink/10" />
            <rect x="118" y={y} width="18" height="5" rx="2" className="fill-brand-600/30" />
          </g>
        ))}
        <rect x="16" y="98" width="34" height="34" rx="4" className="fill-ink" />
        <g className="fill-white">
          {[0, 1, 2, 3].flatMap((r) =>
            [0, 1, 2, 3].map((c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={19 + c * 7.5} y={101 + r * 7.5} width="5.5" height="5.5" />),
          )}
        </g>
        <rect x="58" y="100" width="68" height="6" rx="2" className="fill-ink/15" />
        <rect x="58" y="112" width="50" height="6" rx="2" className="fill-brand-600/40" />
        <rect x="58" y="124" width="40" height="7" rx="2" className="fill-gold/50" />
      </g>
      {/* gold seal, overlapping the invoice's top-right corner */}
      <g transform="translate(236 -36)">
        <circle cx="30" cy="30" r="33" className="fill-night" />
        <circle cx="30" cy="30" r="33" fill="none" strokeWidth="2" className="stroke-gold-soft/60" />
        <path d="M15.5 30.5l9.5 10 19.5-21" fill="none" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className="stroke-gold-soft" />
      </g>
      <circle cx="60" cy="110" r="4" className="animate-float fill-brand-soft/60" />
      <circle cx="398" cy="200" r="4.5" className="fill-gold-soft/50" />
      <circle cx="388" cy="70" r="3.5" className="fill-white/30" />
    </svg>
  )
}

/** "How it works" visual: a chat thread moving a flagged invoice to a fixed, checked-off one. */
export function RemediationIllustration({ className }: { className?: string }) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <svg viewBox="0 0 280 300" className="w-full" aria-hidden>
        <rect x="2" y="2" width="276" height="296" rx="22" className="fill-white" />
        <rect x="2" y="2" width="276" height="296" rx="22" fill="none" strokeWidth="1.2" className="stroke-line" />
        <rect x="18" y="24" width="244" height="238" rx="8" className="fill-mist" />

        <g transform="translate(30 40)">
          <rect width="168" height="60" rx="5" className="fill-white" />
          <rect width="168" height="60" rx="5" fill="none" strokeWidth="1" className="stroke-line" />
          <rect x="14" y="13" width="100" height="7" rx="2" className="fill-ink/15" />
          <rect x="14" y="28" width="140" height="7" rx="2" className="fill-ink/10" />
          <rect x="14" y="43" width="66" height="8" rx="2.5" className="fill-gold/55" />
        </g>

        <g transform="translate(58 118)">
          <rect width="168" height="52" rx="5" className="fill-brand-100" />
          <rect x="14" y="14" width="104" height="7" rx="2" className="fill-brand-800/55" />
          <rect x="14" y="30" width="78" height="7" rx="2" className="fill-brand-800/30" />
          <circle cx="146" cy="26" r="13" className="fill-brand" />
          <path d="M140 26.5l4.5 4.5 9-9.5" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="stroke-white" />
        </g>

        <g transform="translate(30 192)">
          <rect width="168" height="42" rx="5" className="fill-white" />
          <rect width="168" height="42" rx="5" fill="none" strokeWidth="1" className="stroke-line" />
          <rect x="14" y="12" width="90" height="7" rx="2" className="fill-ink/12" />
          <rect x="14" y="26" width="56" height="6" rx="2" className="fill-muted/40" />
        </g>

        <rect x="30" y="246" width="212" height="22" rx="11" className="fill-white" />
        <rect x="30" y="246" width="212" height="22" rx="11" fill="none" strokeWidth="1" className="stroke-line" />
      </svg>
      <span className="absolute -right-3 -top-3 grid size-11 place-items-center rounded-full bg-brand text-white shadow-lift">
        <WhatsAppIcon className="size-5" />
      </span>
    </div>
  )
}
