import React, { useState } from "react";
import { ethers } from "ethers";
import { contractADDRESS, contractABI } from "../contracts";

const TodoToggled = ({ todoId }) => {
  const [loading, setLoading] = useState(false);

  const toggleTodo = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    if (todoId === undefined || todoId === null) {
      console.log("Todo ID is missing:", todoId);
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

      const tx = await contract.toggledTodo(todoId);

      await tx.wait();

      console.log("Todo toggled successfully!");

    } catch (error) {
      console.error("FULL TOGGLE ERROR:", error);
      console.error("ERROR MESSAGE:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // todoId না থাকলে কোনো button render করবে না
  if (todoId === undefined || todoId === null) {
    return null;
  }

  return (
    <button
      onClick={toggleTodo}
      disabled={loading}
      className="px-4 py-2 rounded-lg bg-indigo-600
                 hover:bg-indigo-500
                 disabled:bg-gray-700
                 text-white text-sm font-medium
                 transition"
    >
      {loading ? "Updating..." : "Toggle"}
    </button>
  );
};

export default TodoToggled;
