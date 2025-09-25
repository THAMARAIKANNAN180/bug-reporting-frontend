"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function BugsPage() {
  const { id } = useParams();
  const [bugs, setBugs] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  async function fetchBugs() {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/projects/${id}/bugs/`, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
      });
      if (!res.ok) {
        console.error("Failed to fetch bugs");
        return;
      }
      const data = await res.json();
      setBugs(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAddBug(e) {
    e.preventDefault();
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/projects/${id}/bugs/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
        body: JSON.stringify({ title, description: desc, priority: "medium" }),
      });

      if (res.ok) {
        setTitle("");
        setDesc("");
        fetchBugs();
      } else {
        console.error("Failed to create bug");
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (id) fetchBugs();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* 🔹 Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">Bugs for Project {id}</h1>
        <p className="text-gray-500 mt-1">Track and manage all bugs for this project</p>
      </div>

      {/* 🔹 Add Bug Form */}
      <div className="max-w-lg mx-auto bg-white p-6 rounded-3xl shadow-lg border border-gray-200 mb-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-5">Add New Bug</h2>
        <form onSubmit={handleAddBug} className="space-y-4">
          <input
            type="text"
            placeholder="Bug Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-red-400 focus:outline-none text-gray-900 placeholder-gray-400"
            required
          />
          <textarea
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-red-400 focus:outline-none text-gray-900 placeholder-gray-400"
          />
          <button
            type="submit"
            className="w-full py-3 bg-red-600 text-white font-semibold rounded-xl shadow hover:bg-red-700 transition-all duration-300"
          >
            Add Bug
          </button>
        </form>
      </div>

      {/* 🔹 Bug List */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">Bug List</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bugs.map((b) => {
            let priorityColor = "bg-gray-400";
            if (b.priority === "low") priorityColor = "bg-green-500";
            if (b.priority === "medium") priorityColor = "bg-yellow-500";
            if (b.priority === "high") priorityColor = "bg-red-500";

            return (
              <li key={b.id} className="p-5 bg-white rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200 relative">
                <p className="text-lg font-bold text-red-600">{b.title}</p>
                {b.description && <p className="mt-2 text-gray-700">{b.description}</p>}
                <div className="mt-3 flex justify-between items-center text-sm text-gray-600">
                  <span>Status: <strong className="text-gray-800">{b.status}</strong></span>
                  <span className={`px-3 py-1 rounded-full text-white font-semibold ${priorityColor}`}>
                    {b.priority.charAt(0).toUpperCase() + b.priority.slice(1)}
                  </span>
                </div>

                {/* 🔗 Link to comments */}
                <Link href={`/projects/${id}/bugs/${b.id}/comments`} className="text-blue-600 hover:underline text-sm mt-3 inline-block">
                  View Comments
                </Link>

                <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  Bug
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
