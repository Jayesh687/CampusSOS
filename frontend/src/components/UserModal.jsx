function UserModal({ user, onClose }) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-[500px] p-8">

        <h2 className="text-3xl font-bold mb-6 text-slate-800">
          👤 User Details
        </h2>

        <div className="space-y-4">

          <div>
            <span className="font-semibold">Name:</span> {user.name}
          </div>

          <div>
            <span className="font-semibold">Email:</span> {user.email}
          </div>

          <div>
            <span className="font-semibold">Role:</span> {user.role}
          </div>

          <div>
            <span className="font-semibold">Status:</span>{" "}
            {user.isBlocked ? "Blocked" : "Active"}
          </div>

          <div>
            <span className="font-semibold">Phone:</span>{" "}
            {user.phone || "-"}
          </div>

          <div>
            <span className="font-semibold">Registered:</span>{" "}
            {user.createdAt
              ? new Date(user.createdAt).toLocaleString()
              : "-"}
          </div>

          <div>
            <span className="font-semibold">Last Login:</span>{" "}
            {user.lastLogin
              ? new Date(user.lastLogin).toLocaleString()
              : "Never"}
          </div>

        </div>

        <div className="flex justify-end mt-8">

          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}

export default UserModal;