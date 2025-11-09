"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar({ currUser }) {
  const router = useRouter();

  const handleForm = async () => {
    await fetch("http://localhost:5000/logout", {
      method: "POST",
      credentials: "include",
    });
    router.push("/");
  };
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md">
      <Link href="/posts" className="flex items-center gap-2">
        <img src="/SocioLogo.png" alt="Logo" className="w-10 h-10" />
        <h3 className="text-xl font-bold">Socio</h3>
      </Link>
      <div className="flex items-center gap-4">
        {currUser && (
          <Link href="/profile">
            <button className="w-10 h-10 rounded-full overflow-hidden">
              <img
                src={currUser.profilePhoto?.url || "/utilities/SocioLogo.png"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>
          </Link>
        )}
        <Link
          href="/posts/new"
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
        >
          Create New Post
        </Link>
        <form onSubmit={handleForm}>
          <button
            type="submit"
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded cursor-pointer"
          >
            Logout
          </button>
        </form>
      </div>
    </nav>
  );
}
