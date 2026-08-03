import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = JSON.parse(sessionStorage.getItem("user"));

  console.log("====== ADMIN ROUTE ======");
  console.log("Current URL:", window.location.pathname);
  console.log("User:", user);

  if (!user) {
    console.log("❌ No user found");
    return <Navigate to="/" replace />;
  }

  if (user.role !== "admin") {
    console.log("❌ Not admin");
    return <Navigate to="/dashboard" replace />;
  }

  console.log("✅ Admin allowed");

  return children;
}

export default AdminRoute;