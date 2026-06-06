import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in
  if (!token) {
    return <Navigate to="/login" />;
  }

  // only host/admin allowed
  if (role !== "host" && role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;