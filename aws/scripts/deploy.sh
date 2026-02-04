#!/bin/bash
set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}=== Portfolio API Deployment ===${NC}\n"

# Configuration
STACK_NAME="portfolio-api"
REGION="${AWS_REGION:-us-east-1}"
PROJECT_ROOT="/Users/harrytu/Documents/my-projects/harrytu.cv"

cd "$PROJECT_ROOT/aws"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}Error: AWS CLI is not installed${NC}"
    echo "Install with: brew install awscli"
    exit 1
fi

# Check if SAM CLI is installed
if ! command -v sam &> /dev/null; then
    echo -e "${RED}Error: AWS SAM CLI is not installed${NC}"
    echo "Install with: brew install aws-sam-cli"
    exit 1
fi

# Check AWS credentials
echo -e "${YELLOW}Checking AWS credentials...${NC}"
if ! aws sts get-caller-identity &> /dev/null; then
    echo -e "${RED}Error: AWS credentials not configured${NC}"
    echo "Run: aws configure"
    exit 1
fi

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
echo -e "${GREEN}✓ AWS Account: ${ACCOUNT_ID}${NC}\n"

# Install dependencies
echo -e "${YELLOW}Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}\n"

# Build Lambda function
echo -e "${YELLOW}Building Lambda function...${NC}"
sam build
echo -e "${GREEN}✓ Build completed${NC}\n"

# Deploy to AWS
echo -e "${YELLOW}Deploying to AWS (${REGION})...${NC}"
sam deploy \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --capabilities CAPABILITY_IAM \
  --resolve-s3 \
  --no-fail-on-empty-changeset

echo -e "${GREEN}✓ Deployment completed${NC}\n"

# Get API endpoint
echo -e "${YELLOW}Retrieving API endpoint...${NC}"
API_ENDPOINT=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query 'Stacks[0].Outputs[?OutputKey==`ApiEndpoint`].OutputValue' \
  --output text)

if [ -z "$API_ENDPOINT" ]; then
    echo -e "${RED}Error: Could not retrieve API endpoint${NC}"
    exit 1
fi

echo -e "${GREEN}✓ API Endpoint: ${API_ENDPOINT}${NC}\n"

# Seed data
echo -e "${YELLOW}Seeding DynamoDB data...${NC}"
export DYNAMODB_TABLE="portfolio-data"
export AWS_REGION="$REGION"
npm run seed

echo -e "${GREEN}✓ Data seeded successfully${NC}\n"

# Test API
echo -e "${YELLOW}Testing API endpoint...${NC}"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "${API_ENDPOINT}/api/profile")

if [ "$RESPONSE" -eq 200 ]; then
    echo -e "${GREEN}✓ API is responding correctly (HTTP ${RESPONSE})${NC}\n"
else
    echo -e "${RED}✗ API test failed (HTTP ${RESPONSE})${NC}\n"
fi

# Summary
echo -e "${GREEN}=== Deployment Summary ===${NC}"
echo -e "Stack Name:    ${STACK_NAME}"
echo -e "Region:        ${REGION}"
echo -e "API Endpoint:  ${API_ENDPOINT}"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo -e "1. Update your Next.js environment variable:"
echo -e "   ${GREEN}NEXT_PUBLIC_API_URL=${API_ENDPOINT}${NC}"
echo ""
echo -e "2. Redeploy your Next.js application to your hosting platform"
echo ""
echo -e "3. Test the endpoints:"
echo -e "   curl ${API_ENDPOINT}/api/profile"
echo -e "   curl ${API_ENDPOINT}/api/experience"
echo -e "   curl ${API_ENDPOINT}/api/techstack"
echo -e "   curl ${API_ENDPOINT}/api/certifications"
echo -e "   curl ${API_ENDPOINT}/api/projects"
echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
