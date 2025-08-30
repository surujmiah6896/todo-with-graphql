const users = [
  {
    id: "u1",
    name: "Alice",
    email: "alice@acme.io",
    orgId: "o1",
    roles: ["ADMIN"],
  },
  {
    id: "u2",
    name: "Bob",
    email: "bob@acme.io",
    orgId: "o1",
    roles: ["MANAGER"],
  },
  {
    id: "u3",
    name: "Carol",
    email: "carol@acme.io",
    orgId: "o1",
    roles: ["USER"],
  },
];

const todos = [
  {
    id: "t1",
    orgId: "o1",
    title: "Buy milk",
    completed: false,
    createdBy: "u3",
  },
];

const findUser = (id) => users.find((u) => u.id === id);
const isRole = (user, ...roles) =>
  user && roles.some((r) => user.roles.includes(r));

const resolvers = {
  Query: {
    me: (_, __, { user }) => {
      if (!user) throw new Error("Not authenticated");
      return user;
    },
    todos: (_, { orgId }, { user }) => {
       console.log("Requested orgId:", orgId);
       console.log("User in context:", user);
      if (!user || user.orgId !== orgId) throw new Error("Forbidden");
      return todos.filter((t) => t.orgId === orgId);
    },
  },
  Mutation: {
    createTodo: (_, { orgId, title }, { user }) => {
      if (!user || user.orgId !== orgId) throw new Error("Forbidden");
      const id = `t${todos.length + 1}`;
      const todo = { id, orgId, title, completed: false, createdBy: user.id };
      todos.push(todo);
      return todo;
    },
    updateTodo: (_, { todoId, ...patch }, { user }) => {
      const todo = todos.find((t) => t.id === todoId);
      if (!todo) throw new Error("Not found");
      if (todo.createdBy !== user.id && !isRole(user, "ADMIN", "MANAGER"))
        throw new Error("Forbidden");
      Object.assign(todo, patch);
      return todo;
    },
    dele teTodo: (_, { todoId }, { user }) => {
      const index = todos.findIndex((t) => t.id === todoId);
      if (index === -1) throw new Error("Not found");
      const todo = todos[index];
      if (todo.createdBy !== user.id && !isRole(user, "ADMIN", "MANAGER"))
        throw new Error("Forbidden");
      todos.splice(index, 1);
      return true;
    },
  },
  Todo: {
    createdBy: (todo) => findUser(todo.createdBy),
  },
};

export default resolvers;
