import { NextResponse } from "next/server"
import { getProblems } from "../_data/store"

export async function GET() {
  return NextResponse.json(getProblems())
}
