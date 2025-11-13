import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductApiStack111320251136 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable111320251136', {
      tableName: 'Products111320251136',
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      encryption: dynamodb.TableEncryption.AWS_MANAGED,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda function for product operations
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction111320251136', {
      functionName: 'GetProducts111320251136',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  try {
    const { httpMethod, pathParameters } = event;
    
    if (httpMethod === 'OPTIONS') {
      return {
        statusCode: 200,
        headers,
        body: ''
      };
    }

    if (httpMethod === 'GET') {
      if (pathParameters && pathParameters.id) {
        // Get single product
        const result = await docClient.send(new GetCommand({
          TableName: process.env.PRODUCTS_TABLE_NAME,
          Key: { productId: pathParameters.id }
        }));

        if (!result.Item) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({
              success: false,
              error: {
                code: 'PRODUCT_NOT_FOUND',
                message: \`Product with ID '\${pathParameters.id}' not found\`
              }
            })
          };
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            data: result.Item
          })
        };
      } else {
        // Get all products
        const result = await docClient.send(new ScanCommand({
          TableName: process.env.PRODUCTS_TABLE_NAME
        }));

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            data: result.Items || []
          })
        };
      }
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        success: false,
        error: {
          code: 'METHOD_NOT_ALLOWED',
          message: 'Method not allowed'
        }
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Internal server error'
        }
      })
    };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 256
    });

    // Grant DynamoDB permissions
    productsTable.grantReadData(getProductsFunction);

    // Sample data population function
    const populateDataFunction = new lambda.Function(this, 'PopulateDataFunction111320251136', {
      functionName: 'PopulateData111320251136',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'prod-001',
    name: 'iPhone 15',
    category: 'Electronics',
    brand: 'Apple',
    attributes: {
      price: 999,
      storage: '128GB',
      color: 'Blue',
      display: '6.1 inch'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-002',
    name: 'MacBook Pro',
    category: 'Electronics',
    brand: 'Apple',
    attributes: {
      price: 1999,
      processor: 'M3',
      memory: '16GB',
      storage: '512GB SSD'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-003',
    name: 'Cotton T-Shirt',
    category: 'Clothing',
    brand: 'Nike',
    attributes: {
      price: 29.99,
      size: 'M',
      color: 'Black',
      material: '100% Cotton'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-004',
    name: 'Office Chair',
    category: 'Home & Garden',
    brand: 'Herman Miller',
    attributes: {
      price: 599,
      material: 'Mesh',
      adjustable: true,
      warranty: '12 years'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-005',
    name: 'Clean Code',
    category: 'Books',
    brand: 'Prentice Hall',
    attributes: {
      price: 39.99,
      author: 'Robert C. Martin',
      pages: 464,
      isbn: '978-0132350884'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

exports.handler = async (event) => {
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: process.env.PRODUCTS_TABLE_NAME,
        Item: product
      }));
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: \`Successfully populated \${sampleProducts.length} sample products\`
      })
    };
  } catch (error) {
    console.error('Error populating data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 256
    });

    // Grant DynamoDB write permissions
    productsTable.grantWriteData(populateDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi111320251136', {
      restApiName: 'Product API 111320251136',
      description: 'API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization']
      }
    });

    // Products resource
    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    // Single product resource
    const singleProduct = products.addResource('{id}');
    singleProduct.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL'
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name'
    });

    new cdk.CfnOutput(this, 'PopulateDataFunctionName', {
      value: populateDataFunction.functionName,
      description: 'Function to populate sample data'
    });
  }
}
