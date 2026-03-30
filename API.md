# Experiment 2.1.1 — API Reference
Base URL: http://localhost:3001

## Create a product
POST /api/products
Content-Type: application/json

{
  "name": "Wireless Mouse",
  "price": 29.99,
  "category": "Electronics",
  "inStock": true,
  "description": "2.4GHz wireless mouse"
}

## Get all products
GET /api/products

## Get products by category
GET /api/products?category=Electronics

## Get in-stock products only
GET /api/products?inStock=true

## Get one product
GET /api/products/:id

## Update a product
PUT /api/products/:id
Content-Type: application/json

{
  "price": 24.99,
  "inStock": false
}

## Delete a product
DELETE /api/products/:id

---
Valid categories: Electronics | Clothing | Food | Books | Other
