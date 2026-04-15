'use client'

import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { ResumeData } from '@/data/types'
import type { SharedData } from '@/data/types'

interface HeroSectionProps {
  hero: ResumeData['hero']
  shared: SharedData
}

export default function HeroSection({ hero, shared }: HeroSectionProps) {
  return (
    <section className="min-h-screen flex items-center bg-white px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl w-full">
        <AnimatedSection delay={0}>
          <p className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-4">
            {shared.location}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 tracking-tight leading-none mb-4">
            {shared.name}
          </h1>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="text-2xl md:text-3xl font-light text-gray-500 mb-6">
            {hero.role}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.3}>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed mb-10">
            {hero.tagline}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.4}>
          <div className="flex flex-wrap gap-4">
            <Link
              href={hero.ctaPrimary.href}
              className="inline-flex items-center px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-700 transition-colors duration-200"
            >
              {hero.ctaPrimary.label}
            </Link>
            <Link
              href={hero.ctaSecondary.href}
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-full hover:bg-gray-50 transition-colors duration-200"
            >
              {hero.ctaSecondary.label}
            </Link>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.5}>
          <div className="flex items-center gap-6 mt-12">
            <a
              href={`mailto:${shared.email}`}
              className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-200"
            >
              {shared.email}
            </a>
            <a
              href={shared.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-200"
            >
              GitHub
            </a>
            {shared.linkedin && (
              <a
                href={shared.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-200"
              >
                LinkedIn
              </a>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
