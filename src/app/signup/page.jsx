"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    dob: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dob = new Date(form.dob);
    const age = new Date().getFullYear() - dob.getFullYear();
    if (age < 18) {
      setError("You must be at least 18 years old to sign up.");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      setSuccess("Account created successfully!");
      router.push("/login");
    } catch (err) {
      setError(err.message);
    }
  };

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

      <h1 className="text-2xl font-bold mb-4">Create your account</h1>
      <img src="/SocioLogo.png" alt="Logo" className="w-24 mb-4" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="Enter username"
          name="username"
          value={form.username}
          onChange={handleChange}
          pattern="^[a-zA-Z0-9_]{3,30}$"
          title="3-30 chars, letters/numbers/_ only"
          required
          className="border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$"
          title="8+ chars, uppercase, lowercase, number & special"
          required
          className="border p-2 rounded"
        />
        <label htmlFor="dob">Date of birth</label>
        <input
          type="date"
          name="dob"
          id="dob"
          value={form.dob}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <button className="bg-purple-500 text-white p-2 rounded hover:bg-purple-600">
          Signup
        </button>
      </form>

      <p className="mt-4">
        Already a Socion?{" "}
        <button
          className="text-purple-500 hover:underline"
          onClick={() => router.push("/login")}
        >
          Login
        </button>
      </p>
    </div>
  );
}
