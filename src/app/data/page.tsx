import type { Metadata } from 'next'
import { dataAnalystData } from '@/data/data-analyst'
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
  title: dataAnalystData.meta.title,
  description: dataAnalystData.meta.description,
}

export default function DataPage() {
  return (
    <>
      <HeroSection hero={dataAnalystData.hero} shared={shared} />
      <AboutSection about={dataAnalystData.about} />
      <SkillsSection skills={dataAnalystData.skills} />
      <ProjectsSection projects={dataAnalystData.projects} />
      <ExperienceSection experiences={dataAnalystData.experiences} education={shared.education} />
      <ContactSection shared={shared} />
      <Footer />
      <VersionSwitcher />
    </>
  )
}
