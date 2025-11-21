// frontend/src/pages/register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";

export default function Register() {
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/api/auth/register", form);
      const data = res.data;
      if (data?.user) {
        success("Account created successfully! Please login.");
        navigate("/login");
      } else {
        error(data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Server error, try again later";
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh] p-6">
      <form onSubmit={handleRegister} className="w-full max-w-md bg-white shadow-lg p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>

        <label className="block mb-2">Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        <label className="block mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        <label className="block mb-2">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Creating..." : "Register"}
        </button>
      </form>
    </div>
  );
}
