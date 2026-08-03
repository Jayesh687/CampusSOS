import { useEffect, useState } from "react";
import API from "../services/api";
import UserModal from "../components/UserModal";
import ConfirmModal from "../components/ConfirmModal";
import {
  toggleUserStatus,
  deleteUser,
} from "../services/adminService";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedUser, setSelectedUser] = useState(null);

  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedBlockUser, setSelectedBlockUser] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
const [selectedDeleteUser, setSelectedDeleteUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");

      setUsers(res.data.users || []);
      setFilteredUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
      alert("Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
  try {
    await deleteUser(id);
    fetchUsers();
  } catch (error) {
    console.log(error);
  }
};

  const handleToggleStatus = async (id) => {
    try {
      await toggleUserStatus(id);

      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const value = search.toLowerCase();

    setFilteredUsers(
      users.filter(
        (user) =>
          user.name?.toLowerCase().includes(value) ||
          user.email?.toLowerCase().includes(value)
      )
    );
  }, [search, users]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-2xl font-semibold">
        Loading Users...
      </div>
    );
  }

  return (
    <div>
      {/* Header */}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            👥 User Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all registered CampusSOS users.
          </p>
        </div>

        <div className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow">
          Total Users : {filteredUsers.length}
        </div>
      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search by name or email..."
        className="w-full p-3 rounded-xl border mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}

      <div className="overflow-x-auto bg-white rounded-2xl shadow">
        <table className="min-w-full">

          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Last Login</th>
              <th className="p-4 text-left">Registered</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-8 text-gray-500"
                >
                  No Users Found
                </td>
              </tr>
            ) : (

              filteredUsers.map((user) => (

                <tr
                  key={user._id}
                  onClick={() => setSelectedUser(user)}
                  className="border-b hover:bg-blue-50 cursor-pointer transition"
                >

                  <td className="p-4 font-semibold">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                <td className="p-4">

  <span
    className={`px-3 py-1 rounded-full text-sm font-semibold ${
      user.role === "admin"
        ? "bg-purple-100 text-purple-700"
        : "bg-blue-100 text-blue-700"
    }`}
  >
    {user.role === "admin" ? "👑 Admin" : "👤 User"}
  </span>

</td>

                  <td className="p-4">

  <span
    className={`px-3 py-1 rounded-full text-sm font-semibold ${
      user.isBlocked
        ? "bg-red-100 text-red-700"
        : "bg-green-100 text-green-700"
    }`}
  >
    {user.isBlocked ? "🚫 Blocked" : "🟢 Active"}
  </span>

</td>

                  <td className="p-4">
                    {user.lastLogin
                      ? new Date(user.lastLogin).toLocaleString()
                      : "Never"}
                  </td>

                  <td className="p-4">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4">

  {user.role !== "admin" && (

    <div className="flex gap-2">

      {/* Block / Unblock */}

      <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedBlockUser(user);
          setShowBlockModal(true);
        }}
        className={`px-4 py-2 rounded-lg text-white font-semibold ${
          user.isBlocked
            ? "bg-green-600 hover:bg-green-700"
            : "bg-red-600 hover:bg-red-700"
        }`}
      >
        {user.isBlocked ? "Unblock" : "Block"}
      </button>

      {/* Delete */}

      <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedDeleteUser(user);
          setShowDeleteModal(true);
        }}
        className="px-4 py-2 rounded-lg bg-gray-900 hover:bg-black text-white font-semibold"
      >
        Delete
      </button>

    </div>

  )}

</td>
                </tr>

              ))

            )}

          </tbody>

        </table>
      </div>

      {/* User Details */}

      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {/* Block Confirmation */}

      <ConfirmModal
        isOpen={showBlockModal}
        title={
          selectedBlockUser?.isBlocked
            ? "Unblock User"
            : "Block User"
        }
        message={
          selectedBlockUser
            ? `Are you sure you want to ${
                selectedBlockUser.isBlocked
                  ? "unblock"
                  : "block"
              } ${selectedBlockUser.name}?`
            : ""
        }
        confirmText={
          selectedBlockUser?.isBlocked
            ? "Unblock"
            : "Block"
        }
        cancelText="Cancel"
        danger={!selectedBlockUser?.isBlocked}
        onCancel={() => {
          setShowBlockModal(false);
          setSelectedBlockUser(null);
        }}
        onConfirm={async () => {
          await handleToggleStatus(selectedBlockUser._id);

          setShowBlockModal(false);

          setSelectedBlockUser(null);
        }}
      />

      <ConfirmModal
  isOpen={showDeleteModal}
  title="Delete User"
  message={
    selectedDeleteUser
      ? `Are you sure you want to permanently delete ${selectedDeleteUser.name}?`
      : ""
  }
  confirmText="Delete"
  cancelText="Cancel"
  danger={true}
  onCancel={() => {
    setShowDeleteModal(false);
    setSelectedDeleteUser(null);
  }}
onConfirm={async () => {
  await handleDeleteUser(selectedDeleteUser._id);

  setShowDeleteModal(false);
  setSelectedDeleteUser(null);
}}
/>

    </div>
  );
}

export default UserManagement;