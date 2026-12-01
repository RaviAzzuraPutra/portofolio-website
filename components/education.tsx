import { GraduationCap } from "lucide-react"
import {
  SectionHeading,
  SurfaceCard,
  Timeline,
  TimelineNode,
} from "@/components/ui/showcase"

const items = [
  {
    year: "Sep 2021 — Nov 2025",
    title: "Bachelor of Computer Science",
    institution: "Universitas Komputer Indonesia",
  },
  {
    year: "Jul 2018 — Jun 2021",
    title: "Mathematics and Natural Sciences",
    institution: "Pasundan 1 Senior High School",
  },
]

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeading accent="Education" />

      <Timeline>
        {items.map((item, idx) => (
          <TimelineNode key={item.title} active={idx === 0}>
            <SurfaceCard>
              <span className="font-mono text-xs text-[#d4af37] sm:text-sm">{item.year}</span>
              <h3 className="mt-2 text-base font-bold leading-snug text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gray-400 sm:text-sm">
                <GraduationCap size={13} className="shrink-0 text-[#d4af37]/70" />
                {item.institution}
              </p>
            </SurfaceCard>
          </TimelineNode>
        ))}
      </Timeline>
    </section>
  )
}
