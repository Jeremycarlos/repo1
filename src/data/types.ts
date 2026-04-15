export type RoleVariant = 'pm' | 'data' | 'algo'

export interface Skill {
  name: string
  category: 'technical' | 'tool' | 'soft'
  weight: 1 | 2 | 3 | 4 | 5
  featured?: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  highlights: string[]
  techTags: string[]
  imageUrl?: string
  liveUrl?: string
  repoUrl?: string
  featured: boolean
}

export interface Experience {
  company: string
  role: string
  period: string
  location?: string
  bullets: string[]
  tags?: string[]
}

export interface Education {
  school: string
  degree: string
  major: string
  period: string
  gpa?: string
  honors?: string[]
}

export interface SharedData {
  name: string
  nameEn: string
  avatarUrl: string
  email: string
  github: string
  linkedin?: string
  location: string
  education: Education[]
}

export interface ResumeData {
  variant: RoleVariant
  meta: {
    title: string
    description: string
  }
  hero: {
    role: string
    tagline: string
    ctaPrimary: { label: string; href: string }
    ctaSecondary: { label: string; href: string }
  }
  about: {
    summary: string
    keywords: string[]
  }
  skills: Skill[]
  projects: Project[]
  experiences: Experience[]
}
