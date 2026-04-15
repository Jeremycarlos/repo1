import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import type { SharedData } from '@/data/types'

interface ContactSectionProps {
  shared: SharedData
}

export default function ContactSection({ shared }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl font-bold tracking-tight mb-2">联系我</h2>
          <div className="w-12 h-1 bg-white rounded-full mb-10" />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <p className="text-lg text-gray-400 mb-10 max-w-xl">
            欢迎通过以下方式联系我，期待与你的沟通和合作。
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap gap-6">
            <a
              href={`mailto:${shared.email}`}
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white transition-colors">
                @
              </span>
              {shared.email}
            </a>
            <a
              href={shared.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white transition-colors">
                GH
              </span>
              GitHub
            </a>
            {shared.linkedin && (
              <a
                href={shared.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white transition-colors">
                  in
                </span>
                LinkedIn
              </a>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
