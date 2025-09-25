"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function CommentsPage() {
  const { bugId } = useParams();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");

  async function fetchComments() {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/bugs/${bugId}/comments/`, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
      });
      if (!res.ok) {
        console.error("Failed to fetch comments");
        return;
      }
      const data = await res.json();
      setComments(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/bugs/${bugId}/comments/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access")}`,
        },
        body: JSON.stringify({ content }),
      });

      if (res.ok) {
        setContent("");
        fetchComments();
      } else {
        console.error("Failed to add comment");
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (bugId) fetchComments();
  }, [bugId]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* 🔹 Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Comments for Bug {bugId}
        </h1>
        <p className="text-gray-500 mt-1">Discuss and track this bug</p>
      </div>

      {/* 🔹 Add Comment Form */}
      <div className="max-w-lg mx-auto bg-white p-6 rounded-3xl shadow-lg border border-gray-200 mb-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-5">Add Comment</h2>
        <form onSubmit={handleAddComment} className="space-y-4">
          <textarea
            placeholder="Write your comment..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-900 placeholder-gray-400"
            required
          />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition-all duration-300"
          >
            Add Comment
          </button>
        </form>
      </div>

      {/* 🔹 Comments List */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">Comments</h2>
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="p-4 bg-white rounded-2xl shadow border border-gray-200">
              <p className="text-gray-800">{c.content}</p>
              <p className="text-sm text-gray-500 mt-2">
                By <span className="font-semibold">{c.author?.username}</span> •{" "}
                {new Date(c.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
