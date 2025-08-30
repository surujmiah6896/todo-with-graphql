import { gql } from "@apollo/client";

export const CREATE_TODO = gql`
  mutation Create($orgId: ID!, $title: String!) {
    createTodo(orgId: $orgId, title: $title) {
      id
      title
      completed
      createdBy {
        name
      }
    }
  }
`;

export const UPDATE_TODO = gql`
  mutation Update($todoId: ID!, $title: String, $completed: Boolean) {
    updateTodo(todoId: $todoId, title: $title, completed: $completed) {
      id
      title
      completed
    }
  }
`;

export const DELETE_TODO = gql`
  mutation Delete($todoId: ID!) {
    deleteTodo(todoId: $todoId)
  }
`;
