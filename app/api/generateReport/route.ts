import { NextResponse } from "next/server"
import { getProblems } from "../_data/store"

// Minimal PDF (very simple) saying "AyuSetu Report" and item count.
// Note: This is a simplified string for prototype purposes.
function makeMinimalPdf(textLines: string[]) {
  // This produces a very simple, not fully spec-compliant PDF string that browsers still download.
  const content = [
    "%PDF-1.4",
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length  ${100 + textLines.length * 20} >> stream`,
    "BT /F1 24 Tf 72 720 Td (AyuSetu Report) Tj ET",
    ...textLines.map((t, i) => `BT /F1 12 Tf 72 ${690 - i * 16} Td (${t.replace(/[()]/g, "")}) Tj ET`),
    "endstream endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "xref 0 6",
    "0000000000 65535 f ",
    "trailer << /Size 6 /Root 1 0 R >>",
    "startxref",
    "0",
    "%%EOF",
  ].join("\n")
  return content
}

export async function POST() {
  const problems = getProblems()
  const lines = [
    `Items: ${problems.length}`,
    ...problems.slice(0, 10).map((p, i) => `${i + 1}. ${p.problem} [${p.namasteCode} | ${p.icd11Code}]`),
  ]
  const pdf = makeMinimalPdf(lines)
  const base64 = Buffer.from(pdf, "utf-8").toString("base64")
  return NextResponse.json({ url: `data:application/pdf;base64,${base64}` })
}
