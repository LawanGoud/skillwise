# 📡 API Documentation

Complete API reference for the Inventory Management System backend.

## Base URL

**Development**: `http://localhost:5000/api`  
**Production**: `https://your-backend-url.onrender.com/api`

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible.

> **Note**: Authentication can be added as a bonus feature using JWT tokens.

---

## Endpoints

### Health Check

Check if the server is running.

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## Products

### Get All Products

Retrieve all products with optional pagination, sorting, and filtering.

**Endpoint**: `GET /api/products`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| page | integer | No | Page number (default: all) |
| limit | integer | No | Items per page (default: all) |
| sort | string | No | Field to sort by (id, name, stock, category, brand) |
| order | string | No | Sort order (ASC, DESC) |
| category | string | No | Filter by category |

**Example Requests**:
```bash
# Get all products
GET /api/products

# Get products with pagination
GET /api/products?page=1&limit=10

# Get products sorted by stock
GET /api/products?sort=stock&order=DESC

# Get products by category
GET /api/products?category=Electronics

# Combined filters
GET /api/products?category=Electronics&sort=name&order=ASC&page=1&limit=10
```

**Response**:
```json
{
  "products": [
    {
      "id": 1,
      "name": "Laptop",
      "unit": "pcs",
      "category": "Electronics",
      "brand": "Dell",
      "stock": 25,
      "status": "In Stock",
      "image": null,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 10
}
```

---

### Search Products

Search products by name.

**Endpoint**: `GET /api/products/search`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| name | string | Yes | Search query |

**Example Request**:
```bash
GET /api/products/search?name=laptop
```

**Response**:
```json
{
  "products": [
    {
      "id": 1,
      "name": "Laptop",
      "unit": "pcs",
      "category": "Electronics",
      "brand": "Dell",
      "stock": 25,
      "status": "In Stock",
      "image": null
    }
  ]
}
```

---

### Get Single Product

Retrieve a specific product by ID.

**Endpoint**: `GET /api/products/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Example Request**:
```bash
GET /api/products/1
```

**Response**:
```json
{
  "id": 1,
  "name": "Laptop",
  "unit": "pcs",
  "category": "Electronics",
  "brand": "Dell",
  "stock": 25,
  "status": "In Stock",
  "image": null,
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

**Error Response** (404):
```json
{
  "error": "Product not found"
}
```

---

### Create Product

Add a new product to the inventory.

**Endpoint**: `POST /api/products`

**Request Body**:
```json
{
  "name": "Laptop",
  "unit": "pcs",
  "category": "Electronics",
  "brand": "Dell",
  "stock": 25,
  "image": "https://example.com/image.jpg"
}
```

**Required Fields**:
- `name` (string): Product name (must be unique)

**Optional Fields**:
- `unit` (string): Unit of measurement
- `category` (string): Product category
- `brand` (string): Brand name
- `stock` (integer): Initial stock quantity (default: 0)
- `image` (string): Image URL

**Example Request**:
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "unit": "pcs",
    "category": "Electronics",
    "brand": "Dell",
    "stock": 25
  }'
```

**Success Response** (201):
```json
{
  "id": 1,
  "name": "Laptop",
  "unit": "pcs",
  "category": "Electronics",
  "brand": "Dell",
  "stock": 25,
  "status": "In Stock",
  "image": null,
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

**Error Response** (400):
```json
{
  "error": "Product with this name already exists"
}
```

---

### Update Product

Update an existing product. Automatically tracks inventory history if stock changes.

**Endpoint**: `PUT /api/products/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Request Body** (all fields optional):
```json
{
  "name": "Updated Laptop",
  "unit": "pcs",
  "category": "Electronics",
  "brand": "Dell",
  "stock": 30,
  "image": "https://example.com/new-image.jpg"
}
```

**Example Request**:
```bash
curl -X PUT http://localhost:5000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 30
  }'
```

**Success Response** (200):
```json
{
  "id": 1,
  "name": "Laptop",
  "unit": "pcs",
  "category": "Electronics",
  "brand": "Dell",
  "stock": 30,
  "status": "In Stock",
  "image": null,
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T12:00:00.000Z"
}
```

**Note**: If stock is updated, a new entry is automatically created in the inventory history.

**Error Response** (404):
```json
{
  "error": "Product not found"
}
```

---

### Delete Product

Remove a product from the inventory.

**Endpoint**: `DELETE /api/products/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Example Request**:
```bash
curl -X DELETE http://localhost:5000/api/products/1
```

