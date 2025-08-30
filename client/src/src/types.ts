export interface User {
  id: string;
  name: string;
  roles: string[];
  orgId: string;
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdBy: Pick<User, "name">;
}
