// frontend/src/pages/login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/api/auth/login", form);
      const data = res.data;
      if (data?.token) {
        localStorage.setItem("token", data.token);
        success("Logged in successfully!");
        navigate("/dashboard");
      } else {
        error(data.message || "Login failed");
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
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white shadow-lg p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4">Login</h2>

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
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
