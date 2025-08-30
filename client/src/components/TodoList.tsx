import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_TODOS } from "../graphql/queries";
import { CREATE_TODO, DELETE_TODO, UPDATE_TODO } from "../graphql/mutations";
import { Todo } from "../types";

interface TodosData {
  todos: Todo[];
}

interface TodosVars {
  orgId: string;
}

const TodoList: React.FC = () => {
  const orgId = "o1"; // fixed for demo
  const { data, loading, error, refetch } = useQuery<TodosData, TodosVars>(
    GET_TODOS,
    {
      variables: { orgId },
    }
  );

  const [createTodo] = useMutation(CREATE_TODO);
  const [deleteTodo] = useMutation(DELETE_TODO);
  const [updateTodo] = useMutation(UPDATE_TODO);

  const [title, setTitle] = useState<string>("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleAdd = async () => {
    await createTodo({ variables: { orgId, title } });
    setTitle("");
    refetch();
  };

  const handleToggle = async (todo: Todo) => {
    await updateTodo({
      variables: { todoId: todo.id, completed: !todo.completed },
    });
    refetch();
  };

  const handleDelete = async (todoId: string) => {
    await deleteTodo({ variables: { todoId } });
    refetch();
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {data?.todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo)}
            />
            {todo.title} (by {todo.createdBy.name})
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
