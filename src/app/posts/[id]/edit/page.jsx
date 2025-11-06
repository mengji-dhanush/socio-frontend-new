"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function EditPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [currUser, setCurrUser] = useState(null);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [postRes, userRes] = await Promise.all([
          fetch(`http://localhost:5000/posts/${id}`),
          fetch("http://localhost:5000/currentUser"),
        ]);

        if (!postRes.ok || !userRes.ok) throw new Error("Failed to fetch data");

        const postData = await postRes.json();
        const userData = await userRes.json();

        setPost(postData);
        setCurrUser(userData);
        setContent(postData.content);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("content", content);
    if (image) formData.append("postImage", image);

    try {
      const res = await fetch(`http://localhost:5000/posts/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update post");
      router.push(`/posts/${id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="text-center mt-8">Loading...</div>;
  if (!post)
    return (
      <div className="text-center mt-8 text-red-500">
        {error || "Post not found"}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currUser={currUser} />
      <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
            {error}
          </div>
        )}

        <h1 className="text-2xl font-bold mb-4">Edit Post</h1>

        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            required
            className="border p-2 rounded"
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="border p-2 rounded"
          />

          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded">
            Update Post
          </button>
        </form>
      </div>
    </div>
  );
}
