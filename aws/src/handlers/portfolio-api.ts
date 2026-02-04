import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda'
import { DynamoDBService } from '../services/dynamodb'
import { successResponse, errorResponse } from '../services/response'

const dynamoDBService = new DynamoDBService()

export function normalizePath(rawPath: string, stage?: string): string {
  if (!stage) {
    return rawPath
  }

  const prefix = `/${stage}`

  if (rawPath === prefix) {
    return '/'
  }

  if (rawPath.startsWith(`${prefix}/`)) {
    return rawPath.slice(prefix.length)
  }

  return rawPath
}

export const handler = async (
  event: APIGatewayProxyEventV2
): Promise<APIGatewayProxyResultV2> => {
  try {
    const path = normalizePath(event.rawPath, event.requestContext.stage)
    const method = event.requestContext.http.method
    const origin = event.headers?.origin || event.headers?.Origin

    console.log(`[${method}] ${path}`)

    // Only handle GET requests
    if (method !== 'GET') {
      return errorResponse('Method not allowed', origin, 405)
    }

    // Route handling
    switch (path) {
      case '/api/profile':
        return await handleGetProfile(origin)

      case '/api/experience':
        return await handleGetExperience(origin)

      case '/api/techstack':
        return await handleGetTechStack(origin)

      case '/api/certifications':
        return await handleGetCertifications(origin)

      case '/api/projects':
        return await handleGetProjects(origin)

      default:
        return errorResponse('Not found', origin, 404)
    }
  } catch (error) {
    console.error('Handler error:', error)
    const origin = event.headers?.origin || event.headers?.Origin
    return errorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      origin,
      500
    )
  }
}

async function handleGetProfile(origin?: string): Promise<APIGatewayProxyResultV2> {
  try {
    const profile = await dynamoDBService.getItem('PROFILE', 'main')

    if (!profile) {
      return errorResponse('Profile not found', origin, 404)
    }

    return successResponse(profile.data, origin)
  } catch (error) {
    console.error('Error fetching profile:', error)
    throw error
  }
}

async function handleGetExperience(origin?: string): Promise<APIGatewayProxyResultV2> {
  try {
    const experiences = await dynamoDBService.queryByEntityType('EXPERIENCE')
    const sorted = dynamoDBService.sortByOrder(experiences)

    return successResponse(sorted.map(item => item.data), origin)
  } catch (error) {
    console.error('Error fetching experience:', error)
    throw error
  }
}

async function handleGetTechStack(origin?: string): Promise<APIGatewayProxyResultV2> {
  try {
    const techStack = await dynamoDBService.queryByEntityType('TECHSTACK')
    const sorted = dynamoDBService.sortByOrder(techStack)

    return successResponse(sorted.map(item => item.data), origin)
  } catch (error) {
    console.error('Error fetching tech stack:', error)
    throw error
  }
}

async function handleGetCertifications(origin?: string): Promise<APIGatewayProxyResultV2> {
  try {
    const certifications = await dynamoDBService.queryByEntityType('CERTIFICATION')
    const sorted = dynamoDBService.sortByOrder(certifications)

    return successResponse(sorted.map(item => item.data), origin)
  } catch (error) {
    console.error('Error fetching certifications:', error)
    throw error
  }
}

async function handleGetProjects(origin?: string): Promise<APIGatewayProxyResultV2> {
  try {
    const projects = await dynamoDBService.queryByEntityType('PROJECT')
    const sorted = dynamoDBService.sortByOrder(projects)

    return successResponse(sorted.map(item => item.data), origin)
  } catch (error) {
    console.error('Error fetching projects:', error)
    throw error
  }
}
