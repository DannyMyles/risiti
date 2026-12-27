import { cn } from "./cn"

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  text?: React.ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", tone === "dark" && "text-brand-soft")}>{eyebrow}</p>}
      <h2 className={cn("mt-3 text-[1.9rem] sm:text-[2.3rem]", tone === "dark" && "text-white")}>{title}</h2>
      {text && <p className={cn("mt-4 text-[1.05rem] leading-relaxed", tone === "dark" ? "text-white/70" : "text-muted")}>{text}</p>}
    </div>
  )
}
