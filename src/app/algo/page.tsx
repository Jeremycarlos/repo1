import type { Metadata } from 'next'
import { algoData } from '@/data/algo'
import { shared } from '@/data/shared'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import ContactSection from '@/components/sections/ContactSection'
import VersionSwitcher from '@/components/ui/VersionSwitcher'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: algoData.meta.title,
  description: algoData.meta.description,
}

export default function AlgoPage() {
  return (
    <>
      <HeroSection hero={algoData.hero} shared={shared} />
      <AboutSection about={algoData.about} />
      <SkillsSection skills={algoData.skills} />
      <ProjectsSection projects={algoData.projects} />
      <ExperienceSection experiences={algoData.experiences} education={shared.education} />
      <ContactSection shared={shared} />
      <Footer />
      <VersionSwitcher />
    </>
  )
}
