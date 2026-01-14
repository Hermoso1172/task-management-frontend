import { useState, useEffect } from "react";
import { FaSpinner } from "react-icons/fa";

const DeleteModal = ({ isOpen, onClose, onConfirm }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setDeleted(false);
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleDelete = () => {
    setIsDeleting(true);

    // simulate deleting animation
    setTimeout(() => {
      setIsDeleting(false);
      setDeleted(true); // show success message
    }, 1500);
  };

  const handleOk = () => {
    // now actually delete in parent after success is shown
    onConfirm(); 
    onClose(); // close modal
  };

  const handleClose = () => {
    onClose(); // close modal without deleting
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blurred overlay */}
      <div
        className="absolute inset-0 bg-[#3A4750]/60 backdrop-blur-md"
        onClick={handleClose}
      ></div>

      {/* Modal content */}
      <div className="relative bg-[#2f3b45] rounded-lg p-6 w-96 text-center z-10 shadow-lg">
        {/* Confirmation content */}
        {!isDeleting && !deleted && (
          <>
            <h1 className="text-xl font-bold mb-4">
              Are you sure you want to delete this review?
            </h1>
            <p className="text-red-500 mb-6">
              This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleClose}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-[#F6C90E] hover:brightness-90 text-black px-4 py-2 rounded transition flex items-center gap-2"
              >
                Delete Review
              </button>
            </div>
          </>
        )}

        {/* Deleting animation */}
        {isDeleting && (
          <div className="flex flex-col items-center gap-4">
            <FaSpinner className="animate-spin text-2xl text-[#F6C90E]" />
            <p>Deleting ...</p>
          </div>
        )}

        {/* Success message */}
        {deleted && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-white font-semibold">Your review has been deleted</p>
            <button
              onClick={handleOk}
              className="bg-[#F6C90E] hover:brightness-90 text-black px-4 py-2 rounded transition"
            >
              OK
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteModal;
