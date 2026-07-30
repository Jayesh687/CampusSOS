export default function EmergencyModal({
  sos,
  onClose,
  onResolve,
}) {
  if (!sos) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-[500px]">

        <h2 className="text-3xl font-bold text-red-600 text-center mb-6">
          🚨 Emergency Alert
        </h2>

        <div className="space-y-3">

         <p>
  <strong>Name:</strong> {sos.user?.name || "N/A"}
</p>

<p>
  <strong>Email:</strong> {sos.user?.email || "N/A"}
</p>

          <p>
            <strong>Status:</strong> {sos.status}
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {new Date(sos.createdAt).toLocaleString()}
          </p>

        </div>

        <div className="flex justify-between mt-8">

          <a
            href={`https://www.google.com/maps?q=${sos.latitude},${sos.longitude}`}
            target="_blank"
            rel="noreferrer"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            📍 View Map
          </a>

          <button
            onClick={() => onResolve(sos._id)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Resolve
          </button>

          <button
            onClick={onClose}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}