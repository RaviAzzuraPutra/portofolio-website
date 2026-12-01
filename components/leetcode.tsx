"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { leetcodeProblems } from "@/lib/leetcodeData"
import {
  CodeBlock,
  complexityHint,
  DetailPanel,
  DifficultyDot,
  EmptyState,
  Field,
  FilterPill,
  MetricTile,
  Pill,
  Prose,
  SectionHeading,
  ShowcaseCard,
} from "@/components/ui/showcase"

type Problem = (typeof leetcodeProblems)[number]

const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const

export default function LeetCode() {
  const [activeId, setActiveId] = useState<number | null>(null)
  const [category, setCategory] = useState<string>("All")
  const [difficulty, setDifficulty] = useState<string>("All")
  const [query, setQuery] = useState("")

  const total = leetcodeProblems.length

  const byDifficulty = useMemo(
    () =>
      DIFFICULTIES.map((level) => ({
        level,
        count: leetcodeProblems.filter((p) => p.difficulty === level).length,
      })),
    [],
  )

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of leetcodeProblems) counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return leetcodeProblems.filter((p) => {
      if (category !== "All" && p.category !== category) return false
      if (difficulty !== "All" && p.difficulty !== difficulty) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    })
  }, [category, difficulty, query])

  const active: Problem | undefined = leetcodeProblems.find((p) => p.id === activeId)
  const isFiltered = category !== "All" || difficulty !== "All" || query.trim() !== ""

  function reset() {
    setCategory("All")
    setDifficulty("All")
    setQuery("")
  }

  return (
    <section id="leetcode" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeading
        lead="LeetCode"
        accent="Solutions"
        description="Every problem here was solved on my own, then written up with the reasoning behind it. Pick any card to read the approach, the trade-offs, and the full solution code."
      />

      {/* ---------------------------- stats ---------------------------- */}
      <div className="mb-10 rounded-xl border border-[#d4af37]/25 bg-[#151515] p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          <div>
            <p className="text-3xl font-bold tabular-nums text-[#d4af37] sm:text-4xl">{total}</p>
            <p className="mt-1 text-xs text-gray-400">Solved by myself</p>
          </div>
          {byDifficulty.map(({ level, count }) => (
            <div key={level}>
              <p className="text-3xl font-bold tabular-nums text-white sm:text-4xl">{count}</p>
              <div className="mt-1">
                <DifficultyDot level={level} className="text-xs text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        {/* proportion bar */}
        <div className="mt-5 flex h-1.5 overflow-hidden rounded-full bg-white/5">
          {byDifficulty.map(({ level, count }, i) => (
            <div
              key={level}
              title={`${level}: ${count}`}
              style={{
                width: `${(count / Math.max(total, 1)) * 100}%`,
                backgroundColor: ["#d4af37", "#a8842a", "#6e5618"][i],
              }}
            />
          ))}
        </div>
      </div>

      {/* --------------------------- controls -------------------------- */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a problem, topic, or keyword…"
              aria-label="Search problems"
              className="w-full rounded-lg border border-[#d4af37]/20 bg-[#151515] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-gray-500 transition-colors duration-300 focus:border-[#d4af37]/55 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FilterPill
              label="All levels"
              active={difficulty === "All"}
              onClick={() => setDifficulty("All")}
            />
            {byDifficulty.map(({ level, count }) => (
              <FilterPill
                key={level}
                label={level}
                count={count}
                active={difficulty === level}
                onClick={() => setDifficulty(difficulty === level ? "All" : level)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterPill label="All topics" count={total} active={category === "All"} onClick={() => setCategory("All")} />
          {categories.map(([name, count]) => (
            <FilterPill
              key={name}
              label={name}
              count={count}
              active={category === name}
              onClick={() => setCategory(category === name ? "All" : name)}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="tabular-nums">
            Showing {visible.length} of {total}
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-[#d4af37]/80 transition-colors duration-300 hover:text-[#f3d982]"
            >
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* ----------------------------- grid --------------------------- */}
      {visible.length === 0 ? (
        <EmptyState>No problem matches that filter yet. Try clearing it.</EmptyState>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ShowcaseCard
              key={p.id}
              ariaLabel={`Open solution for ${p.title}`}
              onOpen={() => setActiveId(p.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <Pill>{p.category}</Pill>
                <DifficultyDot level={p.difficulty} />
              </div>

              <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white sm:text-base">
                {p.title}
              </h3>

              <p className="line-clamp-2 text-xs leading-relaxed text-gray-400 sm:text-[13px]">
                {p.description}
              </p>

              <div className="mt-auto flex items-center gap-3 border-t border-[#d4af37]/12 pt-3 text-[11px] text-gray-500">
                <span className="font-mono text-[#d4af37]/70">{p.timeComplexity}</span>
                <span aria-hidden className="text-gray-700">
                  ·
                </span>
                <span>{p.language}</span>
                <span className="ml-auto text-[#d4af37]/0 transition-colors duration-300 group-hover:text-[#d4af37]/80">
                  Read →
                </span>
              </div>
            </ShowcaseCard>
          ))}
        </div>
      )}

      {/* ------------------------- detail panel ------------------------ */}
      {active && (
        <DetailPanel
          open={activeId !== null}
          onOpenChange={(o) => !o && setActiveId(null)}
          eyebrow={
            <>
              <Pill active>{active.category}</Pill>
              <DifficultyDot level={active.difficulty} />
              <Pill tone="muted">{active.language}</Pill>
            </>
          }
          title={active.title}
          tabs={[
            {
              value: "overview",
              label: "Overview",
              content: (
                <div className="space-y-6">
                  <Field label="The problem">
                    <Prose>{active.description}</Prose>
                  </Field>

                  <div className="grid grid-cols-2 gap-3">
                    <MetricTile
                      label="Time"
                      value={active.timeComplexity}
                      hint={complexityHint(active.timeComplexity)}
                    />
                    <MetricTile
                      label="Space"
                      value={active.spaceComplexity}
                      hint={complexityHint(active.spaceComplexity)}
                    />
                  </div>

                  <Field label="How I solved it">
                    <ol className="space-y-2.5">
                      {active.approach.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[10px] font-semibold tabular-nums text-[#d4af37]">
                            {i + 1}
                          </span>
                          <span className="text-[13px] leading-relaxed text-gray-300 sm:text-sm">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </Field>
                </div>
              ),
            },
            {
              value: "notes",
              label: "Deep dive",
              content: (
                <div className="space-y-6">
                  <Field label="Unique insight">
                    <Prose>{active.uniqueInsight}</Prose>
                  </Field>
                  <Field label="Key learning">
                    <Prose italic>{active.lesson}</Prose>
                  </Field>
                  <Field label="Conclusion">
                    <Prose>{active.conclusion}</Prose>
                  </Field>
                </div>
              ),
            },
            {
              value: "code",
              label: "Code",
              content: <CodeBlock code={active.code} language={active.language} />,
            },
          ]}
        />
      )}
    </section>
  )
}
