# Portfolio API - AWS Serverless Backend

Serverless API backend for Harry Tu's portfolio using AWS Lambda, DynamoDB, and API Gateway.

## Architecture

```
Next.js (ISR) → API Gateway HTTP → Lambda → DynamoDB
```

- **DynamoDB**: Single table with composite keys (entityType, itemId)
- **Lambda**: Single function with route handlers (Node.js 20, ARM64)
- **API Gateway**: HTTP API (70% cheaper than REST)
- **Cost**: ~$1.25/month
- **Region**: us-east-1

## Prerequisites

- Node.js 20+
- AWS CLI configured (`aws configure`)
- AWS SAM CLI (`brew install aws-sam-cli`)
- Docker (for local DynamoDB - optional)

## Quick Start

### 1. Install Dependencies

```bash
cd aws
npm install
```

### 2. Deploy to AWS

```bash
./scripts/deploy.sh
```

The script will:
- Build the Lambda function
- Deploy infrastructure to AWS
- Seed DynamoDB with portfolio data
- Test the API endpoint
- Print the API endpoint URL

### 3. Update Next.js

Add the API endpoint to your Next.js environment:

```bash
# .env.local or in your hosting platform (Vercel, Netlify, etc.)
NEXT_PUBLIC_API_URL=https://xxx.execute-api.us-east-1.amazonaws.com
```

### 4. Redeploy Next.js

Redeploy your Next.js application to your hosting platform.

## Local Development

### Option 1: Use Next.js API Routes (Recommended)

The Next.js application includes API routes that serve data from `aws/data/portfolio-data.json`. No additional setup needed.

```bash
# In project root
npm run dev
```

### Option 2: Test Lambda Locally with SAM

#### Start DynamoDB Local

```bash
docker run -d -p 8000:8000 --name dynamodb-local amazon/dynamodb-local
```

#### Create Local Table

```bash
aws dynamodb create-table \
  --table-name portfolio-data \
  --attribute-definitions \
    AttributeName=entityType,AttributeType=S \
    AttributeName=itemId,AttributeType=S \
  --key-schema \
    AttributeName=entityType,KeyType=HASH \
    AttributeName=itemId,KeyType=RANGE \
  --billing-mode PAY_PER_REQUEST \
  --endpoint-url http://localhost:8000
```

#### Seed Local Data

```bash
cd aws
DYNAMODB_ENDPOINT=http://localhost:8000 npm run seed
```

#### Start SAM Local API

Create `aws/env.json`:

```json
{
  "PortfolioApiFunction": {
    "DYNAMODB_ENDPOINT": "http://host.docker.internal:8000",
    "DYNAMODB_TABLE": "portfolio-data"
  }
}
```

```bash
sam build
sam local start-api --port 4000 --env-vars env.json
```

#### Start Next.js with Local Lambda

```bash
# In project root
NEXT_PUBLIC_API_URL=http://localhost:4000 npm run dev
```

## Project Structure

```
aws/
├── template.yaml              # SAM infrastructure definition
├── src/
│   ├── handlers/
│   │   └── portfolio-api.ts   # Lambda handler
│   ├── services/
│   │   ├── dynamodb.ts        # DynamoDB client
│   │   └── response.ts        # Response utilities
│   └── types/
│       └── portfolio.ts       # TypeScript types
├── scripts/
│   ├── seed-data.ts           # Data seeding script
│   └── deploy.sh              # Deployment script
├── data/
│   └── portfolio-data.json    # Portfolio data
├── package.json
└── tsconfig.json
```

## API Endpoints

All endpoints return JSON with the following format:

```typescript
{
  success: boolean
  data?: T
  error?: string
  timestamp: string
}
```

### GET /api/profile

Returns profile information (name, title, bio, contact, etc.)

### GET /api/experience

Returns array of work experiences sorted by date (newest first)

### GET /api/techstack

Returns array of tech stack categories sorted by order

### GET /api/certifications

Returns array of certifications sorted by order

### GET /api/projects

Returns array of projects sorted by order

## Updating Portfolio Data

### 1. Edit Data

Update `aws/data/portfolio-data.json` with your changes.

### 2. Reseed DynamoDB

```bash
cd aws
AWS_REGION=us-east-1 npm run seed
```

### 3. Verify Changes

```bash
curl https://your-api-endpoint.execute-api.us-east-1.amazonaws.com/api/profile
```

## DynamoDB Schema

**Table Name**: `portfolio-data`

**Keys**:
- Partition Key (PK): `entityType` (String)
- Sort Key (SK): `itemId` (String)

**Entity Types**:
- `PROFILE` - Profile information
- `EXPERIENCE` - Work experience entries
- `TECHSTACK` - Technology stack categories
- `CERTIFICATION` - Professional certifications
- `PROJECT` - Project entries

**Example Item**:

```json
{
  "entityType": "PROFILE",
  "itemId": "main",
  "data": {
    "name": "Harry Tu",
    "title": "Full-Stack Software Engineer",
    "bio": ["...", "...", "..."],
    "email": "tuchenhsien@gmail.com",
    "github": "https://github.com/tutuCH",
    "linkedin": "https://linkedin.com/in/harry-tu-6a0080175",
    "location": "Richmond Hill, ON",
    "availability": "online • available for full-stack roles"
  },
  "createdAt": "2024-02-04T00:00:00Z",
  "updatedAt": "2024-02-04T00:00:00Z"
}
```

## Monitoring & Logs

### View Lambda Logs

```bash
sam logs --stack-name portfolio-api --region us-east-1 --tail
```

### View DynamoDB Metrics

```bash
aws cloudwatch get-metric-statistics \
  --namespace AWS/DynamoDB \
  --metric-name ConsumedReadCapacityUnits \
  --dimensions Name=TableName,Value=portfolio-data \
  --start-time 2024-01-01T00:00:00Z \
  --end-time 2024-01-02T00:00:00Z \
  --period 3600 \
  --statistics Sum
```

## Cost Optimization

- **ARM64 Architecture**: 20% cost savings over x86
- **HTTP API**: 70% cheaper than REST API Gateway
- **On-Demand Billing**: Pay only for what you use
- **ISR Caching**: Reduces Lambda invocations (1-hour revalidation)

**Estimated Monthly Cost**: ~$1.25/month

## Cleanup

To delete all AWS resources:

```bash
aws cloudformation delete-stack --stack-name portfolio-api --region us-east-1
```

## Troubleshooting

### Lambda Function Not Building

```bash
cd aws
npm install
sam build --debug
```

### DynamoDB Access Denied

Ensure your AWS IAM user has DynamoDB permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:Query",
        "dynamodb:Scan",
        "dynamodb:BatchWriteItem"
      ],
      "Resource": "arn:aws:dynamodb:*:*:table/portfolio-data"
    }
  ]
}
```

### API Gateway 502 Errors

Check Lambda logs:

```bash
sam logs --stack-name portfolio-api --tail
```

### Deployment Fails

1. Check AWS credentials: `aws sts get-caller-identity`
2. Verify SAM CLI version: `sam --version` (requires >= 1.80.0)
3. Check CloudFormation events:

```bash
aws cloudformation describe-stack-events \
  --stack-name portfolio-api \
  --region us-east-1 \
  --max-items 10
```

## Next Steps

- Add write endpoints (PUT, POST, DELETE) with authentication
- Implement admin panel for content updates
- Add CloudWatch alarms for error rates
- Set up CI/CD pipeline for automated deployments
- Add multi-language support
- Implement image uploads to S3

## Support

For issues or questions, open an issue in the repository.
