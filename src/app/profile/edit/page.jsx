"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function EditProfilePage() {
  const [currUser, setCurrUser] = useState(null);
  const [bio, setBio] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("http://localhost:5000/me");
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        setCurrUser(data);
        setBio(data.bio || "");
      } catch (err) {
        setError(err.message);
      }
    }
    fetchUser();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("bio", bio);
    if (profilePhoto) formData.append("profilePhoto", profilePhoto);

    try {
      const res = await fetch("http://localhost:5000/profile/edit", {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to update profile");
      setSuccess("Profile updated successfully!");
      router.refresh();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!currUser) return <div className="text-center mt-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currUser={currUser} />
      <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
        {success && (
          <div className="bg-green-100 text-green-700 p-2 rounded mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
            {error}
          </div>
        )}

        <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <label>Username:</label>
          <p className="text-gray-700">@{currUser.username}</p>

          <label>Email:</label>
          <p className="text-gray-700">{currUser.email}</p>

          <label>Bio:</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="border p-2 rounded"
          />

          <label>Upload Profile Picture:</label>
          <input
            type="file"
            onChange={(e) => setProfilePhoto(e.target.files[0])}
          />

          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
