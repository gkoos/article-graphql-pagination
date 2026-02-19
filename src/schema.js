export const typeDefs = `#graphql
  type Product {
    id: Int!
    name: String!
    description: String!
    price: Float!
    category: String!
    sku: String!
    createdAt: String!
    updatedAt: String!
  }

  type PageInfo {
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
    startCursor: String
    endCursor: String
  }

  type ProductEdge {
    cursor: String!
    node: Product!
  }

  type ProductConnection {
    edges: [ProductEdge!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type Query {
    # Fetch all products at once (NOT RECOMMENDED - for demo purposes)
    allProducts: [Product!]!
    
    # Offset-based pagination
    productsOffset(limit: Int = 20, offset: Int = 0): [Product!]!
    
    # Cursor-based pagination (recommended approach)
    productsCursor(first: Int = 20, after: String): ProductConnection!
    
    # Get total count for UI
    productsCount: Int!
  }
`;
