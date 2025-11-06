"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Example: get flash messages from backend if needed
  useEffect(() => {
    async function fetchMessages() {
      try {
        const res = await fetch("/messages");
        if (!res.ok) return;
        const data = await res.json();
        setSuccess(data.success || "");
        setError(data.error || "");
      } catch (err) {
        console.log(err);
      }
    }
    fetchMessages();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {success && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-4">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>
      )}

      <img src="/SocioLogo.png" alt="Logo" className="w-32 mb-4" />
      <h1 className="text-4xl font-bold mb-2">Stay Social</h1>
      <h3 className="text-xl mb-6">Join today.</h3>

      <div className="flex flex-col items-center gap-4">
        <Link
          href="/signup"
          className="px-6 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          Create An Account
        </Link>
        <span>Already have an account?</span>
        <Link
          href="/login"
          className="px-6 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
