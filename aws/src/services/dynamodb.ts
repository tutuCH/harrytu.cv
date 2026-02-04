import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import {
  DynamoDBDocumentClient,
  GetCommand,
  QueryCommand,
  PutCommand,
  BatchWriteCommand,
} from '@aws-sdk/lib-dynamodb'
import { EntityType, DynamoDBItem } from '../types/portfolio'

export class DynamoDBService {
  private docClient: DynamoDBDocumentClient
  private tableName: string

  constructor() {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1',
      ...(process.env.DYNAMODB_ENDPOINT && {
        endpoint: process.env.DYNAMODB_ENDPOINT,
      }),
    })

    this.docClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: {
        removeUndefinedValues: true,
        convertClassInstanceToMap: true,
      },
      unmarshallOptions: {
        wrapNumbers: false,
      },
    })

    this.tableName = process.env.DYNAMODB_TABLE || 'portfolio-data'
  }

  async getItem<T = any>(
    entityType: EntityType,
    itemId: string
  ): Promise<DynamoDBItem<T> | null> {
    try {
      const response = await this.docClient.send(
        new GetCommand({
          TableName: this.tableName,
          Key: {
            entityType,
            itemId,
          },
        })
      )

      return (response.Item as DynamoDBItem<T>) || null
    } catch (error) {
      console.error(`Error getting item ${entityType}:${itemId}:`, error)
      throw error
    }
  }

  async queryByEntityType<T = any>(
    entityType: EntityType
  ): Promise<DynamoDBItem<T>[]> {
    try {
      const response = await this.docClient.send(
        new QueryCommand({
          TableName: this.tableName,
          KeyConditionExpression: 'entityType = :entityType',
          ExpressionAttributeValues: {
            ':entityType': entityType,
          },
        })
      )

      return (response.Items as DynamoDBItem<T>[]) || []
    } catch (error) {
      console.error(`Error querying entity type ${entityType}:`, error)
      throw error
    }
  }

  async putItem<T = any>(item: DynamoDBItem<T>): Promise<void> {
    try {
      await this.docClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: item,
        })
      )
    } catch (error) {
      console.error('Error putting item:', error)
      throw error
    }
  }

  async batchWriteItems<T = any>(items: DynamoDBItem<T>[]): Promise<void> {
    if (items.length === 0) {
      return
    }

    try {
      const batches = this.chunkArray(items, 25)

      for (const batch of batches) {
        await this.docClient.send(
          new BatchWriteCommand({
            RequestItems: {
              [this.tableName]: batch.map(item => ({
                PutRequest: {
                  Item: item,
                },
              })),
            },
          })
        )
      }

      console.log(`Successfully wrote ${items.length} items to DynamoDB`)
    } catch (error) {
      console.error('Error batch writing items:', error)
      throw error
    }
  }

  sortByOrder<T extends { data: { order?: number } }>(
    items: T[]
  ): T[] {
    return [...items].sort((a, b) => {
      const orderA = a.data.order ?? Number.MAX_SAFE_INTEGER
      const orderB = b.data.order ?? Number.MAX_SAFE_INTEGER
      return orderA - orderB
    })
  }

  private chunkArray<T>(array: T[], size: number): T[][] {
    const chunks: T[][] = []
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size))
    }
    return chunks
  }
}
