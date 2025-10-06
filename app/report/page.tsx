"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ReportPage() {
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  async function onGenerate() {
    const res = await fetch("/api/generateReport", { method: "POST" })
    const data = await res.json()
    setDownloadUrl(data?.url || null)
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Generate Report</h1>
      <div className="rounded-lg border border-border p-6 bg-card space-y-4">
        <Button onClick={onGenerate}>Generate Report</Button>
        {downloadUrl && (
          <a className="underline text-sm" href={downloadUrl} download="ayusetu-report.pdf">
            Download PDF
          </a>
        )}
      </div>
    </main>
  )
}
