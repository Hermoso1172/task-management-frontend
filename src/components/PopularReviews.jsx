import { useState } from "react";
import ReviewCard from "./ReviewCard";

const PopularReviews = () => {
  const initialMovies = [
    {
      id: 1,
      title: "Stranger Things 5: The Finale",
      year: 2025,
      rating: 4.5,
      likes: 400000,
      poster: "https://via.placeholder.com/90x135",
    },
    {
      id: 2,
      title: "Movie B",
      year: 2024,
      rating: 3.5,
      likes: 120000,
      poster: "https://via.placeholder.com/90x135",
    },
    {
      id: 3,
      title: "Movie C",
      year: 2023,
      rating: 5.0,
      likes: 150000,
      poster: "https://via.placeholder.com/90x135",
    },
    {
      id: 4,
      title: "Movie D",
      year: 2022,
      rating: 2.5,
      likes: 100000,
      poster: "https://via.placeholder.com/90x135",
    },
  ];

  const [movies, setMovies] = useState(initialMovies);

  // Update rating dynamically
  const handleRatingChange = (id, newRating) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, rating: newRating } : movie
      )
    );
  };

  // Sort by rating descending whenever rendered
  const sortedMovies = [...movies].sort((a, b) => b.rating - a.rating);

  return (
    <section className="bg-[#36424c] px-6 py-5">
      <h2 className="text-sm uppercase text-gray-200 mb-2">
        Popular Reviews This Week
      </h2>

      <div className="border-t border-gray-500 mb-6" />

      {/* TWO CARDS PER ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedMovies.map((movie) => (
          <ReviewCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            year={movie.year}
            poster={movie.poster}
            rating={movie.rating}
            likes={movie.likes}
            onRatingChange={handleRatingChange}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularReviews;
