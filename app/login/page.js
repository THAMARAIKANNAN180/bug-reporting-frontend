"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setError("Invalid credentials");
        return;
      }

      const data = await res.json();
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      router.push("/dashboard");
    } catch (err) {
      setError("Something went wrong");
    }
  }

  return (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-200">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">Welcome Back</h1>
      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-center">
          {error}
        </div>
      )}
      <form onSubmit={handleLogin} className="space-y-5">
  <div>
    <label className="block mb-1 font-medium text-gray-700">Username</label>
    <input
      type="text"
      placeholder="Enter your username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-900"
      required
    />
  </div>
  <div>
    <label className="block mb-1 font-medium text-gray-700">Password</label>
    <input
      type="password"
      placeholder="Enter your password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-900"
      required
    />
  </div>
  <button
    type="submit"
    className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-md hover:from-purple-500 hover:to-blue-500 transition-colors duration-300"
  >
    Login
  </button>
</form>

      <p className="mt-6 text-center text-gray-500 text-sm">
        Don't have an account? <a href="/register" className="text-blue-600 hover:underline">Sign up</a>
      </p>
    </div>
  </div>
);
}
