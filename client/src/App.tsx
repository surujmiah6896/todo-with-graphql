import React from "react";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import TodoList from "./components/TodoList";

const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
  headers: {
    authorization: "u3", // simulate login as Carol (USER)
  },
});

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
      <div className="App">
        <h1>Todo App (GraphQL + Permissions)</h1>
        <TodoList />
      </div>
    </ApolloProvider>
  );
};

export default App;
