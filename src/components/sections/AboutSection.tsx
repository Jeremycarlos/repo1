import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import type { ResumeData } from '@/data/types'

interface AboutSectionProps {
  about: ResumeData['about']
}

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl w-full mx-auto">
        <AnimatedSection>
          <SectionTitle title="关于我" />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mb-8">
            {about.summary}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap gap-2">
            {about.keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600"
              >
                {kw}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
