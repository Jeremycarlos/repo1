import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import type { Experience, Education } from '@/data/types'

interface ExperienceSectionProps {
  experiences: Experience[]
  education: Education[]
}

export default function ExperienceSection({ experiences, education }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionTitle title="工作经历" />
        </AnimatedSection>
        <div className="space-y-10 mb-20">
          {experiences.map((exp, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-gray-900 mt-1.5 shrink-0" />
                  {i < experiences.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 mt-2" />
                  )}
                </div>
                <div className="pb-2">
                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <h3 className="text-base font-semibold text-gray-900">{exp.role}</h3>
                    <span className="text-sm text-gray-500">@ {exp.company}</span>
                    {exp.location && (
                      <span className="text-sm text-gray-400">{exp.location}</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{exp.period}</p>
                  <ul className="space-y-1.5">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  {exp.tags && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <SectionTitle title="教育背景" />
        </AnimatedSection>
        <div className="space-y-8">
          {education.map((edu, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex gap-6">
                <div className="w-3 h-3 rounded-full bg-gray-900 mt-1.5 shrink-0" />
                <div>
                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <h3 className="text-base font-semibold text-gray-900">{edu.school}</h3>
                    <span className="text-sm text-gray-500">
                      {edu.degree} · {edu.major}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{edu.period}</p>
                  {(edu.gpa || edu.honors) && (
                    <div className="flex flex-wrap gap-2">
                      {edu.gpa && (
                        <span className="text-xs text-gray-500">GPA: {edu.gpa}</span>
                      )}
                      {edu.honors?.map((h) => (
                        <span
                          key={h}
                          className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-md"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
