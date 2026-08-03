import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAdminDashboard,
  getRecentSOS,
  resolveSOS,
} from "../services/adminService";

import {
  FaUsers,
  FaBell,
  FaCheckCircle,
  FaAddressBook,
  FaUserShield,
  FaUserCheck,
  FaUserSlash,
} from "react-icons/fa";
import SOSChart from "../components/SOSChart";
import SOSMap from "../components/SOSMap";
import socket from "../services/socket";
import alarmSound from "../assets/audio/alarm.mp3";
import EmergencyModal from "../components/EmergencyModal";

const showNotification = () => {
  if (Notification.permission === "granted") {
    new Notification("🚨 Emergency Alert!", {
      body: "A new SOS request has been received.",
      icon: "/vite.svg",
    });
  }
};

function Admin() {
  const navigate = useNavigate();
  const [recentSOS, setRecentSOS] = useState([]);

 const [stats, setStats] = useState({
  totalUsers: 0,
  totalAdmins: 0,
  activeUsers: 0,
  blockedUsers: 0,
  activeSOS: 0,
  resolvedSOS: 0,
  totalContacts: 0,
});

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const alarmRef = useRef(new Audio(alarmSound));
  const [selectedSOS, setSelectedSOS] = useState(null);

  // Fetch Dashboard
// Fetch Dashboard
const fetchDashboard = async () => {
  try {
    const dashboardData = await getAdminDashboard();
    setStats(dashboardData);

    const sosData = await getRecentSOS();
    setRecentSOS(sosData);

    const latestActiveSOS = sosData
      .filter((sos) => sos.status === "Active")
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )[0];

    if (latestActiveSOS) {
      setSelectedSOS(latestActiveSOS);
    }
  } catch (error) {
    console.error(error);
  }
};
  // Resolve SOS
  const handleResolve = async (id) => {
  try {
    await resolveSOS(id);

    setSelectedSOS(null);

    fetchDashboard();
  } catch (error) {
    console.error(error);
  }
};
 useEffect(() => {
  fetchDashboard();

  if (Notification.permission !== "granted") {
  Notification.requestPermission();
}
socket.on("newSOS", async () => {
  console.log("🚨 New SOS Received");

  alarmRef.current.currentTime = 0;
  alarmRef.current.play().catch(() => {});

  showNotification();

  await fetchDashboard();
});

  socket.on("sosResolved", () => {
    console.log("✅ SOS Resolved");
    fetchDashboard();
  });

  return () => {
    socket.off("newSOS");
    socket.off("sosResolved");
  };
}, []);

  // Search + Filter
  const filteredSOS = recentSOS.filter((sos) => {
    const matchesSearch =
      (sos.user?.name || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (sos.user?.email || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || sos.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
        {/* Header */}
{/* Header */}
<div className="mb-8 flex justify-between items-center">
  <div>
    <h1 className="text-4xl font-bold text-slate-800">
      🛡️ Admin Dashboard
    </h1>

    <p className="text-gray-500 mt-2">
      Monitor users, emergency alerts and campus safety in real time.
    </p>
  </div>

  <button
    onClick={() => navigate("/admin/users")}
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
  >
    User Management
  </button>
</div>

{/* Users Overview */}

<h2 className="text-2xl font-bold mt-8 mb-5">
  👥 Users Overview
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Total Users</h3>
        <p className="text-4xl font-bold text-blue-600 mt-2">
          {stats.totalUsers}
        </p>
      </div>
      <FaUsers className="text-5xl text-blue-600" />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Admins</h3>
        <p className="text-4xl font-bold text-purple-600 mt-2">
          {stats.totalAdmins}
        </p>
      </div>
      <FaUserShield className="text-5xl text-purple-600" />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Active Users</h3>
        <p className="text-4xl font-bold text-green-600 mt-2">
          {stats.activeUsers}
        </p>
      </div>
      <FaUserCheck className="text-5xl text-green-600" />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Blocked Users</h3>
        <p className="text-4xl font-bold text-red-600 mt-2">
          {stats.blockedUsers}
        </p>
      </div>
      <FaUserSlash className="text-5xl text-red-600" />
    </div>
  </div>

</div>

{/* Emergency Overview */}

<h2 className="text-2xl font-bold mt-10 mb-5">
  🚨 Emergency Overview
</h2>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Active SOS</h3>
        <p className="text-4xl font-bold text-red-600 mt-2">
          {stats.activeSOS}
        </p>
      </div>
      <FaBell className="text-5xl text-red-600" />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Resolved SOS</h3>
        <p className="text-4xl font-bold text-green-600 mt-2">
          {stats.resolvedSOS}
        </p>
      </div>
      <FaCheckCircle className="text-5xl text-green-600" />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-indigo-600">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">Total Contacts</h3>
        <p className="text-4xl font-bold text-indigo-600 mt-2">
          {stats.totalContacts}
        </p>
      </div>
      <FaAddressBook className="text-5xl text-indigo-600" />
    </div>
  </div>

</div>

{/* Charts */}
<SOSChart
  active={stats.activeSOS}
  resolved={stats.resolvedSOS}
/>

{/* Live Campus Map */}
<SOSMap />

{/* Recent SOS Section */}
<div className="bg-white rounded-2xl shadow-lg p-6 mt-8 hover:shadow-2xl transition duration-300">

  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

    <h2 className="text-2xl font-bold text-slate-800">
      🚨 Recent SOS Alerts
    </h2>

    <div className="flex flex-col md:flex-row gap-3">

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All</option>
        <option value="Active">Active</option>
        <option value="Resolved">Resolved</option>
      </select>

    </div>

  </div>

  {/* Table */}
  <div className="overflow-x-auto">

    <table className="w-full border-collapse">

      <thead>

        <tr className="bg-gray-100">

          <th className="p-3 text-left">User</th>

          <th className="p-3 text-left">Status</th>

          <th className="p-3 text-left">Latitude</th>

          <th className="p-3 text-left">Longitude</th>

          <th className="p-3 text-left">Location</th>

          <th className="p-3 text-left">Date</th>

          <th className="p-3 text-left">Action</th>

        </tr>

      </thead>

      <tbody>
                {filteredSOS.length > 0 ? (
          filteredSOS.map((sos) => (
            <tr
              key={sos._id}
              className="border-b hover:bg-gray-50 transition"
            >
              {/* User */}
              <td className="p-3 font-medium">
                <div>{sos.user?.name || "N/A"}</div>
                <div className="text-sm text-gray-500">
                  {sos.user?.email || ""}
                </div>
              </td>

              {/* Status */}
              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
                    sos.status === "Active"
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                >
                  {sos.status}
                </span>
              </td>

              {/* Latitude */}
              <td className="p-3">
                {Number(sos.latitude).toFixed(5)}
              </td>

              {/* Longitude */}
              <td className="p-3">
                {Number(sos.longitude).toFixed(5)}
              </td>

              {/* Map */}
              <td className="p-3">
                <a
                  href={`https://www.google.com/maps?q=${sos.latitude},${sos.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"
                >
                  View Map
                </a>
              </td>

              {/* Date */}
              <td className="p-3">
                {new Date(sos.createdAt).toLocaleString()}
              </td>

              {/* Action */}
              <td className="p-3">
                {sos.status === "Active" ? (
                  <button
                    onClick={() => handleResolve(sos._id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    Resolve
                  </button>
                ) : (
                  <span className="text-green-600 font-semibold">
                    ✓ Resolved
                  </span>
                )}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="7"
              className="text-center py-8 text-gray-500"
            >
              No SOS alerts found.
            </td>
          </tr>
        )}
              </tbody>

    </table>

  </div>

</div>

      <EmergencyModal
        sos={selectedSOS}
        onClose={() => setSelectedSOS(null)}
        onResolve={handleResolve}
      />
    </div>
  );
}

export default Admin;