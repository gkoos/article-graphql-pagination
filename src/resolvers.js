import prisma from './db.js';

// Helper function to encode cursor
function encodeCursor(id) {
  return Buffer.from(id.toString()).toString('base64');
}

// Helper function to decode cursor
function decodeCursor(cursor) {
  return parseInt(Buffer.from(cursor, 'base64').toString('ascii'));
}

export const resolvers = {
  Query: {
    // Fetch ALL products at once - demonstrates the problem
    allProducts: async () => {
      console.time('allProducts');
      const products = await prisma.product.findMany({
        orderBy: { id: 'asc' }
      });
      console.timeEnd('allProducts');
      console.log(`Fetched ${products.length} products (ALL)`);
      return products;
    },

    // Offset-based pagination - better but not ideal
    productsOffset: async (_, { limit, offset }) => {
      console.time('productsOffset');
      if (limit > 100) {
        limit = 100; // enforce a maximum limit to prevent abuse
    }
      const products = await prisma.product.findMany({
        take: limit,
        skip: offset,
        orderBy: { id: 'asc' }
      });
      console.timeEnd('productsOffset');
      console.log(`Fetched ${products.length} products (offset: ${offset}, limit: ${limit})`);
      return products;
    },

    // Cursor-based pagination - recommended approach
    productsCursor: async (_, { first = 20, after }) => {
      console.time('productsCursor');
      
      const cursor = after ? { id: decodeCursor(after) } : undefined;
      
      // Fetch one extra to determine if there's a next page
      const products = await prisma.product.findMany({
        take: first + 1,
        ...(cursor && {
          skip: 1, // Skip the cursor itself
          cursor: cursor
        }),
        orderBy: { id: 'asc' }
      });

      const hasNextPage = products.length > first;
      const edges = products.slice(0, first).map(product => ({
        cursor: encodeCursor(product.id),
        node: product
      }));

      const pageInfo = {
        hasNextPage,
        hasPreviousPage: !!after,
        startCursor: edges.length > 0 ? edges[0].cursor : null,
        endCursor: edges.length > 0 ? edges[edges.length - 1].cursor : null
      };

      const totalCount = await prisma.product.count();

      console.timeEnd('productsCursor');
      console.log(`Fetched ${edges.length} products (cursor-based, after: ${after || 'start'})`);

      return {
        edges,
        pageInfo,
        totalCount
      };
    },

    // Get total count
    productsCount: async () => {
      const count = await prisma.product.count();
      return count;
    }
  }
};
