import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const titles = {
    "/dashboard": "Dashboard",
    "/contacts": "Emergency Contacts",
    "/history": "SOS History",
    "/profile": "Profile",
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center bg-white shadow px-8 py-5">

      <h1 className="text-2xl font-bold">
        {titles[location.pathname]}
      </h1>

      <button
        onClick={logout}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;