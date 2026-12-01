"use client"

import { useEffect, useState } from "react"
import { SSR_FALLBACK_NOW } from "@/lib/experienceData"

/**
 * Returns the current date, but only after mount.
 *
 * The first render (server and client alike) uses a fixed fallback so the
 * markup matches and React does not warn about a hydration mismatch. The
 * effect then swaps in the real clock, which keeps every derived duration
 * accurate for a visitor no matter how long ago the site was built.
 */
export function useNow(): Date {
  const [now, setNow] = useState<Date>(SSR_FALLBACK_NOW)

  useEffect(() => {
    setNow(new Date())
  }, [])

  return now
}
