"use client"

import { useMemo, useState } from "react"
import { ExternalLink, Lock } from "lucide-react"
import { projectsData } from "@/lib/projectsData"
import {
  DetailPanel,
  EmptyState,
  Field,
  FilterPill,
  Pill,
  Prose,
  SectionHeading,
  ShowcaseCard,
} from "@/components/ui/showcase"

type Project = (typeof projectsData)[number]

/** Titles stored in ALL CAPS read as shouting — render them in title case instead. */
function softenTitle(title: string): string {
  const letters = title.replace(/[^A-Za-z]/g, "")
  if (letters.length < 12) return title
  const upper = (title.match(/[A-Z]/g) ?? []).length
  if (upper / letters.length < 0.8) return title
  return title
    .toLowerCase()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase())
    .replace(/\b(A|An|And|As|At|By|For|In|Of|On|Or|The|To|With|Utilizing)\b/g, (w, _m, i: number) =>
      i === 0 ? w : w.toLowerCase(),
    )
}

function hasRepo(project: Project): boolean {
  return Boolean(project.repository) && project.repository !== "-"
}

export default function Projects() {
  const [activeId, setActiveId] = useState<number | null>(null)
  const [category, setCategory] = useState<string>("All")

  const total = projectsData.length

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of projectsData) counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [])

  const visible = useMemo(
    () => (category === "All" ? projectsData : projectsData.filter((p) => p.category === category)),
    [category],
  )

  const active: Project | undefined = projectsData.find((p) => p.id === activeId)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeading
        lead="My"
        accent="Projects"
        description="Systems I have designed and built, from internships to capstone work. Open any card to see the problem it solved, what I built, and the outcome."
      />

      {/* --------------------------- controls -------------------------- */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <FilterPill label="All" count={total} active={category === "All"} onClick={() => setCategory("All")} />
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
        <p className="text-xs tabular-nums text-gray-500">
          Showing {visible.length} of {total}
        </p>
      </div>

      {/* ----------------------------- grid --------------------------- */}
      {visible.length === 0 ? (
        <EmptyState>Nothing in this category yet.</EmptyState>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ShowcaseCard
              key={p.id}
              ariaLabel={`Open details for ${softenTitle(p.title)}`}
              onOpen={() => setActiveId(p.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <Pill>{p.category}</Pill>
                {hasRepo(p) ? (
                  <span className="shrink-0 text-gray-600" title="Public repository">
                    <ExternalLink size={13} />
                  </span>
                ) : (
                  <span className="shrink-0 text-gray-600" title="Private repository">
                    <Lock size={13} />
                  </span>
                )}
              </div>

              <div>
                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white sm:text-[15px]">
                  {softenTitle(p.title)}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-gray-500">{p.associated}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {p.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[#d4af37]/20 bg-[#d4af37]/8 px-1.5 py-0.5 text-[10px] font-medium leading-none text-[#d4af37]/90"
                  >
                    {t}
                  </span>
                ))}
                {p.tech.length > 3 && (
                  <span className="px-1 py-0.5 text-[10px] leading-none text-gray-500">
                    +{p.tech.length - 3}
                  </span>
                )}
              </div>

              <div className="mt-auto flex items-center gap-2 border-t border-[#d4af37]/12 pt-3 text-[11px] text-gray-500">
                <span>{p.date}</span>
                <span className="ml-auto text-[#d4af37]/0 transition-colors duration-300 group-hover:text-[#d4af37]/80">
                  Details →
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
              {active.role && <Pill tone="muted">{active.role}</Pill>}
            </>
          }
          title={softenTitle(active.title)}
          meta={
            <>
              <span className="text-xs text-gray-400">{active.associated}</span>
              <span aria-hidden className="text-gray-700">
                ·
              </span>
              <span className="font-mono text-xs text-gray-500">{active.date}</span>
              {hasRepo(active) && (
                <a
                  href={active.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#d4af37]/30 bg-[#d4af37]/10 px-2.5 py-1 text-[11px] font-medium text-[#f3d982] transition-colors duration-300 hover:border-[#d4af37]/60 hover:bg-[#d4af37]/20"
                >
                  <ExternalLink size={12} /> View on GitHub
                </a>
              )}
            </>
          }
          tabs={[
            {
              value: "overview",
              label: "Overview",
              content: (
                <div className="space-y-6">
                  <Field label="Context">
                    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                      {[
                        ["Project type", active.projectType],
                        ["Organization", active.associated],
                        ["My role", active.role],
                        ["Timeline", active.date],
                      ]
                        .filter(([, v]) => Boolean(v))
                        .map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                              {k}
                            </dt>
                            <dd className="mt-0.5 text-[13px] leading-snug text-gray-300">{v}</dd>
                          </div>
                        ))}
                    </dl>
                  </Field>

                  <Field label="The challenge">
                    <Prose>{active.problem}</Prose>
                  </Field>

                  <Field label="What I built">
                    <Prose>{active.solution}</Prose>
                  </Field>

                  {active.results && (
                    <Field label="Outcome & impact">
                      <div className="rounded-lg border border-[#d4af37]/25 bg-[#d4af37]/8 p-4">
                        <Prose>{active.results}</Prose>
                      </div>
                    </Field>
                  )}
                </div>
              ),
            },
            {
              value: "stack",
              label: "Tech & repository",
              content: (
                <div className="space-y-6">
                  <Field label="Tech stack">
                    <div className="flex flex-wrap gap-2">
                      {active.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1.5 text-xs font-medium leading-none text-[#f3d982] transition-colors duration-300 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/20 sm:text-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Field>

                  <Field label="Repository">
                    {hasRepo(active) ? (
                      <a
                        href={active.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 px-3.5 py-2.5 text-xs font-medium text-[#f3d982] transition-colors duration-300 hover:border-[#d4af37]/60 hover:bg-[#d4af37]/20 sm:text-sm"
                      >
                        <ExternalLink size={14} className="shrink-0" />
                        <span className="truncate">View source on GitHub</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-gray-400 sm:text-sm">
                        <Lock size={14} className="shrink-0" />
                        Private repository — not publicly available
                      </div>
                    )}
                  </Field>
                </div>
              ),
            },
          ]}
        />
      )}
    </section>
  )
}
