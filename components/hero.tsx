"use client"

import { formatDuration, totalExperienceMonths } from "@/lib/experienceData"
import { leetcodeProblems } from "@/lib/leetcodeData"
import { projectsData } from "@/lib/projectsData"
import { useNow } from "@/hooks/use-now"

export default function Hero() {
  const now = useNow()

  const stats = [
    { value: formatDuration(totalExperienceMonths(now)), label: "Experience" },
    { value: String(projectsData.length), label: "Projects" },
    { value: String(leetcodeProblems.length), label: "LeetCode solved" },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-20 sm:px-6 sm:pb-14 sm:pt-28 md:pt-32 lg:px-8">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        {/* ---------------------------- left ---------------------------- */}
        <div className="space-y-6 sm:space-y-8">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/8 px-3 py-1 text-[11px] font-medium text-[#d4af37] sm:text-xs">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#d4af37] motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-[#d4af37]" />
              </span>
              Open to backend engineering roles
            </p>

            <h1 className="mb-3 text-4xl font-bold leading-tight text-white sm:mb-4 sm:text-5xl md:text-6xl">
              <span className="text-[#d4af37]"> Ravi Azzura Putra</span> 
            </h1>

            <p className="text-lg font-light text-stone-200 sm:text-2xl">Backend Engineer | Go (Golang) Specialist | Scalable Architecture & System Integration</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Go", "Clean Architecture", "PostgreSQL", "Docker", "Secure APIs"].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#d4af37]/25 bg-[#d4af37]/8 px-2.5 py-1 text-[11px] font-medium leading-none text-[#d4af37]/90 sm:text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-[#d4af37] px-6 py-2.5 text-center text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-[#e8c547] sm:px-8 sm:py-3 sm:text-base"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="rounded-lg border-2 border-[#d4af37] px-6 py-2.5 text-center text-sm font-semibold text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37]/10 sm:px-8 sm:py-3 sm:text-base"
            >
              See Projects
            </a>
          </div>

          {/* --------------------------- stats -------------------------- */}
          <dl className="grid grid-cols-3 gap-4 border-t border-[#d4af37]/20 pt-6 sm:gap-6 sm:pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-xl font-bold tabular-nums text-[#d4af37] sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 text-xs text-gray-400 sm:text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------------------------- right --------------------------- */}
        <div className="relative mt-8 md:mt-0">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-[#d4af37]/30 bg-linear-to-br from-[#d4af37]/20 to-[#d4af37]/5">
            <img
              src="/assets/diri-sendiri.jpg"
              alt="Ravi Azzura Putra"
              className="size-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent"
            />
          </div>

          <div className="absolute -bottom-3 -right-3 rounded-lg bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black shadow-lg shadow-black/40 sm:-bottom-4 sm:-right-4 sm:px-6 sm:py-3 sm:text-base">
            Available Now
          </div>
        </div>
      </div>
    </section>
  )
}
