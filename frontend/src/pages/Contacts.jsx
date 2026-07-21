import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  FaUser,
  FaPhone,
  FaUsers,
  FaSearch,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import Loader from "../components/Loader";

function Contacts() {

  /* ================= STATES ================= */

  const [contacts, setContacts] = useState([]);

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    relation: "",
    phone: "",
  });

  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);

  const [deleteLoading, setDeleteLoading] = useState(null);

  /* ================= EFFECT ================= */

  useEffect(() => {
    fetchContacts();
  }, []);

  /* ================= FETCH CONTACTS ================= */

  const fetchContacts = async () => {
    try {
      const { data } = await API.get("/contacts");
      setContacts(data);
    } catch (err) {
      toast.error("Failed to load contacts");
    }
  };

  /* ================= HANDLE INPUT ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= ADD / UPDATE ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

      const payload = {
        name: form.name.trim(),
        relation: form.relation.trim(),
        phone: form.phone.trim(),
      };

      if (editId) {

        await API.put(`/contacts/${editId}`, payload);

        toast.success("Contact Updated");

      } else {

        await API.post("/contacts", payload);

        toast.success("Contact Added");

      }

      setForm({
        name: "",
        relation: "",
        phone: "",
      });

      setEditId(null);

      fetchContacts();

    } catch (err) {

      toast.error("Something went wrong");

    } finally {

      setLoading(false);

    }
  };

  /* ================= EDIT ================= */

  const handleEdit = (contact) => {

    setForm({
      name: contact.name,
      relation: contact.relation,
      phone: contact.phone,
    });

    setEditId(contact._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this contact?")) return;

    if (deleteLoading) return;

    setDeleteLoading(id);

    try {

      await API.delete(`/contacts/${id}`);

      toast.success("Contact Deleted");

      fetchContacts();

    } catch (err) {

      toast.error("Delete Failed");

    } finally {

      setDeleteLoading(null);

    }
  };

  /* ================= SEARCH ================= */

  const filteredContacts = contacts.filter((contact) => {

    const keyword = search.toLowerCase();

    return (

      contact.name.toLowerCase().includes(keyword) ||

      contact.relation.toLowerCase().includes(keyword) ||

      contact.phone.includes(search)

    );

  });

  /* ================= RETURN ================= */

  return (

    <MainLayout>
            {/* ================= HERO SECTION ================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-2xl p-8 mb-8">

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

          {/* Left */}

          <div>

            <h1 className="text-4xl md:text-5xl font-bold">

              👥 Emergency Contacts

            </h1>

            <p className="mt-4 text-blue-100 text-lg max-w-2xl leading-8">

              Manage the trusted people who will receive your emergency
              alerts during critical situations. Keep this list updated
              so help can reach you quickly.

            </p>

          </div>

          {/* Right */}

          <div className="bg-white/15 backdrop-blur-md rounded-3xl px-8 py-6 border border-white/20 min-w-[240px]">

            <div className="flex items-center gap-4">

              <div className="bg-white/20 p-4 rounded-full">

                <FaUsers className="text-4xl" />

              </div>

              <div>

                <p className="text-blue-100">
                  Total Contacts
                </p>

                <h2 className="text-5xl font-bold">
                  {contacts.length}
                </h2>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= SEARCH ================= */}

      <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-blue-100 p-4 rounded-full">

            <FaSearch className="text-blue-600 text-2xl" />

          </div>

          <div className="flex-1">

            <label className="block text-sm text-gray-500 mb-2">

              Search Contacts

            </label>

            <input
              type="text"
              placeholder="Search by name, relation or phone number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

          </div>

        </div>

      </div>
            {/* ================= ADD / UPDATE CONTACT ================= */}

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

        <div className="flex items-center gap-4 mb-8">

          <div className="bg-blue-100 p-4 rounded-full">

            <FaUser className="text-blue-600 text-2xl" />

          </div>

          <div>

            <h2 className="text-3xl font-bold">

              {editId ? "Update Contact" : "Add Emergency Contact"}

            </h2>

            <p className="text-gray-500 mt-1">

              {editId
                ? "Update your trusted contact information."
                : "Add someone who should receive your emergency alerts."}

            </p>

          </div>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Name */}

            <div>

              <label className="block font-semibold text-gray-700 mb-2">

                Full Name

              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

            {/* Relation */}

            <div>

              <label className="block font-semibold text-gray-700 mb-2">

                Relation

              </label>

              <input
                type="text"
                name="relation"
                placeholder="Brother, Friend, Parent..."
                value={form.relation}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

            {/* Phone */}

            <div>

              <label className="block font-semibold text-gray-700 mb-2">

                Phone Number

              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

          </div>

          <div className="flex flex-wrap gap-4 mt-8">

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-60 disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg"
            >

              {loading ? (
                <>
                  <Loader />
                  <span>
                    {editId ? "Updating..." : "Adding..."}
                  </span>
                </>
              ) : (
                <>
                  {editId ? "Update Contact" : "Add Contact"}
                </>
              )}

            </button>

            {editId && (

              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setForm({
                    name: "",
                    relation: "",
                    phone: "",
                  });
                }}
                className="border border-gray-300 hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold transition"
              >

                Cancel

              </button>

            )}

          </div>

        </form>

      </div>
            {/* ================= CONTACT CARDS ================= */}

      {filteredContacts.length === 0 ? (

        <></>

      ) : (

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredContacts.map((contact) => (

            <div
              key={contact._id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >

              {/* Top */}

              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-bold">

                    {contact.name.charAt(0).toUpperCase()}

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold">

                      {contact.name}

                    </h2>

                    <p className="text-blue-100">

                      {contact.relation}

                    </p>

                  </div>

                </div>

              </div>

              {/* Body */}

              <div className="p-6">

                <div className="space-y-4">

                  <div className="flex items-center gap-4">

                    <div className="bg-blue-100 p-3 rounded-full">

                      <FaPhone className="text-blue-600" />

                    </div>

                    <div>

                      <p className="text-sm text-gray-500">

                        Phone Number

                      </p>

                      <p className="font-semibold text-lg">

                        {contact.phone}

                      </p>

                    </div>

                  </div>

                </div>

                {/* Buttons */}

                <div className="grid grid-cols-2 gap-4 mt-8">

                  <button
                    onClick={() => handleEdit(contact)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-2xl flex justify-center items-center gap-2 transition-all duration-300"
                  >

                    <FaEdit />

                    Edit

                  </button>

                  <button
                    onClick={() => handleDelete(contact._id)}
                    disabled={deleteLoading === contact._id}
                    className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white py-3 rounded-2xl flex justify-center items-center gap-2 transition-all duration-300"
                  >

                    {deleteLoading === contact._id ? (

                      <>

                        <Loader />

                        <span>Deleting...</span>

                      </>

                    ) : (

                      <>

                        <FaTrash />

                        Delete

                      </>

                    )}

                  </button>

                </div>

                {/* Quick Call */}

                <a
                  href={`tel:${contact.phone}`}
                  className="mt-5 flex justify-center items-center gap-3 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl transition-all duration-300"
                >

                  <FaPhone />

                  Call Contact

                </a>

              </div>

            </div>

          ))}

        </div>

      )}
              <div className="bg-white rounded-3xl shadow-xl p-16 text-center">

          <div className="w-28 h-28 mx-auto rounded-full bg-blue-100 flex items-center justify-center">

            <FaUsers className="text-6xl text-blue-600" />

          </div>

          <h2 className="text-4xl font-bold mt-8">

            No Contacts Found

          </h2>

          <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto leading-8">

            {search
              ? "No contacts match your search. Try another name, relation or phone number."
              : "You haven't added any emergency contacts yet. Add trusted people so they can receive your SOS alerts instantly."}

          </p>

          {!search && (

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="mt-10 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg"
            >

              + Add Your First Contact

            </button>

          )}

        </div>
            </MainLayout>

  );

}

export default Contacts;