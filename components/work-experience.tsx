"use client"

import { Briefcase, MapPin } from "lucide-react"
import {
  experienceRoles,
  formatDuration,
  formatMonth,
  monthsInRole,
} from "@/lib/experienceData"
import { useNow } from "@/hooks/use-now"
import {
  Field,
  NumberedList,
  Pill,
  SectionHeading,
  SurfaceCard,
  TechChips,
  Timeline,
  TimelineNode,
} from "@/components/ui/showcase"

export default function WorkExperience() {
  const now = useNow()

  return (
    <section id="work-experience" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeading
        lead="Work"
        accent="Experience"
        description=""
      />

      <Timeline>
        {experienceRoles.map((role) => {
          const isCurrent = role.end === null
          const period = `${formatMonth(role.start)} — ${isCurrent ? "Present" : formatMonth(role.end!)}`

          return (
            <TimelineNode key={role.id} active={isCurrent}>
              <SurfaceCard>
                {/* ---- period + status ---- */}
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-mono text-xs text-[#d4af37] sm:text-sm">{period}</span>
                  <span aria-hidden className="text-gray-700">
                    ·
                  </span>
                  <span className="text-xs text-gray-500 sm:text-sm">
                    {formatDuration(monthsInRole(role, now))}
                  </span>
                  {isCurrent && (
                    <Pill active className="ml-auto">
                      Present
                    </Pill>
                  )}
                </div>

                {/* ---- role identity ---- */}
                <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
                  {role.title}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#f3d982]">
                    <Briefcase size={13} className="shrink-0 text-[#d4af37]/70" />
                    {role.company}
                  </span>
                  <span aria-hidden className="text-gray-700">
                    ·
                  </span>
                  <span className="text-gray-400">{role.employmentType}</span>
                </div>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gray-500">
                  <MapPin size={12} className="shrink-0" />
                  {role.location} · {role.workMode}
                </p>

                {/* ---- what I did ---- */}
                <div className="mt-5 border-t border-[#d4af37]/15 pt-5">
                  <Field label="What I did">
                    <NumberedList items={role.highlights} />
                  </Field>
                </div>

                {/* ---- stack ---- */}
                <div className="mt-5 border-t border-[#d4af37]/15 pt-5">
                  <Field label="Tech stack">
                    <TechChips items={role.tech} />
                  </Field>
                </div>
              </SurfaceCard>
            </TimelineNode>
          )
        })}
      </Timeline>
    </section>
  )
}
