"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

type ProblemRow = {
  id: string
  problem: string
  namasteCode: string
  icd11Code: string
  status: string
  addedBy: string
  date: string
}

export default function UploadPage() {
  const [diagnosis, setDiagnosis] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [rows, setRows] = useState<ProblemRow[]>([])
  const [loading, setLoading] = useState(false)

  // Broadcast helper for "real-time" updates
  function notifyRealtime() {
    // Attempt socket.io-client first; fallback to BroadcastChannel
    import("socket.io-client")
      .then(({ io }) => {
        const socket = io("/api/socket", { transports: ["websocket", "polling"], autoConnect: true })
        socket.emit("problems-updated")
        setTimeout(() => socket.close(), 500)
      })
      .catch(() => {
        try {
          const ch = new BroadcastChannel("ayusetu:problems")
          ch.postMessage({ type: "problems-updated" })
          ch.close()
        } catch {}
      })
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const role =
        typeof window !== "undefined" ? window.localStorage.getItem("ayusetu:role") || "Clinician" : "Clinician"
      const form = new FormData()
      form.append("role", role)
      form.append("diagnosis", diagnosis)
      if (file) form.append("file", file)

      const res = await fetch("/api/mapDiagnosis", { method: "POST", body: form })
      const data = await res.json()
      setRows(data.mapped || [])
      notifyRealtime()
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Upload & Map Diagnosis</h1>
      <form onSubmit={onSubmit} className="rounded-lg border border-border p-6 space-y-4 bg-card">
        <div className="space-y-2">
          <label className="text-sm font-medium">Diagnosis (text)</label>
          <input
            className="w-full rounded-md border border-input bg-background px-3 py-2"
            placeholder="e.g. Diabetes mellitus type 2"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">CSV File</label>
          <input
            type="file"
            accept=".csv"
            className="w-full rounded-md border border-input bg-background px-3 py-2"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <p className="text-xs text-muted-foreground">CSV: one diagnosis per line.</p>
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Mapping..." : "Submit"}
        </Button>
      </form>

      {rows.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Mapped Results</h2>
          <div className="overflow-auto rounded-md border border-border">
            <table className="min-w-[720px] w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3">Problem</th>
                  <th className="text-left p-3">NAMASTE Code</th>
                  <th className="text-left p-3">ICD-11 Code</th>
                  <th className="text-left p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="p-3">{r.problem}</td>
                    <td className="p-3">{r.namasteCode}</td>
                    <td className="p-3">{r.icd11Code}</td>
                    <td className="p-3">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  )
}
