import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaHistory,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import Loader from "../components/Loader";

function History() {

  /* ================= STATES ================= */

  const [history, setHistory] = useState([]);

  const [resolveLoading, setResolveLoading] = useState(null);

  /* ================= EFFECT ================= */

  useEffect(() => {
    fetchHistory();
  }, []);

  /* ================= FETCH HISTORY ================= */

  const fetchHistory = async () => {

    try {

      const { data } = await API.get("/sos");

      setHistory(data);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load SOS history");

    }

  };

  /* ================= RESOLVE SOS ================= */

  const resolveSOS = async (id) => {

    if (resolveLoading) return;

    setResolveLoading(id);

    try {

      await API.put(`/sos/${id}`, {
        status: "Resolved",
      });

      toast.success("SOS marked as Resolved");

      fetchHistory();

    } catch (err) {

      console.log(err);

      toast.error("Failed to update SOS");

    } finally {

      setResolveLoading(null);

    }

  };

  /* ================= STATISTICS ================= */

  const activeSOS = history.filter(
    (item) => item.status === "Active"
  ).length;

  const resolvedSOS = history.filter(
    (item) => item.status === "Resolved"
  ).length;

  /* ================= RETURN ================= */

  return (

    <MainLayout>
            {/* ================= HERO SECTION ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white shadow-2xl p-8 mb-8">

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

          <div>

            <div className="flex items-center gap-4 mb-4">

              <div className="bg-white/20 p-4 rounded-full">

                <FaHistory className="text-3xl" />

              </div>

              <h1 className="text-4xl md:text-5xl font-bold">
                SOS History
              </h1>

            </div>

            <p className="text-red-100 text-lg leading-8 max-w-2xl">

              View every emergency alert you've sent, monitor their
              current status, and quickly access the recorded location
              whenever needed.

            </p>

          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl px-8 py-6 border border-white/20">

            <p className="text-red-100">
              Total Alerts
            </p>

            <h2 className="text-5xl font-bold mt-2">
              {history.length}
            </h2>

          </div>

        </div>

      </div>

      {/* ================= STATISTICS ================= */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Total Alerts
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {history.length}
              </h2>

            </div>

            <div className="bg-blue-100 p-4 rounded-full">

              <FaHistory className="text-3xl text-blue-600" />

            </div>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Active Alerts
              </p>

              <h2 className="text-4xl font-bold mt-2 text-red-600">
                {activeSOS}
              </h2>

            </div>

            <div className="bg-red-100 p-4 rounded-full">

              <FaExclamationTriangle className="text-3xl text-red-600" />

            </div>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Resolved Alerts
              </p>

              <h2 className="text-4xl font-bold mt-2 text-green-600">
                {resolvedSOS}
              </h2>

            </div>

            <div className="bg-green-100 p-4 rounded-full">

              <FaCheckCircle className="text-3xl text-green-600" />

            </div>

          </div>

        </div>

      </div>

      {/* ================= HISTORY LIST ================= */}

      {history.length > 0 && (

        <div className="space-y-8">

          {history.map((item) => (

            <div
              key={item._id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >

              <div className="bg-gradient-to-r from-gray-50 to-white border-b p-6">

                <div className="flex flex-col lg:flex-row justify-between gap-6">

                  <div>

                    <div className="flex items-center gap-3">

                      {item.status === "Active" ? (

                        <FaExclamationTriangle className="text-red-600 text-2xl" />

                      ) : (

                        <FaCheckCircle className="text-green-600 text-2xl" />

                      )}

                      <h2 className="text-2xl font-bold">

                        {item.message}

                      </h2>

                    </div>

                    <div className="flex items-center gap-3 mt-5 text-gray-500">

                      <FaCalendarAlt />

                      <span>

                        {new Date(item.createdAt).toLocaleString()}

                      </span>

                    </div>

                  </div>

                  <span
                    className={`h-fit px-6 py-3 rounded-full text-white font-semibold ${
                      item.status === "Active"
                        ? "bg-red-600"
                        : "bg-green-600"
                    }`}
                  >

                    {item.status}

                  </span>

                </div>

              </div>

              <div className="p-6">

                <div className="flex flex-wrap gap-4">

                  {item.latitude && item.longitude && (

                    <a
                      href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl flex items-center gap-3 transition-all"
                    >

                      <FaMapMarkerAlt />

                      View Location

                    </a>

                  )}

                  {item.status === "Active" ? (

                    <button
                      onClick={() => resolveSOS(item._id)}
                      disabled={resolveLoading === item._id}
                      className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-2xl flex items-center gap-3 transition-all"
                    >

                      {resolveLoading === item._id ? (

                        <>

                          <Loader />

                          <span>Resolving...</span>

                        </>

                      ) : (

                        <>
                          <FaCheckCircle />
                          Resolve Alert
                        </>

                      )}

                    </button>

                  ) : (

                    <button
                      disabled
                      className="bg-green-100 text-green-700 px-6 py-3 rounded-2xl cursor-not-allowed font-semibold"
                    >

                      ✅ Completed

                    </button>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}
            {/* ================= EMPTY STATE ================= */}

      {history.length === 0 && (

        <div className="bg-white rounded-3xl shadow-xl p-16 text-center">

          <div className="w-28 h-28 mx-auto rounded-full bg-red-100 flex items-center justify-center">

            <FaHistory className="text-6xl text-red-600" />

          </div>

          <h2 className="text-4xl font-bold mt-8">

            No SOS History Found

          </h2>

          <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto leading-8">

            You haven't sent any emergency alerts yet.
            Whenever an SOS is triggered, it will appear here along
            with its status, timestamp, and location details.

          </p>

        </div>

      )}

    </MainLayout>

  );

}

export default History;