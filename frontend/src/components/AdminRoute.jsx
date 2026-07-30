import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = JSON.parse(sessionStorage.getItem("user"));

  console.log("Current URL:", window.location.pathname);
  console.log("User:", user);

  if (!user) {
    console.log("Redirecting because user is null");
    return <Navigate to="/" replace />;
  }

  if (user.role !== "admin") {
    console.log("Redirecting because role is", user.role);
    return <Navigate to="/dashboard" replace />;
  }

  console.log("Admin route allowed");
  return children;
}

export default AdminRoute;