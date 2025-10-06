"use client"

import useSWR from "swr"
import { useEffect, useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"

type Problem = {
  id: string
  problem: string
  namasteCode: string
  icd11Code: string
  date: string
  addedBy: string
  status: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ProblemsPage() {
  const { data, isLoading, mutate } = useSWR<Problem[]>("/api/problems", fetcher, {
    revalidateOnFocus: false,
  })

  // subscribe for updates (socket.io then BroadcastChannel)
  useEffect(() => {
    let channel: BroadcastChannel | null = null
    let socket: any = null

    import("socket.io-client")
      .then(({ io }) => {
        socket = io("/api/socket", { transports: ["websocket", "polling"], autoConnect: true })
        socket.on("connect_error", () => {
          try {
            channel = new BroadcastChannel("ayusetu:problems")
            channel.onmessage = (e) => {
              if (e?.data?.type === "problems-updated") mutate()
            }
          } catch {}
        })
        socket.on("problems-updated", () => mutate())
      })
      .catch(() => {
        try {
          channel = new BroadcastChannel("ayusetu:problems")
          channel.onmessage = (e) => {
            if (e?.data?.type === "problems-updated") mutate()
          }
        } catch {}
      })

    return () => {
      if (channel) channel.close()
      if (socket) socket.close?.()
    }
  }, [mutate])

  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data || []
    return (data || []).filter(
      (p) =>
        p.problem.toLowerCase().includes(q) ||
        p.namasteCode.toLowerCase().includes(q) ||
        p.icd11Code.toLowerCase().includes(q) ||
        p.addedBy.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q),
    )
  }, [data, query])

  function StatusBadge({ status }: { status: string }) {
    const tone =
      status === "Verified"
        ? "bg-primary text-primary-foreground"
        : status === "Submitted"
          ? "bg-accent text-accent-foreground"
          : "bg-muted text-muted-foreground"
    return <Badge className={tone}>{status}</Badge>
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h1 className="text-2xl font-semibold">Problem List</h1>
        <input
          aria-label="Search problems"
          placeholder="Search by name, code, status..."
          className="w-72 rounded-md border border-input bg-background px-3 py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="overflow-auto rounded-md border border-border">
        <table className="min-w-[920px] w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-3">Problem</th>
              <th className="text-left p-3">NAMASTE Code</th>
              <th className="text-left p-3">ICD-11 Code</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3">Added By</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td className="p-3 text-muted-foreground" colSpan={6}>
                  Loading...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td className="p-3 text-muted-foreground" colSpan={6}>
                  No matching problems.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-3">{p.problem}</td>
                  <td className="p-3">{p.namasteCode}</td>
                  <td className="p-3">{p.icd11Code}</td>
                  <td className="p-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="p-3">{new Date(p.date).toLocaleString()}</td>
                  <td className="p-3">{p.addedBy}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
