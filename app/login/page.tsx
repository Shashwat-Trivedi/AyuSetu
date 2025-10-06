"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<"Patient" | "Clinician" | "Insurer">("Patient")
  const [abha, setAbha] = useState("")

  function onLogin() {
    // Mock ABHA OAuth: store session locally
    window.localStorage.setItem("ayusetu:role", role)
    window.localStorage.setItem("ayusetu:abha", abha || "mock-abha-1234")
    router.push("/dashboard")
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Login to AyuSetu</h1>
      <div className="rounded-lg border border-border p-6 space-y-4 bg-card">
        <div className="space-y-2">
          <label className="text-sm font-medium">Role</label>
          <select
            className="w-full rounded-md border border-input bg-background px-3 py-2"
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
          >
            <option>Patient</option>
            <option>Clinician</option>
            <option>Insurer</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">ABHA ID (mock)</label>
          <input
            className="w-full rounded-md border border-input bg-background px-3 py-2"
            placeholder="eg. 1234-5678-9012"
            value={abha}
            onChange={(e) => setAbha(e.target.value)}
          />
        </div>

        <Button onClick={onLogin} className="w-full">
          Login
        </Button>
      </div>
    </main>
  )
}
