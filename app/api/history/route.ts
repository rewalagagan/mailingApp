import { NextResponse } from "next/server"
import path from "path"
import fs from "fs"

export async function GET() {
  try {
    const logsPath = path.join(process.cwd(), "email-logs.json")

    if (!fs.existsSync(logsPath)) {
      return NextResponse.json([])
    }

    const logs = fs.readFileSync(logsPath, "utf8")
    const emailHistory = JSON.parse(logs)

    // Sort by timestamp (newest first)
    emailHistory.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    return NextResponse.json(emailHistory)
  } catch (error) {
    console.error("Failed to fetch email history:", error)
    return NextResponse.json({ error: "Failed to fetch email history" }, { status: 500 })
  }
}
