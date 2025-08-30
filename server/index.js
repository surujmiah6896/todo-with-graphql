const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const { readFileSync } = require("fs");
const cors = require("cors");
const resolvers = require("./resolvers");

const typeDefs = readFileSync("./schema.graphql", "utf8");

async function startServer() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const auth = req.headers.authorization || "";
      const userId = auth.replace("Bearer ", "");
      const user = ["u1", "u2", "u3"].includes(userId)
        ? require("./resolvers").__getUser(userId)
        : null;

      // Make user accessible to resolvers
      return {
        user,
        __getUser: require("./resolvers").__getUser || (() => null),
      };
    },
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(4000, () =>
    console.log(`🚀 Server ready at http://localhost:4000/graphql`)
  );
}

require("./resolvers").__getUser = (id) => users.find((u) => u.id === id);
startServer();
