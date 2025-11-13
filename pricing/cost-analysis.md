# AWS Pricing Analysis - Product API Solution

## Executive Summary

This document provides a comprehensive cost analysis for the Product API serverless solution built on AWS. The architecture leverages API Gateway, Lambda, and DynamoDB to deliver a scalable, cost-effective product data management system.

## Architecture Components

Based on the technical design, the solution includes:
- **API Gateway**: HTTP API with 2 endpoints (`GET /products`, `GET /products/{id}`)
- **Lambda Functions**: 2 functions (getProducts, populateSampleData) with 256MB memory, 30s timeout
- **DynamoDB**: Single table with on-demand billing
- **CloudWatch**: Logging and monitoring for all services

## Cost Analysis Scenarios

### Scenario 1: Low Usage (Development/Testing)
**Monthly Assumptions:**
- API Gateway: 10,000 requests
- Lambda: 10,000 invocations, 500ms avg duration
- DynamoDB: 5,000 read requests, 500 write requests, 1GB storage
- CloudWatch: Basic logging

### Scenario 2: Medium Usage (Small Production)
**Monthly Assumptions:**
- API Gateway: 100,000 requests
- Lambda: 100,000 invocations, 500ms avg duration
- DynamoDB: 50,000 read requests, 5,000 write requests, 5GB storage
- CloudWatch: Standard logging and monitoring

### Scenario 3: High Usage (Large Production)
**Monthly Assumptions:**
- API Gateway: 1,000,000 requests
- Lambda: 1,000,000 invocations, 500ms avg duration
- DynamoDB: 500,000 read requests, 50,000 write requests, 20GB storage
- CloudWatch: Enhanced logging and custom metrics

## Detailed Cost Breakdown

### API Gateway (HTTP API)
- **Pricing Model**: $1.00 per million requests
- **Low Usage**: 10K requests = $0.01/month
- **Medium Usage**: 100K requests = $0.10/month
- **High Usage**: 1M requests = $1.00/month

### Lambda Functions
**Configuration:**
- Runtime: Node.js 18.x
- Memory: 256MB
- Average Duration: 500ms per invocation

**Pricing Components:**
- Requests: $0.20 per 1M requests
- Duration: $0.0000166667 per GB-second

**Cost Calculations:**
- **Low Usage (10K invocations)**:
  - Requests: $0.002
  - Duration: 10,000 × 0.5s × 0.25GB × $0.0000166667 = $0.021
  - **Total: $0.023/month**

- **Medium Usage (100K invocations)**:
  - Requests: $0.02
  - Duration: 100,000 × 0.5s × 0.25GB × $0.0000166667 = $0.21
  - **Total: $0.23/month**

- **High Usage (1M invocations)**:
  - Requests: $0.20
  - Duration: 1,000,000 × 0.5s × 0.25GB × $0.0000166667 = $2.08
  - **Total: $2.28/month**

### DynamoDB (On-Demand)
**Pricing:**
- Read Request Units: $0.25 per million
- Write Request Units: $1.25 per million
- Storage: $0.25 per GB-month

**Cost Calculations:**
- **Low Usage**:
  - Reads: 5,000 × $0.25/1M = $0.001
  - Writes: 500 × $1.25/1M = $0.001
  - Storage: 1GB × $0.25 = $0.25
  - **Total: $0.252/month**

- **Medium Usage**:
  - Reads: 50,000 × $0.25/1M = $0.013
  - Writes: 5,000 × $1.25/1M = $0.006
  - Storage: 5GB × $0.25 = $1.25
  - **Total: $1.269/month**

- **High Usage**:
  - Reads: 500,000 × $0.25/1M = $0.125
  - Writes: 50,000 × $1.25/1M = $0.063
  - Storage: 20GB × $0.25 = $5.00
  - **Total: $5.188/month**

### CloudWatch
**Pricing:**
- Logs Ingestion: $0.50 per GB
- Logs Storage: $0.03 per GB-month
- Standard Metrics: Free (first 10 metrics)

**Estimated Log Volume:**
- Lambda logs: ~10MB per 10K invocations
- API Gateway logs: ~5MB per 10K requests

**Cost Calculations:**
- **Low Usage**:
  - Log Ingestion: 0.015GB × $0.50 = $0.008
  - Log Storage: 0.015GB × $0.03 = $0.0005
  - **Total: $0.009/month**

- **Medium Usage**:
  - Log Ingestion: 0.15GB × $0.50 = $0.075
  - Log Storage: 0.15GB × $0.03 = $0.005
  - **Total: $0.080/month**

- **High Usage**:
  - Log Ingestion: 1.5GB × $0.50 = $0.75
  - Log Storage: 1.5GB × $0.03 = $0.045
  - **Total: $0.795/month**

## Monthly Cost Summary

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| API Gateway | $0.01 | $0.10 | $1.00 |
| Lambda | $0.02 | $0.23 | $2.28 |
| DynamoDB | $0.25 | $1.27 | $5.19 |
| CloudWatch | $0.01 | $0.08 | $0.80 |
| **TOTAL** | **$0.29** | **$1.68** | **$9.27** |

## Annual Cost Projections

- **Low Usage**: $3.48/year
- **Medium Usage**: $20.16/year
- **High Usage**: $111.24/year

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Tuning**: Monitor actual memory usage and adjust from 256MB if lower usage is observed
2. **DynamoDB Reserved Capacity**: Consider reserved capacity for predictable workloads (medium/high usage)
3. **API Gateway Caching**: Enable caching for frequently accessed endpoints to reduce Lambda invocations

### Long-term Optimizations
1. **CloudWatch Log Retention**: Set appropriate log retention periods (7-30 days for development, 90+ days for production)
2. **DynamoDB Auto Scaling**: Consider switching to provisioned capacity with auto-scaling for consistent high usage
3. **Lambda Provisioned Concurrency**: For high-traffic scenarios, consider provisioned concurrency to eliminate cold starts

## Assumptions and Notes

### Key Assumptions
- Average Lambda execution time: 500ms (based on simple CRUD operations)
- DynamoDB item size: ~1KB average
- API Gateway requests distributed evenly across endpoints
- Standard CloudWatch logging enabled
- US East (N. Virginia) region pricing
- No data transfer costs (assuming same-region access)

### Additional Considerations
- **Free Tier Benefits**: New AWS accounts receive free tier benefits that could reduce costs for the first 12 months
- **Data Transfer**: Costs may increase if API is accessed from different regions or over the internet
- **Backup Costs**: DynamoDB point-in-time recovery would add ~$0.20 per GB-month
- **Enhanced Monitoring**: CloudWatch Insights or X-Ray tracing would add additional costs

### Cost Variables
- Actual Lambda execution time may vary based on code optimization
- DynamoDB costs scale directly with request volume and data size
- API Gateway costs are purely request-based
- CloudWatch costs depend on log verbosity and retention settings

## Conclusion

The Product API solution demonstrates excellent cost efficiency, especially for low to medium usage scenarios. The serverless architecture ensures you only pay for actual usage, making it ideal for variable workloads. The total monthly cost ranges from under $0.30 for development environments to approximately $9.27 for high-production usage, representing exceptional value for a fully managed, scalable API solution.
