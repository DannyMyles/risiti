"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, Phone, X } from "lucide-react"
import { Logo } from "./logo"
import { cn } from "./cn"
import { WhatsAppIcon } from "./icons"
import { joinPilot, nav, site, whatsappLink } from "@/content/site"

/** Every page opens on a dark band, so the header starts transparent with light text. */
const HERO_PAGES = [/^\/$/, /^\/how-it-works\/$/, /^\/pricing\/$/, /^\/join-the-pilot\/$/, /^\/privacy-policy\/$/, /^\/terms\/$/]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const overHero = HERO_PAGES.some((re) => re.test(pathname))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const solid = (scrolled || !overHero) && !open
  const light = !solid && !open
  const isActive = (href: string) => pathname === href
  const linkCls = (href: string) =>
    cn(
      "relative py-2 text-[0.76rem] font-semibold uppercase tracking-[0.2em] transition-colors",
      light ? "text-white/85 hover:text-white" : "text-slate hover:text-ink",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500",
      isActive(href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
    )

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        solid ? "bg-mist/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className={cn("container-page relative flex items-center justify-between gap-6 transition-[height] duration-500", solid ? "h-18" : "h-22")}>
        <Logo tone={light ? "light" : "dark"} className="relative z-10 shrink-0" />

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-8 lg:flex xl:absolute xl:left-1/2 xl:flex-none xl:-translate-x-1/2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkCls(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={whatsappLink(joinPilot.text)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-11 items-center gap-2 px-5 text-[0.74rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
              light ? "bg-white text-ink hover:bg-brand-100" : "bg-brand-100 text-brand-800 hover:bg-brand-200",
            )}
          >
            {joinPilot.label}
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("relative z-10 -mr-2 grid size-12 place-items-center lg:hidden", light ? "text-white" : "text-ink")}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 flex flex-col overflow-y-auto overscroll-contain bg-mist px-4 pb-8 pt-24 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="block py-3.5 text-[1.75rem] font-semibold leading-tight text-ink aria-[current=page]:text-brand-600 sm:text-3xl">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3 pt-8">
              <a href={whatsappLink(joinPilot.text)} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center gap-2.5 bg-brand-100 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-brand-800">
                <WhatsAppIcon className="size-5" /> {joinPilot.label}
              </a>
              <a href={site.phone.href} className="flex min-h-13 items-center justify-center gap-2.5 border border-ink/25 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ink">
                <Phone className="size-4" aria-hidden /> {site.phone.display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
