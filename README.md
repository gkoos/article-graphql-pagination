# GraphQL Pagination Demo

This repository accompanies the article [Using Pagination to Improve GraphQL Performance](https://blog.gaborkoos.com/posts/2026-02-19-Using-Pagination-to-Improve-GraphQL-Performance/).

## Overview

This project demonstrates three approaches to fetching data from a GraphQL API:

1. **Fetch All** - Fetching all 500,000 products at once (NOT RECOMMENDED)
2. **Offset-Based Pagination** - Traditional pagination with `limit` and `offset` (Better, but has limitations)
3. **Cursor-Based Pagination** - Relay-style pagination with cursors (RECOMMENDED)

## Setup

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. Clone the repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Initialize the database and seed data:
   ```bash
    npx prisma generate
    npm run prisma:migrate
    npm run prisma:seed
   ```
   This will create 500,000 products in the database.

### Running the Server

```bash
npm start
```

The server will start at `http://localhost:4000`

## Available Queries

### 1. Fetch All Products (Demonstrates the Problem)

```graphql
query {
  allProducts {
    id
    name
    price
    category
  }
}
```

**Warning**: This will fetch all 500,000 products at once. Expect slow response times and high memory usage.

### 2. Offset-Based Pagination

```graphql
query {
  productsOffset(limit: 20, offset: 0) {
    id
    name
    price
    category
  }
}
```

**Parameters:**
- `limit`: Number of products to return (default: 20)
- `offset`: Number of products to skip (default: 0)

### 3. Cursor-Based Pagination (Recommended)

```graphql
query {
  productsCursor(first: 20) {
    edges {
      cursor
      node {
        id
        name
        price
        category
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
    totalCount
  }
}
```

**To fetch the next page**, use the `endCursor` from the previous response:

```graphql
query {
  productsCursor(first: 20, after: "MjA=") {
    edges {
      cursor
      node {
        id
        name
        price
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
```

### 4. Get Total Count

```graphql
query {
  productsCount
}
```

## Tech Stack

- **Apollo Server** - GraphQL server
- **Express** - Web framework
- **Prisma** - Database ORM
- **SQLite** - Database (with better-sqlite3 adapter)
- **GraphQL** - Query language

## Database Commands

- **Reset database**: `npm run reset-db` - Deletes the database, runs migrations, and reseeds
- **Run migrations**: `npm run prisma:migrate`
- **Seed data**: `npm run prisma:seed`

## Project Structure

```
.
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.js            # Seed script (50k products)
│   └── migrations/        # Database migrations
├── src/
│   ├── server.js          # Express + Apollo Server setup
│   ├── schema.js          # GraphQL type definitions
│   ├── resolvers.js       # GraphQL resolvers
│   └── db.js              # Prisma client instance
├── prisma.config.js       # Prisma v7 configuration
└── package.json
```
