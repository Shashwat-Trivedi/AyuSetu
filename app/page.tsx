import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="min-h-dvh">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/placeholder-logo.png"
              alt="AyuSetu logo"
              width={32}
              height={32}
              className="rounded-md"
              priority
            />
            <span className="font-semibold tracking-tight">AyuSetu</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link href="#about" className="text-sm hover:underline">
              Learn More
            </Link>
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-semibold text-balance">
            Unified Healthcare Coding and Claims—Built for Clinics, Payers, and Patients
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Dual coding (NAMASTE + ICD‑11), curated problem lists, actionable analytics, and clean claim
            generation—designed for reliable, real-time collaboration across care teams.
          </p>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link href="/login">Get Started</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="#about">How it works</Link>
            </Button>
          </div>
          <ul className="grid md:grid-cols-2 gap-3">
            <li className="rounded-md border border-border p-4 bg-card">
              <p className="text-sm font-medium">Dual Coding</p>
              <p className="text-muted-foreground text-sm">NAMASTE + ICD‑11 mapped instantly</p>
            </li>
            <li className="rounded-md border border-border p-4 bg-card">
              <p className="text-sm font-medium">Problem Lists</p>
              <p className="text-muted-foreground text-sm">Curated, trackable, timely</p>
            </li>
            <li className="rounded-md border border-border p-4 bg-card">
              <p className="text-sm font-medium">Analytics</p>
              <p className="text-muted-foreground text-sm">Distribution + timelines</p>
            </li>
            <li className="rounded-md border border-border p-4 bg-card">
              <p className="text-sm font-medium">Claims</p>
              <p className="text-muted-foreground text-sm">Cleaner submissions</p>
            </li>
          </ul>
        </div>

        <div className="rounded-lg overflow-hidden border border-border">
          <Image
            src="/images/hero.jpg"
            alt="AyuSetu hero visual of healthcare dashboard"
            width={1200}
            height={900}
            className="w-full h-auto"
            priority
          />
        </div>
      </section>

      <section className="bg-accent text-accent-foreground">
        <div className="mx-auto max-w-6xl px-4 py-10 grid items-center gap-6 md:grid-cols-5">
          <div className="md:col-span-3">
            <h2 className="text-2xl font-semibold mb-2">Built for day‑to‑day clinical workflows</h2>
            <p className="leading-relaxed text-sm md:text-base">
              Enter diagnoses as text or CSV and get instant dual coding, maintain a living problem list, visualize
              trends, and export clean, ready‑to‑attach reports for claims.
            </p>
          </div>
          <div className="md:col-span-2 rounded-lg overflow-hidden border border-border">
            <Image src="/images/dashboard-preview.jpg" alt="Analytics preview" width={1200} height={900} />
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold mb-3">Why AyuSetu</h2>
        <ul className="grid md:grid-cols-3 gap-3 mt-2">
          <li className="rounded-md border border-border p-4">Fast mapping to NAMASTE and ICD‑11</li>
          <li className="rounded-md border border-border p-4">Consolidated, auditable problem lists</li>
          <li className="rounded-md border border-border p-4">Visual insights for planning and reviews</li>
          <li className="rounded-md border border-border p-4">Simple PDF report generation for claims</li>
          <li className="rounded-md border border-border p-4">Role‑aware flows for clinicians, payers, and patients</li>
          <li className="rounded-md border border-border p-4">Real‑time updates across sessions</li>
        </ul>
        <div className="rounded-lg overflow-hidden border border-border mt-6">
          <Image src="/images/clinician-team.jpg" alt="Clinician team" width={1600} height={900} />
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} AyuSetu
        </div>
      </footer>
    </main>
  )
}
