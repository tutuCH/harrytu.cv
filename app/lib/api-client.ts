import {
  Profile,
  Experience,
  TechStackCategory,
  Certification,
  Project,
  ApiResponse,
} from '@/app/lib/types'

// Require API URL to be explicitly configured via environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_URL environment variable is required. Create .env.local with your API Gateway endpoint.')
}

class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function fetchApi<T>(endpoint: string): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: {
        revalidate: 3600, // 1 hour
      },
    })

    if (!response.ok) {
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status
      )
    }

    const json: ApiResponse<T> = await response.json()

    if (!json.success || !json.data) {
      throw new ApiError(json.error || 'API returned unsuccessful response')
    }

    return json.data
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }

    throw new ApiError(
      error instanceof Error ? error.message : 'Unknown error occurred'
    )
  }
}

export async function getProfile(): Promise<Profile> {
  return fetchApi<Profile>('/api/profile')
}

export async function getExperience(): Promise<Experience[]> {
  return fetchApi<Experience[]>('/api/experience')
}

export async function getTechStack(): Promise<TechStackCategory[]> {
  return fetchApi<TechStackCategory[]>('/api/techstack')
}

export async function getCertifications(): Promise<Certification[]> {
  return fetchApi<Certification[]>('/api/certifications')
}

export async function getProjects(): Promise<Project[]> {
  return fetchApi<Project[]>('/api/projects')
}
