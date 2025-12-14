import React, { useState, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/auth/login", data);
      login(res.data.token);
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4 md:p-6 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bg-primary"></div>
      
      {/* Decorative blobs */}
      <div className="decorative-blob decorative-blob-1"></div>
      <div className="decorative-blob decorative-blob-2"></div>
      <div className="decorative-blob decorative-blob-3"></div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <div className="glass-effect rounded-3xl p-8 md:p-10 animate-fadeIn animate-glow shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full p-5 mb-5 animate-float shadow-2xl">
              <span className="text-5xl">🔐</span>
            </div>
            <h1 className="text-5xl font-extrabold gradient-text-primary mb-3 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-gray-600 text-lg font-medium">Sign in to continue your journey</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 text-red-700 p-4 rounded-xl mb-6 animate-slideIn shadow-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚠️</span>
                <p className="font-semibold">{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="block mb-3 text-gray-700 font-bold text-sm uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-glow border-2 border-gray-300 w-full px-5 py-4 pl-14 rounded-2xl focus:outline-none transition-all bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-400 font-medium"
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  value={data.email}
                  required
                  aria-label="Email input"
                />
                <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-2xl">
                  📧
                </span>
              </div>
            </div>

            <div>
              <label className="block mb-3 text-gray-700 font-bold text-sm uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="input-glow border-2 border-gray-300 w-full px-5 py-4 pl-14 rounded-2xl focus:outline-none transition-all bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-400 font-medium"
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  value={data.password}
                  required
                  aria-label="Password input"
                />
                <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-2xl">
                  🔒
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="button-gradient w-full text-white py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all transform hover:scale-105 active:scale-95"
            >
              Sign In
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 font-medium">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="gradient-text-primary font-bold hover:underline transition-all inline-block hover:scale-105"
              >
                Create one now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
