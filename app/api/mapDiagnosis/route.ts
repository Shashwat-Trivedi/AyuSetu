import { NextResponse } from "next/server"
import { addProblems, type Problem } from "../_data/store"

function hashCode(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function mapOne(d: string, addedBy: string): Problem {
  const h = hashCode(d.trim().toUpperCase())
  const nm = "NM-" + (h % 100000).toString().padStart(5, "0")
  const icd = "ICD11-" + ((h >> 3) % 100000).toString().padStart(5, "0")
  return {
    id: crypto.randomUUID(),
    problem: d.trim(),
    namasteCode: nm,
    icd11Code: icd,
    status: "Mapped",
    addedBy,
    date: new Date().toISOString(),
  }
}

export async function POST(req: Request) {
  // Support multipart/form-data (CSV) and basic JSON
  const contentType = req.headers.get("content-type") || ""
  let role = "Clinician"
  let diagnosis = ""
  let csvLines: string[] = []

  if (contentType.includes("multipart/form-data")) {
    const form = await req.formData()
    role = (form.get("role") as string) || "Clinician"
    diagnosis = (form.get("diagnosis") as string) || ""
    const file = form.get("file") as File | null
    if (file) {
      const text = await file.text()
      csvLines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
    }
  } else {
    const body = await req.json().catch(() => ({}) as any)
    role = body?.role || "Clinician"
    diagnosis = body?.diagnosis || ""
    if (body?.csv) {
      csvLines = String(body.csv)
        .split(/\r?\n/)
        .map((l: string) => l.trim())
        .filter(Boolean)
    }
  }

  const items: Problem[] = []
  if (diagnosis.trim()) items.push(mapOne(diagnosis, role))
  for (const line of csvLines) items.push(mapOne(line, role))

  if (items.length > 0) addProblems(items)

  return NextResponse.json({ mapped: items })
}
