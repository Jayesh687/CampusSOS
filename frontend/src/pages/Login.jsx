import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
} from "react-icons/fa";

import { loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import Loader from "../components/Loader";

function Login() {

  const navigate = useNavigate();

  const { setUser } = useContext(AuthContext);

  /* ================= STATES ================= */

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  /* ================= HANDLE INPUT ================= */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  /* ================= LOGIN ================= */

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

   const data = await loginUser(form);

console.log("FULL RESPONSE:", data);

sessionStorage.setItem("token", data.token);
sessionStorage.setItem("user", JSON.stringify(data.user));

console.log("After storing token:", sessionStorage.getItem("token"));
console.log("After storing user:", sessionStorage.getItem("user"));

console.log("Full Response:", data);
console.log("Token:", data.token);
console.log("User:", data.user);

console.log("Stored Token:", sessionStorage.getItem("token"));
console.log("Stored User:", sessionStorage.getItem("user"));

setUser(data.user);

toast.success(data.message);

if (data.user.role === "admin") {
  navigate("/dashboard"); // Admin starts on the user dashboard
} else {
  navigate("/dashboard");
}

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Login Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  /* ================= RETURN ================= */

  return (
        <div className="min-h-screen flex bg-gray-100">

      {/* ================= LEFT PANEL ================= */}

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white p-16 flex-col justify-between">

        <div>

          <div className="flex items-center gap-4">

            <div className="bg-white/20 p-4 rounded-2xl">

              <FaShieldAlt className="text-4xl" />

            </div>

            <h1 className="text-5xl font-bold">

              CampusSOS

            </h1>

          </div>

          <h2 className="text-4xl font-bold mt-20 leading-tight">

            Stay Safe.
            <br />
            Stay Connected.

          </h2>

          <p className="text-blue-100 text-lg mt-8 leading-8 max-w-lg">

            CampusSOS helps students instantly notify trusted contacts
            during emergencies, share their live location, and maintain
            a secure SOS history — all from one platform.

          </p>

        </div>

        <div className="text-blue-100">

          © 2026 CampusSOS • Emergency Assistance Platform

        </div>

      </div>

      {/* ================= RIGHT PANEL ================= */}

      <div className="flex-1 flex items-center justify-center p-8">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

          <div className="text-center">

            <div className="w-24 h-24 mx-auto rounded-full bg-blue-100 flex items-center justify-center">

              <FaShieldAlt className="text-5xl text-blue-600" />

            </div>

            <h2 className="text-4xl font-bold mt-6">

              Welcome Back

            </h2>

            <p className="text-gray-500 mt-3">

              Login to continue using CampusSOS.

            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            {/* Email */}

            <div>

              <label className="font-semibold text-gray-700 mb-2 block">

                Email Address

              </label>

              <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-blue-500">

                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-4 outline-none rounded-2xl"
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="font-semibold text-gray-700 mb-2 block">

                Password

              </label>

              <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-blue-500">

                <FaLock className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-4 outline-none rounded-2xl"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="text-gray-500 hover:text-blue-600"
                >

                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}

                </button>

              </div>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-2xl text-lg font-semibold flex justify-center items-center gap-3 transition-all duration-300 shadow-lg"
            >

              {loading ? (

                <>
                  <Loader />
                  <span>Logging in...</span>
                </>

              ) : (

                "Login"

              )}

            </button>

            <p className="text-center text-gray-600">

              Don't have an account?{" "}

              <Link
                to="/register"
                className="text-blue-600 font-semibold hover:text-blue-700"
              >

                Register

              </Link>

            </p>

          </form>

        </div>

      </div>

    </div>
      );

}

export default Login;