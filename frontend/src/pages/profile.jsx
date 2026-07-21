import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  FaUserCircle,
  FaEnvelope,
  FaCalendarAlt,
  FaUser,
  FaSave,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import Loader from "../components/Loader";

function Profile() {

  /* ================= STATES ================= */

  const [user, setUser] = useState({
    name: "",
    email: "",
    createdAt: "",
  });

  const [loading, setLoading] = useState(true);

  const [updateLoading, setUpdateLoading] = useState(false);

  /* ================= EFFECT ================= */

  useEffect(() => {
    fetchProfile();
  }, []);

  /* ================= FETCH PROFILE ================= */

  const fetchProfile = async () => {

    try {

      const { data } = await API.get("/auth/profile");

      setUser(data);

    } catch (err) {

      toast.error("Failed to load profile");

    } finally {

      setLoading(false);

    }

  };

  /* ================= HANDLE INPUT ================= */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  /* ================= UPDATE PROFILE ================= */

  const handleUpdate = async (e) => {

    e.preventDefault();

    if (updateLoading) return;

    setUpdateLoading(true);

    try {

      await API.put("/auth/profile", {
        name: user.name,
        email: user.email,
      });

      toast.success("Profile Updated Successfully");

    } catch (err) {

      toast.error("Failed to update profile");

    } finally {

      setUpdateLoading(false);

    }

  };

  /* ================= LOADING ================= */

  if (loading) {

    return (

      <MainLayout>

        <div className="flex flex-col justify-center items-center py-24">

          <Loader />

          <p className="mt-6 text-lg text-gray-600">

            Loading Profile...

          </p>

        </div>

      </MainLayout>

    );

  }

  /* ================= RETURN ================= */

  return (

    <MainLayout>
            {/* ================= HERO SECTION ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white shadow-2xl p-8 mb-8">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          <div>

            <h1 className="text-4xl md:text-5xl font-bold">

              My Profile

            </h1>

            <p className="mt-4 text-blue-100 text-lg max-w-2xl leading-8">

              View and manage your CampusSOS account details. Keep your
              personal information updated so emergency services and your
              trusted contacts always have accurate information.

            </p>

          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl px-8 py-6 border border-white/20">

            <p className="text-blue-100">

              Member Since

            </p>

            <h2 className="text-2xl font-bold mt-2">

              {new Date(user.createdAt).toLocaleDateString()}

            </h2>

          </div>

        </div>

      </div>

      {/* ================= PROFILE CARD ================= */}

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Top Section */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-10">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center text-5xl font-bold">

              {user.name
                ? user.name.charAt(0).toUpperCase()
                : <FaUserCircle className="text-6xl" />}

            </div>

            <div>

              <h2 className="text-4xl font-bold">

                {user.name}

              </h2>

              <p className="text-blue-100 mt-2 text-lg">

                CampusSOS Member

              </p>

              <p className="text-blue-200 mt-2">

                {user.email}

              </p>

            </div>

          </div>

        </div>

        {/* Form */}

        <form
          onSubmit={handleUpdate}
          className="p-8"
        >

          <div className="grid md:grid-cols-2 gap-8">

            {/* Name */}

            <div>

              <label className="flex items-center gap-2 font-semibold text-gray-700 mb-3">

                <FaUser className="text-blue-600" />

                Full Name

              </label>

              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

            {/* Email */}

            <div>

              <label className="flex items-center gap-2 font-semibold text-gray-700 mb-3">

                <FaEnvelope className="text-blue-600" />

                Email Address

              </label>

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

          </div>

          {/* Member Since */}

          <div className="mt-8 bg-gray-50 rounded-2xl p-5 flex items-center gap-4">

            <div className="bg-orange-100 p-4 rounded-full">

              <FaCalendarAlt className="text-orange-600 text-xl" />

            </div>

            <div>

              <p className="text-gray-500">

                Member Since

              </p>

              <p className="font-semibold text-lg">

                {new Date(user.createdAt).toLocaleDateString()}

              </p>

            </div>

          </div>

          {/* Save Button */}

          <button
            type="submit"
            disabled={updateLoading}
            className="mt-8 w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-2xl text-lg font-semibold flex justify-center items-center gap-3 transition-all duration-300 shadow-lg"
          >

            {updateLoading ? (

              <>
                <Loader />
                <span>Saving Changes...</span>
              </>

            ) : (

              <>
                <FaSave />
                Save Changes
              </>

            )}

          </button>

        </form>

      </div>
          </MainLayout>

  );

}

export default Profile;