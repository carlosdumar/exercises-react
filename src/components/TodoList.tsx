"use client";

import { useReducer, useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
const initialState: Todo[] = [];

const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return [
        ...state,
        { id: Date.now(), text: action.text, completed: false },
      ];
    case "toggle":
      return state.map((todo: Todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      );
    case "remove":
      return state.filter((todo: Todo) => todo.id !== action.id);
    default:
      throw new Error();
  }
};

const TodoList = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch({ type: "add", text });
    setText("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border border-gray-200"
        />
        <button type="submit" className="rounded bg-green-300 p-2 cursor-pointer">Add Todo</button>
      </form>
      <ul>
        {state.map((todo: Todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              className="bg-red-300 p-2 rounded-md cursor-pointer"
              onClick={() => dispatch({ type: "remove", id: todo.id })}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
