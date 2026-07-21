import { FaExclamationTriangle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  danger = false,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}

            <div className="bg-red-50 p-6 flex justify-center">

              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">

                <FaExclamationTriangle className="text-red-600 text-3xl" />

              </div>

            </div>

            {/* Body */}

            <div className="px-8 pb-8">

              <h2 className="text-2xl font-bold text-center mb-3">

                {title}

              </h2>

              <p className="text-gray-600 text-center">

                {message}

              </p>

              {/* Buttons */}

              <div className="flex gap-4 mt-8">

                <button
                  onClick={onCancel}
                  className="flex-1 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
                >
                  {cancelText}
                </button>

                <button
                  onClick={onConfirm}
                  className={`flex-1 py-3 rounded-xl text-white font-semibold transition ${
                    danger
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {confirmText}
                </button>

              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ConfirmModal;