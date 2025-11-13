# Product API AWS Architecture Diagrams

This directory contains AWS architecture diagrams generated for the Product API project based on the technical design specifications.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
**Overview**: High-level system architecture showing the main components and their relationships.

**Components**:
- Client Applications (Web/Mobile)
- API Gateway (HTTP API)
- Lambda Functions (getProducts, populateSampleData)
- DynamoDB Products Table
- IAM Execution Role
- CloudWatch Monitoring

**Key Features**:
- Serverless architecture pattern
- RESTful API endpoints
- Secure IAM role-based access
- Comprehensive monitoring

### 2. Product API Data Flow (`product-api-dataflow.png`)
**Overview**: Detailed data flow diagram showing request processing and data categories.

**Components**:
- Client Layer (Web and Mobile clients)
- API Gateway with specific endpoints
- Lambda function processing
- DynamoDB with sample data categories
- Security and monitoring layers

**Key Features**:
- Shows specific API endpoints (GET /products, GET /products/{id})
- Illustrates sample data categories (Electronics, Clothing, Books, Home & Garden)
- Demonstrates security and monitoring integration

### 3. Product API Deployment Architecture (`product-api-deployment.png`)
**Overview**: Infrastructure deployment view showing CDK stack and AWS services.

**Components**:
- Developer workflow
- CDK Infrastructure as Code stack
- AWS services deployment
- Security and monitoring setup

**Key Features**:
- CDK-based infrastructure deployment
- Least privilege security model
- Comprehensive monitoring setup
- Internet-accessible API endpoints

## Technical Specifications

### API Gateway
- **Type**: HTTP API
- **Features**: CORS enabled, throttling, request validation
- **Endpoints**: 
  - `GET /products` - List all products
  - `GET /products/{id}` - Get specific product

### Lambda Functions
- **Runtime**: Node.js 18.x
- **Memory**: 256 MB
- **Timeout**: 30 seconds
- **Functions**:
  - `getProducts`: Handles product retrieval operations
  - `populateSampleData`: One-time sample data creation

### DynamoDB Table
- **Name**: Products
- **Primary Key**: productId (String)
- **Billing**: On-demand
- **Features**: Encryption at rest, performance monitoring

### Security
- **IAM Role**: Lambda execution role with minimal DynamoDB permissions
- **Access Control**: Least privilege principle
- **Data Protection**: HTTPS-only endpoints, encrypted storage

### Monitoring
- **CloudWatch Logs**: Function execution logs, API access logs
- **CloudWatch Metrics**: Performance metrics, error tracking
- **Custom Dashboards**: System health monitoring

## Sample Data Structure

The system includes sample products across multiple categories:
- **Electronics**: Smartphones, laptops
- **Clothing**: Shirts, shoes  
- **Home & Garden**: Furniture, tools
- **Books**: Fiction, technical

Each product includes:
- Product ID, name, category, brand
- Flexible attributes (price, description, specifications)
- Timestamps (created/updated)

## Deployment

The infrastructure is deployed using AWS CDK (Cloud Development Kit) with:
- Single stack deployment
- Environment-specific configuration
- Automated sample data population
- Infrastructure as Code best practices

## Files Generated

1. `product-api-architecture.png` - Main architecture diagram
2. `product-api-dataflow.png` - Data flow and processing diagram  
3. `product-api-deployment.png` - Deployment and infrastructure diagram
4. `README.md` - This documentation file

All diagrams are stored in: `/home/pandson/echo-architect-artifacts/product-api-111320251136/generated-diagrams/`
