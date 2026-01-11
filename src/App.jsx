import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MyCourses from "./pages/MyCourses";
import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import { getUserFromToken } from "./utils/auth";

export default function App() {
  const user = getUserFromToken();

  return (
    <>
      <Navbar />

      <Routes>
        {/* PUBLIC */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />

        {/* USER */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <MyCourses />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* DEFAULT */}
       <Route
  path="/"
  element={
    user ? (
      user.role === "admin" ? (
        <Navigate to="/admin" />
      ) : (
        <Navigate to="/dashboard" />
      )
    ) : (
      <Navigate to="/login" />
    )
  }
/>

      </Routes>
    </>
  );
}
