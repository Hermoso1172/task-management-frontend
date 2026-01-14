import Header from "./Header";
import { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

import Footer from "./Footer";
import DeleteModal from "./DeleteModal"; // import modal

const ViewMode = () => {
  const movie = {
    title: "Movie Title",
    year: 2023,
    directors: ["Director One", "Director Two"],
    rating: "8.5/10", // Overall movie rating
    poster: "https://via.placeholder.com/300x450",
    description:
      "This is a brief description of the movie, giving an overview of the plot, genre, and key highlights.",
    country: "USA",
    genre: "Action, Adventure",
    language: "English",
    released: "Jan 15, 2023",
    type: "Movie",
    writer: "Writer One, Writer Two",
  };

  const [openMenuIndex, setOpenMenuIndex] = useState(null);
    const [deleteModalIndex, setDeleteModalIndex] = useState(null);
    const [editIndex, setEditIndex] = useState(null); 
  const [editText, setEditText] = useState(""); 
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState("");
  const [reviews, setReviews] = useState([
    { user: "Alice", rating: 5, text: "Amazing movie!" },
    { user: "Bob", rating: 4, text: "Really enjoyed it." },
  ]);

  const addReview = () => {
    if (userReview.trim() && userRating > 0) {
      setReviews([
        ...reviews,
        { user: "You", rating: userRating, text: userReview },
      ]);
      setUserReview("");
      setUserRating(0);
    }
  };

    const handleDelete = () => {
    if (deleteModalIndex !== null) {
      setReviews(reviews.filter((_, idx) => idx !== deleteModalIndex));
      setDeleteModalIndex(null); 
    }
  };

  return (
    <div className="min-h-screen bg-[#2f3b45] text-white flex flex-col">
      {/* Header */}
      <Header viewMode={true} />

      {/* Main content */}
      <div className="px-6 mt-6 flex flex-col md:flex-row md:items-start gap-6 flex-1">
        {/* Movie Poster */}
        <div className="flex-shrink-0 flex justify-center md:w-64">
          <div className="bg-black rounded shadow w-64 aspect-[2/3] overflow-hidden">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover rounded"
            />
          </div>
        </div>

        {/* Movie Details */}
        <div className="flex-1 flex flex-col items-center text-center md:items-center md:text-center">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2">
            <h1 className="text-3xl font-bold">{movie.title}</h1>
            <span className="text-yellow-400 font-semibold text-lg bg-[#3A4750] px-3 py-1 rounded">
              {movie.rating}
            </span>
          </div>
          <p className="mt-2 text-gray-300 text-sm">
            {movie.year} &bull; Directed by {movie.directors.join(", ")}
          </p>
          <p className="mt-4 text-gray-300 text-sm max-w-md">
            {movie.description}
          </p>
        </div>

        {/* User Rating Box */}
        <div className="md:w-64 flex-shrink-0">
          <div className="bg-[#3A4750] p-4 rounded">
            <h2 className="text-lg font-bold mb-2 text-center">YOUR RATING</h2>
            <div className="flex justify-center mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setUserRating(star)}
                  className={`text-xl mr-1 cursor-pointer ${
                    star <= userRating ? "text-yellow-400" : "text-gray-600"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <hr className="border-gray-600 mb-2" />
            <textarea
              placeholder="Review or log..."
              value={userReview}
              onChange={(e) => setUserReview(e.target.value)}
              className="w-full bg-[#2f3b45] border border-gray-600 rounded p-2 text-sm resize-none mb-2 focus:outline-none"
              rows={3}
            />
            <button
              onClick={addReview}
              className="w-full bg-yellow-400 text-black font-semibold py-2 rounded hover:bg-yellow-300 transition"
            >
              Add Review
            </button>
          </div>
        </div>
      </div>

      {/* Additional Movie Info */}
      <div className="mt-6 bg-[#3A4750] p-6 rounded w-full">
        <div className="flex flex-col gap-2 text-[#F6C90E] text-sm">
          <p>
            <span className="font-semibold">Title:</span> {movie.title}
          </p>
          <p>
            <span className="font-semibold">Country:</span> {movie.country}
          </p>
          <p>
            <span className="font-semibold">Director:</span>{" "}
            {movie.directors.join(", ")}
          </p>
          <p>
            <span className="font-semibold">Genre:</span> {movie.genre}
          </p>
          <p>
            <span className="font-semibold">Language:</span> {movie.language}
          </p>
          <p>
            <span className="font-semibold">Released:</span> {movie.released}
          </p>
          <p>
            <span className="font-semibold">Type:</span> {movie.type}
          </p>
          <p>
            <span className="font-semibold">Writer:</span> {movie.writer}
          </p>
        </div>
      </div>

      {/* Review Section */}
      <div className="mt-6 w-full px-20">
        <h2 className="text-lg font-bold mb-4">REVIEWS</h2>

        {reviews.length === 0 ? (
          <p className="text-gray-400 text-center">No reviews yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {reviews.map((review, idx) => {


              return (
                <div key={idx} className="w-full relative">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <img
                          src={review.profile || "https://via.placeholder.com/32"}
                          alt={review.user}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm text-gray-400">
                          Review by <span className="text-white font-bold">{review.user}</span>
                        </span>
                        <div className="flex ml-2">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-sm ${
                                i < review.rating ? "text-yellow-400" : "text-gray-600"
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Three-dot button */}
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenuIndex(openMenuIndex === idx ? null : idx)
                          }
                          className="text-white hover:text-yellow-400 text-xl px-2"
                        >
                          …
                        </button>

                        {/* Dropdown menu */}
                        {openMenuIndex === idx && (
                          <div className="absolute right-0 mt-2 w-28 bg-[#3A4750] rounded shadow-lg z-10">
                           <button
                              onClick={() => {
                                setEditIndex(idx);       // start editing this review
                                setEditText(reviews[idx].text); // load current text
                              }}
                              className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-700"
                            >
                              <FaEdit /> Edit
                            </button>

                            <button
                              onClick={() => setDeleteModalIndex(idx)} // open delete modal
                              className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-700"
                            >
                              <FaTrash /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                {editIndex === idx ? (
                  <div className="ml-10 flex flex-col gap-2">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full bg-[#2f3b45] border border-gray-600 rounded p-2 text-sm resize-none focus:outline-none"
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const updatedReviews = [...reviews];
                          updatedReviews[idx].text = editText;
                          setReviews(updatedReviews);
                          setEditIndex(null); // close edit mode
                          setEditText("");    // reset edit text
                        }}
                        className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditIndex(null)} // cancel edit
                        className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-300 ml-10">{review.text}</p>
                )}

                  </div>
                  {idx < reviews.length - 1 && <hr className="border-t-4 border-white" />}
                </div>
              );
            })}
          </div>
        )}
      </div>



      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={deleteModalIndex !== null}
        reviewUser={deleteModalIndex !== null ? reviews[deleteModalIndex].user : ""}
        onClose={() => setDeleteModalIndex(null)}
        onConfirm={handleDelete}
      />

      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
};

export default ViewMode;
