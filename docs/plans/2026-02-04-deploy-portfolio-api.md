# Deploy Portfolio API (us-east-1) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deploy the existing AWS SAM stack to us-east-1, obtain the API Gateway endpoint, and configure local Next.js to use that deployed endpoint.

**Architecture:** Use the existing SAM template in `aws/template.yaml` to deploy API Gateway + Lambda + DynamoDB. Seed DynamoDB with the existing JSON data, then validate endpoints with curl. Configure `NEXT_PUBLIC_API_URL` locally to point to the deployed endpoint.

**Tech Stack:** AWS SAM, API Gateway (HTTP API), Lambda (Node.js 20), DynamoDB, AWS CLI, curl

### Task 1: Verify local tooling and AWS identity

**Files:**
- None

**Step 1: Check AWS identity**

Run: `aws sts get-caller-identity`
Expected: JSON output with the correct Account, Arn, and UserId.

**Step 2: Check SAM CLI availability**

Run: `sam --version`
Expected: SAM CLI version output.

**Step 3: Check Node version**

Run: `node --version`
Expected: v20.x or newer.

### Task 2: Deploy the SAM stack to us-east-1

**Files:**
- Modify: `aws/scripts/deploy.sh` (only if it fails due to absolute path)

**Step 1: Run the deploy script targeting us-east-1**

Run: `AWS_REGION=us-east-1 ./aws/scripts/deploy.sh`
Expected: Successful deployment, printed API endpoint, and successful seed + curl test.

**Step 2: Record the API endpoint**

Note the value printed after `API Endpoint:` in the deploy script output.

### Task 3: Configure local Next.js to use deployed API

**Files:**
- Create: `.env.local`

**Step 1: Create local env file**

Add:
```
NEXT_PUBLIC_API_URL=<deployed-api-endpoint>
```

**Step 2: Verify local dev server uses deployed API**

Run: `npm run dev`
Expected: No `NEXT_PUBLIC_API_URL` error, page loads and fetches data.

### Task 4: Validate API endpoints directly

**Files:**
- None

**Step 1: Curl each endpoint**

Run:
```
curl <api-endpoint>/api/profile
curl <api-endpoint>/api/experience
curl <api-endpoint>/api/techstack
curl <api-endpoint>/api/certifications
curl <api-endpoint>/api/projects
```
Expected: `success: true` JSON responses.

### Task 5: Verify in AWS Console

**Files:**
- None

**Step 1: Confirm API Gateway routes**

Check API Gateway (us-east-1) -> HTTP API -> Routes. Confirm the five routes exist.

**Step 2: Confirm Lambda trigger**

Check Lambda (us-east-1) -> `portfolio-api` -> Triggers. Confirm API Gateway is listed.
