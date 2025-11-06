"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { useRouter } from "next/navigation";

export default function PostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [currUser, setCurrUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const postsRes = await fetch("http://localhost:5000/posts/", {
          credentials: "include",
        });
        const postsData = await postsRes.json();
        setPosts(postsData);

        const userRes = await fetch("http://localhost:5000/me", {
          credentials: "include",
        });

        if (userRes.ok) {
          const userData = await userRes.json();
          setCurrUser(userData.user);
        } else {
          setCurrUser(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // ✅ Redirect on client-side after load
  useEffect(() => {
    if (!loading && !currUser) {
      router.push("/");
    }
  }, [loading, currUser, router]);

  if (loading) return <div className="text-center mt-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currUser={currUser} />

      <div className="max-w-3xl mx-auto mt-6 flex flex-col gap-6">
        {posts.length ? (
          posts.map((post) => (
            <PostCard key={post.postId} post={post} currUser={currUser} />
          ))
        ) : (
          <div className="text-center text-gray-500">No posts yet.</div>
        )}
      </div>
    </div>
  );
}
