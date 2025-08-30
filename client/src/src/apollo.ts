import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from "@apollo/client";

// middleware to add auth header


const client = new ApolloClient({
  link: new HttpLink({
    uri: "http://localhost:4000/graphql",
    headers: {
      authorization: "Bearer u3",
    },
  }),
  cache: new InMemoryCache(),
});


export default client;
