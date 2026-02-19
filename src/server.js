import express from 'express';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

const app = express();
const PORT = 4000;

// Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start server
async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: PORT },
  });
  console.log(`Server ready at ${url}`);
}

startServer().catch((error) => {
  console.error('Error starting server:', error);
  process.exit(1);
});
