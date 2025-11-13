# Product API Documentation

## Overview
The Product API provides RESTful endpoints for accessing product specifications stored in DynamoDB with a flexible JSON schema. The API supports retrieving all products or individual products by ID.

## Base URL
```
https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/
```

## Endpoints

### GET /products
Retrieve all products from the database.

**Request:**
```http
GET /products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "productId": "prod-001",
      "name": "iPhone 15",
      "category": "Electronics",
      "brand": "Apple",
      "attributes": {
        "price": 999,
        "storage": "128GB",
        "color": "Blue",
        "display": "6.1 inch"
      },
      "createdAt": "2025-11-13T16:47:57.689Z",
      "updatedAt": "2025-11-13T16:47:57.692Z"
    }
  ]
}
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Server error

### GET /products/{id}
Retrieve a specific product by its ID.

**Request:**
```http
GET /products/prod-001
```

**Response (Success):**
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
      "color": "Blue",
      "display": "6.1 inch"
    },
    "createdAt": "2025-11-13T16:47:57.689Z",
    "updatedAt": "2025-11-13T16:47:57.692Z"
  }
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID 'invalid-id' not found"
  }
}
```

**Status Codes:**
- `200 OK` - Success
- `404 Not Found` - Product not found
- `500 Internal Server Error` - Server error

## Data Schema

### Product Object
```json
{
  "productId": "string",      // Unique product identifier
  "name": "string",           // Product name
  "category": "string",       // Product category
  "brand": "string",          // Product brand
  "attributes": {             // Flexible attributes object
    "price": "number",
    "description": "string",
    "customField": "any"      // Any additional custom fields
  },
  "createdAt": "string",      // ISO 8601 timestamp
  "updatedAt": "string"       // ISO 8601 timestamp
}
```

## Sample Data
The API includes the following sample products:

1. **iPhone 15** (Electronics - Apple)
   - Price: $999
   - Storage: 128GB
   - Color: Blue
   - Display: 6.1 inch

2. **MacBook Pro** (Electronics - Apple)
   - Price: $1999
   - Processor: M3
   - Memory: 16GB
   - Storage: 512GB SSD

3. **Cotton T-Shirt** (Clothing - Nike)
   - Price: $29.99
   - Size: M
   - Color: Black
   - Material: 100% Cotton

4. **Office Chair** (Home & Garden - Herman Miller)
   - Price: $599
   - Material: Mesh
   - Adjustable: true
   - Warranty: 12 years

5. **Clean Code** (Books - Prentice Hall)
   - Price: $39.99
   - Author: Robert C. Martin
   - Pages: 464
   - ISBN: 978-0132350884

## Error Handling
All endpoints return structured error responses:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

## CORS Support
The API includes CORS headers to support cross-origin requests from web applications.

## Testing Examples

### Using curl
```bash
# Get all products
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"

# Test error handling
curl "https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/invalid-id"
```

### Using JavaScript fetch
```javascript
// Get all products
fetch('https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products')
  .then(response => response.json())
  .then(data => console.log(data));

// Get specific product
fetch('https://gammltwdhf.execute-api.us-east-1.amazonaws.com/prod/products/prod-001')
  .then(response => response.json())
  .then(data => console.log(data));
```
