#!/usr/bin/env ts-node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const REGION = process.env.AWS_REGION || 'us-east-1';
const TABLE_NAME = process.env.DYNAMODB_TABLE || 'portfolio-data';
const ENDPOINT = process.env.DYNAMODB_ENDPOINT;
async function seedData() {
    console.log('Starting data seeding...');
    console.log(`Region: ${REGION}`);
    console.log(`Table: ${TABLE_NAME}`);
    if (ENDPOINT) {
        console.log(`Endpoint: ${ENDPOINT}`);
    }
    // Initialize DynamoDB client
    const client = new client_dynamodb_1.DynamoDBClient({
        region: REGION,
        ...(ENDPOINT && { endpoint: ENDPOINT }),
    });
    const docClient = lib_dynamodb_1.DynamoDBDocumentClient.from(client, {
        marshallOptions: {
            removeUndefinedValues: true,
            convertClassInstanceToMap: true,
        },
    });
    // Load portfolio data
    const dataPath = path.join(__dirname, '../data/portfolio-data.json');
    console.log(`Loading data from: ${dataPath}`);
    if (!fs.existsSync(dataPath)) {
        throw new Error(`Data file not found: ${dataPath}`);
    }
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const portfolioData = JSON.parse(rawData);
    // Prepare all items for batch write
    const allItems = [
        portfolioData.profile,
        ...portfolioData.experiences,
        ...portfolioData.techStack,
        ...portfolioData.certifications,
        ...portfolioData.projects,
    ];
    // Add timestamps if not present
    const timestamp = new Date().toISOString();
    allItems.forEach(item => {
        if (!item.createdAt) {
            item.createdAt = timestamp;
        }
        if (!item.updatedAt) {
            item.updatedAt = timestamp;
        }
    });
    console.log(`Total items to seed: ${allItems.length}`);
    // Batch write in chunks of 25 (DynamoDB limit)
    const chunkSize = 25;
    const chunks = [];
    for (let i = 0; i < allItems.length; i += chunkSize) {
        chunks.push(allItems.slice(i, i + chunkSize));
    }
    for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        console.log(`Writing batch ${i + 1}/${chunks.length} (${chunk.length} items)...`);
        try {
            await docClient.send(new lib_dynamodb_1.BatchWriteCommand({
                RequestItems: {
                    [TABLE_NAME]: chunk.map(item => ({
                        PutRequest: {
                            Item: item,
                        },
                    })),
                },
            }));
            console.log(`✓ Batch ${i + 1} completed`);
        }
        catch (error) {
            console.error(`✗ Error writing batch ${i + 1}:`, error);
            throw error;
        }
    }
    console.log('\n✅ Data seeding completed successfully!');
    console.log(`Total items written: ${allItems.length}`);
    console.log('\nSeeded items:');
    console.log(`  - 1 profile`);
    console.log(`  - ${portfolioData.experiences.length} experiences`);
    console.log(`  - ${portfolioData.techStack.length} tech stack categories`);
    console.log(`  - ${portfolioData.certifications.length} certifications`);
    console.log(`  - ${portfolioData.projects.length} projects`);
}
// Run the seeding script
seedData()
    .then(() => process.exit(0))
    .catch(error => {
    console.error('Seeding failed:', error);
    process.exit(1);
});
//# sourceMappingURL=seed-data.js.map