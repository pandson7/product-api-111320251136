# Technical Design Document

## Architecture Overview

The Product API system follows a serverless architecture pattern using AWS services to provide a scalable, cost-effective solution for product data management and retrieval.

### High-Level Architecture

```
Client Applications
        ↓
    API Gateway
        ↓
    Lambda Functions
        ↓
    DynamoDB Table
```

## System Components

### 1. API Gateway
- **Purpose**: HTTP API endpoint management and request routing
- **Configuration**: RESTful endpoints with CORS enabled
- **Security**: Basic throttling and request validation
- **Endpoints**:
  - `GET /products` - List all products
  - `GET /products/{id}` - Get specific product by ID

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles product listing and individual product retrieval
  - `populateSampleData` - One-time execution for sample data creation
- **Memory**: 256 MB
- **Timeout**: 30 seconds
- **Environment Variables**:
  - `PRODUCTS_TABLE_NAME` - DynamoDB table name

### 3. DynamoDB Table
- **Table Name**: `Products`
- **Primary Key**: `productId` (String)
- **Billing Mode**: On-demand
- **Attributes**:
  - `productId` (String) - Primary key
  - `name` (String) - Product name
  - `category` (String) - Product category
  - `brand` (String) - Product brand
  - `attributes` (Map) - Flexible JSON attributes
  - `createdAt` (String) - ISO timestamp
  - `updatedAt` (String) - ISO timestamp

## Data Model

### Product Schema
```json
{
  "productId": "string",
  "name": "string",
  "category": "string", 
  "brand": "string",
  "attributes": {
    "price": "number",
    "description": "string",
    "specifications": {},
    "customField1": "any",
    "customField2": "any"
  },
  "createdAt": "ISO8601 timestamp",
  "updatedAt": "ISO8601 timestamp"
}
```

### Sample Data Structure
The system will include sample products across categories:
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)
- Home & Garden (furniture, tools)
- Books (fiction, technical)

## API Design

### Endpoints

#### GET /products
- **Description**: Retrieve all products
- **Response**: Array of product objects
- **Status Codes**: 200 (success), 500 (server error)

#### GET /products/{id}
- **Description**: Retrieve specific product
- **Parameters**: `id` - Product identifier
- **Response**: Single product object
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

### Response Format
```json
{
  "success": true,
  "data": {
    "productId": "prod-001",
    "name": "iPhone 15",
    "category": "Electronics",
    "brand": "Apple",
    "attributes": {
      "price": 999,
      "storage": "128GB",
      "color": "Blue"
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID 'invalid-id' not found"
  }
}
```

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: HTTP API with Lambda integration
- **Lambda Functions**: Node.js runtime with DynamoDB permissions
- **DynamoDB Table**: On-demand billing with flexible schema
- **IAM Roles**: Least privilege access for Lambda execution

### Deployment Strategy
- Single CDK stack deployment
- Environment-specific configuration through CDK context
- Automated sample data population post-deployment

## Security Considerations

### Access Control
- Lambda execution role with minimal DynamoDB permissions
- API Gateway throttling to prevent abuse
- Input validation in Lambda functions

### Data Protection
- DynamoDB encryption at rest (default)
- HTTPS-only API endpoints
- No sensitive data in logs

## Performance Considerations

### Scalability
- Lambda auto-scaling based on request volume
- DynamoDB on-demand scaling
- API Gateway built-in caching capabilities

### Optimization
- Efficient DynamoDB queries using primary key
- Minimal Lambda cold start through optimized packaging
- JSON response compression

## Monitoring and Logging

### CloudWatch Integration
- Lambda function logs and metrics
- API Gateway access logs
- DynamoDB performance metrics
- Custom dashboards for system health

### Error Handling
- Structured error responses
- Comprehensive logging for debugging
- Graceful degradation for partial failures
