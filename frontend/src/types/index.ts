export interface Project {
  id: number
  title: string
  description: string
  problem?: string
  solution?: string
  results: string[]
  technologies: string[]
  category?: string
  image_url?: string
  github_url?: string
  demo_url?: string
  is_featured: boolean
  status: string
  duration?: string
  role?: string
  created_at: string
  updated_at: string
}

export interface ProjectFormData {
  title: string
  description: string
  problem?: string
  solution?: string
  results: string[]
  technologies: string[]
  category?: string
  image_url?: string
  github_url?: string
  demo_url?: string
  is_featured: boolean
  status: string
  duration?: string
  role?: string
}

export interface WorkExperience {
  company: string
  role: string
  period: string
  team: string
  technologies: string[]
  achievements: string[]
}

export interface Education {
  school: string
  degree: string
  period: string
  gpa: string
}

export interface About {
  name: string
  title: string
  summary: string
  contact: { email: string; phone: string; github: string; blog: string }
  work_experiences: WorkExperience[]
  education: Education[]
  skills: Record<string, string[]>
  certifications: { name: string; date: string }[]
  awards: { name: string; date: string }[]
  training: { name: string; provider: string; date: string }[]
}
