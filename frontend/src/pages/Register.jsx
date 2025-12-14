import React, { useState } from "react";
import axios from "../utils/axios";
import { Link } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await axios.post("/auth/register", data);
      setMessage("Registration successful! You can now login.");
    } catch {
      setError("Email already registered.");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4 md:p-6 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bg-secondary"></div>
      
      {/* Decorative blobs */}
      <div className="decorative-blob decorative-blob-1"></div>
      <div className="decorative-blob decorative-blob-2"></div>
      <div className="decorative-blob decorative-blob-3"></div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <div className="glass-effect rounded-3xl p-8 md:p-10 animate-fadeIn animate-glow shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full p-5 mb-5 animate-float shadow-2xl">
              <span className="text-5xl">✨</span>
            </div>
            <h1 className="text-5xl font-extrabold gradient-text-secondary mb-3 tracking-tight">
              Create Account
            </h1>
            <p className="text-gray-600 text-lg font-medium">Join us and start your journey</p>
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

          {/* Success message */}
          {message && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 text-green-700 p-4 rounded-xl mb-6 animate-slideIn shadow-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">✅</span>
                <p className="font-semibold">{message}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="block mb-3 text-gray-700 font-bold text-sm uppercase tracking-wide">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="input-glow border-2 border-gray-300 w-full px-5 py-4 pl-14 rounded-2xl focus:outline-none transition-all bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-400 font-medium"
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  value={data.name}
                  required
                  aria-label="Full name input"
                />
                <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-2xl">
                  👤
                </span>
              </div>
            </div>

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
                  placeholder="Create a password"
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
              Create Account
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 font-medium">
              Already have an account?{" "}
              <Link
                to="/login"
                className="gradient-text-secondary font-bold hover:underline transition-all inline-block hover:scale-105"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
