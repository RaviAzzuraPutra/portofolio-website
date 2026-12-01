export type Role = {
  id: number
  title: string
  company: string
  employmentType: string
  /** ISO month, e.g. "2026-02" */
  start: string
  /** ISO month, or null when this is the current role */
  end: string | null
  location: string
  workMode: string
  highlights: string[]
  tech: string[]
}

export const experienceRoles: Role[] = [
  {
    id: 1,
    title: "Backend Engineer",
    company: "Azuba Tech",
    employmentType: "Contract",
    start: "2026-02",
    end: null,
    location: "Bandung",
    workMode: "On-site",
    highlights: [
      "Rebuilt a legacy Python backend in Go using Clean Architecture principles, reducing recurring defects and improving stability while standardizing response schemas, structured logging, health checks, and UUID-based identifiers.",
      "Secured authentication for web and Android clients by implementing single-session enforcement, refresh token rotation for uninterrupted sessions, and passwordless WebAuthn biometric login.",
      "Enforced least-privilege access across 5 user roles by designing hierarchical RBAC, where higher-level roles can monitor lower ones while lower roles have no upward visibility.",
      "Wrapped third-party APIs in a separate service that checks quota limits for every request. Added a two-step safety system that blocks risky queries, cleans responses, and logs incidents.",
      "Enhanced accountability and traceability by creating an audit trail that logs every API request, limits visibility by role, and protects deletions with OTP verification.",
    ],
    tech: [
      "Go (Golang)",
      "Gin",
      "GORM",
      "PostgreSQL",
      "Redis",
      "Docker",
      "WebAuthn",
      "JWT",
      "RESTful API",
      "Microservices",
    ],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "PT Motiolabs Digital Indonesia",
    employmentType: "Apprenticeship",
    start: "2024-07",
    end: "2024-09",
    location: "Bandung, West Java, Indonesia",
    workMode: "On-site",
    highlights: [
      "Developed and maintained the Masj.id CMS using Laravel and MySQL within an MVC architecture, ensuring a scalable and structured codebase for religious management services.",
      "Coordinated with the development team using GitLab for efficient version management and project collaboration.",
      "Improving the time efficiency of mosque administrators in managing and disseminating information by 88% through the digitization of activity agendas and public services.",
      "Strengthening the company's digital transformation solutions portfolio in the house of worship management sector by validating product readiness for market expansion, through the development of the Masj.id Content Management System application that automates information management and integrated digital services.",
      "Through this internship, I developed a comprehensive understanding of full-stack web application development as an integrated engineering process rather than isolated technical tasks. The experience strengthened my ability to translate system requirements into structured application logic, balance backend functionality with user interface considerations, and apply version control as a collaborative governance mechanism within a development team. This internship reinforced the importance of maintainability, code structure, and teamwork as foundational principles in sustainable software development.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "MVC Architecture", "GitLab"],
  },
]

/* ------------------------------------------------------------------ *
 * Duration helpers — all durations are derived, never hardcoded, so
 * the page never shows a stale "11 mos" after a few months pass.
 * ------------------------------------------------------------------ */

const MONTH_LABEL = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

function parseMonth(iso: string): { year: number; month: number } {
  const [year, month] = iso.split("-").map(Number)
  return { year, month: month - 1 }
}

export function formatMonth(iso: string): string {
  const { year, month } = parseMonth(iso)
  return `${MONTH_LABEL[month]} ${year}`
}

/** Inclusive month count, matching how LinkedIn counts tenure. */
export function monthsInRole(role: Role, now: Date): number {
  const from = parseMonth(role.start)
  const to = role.end
    ? parseMonth(role.end)
    : { year: now.getFullYear(), month: now.getMonth() }
  const months = (to.year - from.year) * 12 + (to.month - from.month) + 1
  return Math.max(months, 1)
}

/** "3 mos" · "1 yr" · "1 yr 10 mos" */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`)
  if (rest > 0) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`)
  return parts.join(" ") || "1 mo"
}

export function totalExperienceMonths(now: Date): number {
  return experienceRoles.reduce((sum, role) => sum + monthsInRole(role, now), 0)
}

/**
 * Rendered on the server for the first paint, then recomputed on the client.
 * Keeping it a literal avoids a hydration mismatch; the client corrects it
 * immediately on mount, so it can never go stale for a real visitor.
 */
export const SSR_FALLBACK_NOW = new Date("2026-12-01T00:00:00Z")
