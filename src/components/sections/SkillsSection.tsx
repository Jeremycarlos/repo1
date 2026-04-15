import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import type { Skill } from '@/data/types'

interface SkillsSectionProps {
  skills: Skill[]
}

const categoryLabel: Record<string, string> = {
  technical: '专业技能',
  tool: '工具 & 平台',
  soft: '软技能',
}

const weightWidth: Record<number, string> = {
  5: 'w-full',
  4: 'w-4/5',
  3: 'w-3/5',
  2: 'w-2/5',
  1: 'w-1/5',
}

const weightTextColor: Record<number, string> = {
  5: 'text-gray-900 font-semibold',
  4: 'text-gray-800 font-medium',
  3: 'text-gray-600',
  2: 'text-gray-500',
  1: 'text-gray-400',
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return (
    <section id="skills" className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionTitle title="技能" />
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-10">
          {(['technical', 'tool', 'soft'] as const).map((cat) => {
            if (!grouped[cat]) return null
            return (
              <AnimatedSection key={cat} delay={0.1}>
                <h3 className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-6">
                  {categoryLabel[cat]}
                </h3>
                <div className="space-y-4">
                  {grouped[cat]
                    .sort((a, b) => b.weight - a.weight)
                    .map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className={`text-sm ${weightTextColor[skill.weight]}`}>
                            {skill.name}
                          </span>
                        </div>
                        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gray-900 rounded-full transition-all duration-700 ${weightWidth[skill.weight]}`}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
