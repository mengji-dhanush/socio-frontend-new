"use client";
import Link from "next/link";

export default function PostCard({ post, currUser }) {
  const handleDelete = () => {
    fetch(`http://localhost:5000/posts/${post.postId}`, {
      method: "DELETE",
      credentials: "include",
    });
  };
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <img
            src={post.owner?.profilePhoto?.url || "/utilities/SocioLogo.png"}
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
          <span className="font-semibold">{post.ownerEmail}</span>
        </div>
        {currUser &&
          (currUser.email === post.ownerEmail ||
            currUser.username === "admin") && (
            <div className="relative">
              <button className="text-xl font-bold">⋮</button>
              <div className="absolute right-0 mt-2 bg-white border rounded shadow-md flex flex-col">
                <Link
                  href={`/posts/${post.postId}/edit`}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  Edit Post
                </Link>
                <form onSubmit={handleDelete}>
                  <input type="hidden" name="_method" value="DELETE" />
                  <button
                    type="submit"
                    className="px-4 py-2 hover:bg-gray-100 text-left cursor-pointer"
                  >
                    Delete Post
                  </button>
                </form>
              </div>
            </div>
          )}
      </div>

      <p className="mb-2">{post.content}</p>
      {post.image?.url && (
        <img
          src={post.image.url}
          alt="Post"
          className="w-[80%] h-100 rounded mb-2"
        />
      )}

      <div className="flex justify-end">
        <Link
          href={`/posts/${post.postId}`}
          className="text-purple-500 hover:underline"
        >
          Comments
        </Link>
      </div>
    </div>
  );
}
