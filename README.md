# Product API - AWS Serverless Solution

A complete AWS serverless solution for a Product API that exposes RESTful endpoints for accessing product specifications stored in DynamoDB with a flexible JSON schema.

## 🚀 Features

- **RESTful API**: Clean REST endpoints for product management
- **Serverless Architecture**: Built with AWS Lambda and API Gateway
- **Flexible Schema**: DynamoDB with flexible JSON attributes
- **Auto-scaling**: Provisioned capacity with automatic scaling
- **CORS Support**: Cross-origin resource sharing enabled
- **Comprehensive Logging**: CloudWatch integration for monitoring
- **Sample Data**: Pre-populated with diverse product examples

## 📋 API Endpoints

**Base URL**: `https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Retrieve all products |
| GET | `/products/{id}` | Retrieve specific product by ID |

## 🏗️ Architecture

```
Client Applications
        ↓
    API Gateway (REST API)
        ↓
    Lambda Functions (Node.js 22.x)
        ↓
    DynamoDB Table (Auto-scaling)
```

## 🛠️ AWS Resources

- **DynamoDB Table**: `Products111320251136`
- **Lambda Functions**: 
  - `GetProducts111320251136` (API handler)
  - `PopulateData111320251136` (Data population)
- **API Gateway**: `Product API 111320251136`
- **IAM Roles**: Service roles with least privilege access
- **CloudWatch Log Groups**: For monitoring and debugging

## 📊 Sample Data

The API comes pre-populated with 5 diverse sample products:

1. **iPhone 15** (Electronics) - $999
2. **MacBook Pro** (Electronics) - $1999  
3. **Cotton T-Shirt** (Clothing) - $29.99
4. **Office Chair** (Home & Garden) - $599
5. **Clean Code** (Books) - $39.99

## 🚀 Quick Start

### Prerequisites

- AWS CLI configured with appropriate permissions
- Node.js 18+ installed
- AWS CDK CLI installed (`npm install -g aws-cdk`)

### Deployment

1. **Clone the repository**
   ```bash
   git clone https://github.com/pandson7/product-api-111320251136.git
   cd product-api-111320251136
   ```

2. **Install dependencies**
   ```bash
   cd cdk-app
   npm install
   ```

3. **Deploy the stack**
   ```bash
   cdk bootstrap  # First time only
   cdk deploy
   ```

4. **Populate sample data**
   ```bash
   # The PopulateData function will be automatically invoked during deployment
   ```

### Testing the API

```bash
# Get all products
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"
```

## 📖 Documentation

- **[API Documentation](API_DOCUMENTATION.md)** - Complete API reference with examples
- **[Deployment Guide](DEPLOYMENT_GUIDE.md)** - Step-by-step deployment instructions
- **[Project Summary](PROJECT_SUMMARY.md)** - Detailed project overview and implementation

## 🔧 Development

### Project Structure

```
├── cdk-app/                 # CDK infrastructure code
│   ├── lib/                 # Stack definitions
│   ├── bin/                 # CDK app entry point
│   ├── test/                # Unit tests
│   └── package.json         # Dependencies
├── generated-diagrams/      # Architecture diagrams
├── pricing/                 # Cost analysis
├── specs/                   # Requirements and design
├── tasks/                   # Development tasks
└── README.md               # This file
```

### Local Development

```bash
# Install dependencies
cd cdk-app
npm install

# Run tests
npm test

# Build TypeScript
npm run build

# Deploy to development
cdk deploy --profile dev
```

## 📈 Monitoring

- **CloudWatch Logs**: Lambda function logs available in CloudWatch
- **API Gateway Logs**: Request/response logging enabled
- **DynamoDB Metrics**: Table performance metrics in CloudWatch
- **Lambda Metrics**: Function performance and error rates

## 🔒 Security

- **IAM Roles**: Least privilege access for all resources
- **VPC**: Optional VPC deployment for enhanced security
- **Encryption**: DynamoDB encryption at rest enabled
- **CORS**: Configured for secure cross-origin requests

## 💰 Cost Optimization

- **Auto-scaling**: DynamoDB capacity scales based on demand
- **Lambda**: Pay-per-request pricing model
- **API Gateway**: REST API with efficient caching options
- **Estimated Monthly Cost**: $5-20 for typical usage patterns

See [cost-analysis.md](pricing/cost-analysis.md) for detailed pricing breakdown.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Check the [API Documentation](API_DOCUMENTATION.md)
- Review [Deployment Guide](DEPLOYMENT_GUIDE.md)
- Open an issue in this repository

## 🏆 Project Status

✅ **COMPLETE** - All requirements implemented, tested, and validated. The Product API is fully operational and ready for production use.

---

**Built with ❤️ using AWS CDK and TypeScript**
