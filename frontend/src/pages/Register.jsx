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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-purple-600 mb-6">
          Register
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 text-sm p-3 rounded mb-4">
            {error}
          </p>
        )}

        {message && (
          <p className="bg-green-100 text-green-600 text-sm p-3 rounded mb-4">
            {message}
          </p>
        )}

        <form onSubmit={submit} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 shadow-sm"
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 shadow-sm"
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 shadow-sm"
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 shadow-lg">
            Register
          </button>
        </form>

        <p className="text-center text-gray-700 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
