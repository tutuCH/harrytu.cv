import { APIGatewayProxyResultV2 } from 'aws-lambda'
import { ApiResponse } from '../types/portfolio'

const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'https://harrytu.cv'
]

function getAllowedOrigin(requestOrigin?: string): string {
  if (requestOrigin && ALLOWED_ORIGINS.includes(requestOrigin)) {
    return requestOrigin
  }
  return ALLOWED_ORIGINS[0] // Default to localhost for development
}

export function successResponse<T>(
  data: T,
  origin?: string,
  statusCode: number = 200
): APIGatewayProxyResultV2 {
  const response: ApiResponse<T> = {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  }

  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': getAllowedOrigin(origin),
      'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Requested-With',
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
    },
    body: JSON.stringify(response),
  }
}

export function errorResponse(
  message: string,
  origin?: string,
  statusCode: number = 500
): APIGatewayProxyResultV2 {
  const response: ApiResponse<never> = {
    success: false,
    error: message,
    timestamp: new Date().toISOString(),
  }

  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': getAllowedOrigin(origin),
      'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Requested-With',
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
    },
    body: JSON.stringify(response),
  }
}
