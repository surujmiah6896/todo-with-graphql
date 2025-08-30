import { gql } from "@apollo/client";

export const GET_TODOS = gql`
  query Todos($orgId: ID!) {
    todos(orgId: $orgId) {
      id
      title
      completed
      createdBy {
        name
      }
    }
  }
`;

export const ME = gql`
  query Me {
    me {
      id
      name
      roles
      orgId
    }
  }
`;
