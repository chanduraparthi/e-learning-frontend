import { Navigate } from "react-router-dom";
import { getUserFromToken } from "../utils/auth";

export default function ProtectedRoute({ children }) {
  const user = getUserFromToken();
  return user ? children : <Navigate to="/login" />;
}
