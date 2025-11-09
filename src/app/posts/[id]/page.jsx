"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function ShowPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [currUser, setCurrUser] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [postRes, userRes] = await Promise.all([
          fetch("http://localhost:5000/me", { credentials: "include" }),
          fetch(`http://localhost:5000/posts/${id}`, {
            credentials: "include",
          }),
        ]);

        if (!postRes.ok || !userRes.ok) throw new Error("Failed to fetch data");

        const postData = await postRes.json();
        const userData = await userRes.json();

        setPost(postData);
        setCurrUser(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment) return;

    try {
      const res = await fetch(`http://localhost:5000/posts/${id}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: comment }),
      });

      if (!res.ok) throw new Error("Failed to add comment");

      const updatedPost = await res.json();
      setPost(updatedPost);
      setComment("");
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
      <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded shadow">
        <div className="flex items-center gap-2 mb-4">
          <img
            src={post.owner.profilePhoto.url}
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
          <span className="font-semibold">{post.owner.username}</span>
        </div>

        <p className="mb-4">{post.content}</p>
        {post.image?.url && (
          <img
            src={post.image.url}
            alt="Post"
            className="w-full rounded mb-4"
          />
        )}

        <form onSubmit={handleAddComment} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 border p-2 rounded"
            required
          />
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded">
            Comment
          </button>
        </form>

        <div className="flex flex-col gap-3">
          {post.comments.map((c) => (
            <div
              key={c._id}
              className="flex justify-between items-start bg-gray-100 p-2 rounded"
            >
              <div className="flex gap-2 items-center">
                <img
                  src={c.author.profilePhoto.url}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <span className="font-semibold">{c.author.username}</span>
                  <p>{c.content}</p>
                </div>
              </div>
              {(currUser?._id === c.author._id ||
                currUser?.username === "admin") && (
                <form
                  action={`/api/posts/${id}/comment/${c._id}`}
                  method="POST"
                >
                  <input type="hidden" name="_method" value="DELETE" />
                  <button className="text-red-500 hover:underline">
                    Delete
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
