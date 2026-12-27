import { NextResponse } from "next/server"
import { appendFile, mkdir } from "node:fs/promises"
import path from "node:path"

/**
 * Pilot sign-up endpoint. There is no backend yet (the Frappe app comes after this site), so
 * submissions are appended to a local, gitignored JSONL file. Swap this for a POST to the Frappe
 * app's REST API once it exists — same request shape, so the form itself won't need to change.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 })
  }

  const required = ["name", "company", "email", "segment"]
  for (const field of required) {
    if (typeof body[field] !== "string" || !(body[field] as string).trim()) {
      return NextResponse.json({ ok: false, error: `Missing field: ${field}` }, { status: 400 })
    }
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))
  if (!emailOk) {
    return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 400 })
  }

  const entry = {
    receivedAt: new Date().toISOString(),
    name: String(body.name).slice(0, 200),
    company: String(body.company).slice(0, 200),
    email: String(body.email).slice(0, 200),
    phone: typeof body.phone === "string" ? body.phone.slice(0, 50) : "",
    segment: String(body.segment).slice(0, 100),
    message: typeof body.message === "string" ? body.message.slice(0, 2000) : "",
  }

  try {
    const dir = path.join(process.cwd(), "data")
    await mkdir(dir, { recursive: true })
    await appendFile(path.join(dir, "pilot-signups.jsonl"), `${JSON.stringify(entry)}\n`, "utf8")
  } catch (err) {
    console.error("Failed to record pilot sign-up", err)
    return NextResponse.json({ ok: false, error: "Could not save your details. Please WhatsApp or call us instead." }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
