// Shared types for portfolio data

export interface Profile {
  name: string
  title: string
  bio: string[]
  email: string
  github: string
  linkedin: string
  location: string
  availability: string
}

export interface Experience {
  company: string
  location: string
  role: string
  period: string
  startDate: string
  bullets: string[]
  order: number
}

export interface TechStackCategory {
  category: string
  technologies: string[]
  order: number
}

export interface Certification {
  name: string
  issuer: string
  date: string
  description?: string
  credentialId?: string
  credentialUrl?: string
  order: number
}

export interface Project {
  name: string
  description: string
  longDescription?: string[]
  technologies: string[]
  highlights?: string[]
  impact?: string
  github?: string
  demo?: string
  featured: boolean
  order?: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}
