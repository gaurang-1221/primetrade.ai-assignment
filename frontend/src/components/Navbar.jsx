import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white/90 backdrop-blur-xl shadow-lg px-6 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <Link to={token ? "/dashboard" : "/"} className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl p-2.5 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:rotate-3">
            <span className="text-white text-xl block">✓</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight group-hover:scale-105 transition-transform">
            Task Manager
          </h1>
        </Link>

        <div className="flex gap-3 md:gap-4 items-center">
        {!token ? (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-indigo-600 font-semibold transition-all px-4 py-2.5 rounded-xl hover:bg-indigo-50 active:scale-95"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95 font-semibold"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-indigo-600 font-semibold transition-all px-4 py-2.5 rounded-xl hover:bg-indigo-50 active:scale-95 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="hidden md:inline">Dashboard</span>
            </Link>

            <button
              onClick={logout}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2.5 rounded-xl hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95 font-semibold flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden md:inline">Logout</span>
            </button>
          </>
        )}
        </div>
      </div>
    </nav>
  );
}
