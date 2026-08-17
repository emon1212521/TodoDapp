import React, { useState } from "react";
import { ethers } from "ethers";
import { contractABI, contractADDRESS } from "../contracts/index";

const SetTodo = () => {
  const [todoText, setTodoText] = useState("");
  const [loading, setLoading] = useState(false);

  const setTodo = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    if (!todoText.trim()) {
      alert("Please enter a todo!");
      return;
    }

    try {
      setLoading(true);

      const provider = new ethers.BrowserProvider(
        window.ethereum
      );

      const signer = await provider.getSigner();

    
      const contract = new ethers.Contract(
        contractADDRESS,
        contractABI,
        signer
      );

   
      const tx = await contract.createTodo(todoText);

      await tx.wait();

      console.log("Todo added successfully!");

      setTodoText("");

    } catch (error) {
      console.error("Transaction failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 px-4">

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">

        <h2 className="text-2xl font-bold text-white mb-5">
          Add New Todo
        </h2>

        <div className="flex gap-3">

          <input
            type="text"
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setTodo();
              }
            }}
            placeholder="Write your todo..."
            className="flex-1 bg-gray-800 border border-gray-700
                       text-white placeholder-gray-500
                       rounded-xl px-4 py-3
                       outline-none focus:border-indigo-500
                       transition"
          />

          <button
            onClick={setTodo}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500
                       disabled:bg-gray-700
                       text-white font-semibold
                       px-6 py-3 rounded-xl transition"
          >
            {loading ? "Adding..." : "Add Todo"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default SetTodo;