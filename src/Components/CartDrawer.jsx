import { FaTimes } from "react-icons/fa";

export default function CartDrawer({ isOpen, onClose }) {
  return (
    <>
      {/* OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={onClose}
        />
      )}

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Your cart</h2>
          <button onClick={onClose}>
            <FaTimes className="text-gray-600 text-xl" />
          </button>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col items-center justify-center text-center px-6 h-[80%]">
          <h3 className="text-lg font-semibold mb-2">
            Your cart is empty
          </h3>
          <p className="text-gray-500 mb-6">
            Not sure where to start? <br />
            Try these collections:
          </p>

          <button
            onClick={onClose}
            className="border px-6 py-3 rounded hover:bg-gray-100 transition"
          >
            Continue shopping
          </button>

          <p className="mt-10 text-sm text-gray-600">
            Have an account?{" "}
            <span className="text-green-700 font-semibold cursor-pointer">
              Log in
            </span>{" "}
            to check out faster.
          </p>
        </div>
      </div>
    </>
  );
}
