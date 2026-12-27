"use client"

import { useState } from "react"
import { CheckCircle2, Loader2, Send } from "lucide-react"
import { cn } from "./cn"
import { site, whatsappLink, joinPilot } from "@/content/site"

const segmentOptions = [
  "Mid-size or small company",
  "Large taxpayer",
  "Accounting / tax practice",
  "Agro-processor or co-operative",
  "Government supplier",
  "Other",
]

type Fields = { name: string; company: string; email: string; phone: string; segment: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = "Please enter your name."
  if (f.company.trim().length < 2) e.company = "Please enter your company name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address."
  if (f.phone.trim() && !/^\+?[\d\s()-]{9,16}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number, e.g. +254 712 345 678."
  if (!f.segment) e.segment = "Please choose what best describes you."
  return e
}

const fieldCls = (invalid?: string) =>
  cn(
    "w-full rounded-sm border bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20",
    invalid ? "border-red-400" : "border-line",
  )

export function PilotForm() {
  const [fields, setFields] = useState<Fields>({ name: "", company: "", email: "", phone: "", segment: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle")

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof Fields]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      ;(e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    setStatus("sending")
    try {
      const res = await fetch("/api/pilot-signup/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error()
      setStatus("ok")
    } catch {
      setStatus("error")
    }
  }

  const field = (name: keyof Fields) => ({
    id: name,
    name,
    value: fields[name],
    onChange: set,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: fieldCls(errors[name]),
  })
  const err = (name: keyof Fields) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[name]}
      </p>
    )

  if (status === "ok") {
    return (
      <div className="card p-8 text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-100 text-brand-800">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <p className="mt-6 text-lg font-bold text-ink">Thank you, {fields.name.split(" ")[0]}.</p>
        <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">
          We read every pilot request ourselves and reply to {fields.email} within two working days with a time for a short call.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-7 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Your name *</span>
          <input type="text" maxLength={200} autoComplete="name" {...field("name")} />
          {err("name")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Company *</span>
          <input type="text" maxLength={200} autoComplete="organization" {...field("company")} />
          {err("company")}
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Email *</span>
          <input type="email" maxLength={200} autoComplete="email" {...field("email")} />
          {err("email")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Phone / WhatsApp</span>
          <input type="tel" maxLength={50} autoComplete="tel" placeholder="07XX XXX XXX" {...field("phone")} />
          {err("phone")}
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">Which best describes you? *</span>
        <select {...field("segment")}>
          <option value="">Choose one</option>
          {segmentOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {err("segment")}
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">Anything you'd like us to know?</span>
        <textarea name="message" value={fields.message} onChange={set} rows={4} maxLength={2000} className={fieldCls()} placeholder="Roughly how many suppliers, which accounting system, anything specific you're worried about…" />
      </label>

      {status === "error" && (
        <div role="alert" className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          We couldn't send that just now. Please try again, or{" "}
          <a href={whatsappLink(joinPilot.text)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp us</a>
          {" "}or email <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-brand-100 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-brand-800 transition-colors duration-300 hover:bg-brand-200 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Request a pilot call <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
      <p className="text-xs leading-relaxed text-muted">
        We'll only use these details to get in touch about the pilot. See our <a href="/privacy-policy/" className="underline decoration-brand/40 underline-offset-4 hover:text-ink">privacy policy</a>.
      </p>
    </form>
  )
}
