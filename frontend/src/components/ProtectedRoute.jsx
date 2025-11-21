// frontend/src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

/**
 * ProtectedRoute checks for token in localStorage.
 * If token exists -> render child routes via <Outlet />
 * If not -> navigate to /login
 */
export default function ProtectedRoute() {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
