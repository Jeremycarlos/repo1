import type { Metadata } from 'next'
import { pmData } from '@/data/pm'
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
  title: pmData.meta.title,
  description: pmData.meta.description,
}

export default function PMPage() {
  return (
    <>
      <HeroSection hero={pmData.hero} shared={shared} />
      <AboutSection about={pmData.about} />
      <SkillsSection skills={pmData.skills} />
      <ProjectsSection projects={pmData.projects} />
      <ExperienceSection experiences={pmData.experiences} education={shared.education} />
      <ContactSection shared={shared} />
      <Footer />
      <VersionSwitcher />
    </>
  )
}