**Success Response** (200):
```json
{
  "message": "Product deleted successfully",
  "id": 1
}
```

**Error Response** (404):
```json
{
  "error": "Product not found"
}
```

---

## Import/Export

### Import Products from CSV

Bulk import products from a CSV file. Automatically detects and skips duplicates.

**Endpoint**: `POST /api/products/import`

**Content-Type**: `multipart/form-data`

**Form Data**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| csvFile | file | Yes | CSV file to import |

**CSV Format**:
```csv
name,unit,category,brand,stock,image
Laptop,pcs,Electronics,Dell,25,
Mouse,pcs,Electronics,Logitech,100,
```

**Required CSV Columns**:
- `name`: Product name (required)

**Optional CSV Columns**:
- `unit`, `category`, `brand`, `stock`, `image`

**Example Request**:
```bash
curl -X POST http://localhost:5000/api/products/import \
  -F "csvFile=@products.csv"
```

**Success Response** (200):
```json
{
  "message": "Import completed",
  "added": 8,
  "skipped": 2,
  "duplicates": [
    {
      "name": "Laptop",
      "reason": "Already exists"
    }
  ],
  "total": 10
}
```

**Error Response** (400):
```json
{
  "error": "No file uploaded"
}
```

---

### Export Products to CSV

Export all products to a CSV file.

**Endpoint**: `GET /api/products/export/csv`

**Example Request**:
```bash
curl -O http://localhost:5000/api/products/export/csv
```

**Response**:
- Content-Type: `text/csv`
- Content-Disposition: `attachment; filename="products.csv"`

**CSV Output**:
```csv
id,name,unit,category,brand,stock,status,image
1,Laptop,pcs,Electronics,Dell,25,In Stock,
2,Mouse,pcs,Electronics,Logitech,100,In Stock,
```

---

## Inventory History

### Get Product History

Retrieve the inventory change history for a specific product.

**Endpoint**: `GET /api/products/:id/history`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Example Request**:
```bash
GET /api/products/1/history
```

**Response**:
```json
{
  "history": [
    {
      "id": 3,
      "product_id": 1,
      "old_quantity": 25,
      "new_quantity": 30,
      "change_date": "2024-01-01T12:00:00.000Z",
      "user_info": "System"
    },
    {
      "id": 2,
      "product_id": 1,
      "old_quantity": 20,
      "new_quantity": 25,
      "change_date": "2024-01-01T10:00:00.000Z",
      "user_info": "System"
    }
  ]
}
```

**Note**: History is sorted by `change_date` in descending order (newest first).

---

## Error Responses

### Common Error Codes

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Invalid input or validation error |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error - Server-side error |

### Error Response Format

```json
{
  "error": "Error message description"
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Data Models

### Product Model

```typescript
{
  id: number;              // Auto-generated
  name: string;            // Required, unique
  unit: string | null;     // Optional
  category: string | null; // Optional
  brand: string | null;    // Optional
  stock: number;           // Default: 0
  status: string;          // Auto-calculated: "In Stock" | "Out of Stock"
  image: string | null;    // Optional
  created_at: string;      // Auto-generated ISO timestamp
  updated_at: string;      // Auto-updated ISO timestamp
}
```

### Inventory History Model

```typescript
{
  id: number;              // Auto-generated
  product_id: number;      // Foreign key to products
  old_quantity: number;    // Previous stock quantity
  new_quantity: number;    // New stock quantity
  change_date: string;     // ISO timestamp
  user_info: string | null; // User who made the change
}
```

---

## Rate Limiting

Currently, there is no rate limiting implemented.

> **Future Enhancement**: Add rate limiting to prevent abuse.

---

## CORS

CORS is enabled for all origins in development.

For production, update the CORS configuration in `server.js`:

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL
}));
```

---

## Testing with Postman

Import this collection to test all endpoints:

1. Create a new collection in Postman
2. Add the base URL as a variable: `{{baseUrl}} = http://localhost:5000/api`
3. Create requests for each endpoint listed above

---

## Webhooks

Not currently implemented.

> **Future Enhancement**: Add webhooks for inventory alerts.

---

## Changelog

### Version 1.0.0
- Initial release
- Full CRUD operations
- CSV import/export
- Inventory history tracking
- Search and filter
- Pagination and sorting support

---

**Last Updated**: 2024  
**API Version**: 1.0.0
