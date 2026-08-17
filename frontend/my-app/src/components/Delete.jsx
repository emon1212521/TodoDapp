import React, { useState } from "react";
import { ethers } from "ethers";
import { contractADDRESS, contractABI } from "../contracts";

const DeleteTodo = ({ todoId, onDeleted }) => {
  const [loading, setLoading] = useState(false);

  const deleteTodo = async () => {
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

      const tx = await contract.deleteTodo(todoId);

      console.log("Delete transaction:", tx.hash);

      await tx.wait();

      console.log("Todo deleted successfully!");

      if (onDeleted) {
        onDeleted();
      }

    } catch (error) {
      console.error("DELETE TODO ERROR:", error);
      console.error("ERROR MESSAGE:", error.message);
    } finally {
      setLoading(false);
    }
  };

  if (todoId === undefined || todoId === null) {
    return null;
  }

  return (
    <button
      onClick={deleteTodo}
      disabled={loading}
      className="px-4 py-2 rounded-lg
                 bg-red-600
                 hover:bg-red-500
                 disabled:bg-gray-700
                 text-white text-sm font-medium
                 transition"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
};

export default DeleteTodo;