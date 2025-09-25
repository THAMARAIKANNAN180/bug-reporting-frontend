"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function BugDetailPage() {
  const { id, bugId } = useParams(); // projectId and bugId
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchBug() {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/bugs/${bugId}/`, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
      });

      if (!res.ok) {
        setError("Failed to fetch bug details");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setBug(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
      setLoading(false);
    }
  }

  useEffect(() => {
    if (bugId) fetchBug();
  }, [bugId]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!bug) return <p className="p-6">No bug found</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* 🔹 Bug Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">{bug.title}</h1>
        <p className="text-gray-500 mt-1">Bug ID: {bugId} • Project {id}</p>
      </div>

      {/* 🔹 Bug Details */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-3xl shadow-lg border border-gray-200">
        <p className="text-lg text-gray-700 mb-3">{bug.description || "No description provided"}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
            {bug.status}
          </span>
          <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold">
            {bug.priority}
          </span>
        </div>

        <p className="text-sm text-gray-500">
          Reported by <strong>{bug.reporter?.username}</strong>
          {bug.assignee && <> • Assigned to <strong>{bug.assignee.username}</strong></>}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Created: {new Date(bug.created_at).toLocaleString()} • Updated: {new Date(bug.updated_at).toLocaleString()}
        </p>
      </div>

      {/* 🔹 Link to Comments */}
      <div className="max-w-2xl mx-auto mt-6">
        <Link
          href={`/projects/${id}/bugs/${bugId}/comments`}
          className="text-blue-600 hover:underline text-sm"
        >
          💬 View Comments
        </Link>
      </div>
    </div>
  );
}
