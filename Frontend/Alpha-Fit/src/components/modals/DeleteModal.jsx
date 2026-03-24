// src/components/modals/DeleteModal.jsx
import React from "react";

const DeleteModal = ({ onClose, navigate }) => {
  const handleDelete = () => {
    localStorage.clear();
    alert("Account deleted successfully!");
    navigate("/signup");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="bg-gray-800 p-6 rounded-xl w-80 border border-gray-700 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-red-400">Delete Account</h2>
        <p className="text-gray-300 mb-4">
          Are you sure you want to permanently delete your account? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleDelete}
            className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
