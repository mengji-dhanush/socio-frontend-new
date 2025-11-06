"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const router = useRouter();
  const [currUser, setCurrUser] = useState(null);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch("http://localhost:5000/me", {
        credentials: "include",
      });
      if (!res.ok) return;
      const userData = await res.json();
      setCurrUser(userData);
    }
    fetchUser();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("content", content);
    if (image) formData.append("postImage", image);

    try {
      const res = await fetch("http://localhost:5000/posts/new", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create post");
      router.push("/posts");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currUser={currUser} />
      <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
            {error}
          </div>
        )}

        <h1 className="text-2xl font-bold mb-4">Create New Post</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label htmlFor="content">Content:</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
            className="border p-2 rounded"
          />

          <label htmlFor="postImage">Upload Image:</label>
          <input
            id="postImage"
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
          >
            Create Post
          </button>
        </form>
      </div>
    </div>
  );
}
