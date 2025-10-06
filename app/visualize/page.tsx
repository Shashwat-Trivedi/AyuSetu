"use client"

import useSWR from "swr"
import { useMemo } from "react"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  TimeScale,
} from "chart.js"
import "chartjs-adapter-date-fns"
import { Pie, Line } from "react-chartjs-2"

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, TimeScale)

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

export default function VisualizationPage() {
  const { data } = useSWR<Problem[]>("/api/problems", fetcher, { revalidateOnFocus: false })

  const pieData = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of data || []) counts.set(p.problem, (counts.get(p.problem) || 0) + 1)
    const labels = Array.from(counts.keys())
    const values = Array.from(counts.values())
    const palette = [
      "oklch(0.646 0.222 41.116)",
      "oklch(0.6 0.118 184.704)",
      "oklch(0.398 0.07 227.392)",
      "oklch(0.828 0.189 84.429)",
      "oklch(0.769 0.188 70.08)",
    ]
    return {
      labels,
      datasets: [
        {
          label: "Diagnosis Distribution",
          data: values,
          backgroundColor: labels.map((_, i) => palette[i % palette.length]),
          borderColor: labels.map(() => "oklch(1 0 0)"),
        },
      ],
    }
  }, [data])

  const lineData = useMemo(() => {
    const points = (data || []).map((p) => ({ x: new Date(p.date).getTime(), y: 1 })).sort((a, b) => a.x - b.x)
    // Aggregate by day
    const byDay = new Map<number, number>()
    for (const pt of points) {
      const day = new Date(pt.x)
      day.setHours(0, 0, 0, 0)
      const key = day.getTime()
      byDay.set(key, (byDay.get(key) || 0) + 1)
    }
    const labels = Array.from(byDay.keys())
      .sort((a, b) => a - b)
      .map((t) => new Date(t))
    const values = labels.map((l) => byDay.get(l.getTime()) || 0)
    return {
      labels,
      datasets: [
        {
          label: "Diagnoses over Time",
          data: values,
          borderColor: "oklch(0.6 0.118 184.704)",
          backgroundColor: "oklch(0.6 0.118 184.704)",
          tension: 0.2,
        },
      ],
    }
  }, [data])

  const lineOptions = {
    responsive: true,
    scales: {
      x: { type: "time" as const },
      y: { beginAtZero: true, ticks: { precision: 0 } },
    },
    plugins: { legend: { position: "bottom" as const } },
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <h1 className="text-2xl font-semibold">Visualization</h1>

      <section className="rounded-lg border border-border p-6">
        <h2 className="text-lg font-medium mb-3">Diagnosis Distribution</h2>
        <div className="max-w-xl">
          <Pie data={pieData} />
        </div>
      </section>

      <section className="rounded-lg border border-border p-6">
        <h2 className="text-lg font-medium mb-3">Timeline</h2>
        <div className="max-w-3xl">
          <Line data={lineData} options={lineOptions} />
        </div>
      </section>
    </main>
  )
}
