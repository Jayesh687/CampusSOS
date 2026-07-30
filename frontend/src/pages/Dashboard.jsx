import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  FaBell,
  FaExclamationTriangle,
  FaCheckCircle,
  FaPhone,
  FaUser,
  FaHistory,
  FaShieldAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import SOSChart from "../components/SOSChart";
import Loader from "../components/Loader";
import StatCard from "../components/StatCard";
import { createSOS } from "../services/sosService";

function Dashboard() {
  const navigate = useNavigate();

  // ================= USER =================

  const user = JSON.parse(sessionStorage.getItem("user"));

  // ================= STATES =================

  const [stats, setStats] = useState({
    totalSOS: 0,
    activeSOS: 0,
    resolvedSOS: 0,
  });

  const [contactCount, setContactCount] = useState(0);

  const [recentSOS, setRecentSOS] = useState([]);

  const [emergencyType, setEmergencyType] =
    useState("Medical Emergency");

  // Loading while sending SOS

  const [loading, setLoading] = useState(false);

  // Page loading state
  const [pageLoading, setPageLoading] = useState(true);

  // ================= USE EFFECT =================

  useEffect(() => {
    fetchDashboardData();
  }, []);
    // ================= GREETING =================

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";
    if (hour < 17) return "Good Afternoon 🌤️";

    return "Good Evening 🌙";
  };

  // ================= FETCH DASHBOARD DATA =================

  const fetchDashboardData = async () => {
    try {
      // Fetch Dashboard Statistics
      const statsRes = await API.get("/sos/dashboard");
      setStats(statsRes.data);

      // Fetch Total Contacts
      try {
        const contactRes = await API.get("/contacts/count");
        setContactCount(contactRes.data.totalContacts);
      } catch (error) {
        console.error("Contacts count fetch failed:", error);
      }

      // Fetch Recent SOS History
      const historyRes = await API.get("/sos");
      setRecentSOS(historyRes.data.slice(0, 5));
    } catch (error) {
      console.error("Dashboard fetch failed:", error);
      toast.error("Failed to load dashboard. Check if backend is running.");
    } finally {
      setPageLoading(false);
    }
  };
    // ================= SEND SOS =================

  const sendSOS = () => {
    if (loading) return;

const confirmSOS = window.confirm(
  "⚠️ Are you sure you want to send an emergency SOS alert?\n\nYour current location will be shared with your emergency contacts."
);

if (!confirmSOS) return;

if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const response = await createSOS({
  latitude: position.coords.latitude,
  longitude: position.coords.longitude,
  message: emergencyType,
});
          toast.success(response.data.message);

          // Refresh Dashboard
          fetchDashboardData();
        } catch (error) {
          console.log(error);

          toast.error("Failed to send SOS alert.");
        } finally {
          setLoading(false);
        }
      },

      (error) => {
        console.log(error);

        toast.error("Please allow location access.");

        setLoading(false);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // ================= UI =================

  return (
    <MainLayout>
      {pageLoading ? (
        <div className="flex justify-center items-center min-h-[60vh]">
          <Loader />
        </div>
      ) : (
        <>
      {/* ================= HERO BANNER ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl mb-10">

        {/* Background Glow */}

        <div className="absolute -top-10 -right-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>

        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">

          {/* Left */}

          <div>

            <h3 className="text-xl font-medium text-blue-100">
              {getGreeting()}
            </h3>

            <h1 className="text-5xl font-extrabold mt-2">
              {user?.name}
            </h1>

            <p className="mt-4 text-blue-100 text-lg">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            <p className="mt-6 max-w-xl text-blue-50 leading-8">

              CampusSOS helps you instantly notify your emergency contacts
              with your live location whenever immediate assistance is needed.

            </p>

          </div>

          {/* Right Card */}

          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 w-full lg:w-96 border border-white/20">

            <h3 className="text-2xl font-bold mb-4">
              🚨 Safety Reminder
            </h3>

            <p className="text-blue-100 leading-7">

              Use the SOS button only during genuine emergencies.
              Your current location and selected emergency type will
              be shared immediately for faster assistance.

            </p>

            <div className="mt-6 flex items-center justify-between">

              <div>

                <p className="text-sm text-blue-200">
                  Emergency Contacts
                </p>
                <h2 className="text-3xl font-bold">
                  {contactCount}
                </h2>
              </div>

              <div className="bg-white/20 rounded-full p-5">

                <FaShieldAlt className="text-4xl" />

              </div>

            </div>

          </div>

        </div>

      </div>
            {/* ================= DASHBOARD STATS ================= */}

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        {/* Total SOS */}

        <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-6 text-white">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-blue-100 text-lg font-semibold">
                Total SOS
              </h3>
              <h1 className="text-6xl font-bold mt-3">
                {stats.totalSOS}
              </h1>
            </div>

            <div className="bg-white/20 p-5 rounded-full">

              <FaBell className="text-5xl" />

            </div>

          </div>

        </div>

        {/* Active SOS */}

        <div className="bg-gradient-to-br from-red-600 to-red-400 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-6 text-white">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-red-100 text-lg font-semibold">
                Active SOS
              </h3>
              <h1 className="text-6xl font-bold mt-3">
                {stats.activeSOS}
              </h1>

            </div>

            <div className="bg-white/20 p-5 rounded-full">

              <FaExclamationTriangle className="text-5xl" />

            </div>

          </div>

        </div>

        {/* Resolved SOS */}

        <div className="bg-gradient-to-br from-green-600 to-green-400 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-6 text-white">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-green-100 text-lg font-semibold">
                Resolved SOS
              </h3>
              <h1 className="text-6xl font-bold mt-3">
                {stats.resolvedSOS}
              </h1>

            </div>

            <div className="bg-white/20 p-5 rounded-full">

              <FaCheckCircle className="text-5xl" />

            </div>

          </div>

        </div>

        {/* Emergency Contacts */}

        <div className="bg-gradient-to-br from-purple-600 to-indigo-500 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-6 text-white">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-purple-100 text-lg font-semibold">
                Emergency Contacts
              </h3>
              <h1 className="text-6xl font-bold mt-3">
                {contactCount}
              </h1>
            </div>

            <div className="bg-white/20 p-5 rounded-full">

              <FaPhone className="text-5xl" />

            </div>

          </div>

        </div>

      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mt-10 bg-white rounded-3xl shadow-xl p-8">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              SOS Analytics
            </h2>

            <p className="text-gray-500 mt-2">
              Overview of all emergency alerts.
            </p>

          </div>

        </div>

        <div className="w-full h-[350px]">
  <SOSChart
    active={stats.activeSOS}
    resolved={stats.resolvedSOS}
  />
</div>

      </div>
            {/* ================= SOS SECTION ================= */}

      <div className="mt-10 rounded-3xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 shadow-2xl overflow-hidden">

        <div className="grid lg:grid-cols-2 gap-10 items-center p-10">

          {/* Left */}

          <div>

            <h2 className="text-4xl font-bold text-white">
              🚨 Emergency Response Center
            </h2>

            <p className="mt-4 text-red-100 text-lg leading-8">

              Select the emergency type and instantly notify your
              emergency contacts with your live location.

            </p>

            <div className="mt-8">

              <div className="flex flex-col items-center mt-8">

  <button
    onClick={sendSOS}
    disabled={loading}
    className="w-56 h-56 rounded-full bg-white text-red-600 border-8 border-red-200 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex flex-col items-center justify-center disabled:opacity-60"
  >
    {loading ? (
      <>
        <span className="text-4xl">⏳</span>
        <span className="text-xl font-bold mt-2">
          Sending...
        </span>
      </>
    ) : (
      <>
        <span className="text-6xl">🚨</span>

        <span className="text-3xl font-bold mt-2">
          SOS
        </span>

        <span className="text-sm mt-2">
          Tap to Send Alert
        </span>
      </>
    )}
  </button>

  <div className="w-full mt-10">

    <label className="text-white font-semibold text-lg">
      Emergency Type
    </label>

    <select
      value={emergencyType}
      onChange={(e) => setEmergencyType(e.target.value)}
      className="mt-3 w-full rounded-xl bg-white text-gray-800 p-4 text-lg"
    >
      <option>Medical Emergency</option>
      <option>Fire</option>
      <option>Security Threat</option>
      <option>Accident</option>
      <option>Harassment</option>
      <option>Natural Disaster</option>
      <option>Other</option>
    </select>

  </div>

</div>
</div>
</div>
          {/* Right */}

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">

            <h3 className="text-3xl font-bold text-white">

              ⚠ Safety Guidelines

            </h3>

            <ul className="mt-6 space-y-5 text-red-100 leading-7">

              <li>
                ✅ Use SOS only during genuine emergencies.
              </li>

              <li>
                📍 Your live location will be shared automatically.
              </li>

              <li>
                📞 Emergency contacts will be notified instantly.
              </li>

              <li>
                🚑 Stay calm and wait for assistance.
              </li>

            </ul>

            <div className="mt-8 bg-white/15 rounded-2xl p-5">

              <h4 className="font-bold text-xl text-white">
                Remember
              </h4>

              <p className="mt-2 text-red-100">

                False emergency alerts may delay help for
                someone who truly needs immediate assistance.

              </p>

            </div>

          </div>

        </div>

      </div>
            {/* ================= QUICK ACTIONS ================= */}

      <div className="mt-10">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              Quick Actions
            </h2>

            <p className="text-gray-500 mt-2">
              Access frequently used features instantly.
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Contacts */}

          <div
            onClick={() => navigate("/contacts")}
            className="group cursor-pointer rounded-3xl bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition">

              <FaPhone className="text-4xl text-blue-600 group-hover:text-white transition" />

            </div>

            <h3 className="text-2xl font-bold mt-6">
              Emergency Contacts
            </h3>

            <p className="text-gray-500 mt-3 leading-7">

              Add, update and manage the people who should
              receive your emergency alerts.

            </p>

            <button className="mt-6 text-blue-600 font-semibold group-hover:translate-x-2 transition">

              Open →

            </button>

          </div>

          {/* History */}

          <div
            onClick={() => navigate("/history")}
            className="group cursor-pointer rounded-3xl bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

              <FaHistory className="text-4xl text-green-600 group-hover:text-white transition" />

            </div>

            <h3 className="text-2xl font-bold mt-6">
              SOS History
            </h3>

            <p className="text-gray-500 mt-3 leading-7">

              View every emergency alert you've sent,
              including status, date and location.

            </p>

            <button className="mt-6 text-green-600 font-semibold group-hover:translate-x-2 transition">

              View History →

            </button>

          </div>

          {/* Profile */}

          <div
            onClick={() => navigate("/profile")}
            className="group cursor-pointer rounded-3xl bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center group-hover:bg-purple-600 transition">

              <FaUser className="text-4xl text-purple-600 group-hover:text-white transition" />

            </div>

            <h3 className="text-2xl font-bold mt-6">
              My Profile
            </h3>

            <p className="text-gray-500 mt-3 leading-7">

              Update your personal details,
              account information and preferences.

            </p>

            <button className="mt-6 text-purple-600 font-semibold group-hover:translate-x-2 transition">

              Manage Profile →

            </button>

          </div>
          <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all">

  <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mb-6">

    🗺️

  </div>

  <h2 className="text-3xl font-bold">
    Offline Maps
  </h2>

  <p className="text-gray-500 mt-4 leading-8">

    Download the campus map for offline navigation during emergencies.

  </p>

  <button
    onClick={() => navigate("/offline-map")}
    className="mt-8 text-yellow-600 font-semibold hover:underline"
  >
    Open Maps →
  </button>

</div>

        </div>

      </div>
            {/* ================= EMERGENCY HELPLINES ================= */}

      <div className="mt-10">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              Emergency Helplines
            </h2>

            <p className="text-gray-500 mt-2">
              One-tap access to important emergency services.
            </p>

          </div>

        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          {/* Police */}

          <a
            href="tel:112"
            className="group bg-gradient-to-br from-blue-600 to-blue-400 rounded-3xl text-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center">

              <span className="text-5xl">
                👮
              </span>

            </div>

            <h3 className="text-2xl font-bold mt-6">
              Police
            </h3>

            <p className="mt-2 text-blue-100">
              National Emergency
            </p>

            <div className="mt-6 flex justify-between items-center">

              <span className="text-3xl font-bold">
                112
              </span>

              <span className="font-semibold">
                Call →
              </span>

            </div>

          </a>

          {/* Ambulance */}

          <a
            href="tel:108"
            className="group bg-gradient-to-br from-red-600 to-red-400 rounded-3xl text-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center">

              <span className="text-5xl">
                🚑
              </span>

            </div>

            <h3 className="text-2xl font-bold mt-6">
              Ambulance
            </h3>

            <p className="mt-2 text-red-100">
              Medical Emergency
            </p>

            <div className="mt-6 flex justify-between items-center">

              <span className="text-3xl font-bold">
                108
              </span>

              <span className="font-semibold">
                Call →
              </span>

            </div>

          </a>

          {/* Fire Brigade */}

          <a
            href="tel:101"
            className="group bg-gradient-to-br from-orange-500 to-orange-400 rounded-3xl text-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center">

              <span className="text-5xl">
                🔥
              </span>

            </div>

            <h3 className="text-2xl font-bold mt-6">
              Fire Brigade
            </h3>

            <p className="mt-2 text-orange-100">
              Fire Emergency
            </p>

            <div className="mt-6 flex justify-between items-center">

              <span className="text-3xl font-bold">
                101
              </span>

              <span className="font-semibold">
                Call →
              </span>

            </div>

          </a>

          {/* Campus Security */}

          <a
            href="tel:100"
            className="group bg-gradient-to-br from-green-600 to-green-400 rounded-3xl text-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center">

              <FaShieldAlt className="text-5xl" />

            </div>

            <h3 className="text-2xl font-bold mt-6">
              Campus Security
            </h3>

            <p className="mt-2 text-green-100">
              University Security
            </p>

            <div className="mt-6 flex justify-between items-center">

              <span className="text-3xl font-bold">
                100
              </span>

              <span className="font-semibold">
                Call →
              </span>

            </div>

          </a>

        </div>

      </div>
            {/* ================= RECENT SOS ================= */}

      <div className="mt-10 bg-white rounded-3xl shadow-xl p-8">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              Recent SOS Activity
            </h2>

            <p className="text-gray-500 mt-2">
              Your latest emergency alerts and their current status.
            </p>

          </div>

          <button
            onClick={() => navigate("/history")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"
          >
            View Full History
          </button>

        </div>

        {recentSOS.length === 0 ? (

          <div className="py-20 text-center">

            <div className="text-7xl mb-5">
              📭
            </div>

            <h3 className="text-3xl font-bold">
              No SOS Alerts Yet
            </h3>

            <p className="text-gray-500 mt-3">

              Whenever you send an emergency alert,
              it will appear here.

            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {recentSOS.map((item) => (

              <div
                key={item._id}
                className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >

                <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

                  {/* Left Side */}

                  <div className="flex gap-5">

                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl ${
                        item.status === "Active"
                          ? "bg-red-600"
                          : "bg-green-600"
                      }`}
                    >

                      {item.status === "Active" ? (
                        <FaExclamationTriangle />
                      ) : (
                        <FaCheckCircle />
                      )}

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold">
                        {item.message}
                      </h3>

                      <p className="text-gray-500 mt-2">

                        {new Date(item.createdAt).toLocaleString()}

                      </p>

                    </div>

                  </div>

                  {/* Right Side */}

                  <div className="flex flex-wrap gap-4 items-center">

                    <span
                      className={`px-5 py-2 rounded-full font-semibold text-white ${
                        item.status === "Active"
                          ? "bg-red-600"
                          : "bg-green-600"
                      }`}
                    >
                      {item.status}
                    </span>

                    <a
                      href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition"
                    >

                      <FaMapMarkerAlt />

                      View Location

                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
            {/* ================= FOOTER ================= */}

      <footer className="mt-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl overflow-hidden">

        <div className="grid lg:grid-cols-3 gap-10 p-10">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold">
              🚨 CampusSOS
            </h2>

            <p className="text-gray-300 mt-4 leading-7">

              CampusSOS is an emergency response platform that helps
              students quickly notify emergency contacts and share
              their live location during critical situations.

            </p>

          </div>

          {/* Features */}

          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Features
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>✅ Instant SOS Alerts</li>

              <li>📍 Live Location Sharing</li>

              <li>📞 Emergency Contacts</li>

              <li>📊 SOS Analytics</li>

              <li>🛡 Campus Safety</li>

            </ul>

          </div>

          {/* Emergency */}

          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Emergency Numbers
            </h3>

            <div className="space-y-3 text-gray-300">

              <p>
                👮 Police : 112
              </p>

              <p>
                🚑 Ambulance : 108
              </p>

              <p>
                🔥 Fire : 101
              </p>

              <p>
                🛡 Campus Security : 100
              </p>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-700">

          <div className="flex flex-col md:flex-row justify-between items-center px-10 py-6">

            <p className="text-gray-400">

              © 2026 CampusSOS. All Rights Reserved.

            </p>

            <p className="text-gray-400 mt-3 md:mt-0">

              Developed by <span className="font-semibold text-white">Jayesh Kumar</span>

            </p>

          </div>

        </div>

      </footer>
        </>
      )}
    </MainLayout>
  );
}

export default Dashboard;