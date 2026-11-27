export type Metric = {
  value: string
  label: string
}

export type Experience = {
  role: string
  company: string
  period: string
  summary: string
  responsibilities: string[]
  featured?: boolean
}

export type ProjectStatus =
  'Funcional parcial' | 'Laboratorio' | 'En desarrollo' | 'Proyecto académico'

export type Project = {
  name: string
  description: string
  status: ProjectStatus
  category: string
  url?: string
  technologies: string[]
}

export type Competency = {
  index: string
  title: string
  items: string[]
}

export type Education = {
  institution: string
  program: string
  period: string
  status: string
}

export type Credential = {
  name: string
  issuer: string
  year: string
  kind: string
}

export type FieldContext = {
  title: string
  period: string
  description: string
}

export type FieldImage = {
  src: string
  alt: string
  caption: string
  variant: 'portrait' | 'landscape'
}

export type Profile = {
  name: string
  title: string
  location: string
  availability: string
  summary: string
  specialties: string[]
  metrics: Metric[]
  fieldContexts: FieldContext[]
  fieldImages: FieldImage[]
  experience: Experience[]
  competencies: Competency[]
  projects: Project[]
  education: Education[]
  credentials: Credential[]
  contact: {
    email: string
    phone: string
    phoneDisplay: string
  }
  links: {
    github: string
    linkedin: string
  }
}
