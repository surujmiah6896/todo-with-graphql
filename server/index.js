import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import bodyParser from "body-parser";
import cors from "cors";
import fs from "fs";
import resolvers from "./resolvers.js";

const typeDefs = fs.readFileSync("./schema.graphql", "utf8");
const app = express();
const server = new ApolloServer({ typeDefs, resolvers });

await server.start();

app.use(cors());
app.use(bodyParser.json());

app.use(
  "/graphql",
  expressMiddleware(server, {
    context: async ({ req }) => {
      const auth = req.headers.authorization || "";
      const userId = auth.replace("Bearer ", "");
      const users = [
        { id: "u1", name: "Alice", orgId: "o1", roles: ["ADMIN"] },
        { id: "u2", name: "Bob", orgId: "o1", roles: ["MANAGER"] },
        { id: "u3", name: "Carol", orgId: "o1", roles: ["USER"] },
      ];
      const user = users.find((u) => u.id === userId) || null;
      return { user };
    },
  })
);

app.listen(4000, () =>
  console.log("Server running at http://localhost:4000/graphql")
);
