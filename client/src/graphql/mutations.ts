import { gql } from "@apollo/client";

// Queries
export const GET_TODOS = gql`
  query GetTodos($orgId: String!) {
    todos(orgId: $orgId) {
      id
      title
      completed
      createdBy {
        id
        name
      }
    }
  }
`;

// Mutations
export const CREATE_TODO = gql`
  mutation CreateTodo($orgId: ID!, $title: String!) {
    createTodo(orgId: $orgId, title: $title) {
      id
      title
      completed
      createdBy {
        id
        name
      }
    }
  }
`;

export const UPDATE_TODO = gql`
  mutation UpdateTodo($todoId: ID!, $completed: Boolean!) {
    updateTodo(todoId: $todoId, completed: $completed) {
      id
      completed
    }
  }
`;

export const DELETE_TODO = gql`
  mutation DeleteTodo($todoId: ID!) {
    deleteTodo(todoId: $todoId) {
      id
    }
  }
`;
