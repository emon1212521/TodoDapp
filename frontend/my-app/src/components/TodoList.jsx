import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { contractADDRESS, contractABI } from "../contracts";

import TodoToggled from "./TodoToggled";
import DeleteTodo from "./Delete";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

const getTodos = async () => {
  if (!window.ethereum) {
    alert("Please install MetaMask!");
    return;
  }

  try {
    setLoading(true);

    const provider = new ethers.BrowserProvider(
      window.ethereum
    );

    const contract = new ethers.Contract(
      contractADDRESS,
      contractABI,
      provider
    );

    const totalTodos = await contract.getTodos();

    console.log(
      "Total Todos:",
      totalTodos.toString()
    );

    const todoArray = [];

    for (let i = 0; i < Number(totalTodos); i++) {
      const result = await contract.getTodoByIndex(i);

      console.log("Todo:", result);

      const id = result[0].toString();
      const text = result[1];
      const isComplete = result[2];

      // Empty/deleted todo skip
      if (id === "0") {
        continue;
      }

      todoArray.push({
        id,
        text,
        isComplete,
      });
    }

    console.log("FINAL TODO ARRAY:", todoArray);

    setTodos(todoArray);

  } catch (error) {
    console.error("GET TODOS ERROR:", error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 px-4">

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">

        <h2 className="text-2xl font-bold text-white mb-5">
          My Todos
        </h2>

        {loading && (
          <p className="text-gray-400 mb-4">
            Loading todos...
          </p>
        )}

        {!loading && todos.length === 0 && (
          <p className="text-gray-500">
            No todos found.
          </p>
        )}

        <div className="space-y-3">

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between
                         bg-gray-800
                         border border-gray-700
                         rounded-xl
                         p-4"
            >

              <div className="flex-1">

                <p
                  className={`text-white text-lg ${
                    todo.isComplete
                      ? "line-through text-gray-500"
                      : ""
                  }`}
                >
                  {todo.text}
                </p>

                <span className="text-xs text-gray-500">
                  ID: {todo.id}
                </span>

                <span className="ml-3 text-xs text-gray-500">
                  {todo.isComplete
                    ? "Completed"
                    : "Pending"}
                </span>

              </div>

              <div className="flex gap-2">

                <TodoToggled
                  todoId={todo.id}
                />

                <DeleteTodo
                  todoId={todo.id}
                  onDeleted={getTodos}
                />

              </div>

            </div>
          ))}

        </div>

        <button
          onClick={getTodos}
          disabled={loading}
          className="mt-5 w-full px-4 py-2
                     rounded-lg
                     bg-gray-700
                     hover:bg-gray-600
                     disabled:bg-gray-800
                     text-white
                     transition"
        >
          {loading
            ? "Refreshing..."
            : "Refresh Todos"}
        </button>

      </div>

    </div>
  );
};

export default TodoList;