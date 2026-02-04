// Portfolio Data Types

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
  github?: string
  demo?: string
  featured: boolean
  order?: number
}

// DynamoDB Item Types

export type EntityType = 'PROFILE' | 'EXPERIENCE' | 'TECHSTACK' | 'CERTIFICATION' | 'PROJECT'

export interface DynamoDBItem<T = any> {
  entityType: EntityType
  itemId: string
  data: T
  createdAt: string
  updatedAt: string
}

export interface ProfileItem extends DynamoDBItem<Profile> {
  entityType: 'PROFILE'
}

export interface ExperienceItem extends DynamoDBItem<Experience> {
  entityType: 'EXPERIENCE'
}

export interface TechStackItem extends DynamoDBItem<TechStackCategory> {
  entityType: 'TECHSTACK'
}

export interface CertificationItem extends DynamoDBItem<Certification> {
  entityType: 'CERTIFICATION'
}

export interface ProjectItem extends DynamoDBItem<Project> {
  entityType: 'PROJECT'
}

// API Response Types

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}

export interface ApiError {
  success: false
  error: string
  timestamp: string
}

export interface ApiSuccess<T> {
  success: true
  data: T
  timestamp: string
}

// Helper type for query results
export type PortfolioData = Profile | Experience | TechStackCategory | Certification | Project
