import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <Link to={token ? "/dashboard" : "/"} className="flex items-center gap-2 group">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-2 group-hover:scale-110 transition-transform">
            <span className="text-white text-xl">✓</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-wide">
            Task Manager
          </h1>
        </Link>

        <div className="flex gap-4 md:gap-6 items-center">
        {!token ? (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 shadow-md transition-all transform hover:scale-105 font-medium"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-blue-50 flex items-center gap-2"
            >
              <span>📊</span>
              <span className="hidden md:inline">Dashboard</span>
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 shadow-md transition-all transform hover:scale-105 active:scale-95 font-medium flex items-center gap-2"
            >
              <span>🚪</span>
              <span className="hidden md:inline">Logout</span>
            </button>
          </>
        )}
        </div>
      </div>
    </nav>
  );
}
