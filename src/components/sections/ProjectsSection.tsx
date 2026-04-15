import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import type { Project } from '@/data/types'

interface ProjectsSectionProps {
  projects: Project[]
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const ordered = [...featured, ...rest]

  return (
    <section id="projects" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionTitle title="项目经历" />
        </AnimatedSection>
        <div className="space-y-6">
          {ordered.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.1}>
              <Card hover className="group">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                      {project.title}
                      {project.featured && (
                        <span className="ml-2 text-xs font-medium bg-gray-900 text-white px-2 py-0.5 rounded-full">
                          精选
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{project.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-gray-900 transition-colors border border-gray-200 px-2 py-1 rounded-md"
                      >
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-gray-900 transition-colors border border-gray-200 px-2 py-1 rounded-md"
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
