"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const router = useRouter();

  async function fetchProjects() {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/projects/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      } else {
        console.error("Failed to fetch projects");
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  async function handleAddProject(e) {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/api/projects/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
        body: JSON.stringify({
          name: projectName,
          description: projectDesc,
        }),
      });

      if (res.ok) {
        setProjectName("");
        setProjectDesc("");
        fetchProjects();
      } else {
        console.error("Failed to create project");
      }
    } catch (err) {
      console.error(err);
    }
  }

  function handleLogout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* 🔹 Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4 md:mb-0">My Projects</h1>
        <button
          onClick={handleLogout}
          className="px-5 py-2 bg-red-600 text-white font-semibold rounded-full shadow hover:bg-red-700 transition-colors duration-300"
        >
          Logout
        </button>
      </div>

      {/* 🔹 Add Project Form */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200 max-w-lg mx-auto mb-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-5">Add New Project</h2>
        <form onSubmit={handleAddProject} className="space-y-4">
          <input
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-900 placeholder-gray-400"
            required
          />
          <textarea
            placeholder="Description"
            value={projectDesc}
            onChange={(e) => setProjectDesc(e.target.value)}
            className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-900 placeholder-gray-400"
          />
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl shadow hover:bg-green-700 transition-all duration-300"
          >
            Add Project
          </button>
        </form>
      </div>

      {/* 🔹 Project List */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">Projects</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <li key={p.id} className="relative p-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200">
              <Link href={`/projects/${p.id}/bugs`} className="text-xl font-bold text-blue-700 hover:underline">
                {p.name}
              </Link>
              {p.description && <p className="mt-2 text-gray-700">{p.description}</p>}
              <span className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">Project</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
