import { Building2, Calculator, Gavel, Gift, Landmark, SearchCheck, ShieldCheck, Sprout, UserCheck, Users, Zap } from "lucide-react"
import { cn } from "./cn"
import type { ReasonIcon, Segment } from "@/content/site"

export function IconBox({ icon, className }: { icon: React.ReactNode; className?: string }) {
  return (
    <span className={cn("grid size-12 shrink-0 place-items-center rounded-sm bg-brand-100 text-brand-800 [&_svg]:size-5", className)}>
      {icon}
    </span>
  )
}

const segmentIcons: Record<Segment["icon"], React.ComponentType<{ className?: string }>> = {
  building: Building2,
  landmark: Landmark,
  calculator: Calculator,
  sprout: Sprout,
  shield: ShieldCheck,
  users: Users,
}

export function segmentIcon(icon: Segment["icon"]) {
  const Icon = segmentIcons[icon]
  return <Icon aria-hidden />
}

const reasonIcons: Record<ReasonIcon, React.ComponentType<{ className?: string }>> = {
  rules: Gavel,
  human: UserCheck,
  free: Gift,
  trace: SearchCheck,
  fast: Zap,
}

export function reasonIcon(icon: ReasonIcon) {
  const Icon = reasonIcons[icon]
  return <Icon aria-hidden />
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.26 4.9L2 22l5.25-1.38A9.96 9.96 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.2c-1.6 0-3.1-.44-4.38-1.22l-.31-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.27c0-4.52 3.68-8.2 8.2-8.2 4.52 0 8.2 3.68 8.2 8.2 0 4.52-3.68 8.2-8.2 8.2Zm4.5-6.14c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.29.18-.53.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05s.88 2.37 1 2.54c.12.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  )
}
