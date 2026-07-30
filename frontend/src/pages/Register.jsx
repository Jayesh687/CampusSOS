import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
} from "react-icons/fa";

import { registerUser } from "../services/authService";
import Loader from "../components/Loader";

function Register() {

  const navigate = useNavigate();

  /* ================= STATES ================= */

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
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

  /* ================= REGISTER ================= */

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

     const data = await registerUser(form);

toast.success(data.message);

      navigate("/");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Registration Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  /* ================= RETURN ================= */

  return (
        <div className="min-h-screen flex bg-gray-100">

      {/* ================= LEFT PANEL ================= */}

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-700 via-emerald-600 to-cyan-500 text-white p-16 flex-col justify-between">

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

            Join CampusSOS.
            <br />
            Stay Protected.

          </h2>

          <p className="text-green-100 text-lg mt-8 leading-8 max-w-lg">

            Create your CampusSOS account to securely manage emergency
            contacts, send instant SOS alerts, and track your emergency
            history anytime, anywhere.

          </p>

        </div>

        <div className="text-green-100">

          © 2026 CampusSOS • Emergency Assistance Platform

        </div>

      </div>

      {/* ================= RIGHT PANEL ================= */}

      <div className="flex-1 flex items-center justify-center p-8">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

          <div className="text-center">

            <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center">

              <FaShieldAlt className="text-5xl text-green-600" />

            </div>

            <h2 className="text-4xl font-bold mt-6">

              Create Account

            </h2>

            <p className="text-gray-500 mt-3">

              Join CampusSOS and stay prepared for emergencies.

            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            {/* Name */}

            <div>

              <label className="font-semibold text-gray-700 mb-2 block">

                Full Name

              </label>

              <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-green-500">

                <FaUser className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-4 outline-none rounded-2xl"
                />

              </div>

            </div>

            {/* Email */}

            <div>

              <label className="font-semibold text-gray-700 mb-2 block">

                Email Address

              </label>

              <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-green-500">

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
            {/* Phone */}

<div>
  <label className="font-semibold text-gray-700 mb-2 block">
    Phone Number
  </label>

  <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-green-500">

    <FaPhone className="text-gray-400" />

    <input
      type="tel"
      name="phone"
      value={form.phone}
      onChange={handleChange}
      placeholder="Enter your phone number"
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

              <div className="flex items-center border border-gray-200 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-green-500">

                <FaLock className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full px-4 py-4 outline-none rounded-2xl"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-green-600 transition"
                >

                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}

                </button>

              </div>

            </div>

            {/* Register Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-2xl text-lg font-semibold flex justify-center items-center gap-3 transition-all duration-300 shadow-lg"
            >

              {loading ? (

                <>
                  <Loader />
                  <span>Creating Account...</span>
                </>

              ) : (

                "Create Account"

              )}

            </button>

            <p className="text-center text-gray-600">

              Already have an account?{" "}

              <Link
                to="/"
                className="text-green-600 font-semibold hover:text-green-700"
              >

                Login

              </Link>

            </p>

          </form>

        </div>

      </div>

    </div>
      );

}

export default Register;