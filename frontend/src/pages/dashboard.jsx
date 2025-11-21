// frontend/src/pages/dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const { error } = useToast();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await api.get("/api/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("fetchProfile err:", err);
      const msg = err?.response?.data?.message || "Failed to load profile";
      error(msg);
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          className="bg-red-600 text-white px-4 py-2 rounded"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="bg-white shadow p-6 rounded-xl">
        <h2 className="text-xl font-semibold">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="mt-3 text-sm text-gray-500">Member since: {new Date(user.createdAt).toLocaleString()}</p>
        <p className="mt-1 text-sm text-gray-500">
          User ID: <span className="font-mono text-black">{user._id}</span>
        </p>
      </div>
    </div>
  );
}
