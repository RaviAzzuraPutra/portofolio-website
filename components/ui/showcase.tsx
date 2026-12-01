"use client"

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"
import * as Tabs from "@radix-ui/react-tabs"
import { X, Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ *
 * Shared visual language for the LeetCode & Projects showcases.
 * Palette is intentionally limited to the site tokens:
 *   gold #d4af37 · gold-light #e8c547 · cream #f3d982
 *   surface #1a1a1a / #151515 · code #0f0f0f
 * ------------------------------------------------------------------ */

/* ------------------------------ SectionHeading --------------------- */

/**
 * The one section header used across the whole page, so Work Experience,
 * Education, Projects and LeetCode all carry the same weight and rhythm.
 */
export function SectionHeading({
  index,
  lead,
  accent,
  description,
}: {
  index?: string
  lead?: string
  accent?: string
  description?: string
}) {
  return (
    <header className="mb-8">
      {index && (
        <span className="mb-2 block font-mono text-xs tracking-[0.2em] text-[#d4af37]/60">
          {index}
        </span>
      )}
      <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
        {lead}
        {accent && (
          <span className="text-[#d4af37]">
            {lead ? " " : ""}
            {accent}
          </span>
        )}
      </h2>
      <div className="h-1 w-16 bg-[#d4af37]" />
      {description && (
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
          {description}
        </p>
      )}
    </header>
  )
}

/* -------------------------------- Timeline ------------------------- */

export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative ml-2 space-y-5 border-l border-[#d4af37]/20 pl-6 sm:ml-3 sm:pl-9">
      {children}
    </div>
  )
}

export function TimelineNode({
  active = false,
  children,
}: {
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className={cn(
          "absolute top-6 size-3 rounded-full border-2 border-[#0f0f0f] -left-[31px] sm:-left-[43px]",
          active ? "bg-[#d4af37]" : "bg-[#d4af37]/45",
        )}
      >
        {active && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#d4af37]/60 motion-reduce:hidden" />
        )}
      </span>
      {children}
    </div>
  )
}

/* ------------------------------ SurfaceCard ------------------------ */

/** Non-interactive sibling of ShowcaseCard, same surface and borders. */
export function SurfaceCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#d4af37]/20 bg-[#151515] p-5 transition-colors duration-300 hover:border-[#d4af37]/40 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  )
}

/* -------------------------------- TechChips ------------------------ */

export function TechChips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-md border border-[#d4af37]/25 bg-[#d4af37]/8 px-2 py-1 text-[11px] font-medium leading-none text-[#d4af37]/90 sm:text-xs"
        >
          {t}
        </span>
      ))}
    </div>
  )
}

/* ------------------------------ NumberedList ----------------------- */

export function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((text, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[10px] font-semibold tabular-nums text-[#d4af37]">
            {i + 1}
          </span>
          <span className="text-[13px] leading-relaxed text-gray-300 sm:text-sm sm:leading-[1.75]">
            {text}
          </span>
        </li>
      ))}
    </ol>
  )
}

/* ---------------------------------- Pill --------------------------- */

export function Pill({
  children,
  active = false,
  tone = "gold",
  className,
}: {
  children: React.ReactNode
  active?: boolean
  tone?: "gold" | "muted"
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none sm:text-xs",
        tone === "gold"
          ? active
            ? "border-[#d4af37]/60 bg-[#d4af37]/20 text-[#f3d982]"
            : "border-[#d4af37]/25 bg-[#d4af37]/8 text-[#d4af37]"
          : "border-white/10 bg-white/5 text-gray-400",
        className,
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------ FilterPill ------------------------- */

export function FilterPill({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count?: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 sm:text-sm",
        active
          ? "border-[#d4af37]/70 bg-[#d4af37]/20 text-[#f3d982]"
          : "border-[#d4af37]/20 bg-[#151515] text-gray-400 hover:border-[#d4af37]/45 hover:text-[#f3d982]",
      )}
    >
      {label}
      {count !== undefined && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] leading-none tabular-nums transition-colors",
            active ? "bg-[#d4af37]/25 text-[#f3d982]" : "bg-white/5 text-gray-500",
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}

/* ---------------------------- DifficultyDot ------------------------ */

const DIFFICULTY_TONE: Record<string, string> = {
  Easy: "#7fa87f",
  Medium: "#c9a227",
  Hard: "#b56b6b",
}

export function DifficultyDot({ level, className }: { level: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-gray-300 sm:text-xs",
        className,
      )}
    >
      <span
        aria-hidden
        className="size-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: DIFFICULTY_TONE[level] ?? "#8a8a8a" }}
      />
      {level}
    </span>
  )
}

