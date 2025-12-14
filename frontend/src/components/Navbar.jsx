import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
        Task Manager
      </h1>

      <div className="flex gap-6 items-center text-gray-700 text-lg">
        {!token ? (
          <>
            <Link to="/login" className="hover:text-blue-600">Login</Link>
            <Link to="/register" className="hover:text-blue-600">Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 shadow-sm"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
