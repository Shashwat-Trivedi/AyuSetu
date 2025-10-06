import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const tiles = [
  { title: "Upload Diagnosis / CSV", href: "/upload", desc: "Map to NAMASTE and ICD-11" },
  { title: "View Problem List", href: "/problems", desc: "See all curated problems" },
  { title: "Visualize Data", href: "/visualize", desc: "Pie and timeline charts" },
  { title: "Generate Report", href: "/report", desc: "Download a PDF summary" },
]

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-6">
      <header className="mb-2">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
      </header>

      <div className="rounded-lg overflow-hidden border border-border">
        <Image
          src="/images/dashboard-preview.jpg"
          alt="AyuSetu dashboard preview"
          width={1600}
          height={900}
          className="w-full h-auto"
          priority
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {tiles.map((t) => (
          <Card key={t.href} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">{t.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-end justify-between gap-2">
              <p className="text-sm text-muted-foreground">{t.desc}</p>
              <Button asChild variant="secondary">
                <Link href={t.href}>Open</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