/* ------------------------------ ShowcaseCard ----------------------- */

export function ShowcaseCard({
  onOpen,
  children,
  ariaLabel,
}: {
  onOpen: () => void
  children: React.ReactNode
  ariaLabel: string
}) {
  // A div rather than a <button>: the card body holds headings and paragraphs,
  // which are not valid phrasing content inside a button element.
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onOpen()
        }
      }}
      aria-label={ariaLabel}
      className="group relative flex h-full w-full cursor-pointer flex-col gap-3 overflow-hidden rounded-xl border border-[#d4af37]/20 bg-[#151515] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af37]/55 hover:bg-[#1a1a1a] focus-visible:border-[#d4af37]/70 focus-visible:ring-2 focus-visible:ring-[#d4af37]/40 focus-visible:outline-none sm:p-5"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#d4af37]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </div>
  )
}

/* ------------------------------ DetailPanel ------------------------ */

export function DetailPanel({
  open,
  onOpenChange,
  eyebrow,
  title,
  meta,
  tabs,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  eyebrow?: React.ReactNode
  title: string
  meta?: React.ReactNode
  tabs: { value: string; label: string; content: React.ReactNode }[]
}) {
  const [tab, setTab] = React.useState(tabs[0]?.value)

  // Always return to the first tab when a different item is opened.
  React.useEffect(() => {
    if (open) setTab(tabs[0]?.value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, title])

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <Dialog.Content
            className={cn(
              "pointer-events-auto flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-[#d4af37]/30 bg-[#141414] shadow-2xl shadow-black/60",
              "sm:max-h-[86dvh] sm:w-[min(48rem,100%)] sm:rounded-2xl",
              "data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
              "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
              "sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95",
            )}
          >
            {/* grab handle (mobile sheet affordance) */}
            <div aria-hidden className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-[#d4af37]/30" />
            </div>

            <header className="flex items-start gap-3 border-b border-[#d4af37]/20 px-4 pb-4 pt-3 sm:px-6 sm:pt-5">
              <div className="min-w-0 flex-1">
                {eyebrow && <div className="mb-2 flex flex-wrap items-center gap-2">{eyebrow}</div>}
                <Dialog.Title className="text-base font-bold leading-snug text-white sm:text-xl">
                  {title}
                </Dialog.Title>
                {meta && <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">{meta}</div>}
              </div>
              <Dialog.Close
                aria-label="Close"
                className="-mr-1 shrink-0 rounded-lg border border-[#d4af37]/20 p-1.5 text-gray-400 transition-colors duration-300 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/10 hover:text-[#f3d982]"
              >
                <X size={16} />
              </Dialog.Close>
            </header>

            <Tabs.Root value={tab} onValueChange={setTab} className="flex min-h-0 flex-1 flex-col">
              <Tabs.List className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#d4af37]/15 px-2 sm:px-4">
                {tabs.map((t) => (
                  <Tabs.Trigger
                    key={t.value}
                    value={t.value}
                    className="relative whitespace-nowrap px-3 py-2.5 text-xs font-medium text-gray-500 transition-colors duration-300 hover:text-gray-300 data-[state=active]:text-[#f3d982] sm:text-sm"
                  >
                    {t.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-2 bottom-0 h-0.5 scale-x-0 rounded-full bg-[#d4af37] transition-transform duration-300 data-active:scale-x-100"
                      data-active={tab === t.value ? "" : undefined}
                    />
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              {tabs.map((t) => (
                <Tabs.Content
                  key={t.value}
                  value={t.value}
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 focus-visible:outline-none sm:px-6"
                >
                  {t.content}
                </Tabs.Content>
              ))}
            </Tabs.Root>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/* -------------------------------- Field ---------------------------- */

export function Field({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={className}>
      <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d4af37]/80">
        {label}
      </h4>
      {children}
    </section>
  )
}

export function Prose({ children, italic = false }: { children: React.ReactNode; italic?: boolean }) {
  return (
    <p
      className={cn(
        "text-[13px] leading-relaxed text-gray-300 sm:text-sm sm:leading-[1.75]",
        italic && "italic text-gray-400",
      )}
    >
      {children}
    </p>
  )
}

/* ------------------------------ MetricTile ------------------------- */

export function MetricTile({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="rounded-lg border border-[#d4af37]/20 bg-[#0f0f0f] px-3 py-2.5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">{label}</p>
      <p className="mt-1 font-mono text-sm text-[#f3d982] sm:text-base">{value}</p>
      {hint && <p className="mt-0.5 text-[11px] leading-snug text-gray-500">{hint}</p>}
    </div>
  )
}

/* --------------------------- complexity hint ----------------------- */

/** Plain-language gloss for a Big-O string, so non-technical readers get it. */
export function complexityHint(raw: string): string | undefined {
  const c = raw.replace(/\s+/g, "").toLowerCase()
  if (c === "o(1)") return "constant — unaffected by input size"
  if (c === "o(logn)") return "grows very slowly"
  if (c === "o(n)") return "grows in step with the input"
  if (c === "o(nlogn)") return "just above linear"
  if (c === "o(n^2)" || c === "o(n²)") return "grows quadratically"
  if (c === "o(2^n)") return "grows explosively"
  if (c === "o(m+n)") return "scales with both inputs"
  if (c.includes("×") || c.includes("*")) return "scales with both dimensions"
  if (c.includes("log")) return "grows slowly"
  if (c.includes("max")) return "scales with the larger input"
  return undefined
}

/* ------------------------------ CodeBlock -------------------------- */

const GO_KEYWORDS = new Set([
  "break", "case", "chan", "const", "continue", "default", "defer", "else",
  "fallthrough", "for", "func", "go", "goto", "if", "import", "interface",
  "map", "package", "range", "return", "select", "struct", "switch", "type", "var",
])

const GO_BUILTINS = new Set([
  "append", "bool", "byte", "cap", "close", "complex", "copy", "delete", "error",
  "false", "float32", "float64", "int", "int32", "int64", "iota", "len", "make",
  "new", "nil", "panic", "print", "println", "recover", "rune", "string", "true",
  "uint", "uint8", "uint32", "uint64",
])

const TOKEN_RE = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|`[^`]*`|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g

type Tone = "comment" | "string" | "number" | "keyword" | "builtin" | "fn" | "plain"

const TONE_CLASS: Record<Tone, string> = {
  comment: "text-gray-600 italic",
  string: "text-[#9db89f]",
  number: "text-[#f3d982]",
  keyword: "text-[#d4af37] font-medium",
  builtin: "text-[#e8c547]",
  fn: "text-white",
  plain: "text-gray-300",
}

function highlightGo(line: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let last = 0
  let key = 0
  let m: RegExpExecArray | null

  TOKEN_RE.lastIndex = 0
  while ((m = TOKEN_RE.exec(line)) !== null) {
    if (m.index > last) out.push(line.slice(last, m.index))

    const [raw, comment, str, num, word] = m
    let tone: Tone = "plain"
    if (comment) tone = "comment"
    else if (str) tone = "string"
    else if (num) tone = "number"
    else if (word) {
      if (GO_KEYWORDS.has(word)) tone = "keyword"
      else if (GO_BUILTINS.has(word)) tone = "builtin"
      else if (line[m.index + raw.length] === "(") tone = "fn"
      else tone = "plain"
    }

    out.push(
      <span key={key++} className={TONE_CLASS[tone]}>
        {raw}
      </span>,
    )
    last = m.index + raw.length
  }

  if (last < line.length) out.push(line.slice(last))
  return out
}

export function CodeBlock({ code, language = "Go" }: { code: string; language?: string }) {
  const [copied, setCopied] = React.useState(false)
  const lines = React.useMemo(() => code.replace(/\t/g, "    ").split("\n"), [code])
  const isGo = language.toLowerCase() === "go"

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#d4af37]/20 bg-[#0f0f0f]">
      <div className="flex items-center justify-between border-b border-[#d4af37]/15 bg-[#141414] px-3 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d4af37]/70">
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#d4af37]/20 px-2 py-1 text-[11px] font-medium text-gray-400 transition-colors duration-300 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/10 hover:text-[#f3d982]"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <pre className="min-w-max py-3 font-mono text-[11.5px] leading-[1.7] sm:text-[12.5px]">
          <code className="block">
            {lines.map((line, i) => (
              <span key={i} className="flex">
                <span
                  aria-hidden
                  className="sticky left-0 w-9 shrink-0 select-none bg-[#0f0f0f] pr-3 text-right text-gray-700 tabular-nums sm:w-11 sm:pr-4"
                >
                  {i + 1}
                </span>
                <span className="pr-4 text-gray-300">
                  {isGo ? highlightGo(line) : line}
                  {line === "" && " "}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}

/* ------------------------------- EmptyState ------------------------ */

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-[#d4af37]/25 bg-[#151515] px-6 py-12 text-center">
      <p className="text-sm text-gray-500">{children}</p>
    </div>
  )
}
