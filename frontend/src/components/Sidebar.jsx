import { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaPhone,
  FaHistory,
  FaUser,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

import ConfirmModal from "./ConfirmModal";
import { AuthContext } from "../context/AuthContext";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  /* ================= USER ================= */

  const user = JSON.parse(sessionStorage.getItem("user"))|| {};

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "U";

  /* ================= MENU ================= */

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Contacts",
      path: "/contacts",
      icon: <FaPhone />,
    },
    {
      name: "History",
      path: "/history",
      icon: <FaHistory />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser />,
    },
  ];

  /* ================= LOGOUT ================= */

  const logout = () => {
  sessionStorage.removeItem("token");
sessionStorage.removeItem("user");

  setUser(null);

  navigate("/");
};

  return (
    <>
      <aside className="w-72 min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white flex flex-col shadow-2xl">
        {/* ================= LOGO ================= */}

        <div className="px-7 py-8 border-b border-slate-700/60">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
              <FaShieldAlt className="text-2xl text-white" />
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-wide">
                CampusSOS
              </h1>

              <p className="text-sm text-slate-400">
                Emergency Response System
              </p>
            </div>
          </div>
        </div>

        {/* ================= USER CARD ================= */}

        <div className="px-5 py-6">
          <div className="rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-bold shadow-lg">
                  {initials}
                </div>

                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-slate-900"></span>
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-lg truncate">
                  {user?.name || "Campus User"}
                </h2>

                <p className="text-sm text-slate-400 truncate">
                  {user?.email || "user@example.com"}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2 h-2 rounded-full bg-green-400"></span>

                  <span className="text-xs text-green-300">
                    Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= NAVIGATION ================= */}

        <div className="flex-1 px-5 pb-5">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-4 px-3">
            Navigation
          </p>

          <nav className="space-y-3">
            {menus.map((menu) => {
              const isActive = location.pathname === menu.path;

              return (
                <Link
                  key={menu.path}
                  to={menu.path}
                  className={`group relative flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/30"
                      : "hover:bg-white/10"
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-white"></span>
                  )}

                  <div
                    className={`flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-800 text-slate-300 group-hover:bg-slate-700 group-hover:text-white"
                    }`}
                  >
                    {menu.icon}
                  </div>

                  <div className="flex-1">
                    <h3
                      className={`font-semibold ${
                        isActive
                          ? "text-white"
                          : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {menu.name}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* ================= LOGOUT ================= */}

        <div className="px-5 pb-6">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 py-4 font-semibold transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/40"
          >
            <FaSignOutAlt className="text-lg" />
            Logout
          </button>
        </div>

        {/* ================= FOOTER ================= */}

        <div className="border-t border-slate-700/60 px-6 py-5">
          <div className="text-center">
            <p className="text-sm text-slate-400 font-medium">
              CampusSOS
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Emergency Response Platform
            </p>

            <div className="w-12 h-px bg-slate-700 mx-auto my-3"></div>

            <p className="text-xs text-slate-500">
              Version 1.0.0
            </p>

            <p className="text-xs text-slate-600 mt-1">
              © 2026 All Rights Reserved
            </p>
          </div>
        </div>
      </aside>

      {/* ================= CONFIRM MODAL ================= */}
      {/* <ConfirmModal
        isOpen={showLogoutModal}
        title="Logout"
        message="Are you sure you want to logout from CampusSOS?"
        confirmText="Logout"
        cancelText="Stay"
        danger={true}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={() => {
          setShowLogoutModal(false);
          logout();
        }}
      /> */}
      
    </>
    
  );
}

export default Sidebar;