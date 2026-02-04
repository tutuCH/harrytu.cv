#!/usr/bin/env ts-node

import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, BatchWriteCommand } from '@aws-sdk/lib-dynamodb'
import * as fs from 'fs'
import * as path from 'path'

interface PortfolioDataFile {
  profile: any
  experiences: any[]
  techStack: any[]
  certifications: any[]
  projects: any[]
}

const REGION = process.env.AWS_REGION || 'us-east-1'
const TABLE_NAME = process.env.DYNAMODB_TABLE || 'portfolio-data'
const ENDPOINT = process.env.DYNAMODB_ENDPOINT

async function seedData() {
  console.log('Starting data seeding...')
  console.log(`Region: ${REGION}`)
  console.log(`Table: ${TABLE_NAME}`)
  if (ENDPOINT) {
    console.log(`Endpoint: ${ENDPOINT}`)
  }

  // Initialize DynamoDB client
  const client = new DynamoDBClient({
    region: REGION,
    ...(ENDPOINT && { endpoint: ENDPOINT }),
  })

  const docClient = DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
  })

  // Load portfolio data
  const dataPath = path.join(__dirname, '../data/portfolio-data.json')
  console.log(`Loading data from: ${dataPath}`)

  if (!fs.existsSync(dataPath)) {
    throw new Error(`Data file not found: ${dataPath}`)
  }

  const rawData = fs.readFileSync(dataPath, 'utf-8')
  const portfolioData: PortfolioDataFile = JSON.parse(rawData)

  // Prepare all items for batch write
  const allItems = [
    portfolioData.profile,
    ...portfolioData.experiences,
    ...portfolioData.techStack,
    ...portfolioData.certifications,
    ...portfolioData.projects,
  ]

  // Add timestamps if not present
  const timestamp = new Date().toISOString()
  allItems.forEach(item => {
    if (!item.createdAt) {
      item.createdAt = timestamp
    }
    if (!item.updatedAt) {
      item.updatedAt = timestamp
    }
  })

  console.log(`Total items to seed: ${allItems.length}`)

  // Batch write in chunks of 25 (DynamoDB limit)
  const chunkSize = 25
  const chunks: any[][] = []
  for (let i = 0; i < allItems.length; i += chunkSize) {
    chunks.push(allItems.slice(i, i + chunkSize))
  }

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]
    console.log(`Writing batch ${i + 1}/${chunks.length} (${chunk.length} items)...`)

    try {
      await docClient.send(
        new BatchWriteCommand({
          RequestItems: {
            [TABLE_NAME]: chunk.map(item => ({
              PutRequest: {
                Item: item,
              },
            })),
          },
        })
      )

      console.log(`✓ Batch ${i + 1} completed`)
    } catch (error) {
      console.error(`✗ Error writing batch ${i + 1}:`, error)
      throw error
    }
  }

  console.log('\n✅ Data seeding completed successfully!')
  console.log(`Total items written: ${allItems.length}`)
  console.log('\nSeeded items:')
  console.log(`  - 1 profile`)
  console.log(`  - ${portfolioData.experiences.length} experiences`)
  console.log(`  - ${portfolioData.techStack.length} tech stack categories`)
  console.log(`  - ${portfolioData.certifications.length} certifications`)
  console.log(`  - ${portfolioData.projects.length} projects`)
}

// Run the seeding script
seedData()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Seeding failed:', error)
    process.exit(1)
  })
