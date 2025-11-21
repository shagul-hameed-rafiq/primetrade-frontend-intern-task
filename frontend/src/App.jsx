// frontend/src/App.jsx
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import Tasks from "./pages/tasks";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            Primetrade.ai
          </Link>

          <nav className="flex space-x-6 text-sm font-medium">
            <Link to="/login" className="hover:text-blue-500">Login</Link>
            <Link to="/register" className="hover:text-blue-500">Register</Link>
            <Link to="/dashboard" className="hover:text-blue-500">Dashboard</Link>
            <Link to="/tasks" className="hover:text-blue-500">Tasks</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto p-6 w-full">
        <Routes>
          <Route path="/" element={<div className="text-center py-20">Welcome to Primetrade.ai — get started by logging in.</div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}
