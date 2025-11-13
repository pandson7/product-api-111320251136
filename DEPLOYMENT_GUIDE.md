# Product API Deployment Guide

## Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js 18+ installed
- CDK CLI installed (`npm install -g aws-cdk`)

## Deployment Steps

### 1. Navigate to CDK Directory
```bash
cd /home/pandson/echo-architect-artifacts/product-api-111320251136/cdk-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Build the Project
```bash
npm run build
```

### 4. Bootstrap CDK (if first time)
```bash
npx cdk bootstrap
```

### 5. Deploy the Stack
```bash
npx cdk deploy --require-approval never
```

### 6. Populate Sample Data
After deployment, invoke the populate data function:
```bash
aws lambda invoke --function-name PopulateData111320251136 --region us-east-1 /tmp/response.json
```

## Deployed Resources

### AWS Resources Created
- **DynamoDB Table**: `Products111320251136`
  - Partition Key: `productId`
  - Provisioned billing with auto-scaling
  - Read/Write capacity: 1-10 units

- **Lambda Functions**:
  - `GetProducts111320251136` - Handles API requests
  - `PopulateData111320251136` - Populates sample data

- **API Gateway**: `Product API 111320251136`
  - REST API with CORS enabled
  - Endpoints: `/products`, `/products/{id}`

### Stack Outputs
- **ApiUrl**: https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/
- **TableName**: Products111320251136
- **PopulateDataFunctionName**: PopulateData111320251136

## Testing Deployment

### Verify API Endpoints
```bash
# Test all products endpoint
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products"

# Test single product endpoint
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"

# Test error handling
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/invalid-id"
```

### Verify DynamoDB Data
```bash
aws dynamodb scan --table-name Products111320251136 --region us-east-1
```

## Cleanup
To remove all resources:
```bash
npx cdk destroy --force
```

## Troubleshooting

### Common Issues
1. **Permission Errors**: Ensure AWS CLI has sufficient permissions for Lambda, DynamoDB, and API Gateway
2. **Region Mismatch**: Verify all resources are in the same region (us-east-1)
3. **Function Not Found**: Check that the populate data function was created successfully

### Logs
View Lambda function logs:
```bash
aws logs describe-log-groups --log-group-name-prefix "/aws/lambda/GetProducts111320251136"
aws logs describe-log-groups --log-group-name-prefix "/aws/lambda/PopulateData111320251136"
```

## Architecture
```
Client → API Gateway → Lambda Function → DynamoDB
```

The solution uses a serverless architecture with:
- API Gateway for HTTP endpoint management
- Lambda functions for business logic
- DynamoDB for data storage
- IAM roles for secure access between services
