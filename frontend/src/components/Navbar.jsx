import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));

  const titles = {
    "/dashboard": "Dashboard",
    "/contacts": "Emergency Contacts",
    "/history": "SOS History",
    "/profile": "Profile",
    "/admin": "Admin Dashboard",
    "/admin/users": "User Management",
  };

 const logout = () => {
  sessionStorage.removeItem("token");
sessionStorage.removeItem("user");

  navigate("/");
};
  return (
    <div className="flex justify-between items-center bg-white shadow px-8 py-5">

      <div>
  <h1 className="text-3xl font-extrabold tracking-tight">
    <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
      CampusSOS
    </span>
  </h1>

  <div className="flex items-center gap-2 mt-1">
    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>

    <p className="text-gray-600 font-medium">
      {titles[location.pathname] || "Dashboard"} • Campus Emergency Response Platform
    </p>
  </div>
</div>

     <div className="flex items-center gap-4">

  {user?.role === "admin" && !location.pathname.startsWith("/admin") && (
    <button
      onClick={() => navigate("/admin")}
      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold transition duration-300 shadow-md"
    >
      🛡️ Admin Panel
    </button>
  )}

  <button
    onClick={logout}
    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-semibold transition duration-300 shadow-md"
  >
    🚪 Logout
  </button>

</div>

    </div>
  );
}

export default Navbar;