import { ArrowUpRight } from "lucide-react"
import { Pill, SectionHeading } from "@/components/ui/showcase"

type Credential = {
  name: string
  issuer: string
  period: string
  kind: "Training" | "Certification" | "Internship"
  href: string
}

const credentials: Credential[] = [
  {
    name: "Backend Developer Bootcamp",
    issuer: "Gamelab.id (MSIB Batch 6)",
    period: "Feb 2024 — Jun 2024",
    kind: "Training",
    href: "https://drive.google.com/drive/folders/1rlQJ69ivdHFHMa6nr8LjpgRd-YnZ4hIE?usp=drive_link",
  },
  {
    name: "Golang Backend Development",
    issuer: "Sanbercode",
    period: "Dec 2025 — Jan 2026",
    kind: "Training",
    href: "https://drive.google.com/drive/folders/1CNCiGBxTOblMsfmUj0GVxGTzFNpsqmQZ?usp=sharing",
  },
  {
    name: "Junior Web Developer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    period: "Mar 2025",
    kind: "Certification",
    href: "https://drive.google.com/drive/folders/1S8kr2D8oQ5zDHrvTMjAd9UtbqkljkEZ-?usp=drive_link",
  },
  {
    name: "Backend Developer Internship",
    issuer: "Evermos x Rakamin Academy",
    period: "Dec 2025",
    kind: "Internship",
    href: "https://drive.google.com/drive/folders/19z1JBkNuNv51aCdMfYGKaB2ZmUxSTn9t?usp=sharing",
  },
  {
    name: "TOEFL",
    issuer: "Indonesia Computer University · Score 473",
    period: "Nov 2024 — Nov 2026",
    kind: "Certification",
    href: "https://drive.google.com/drive/folders/1qUy0i13FiyhnYlOHYbZ7w31qfVx7aqgK?usp=sharing",
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeading lead="About" accent="Me" />

      <div className="space-y-4 text-justify text-sm leading-relaxed text-gray-300 sm:text-base sm:leading-[1.8]">
        <p>
          As a <span className="font-semibold text-white">Backend Software Engineer</span>{" "}
          specializing in Golang, I focus on architecting secure, scalable, and production-grade
          APIs. My professional experience centers on designing clean architectures and executing
          secure, measurable integrations with external services. I am passionate about building
          robust systems that enforce strict data integrity and support complex, real-world
          operational workflows.
        </p>

        <p>
          While I thrive in professional environments handling secure API orchestration and system
          reliability, my engineering fundamentals are rooted in rigorous, hands-on training. I am
          an alumnus of the MSIB Backend Developer Bootcamp (Gamelab.id) and the Sanbercode Golang
          Bootcamp, and I hold a Junior Web Developer certification from BNSP.
        </p>

        <p>
          For me, software engineering is about more than just writing code; it is about delivering
          solutions that are maintainable, efficient, and secure by design. I am adaptable,
          collaborative by nature, and deeply committed to continuous technical growth in the
          backend ecosystem.
        </p>
      </div>

      {/* ------------------ training & certification ------------------ */}
      <div className="mt-12">
        <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
          Training &amp; <span className="text-[#d4af37]">Certification</span>
        </h3>
        <p className="mb-5 text-xs text-gray-500">
          Every item links to the certificate. {credentials.length} in total.
        </p>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c) => (
            <li key={c.name}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-2 rounded-xl border border-[#d4af37]/20 bg-[#151515] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af37]/55 hover:bg-[#1a1a1a] focus-visible:border-[#d4af37]/70 focus-visible:outline-none"
              >
                <div className="flex items-start justify-between gap-2">
                  <Pill>{c.kind}</Pill>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-gray-600 transition-colors duration-300 group-hover:text-[#d4af37]"
                  />
                </div>

                <h4 className="text-sm font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#f3d982]">
                  {c.name}
                </h4>
                <p className="text-xs leading-relaxed text-gray-400">{c.issuer}</p>
                <p className="mt-auto pt-1 font-mono text-[11px] text-gray-500">{c.period}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
