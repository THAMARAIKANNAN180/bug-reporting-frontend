"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.detail || "Failed to register");
        return;
      }

      setSuccess("Account created! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setError("Something went wrong");
    }
  }

  

return (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 p-6">
    <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-200">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">Create Account</h1>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-center">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4 text-center">
          {success}
        </div>
      )}

      <form onSubmit={handleSignup} className="space-y-5">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-900 placeholder-gray-400"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Email (optional)</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-900 placeholder-gray-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-900 placeholder-gray-400"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl shadow hover:bg-green-700 transition-colors duration-300"
        >
          Sign Up
        </button>
      </form>

      <p className="mt-6 text-center text-gray-500 text-sm">
        Already have an account?{' '}
        <a href="/login" className="text-green-600 hover:underline font-medium">
          Log in
        </a>
      </p>
    </div>
  </div>
);
}
