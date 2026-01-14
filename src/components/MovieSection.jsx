import { useState } from "react";
import MovieCard from "./MovieCard";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import "./MovieSection.css"; // import CSS for hover scrollbar

const MovieSection = ({ title }) => {
  const allMovies = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    name: `Movie ${i + 1}`,
  }));

  const [visibleCount, setVisibleCount] = useState(5); // initially 5 cards

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 5, allMovies.length)); // load next 5
  };

  return (
    <section className="relative">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-bold">{title}</h2>
      </div>

      <hr className="mb-4" />

      {/* Horizontal scroll container */}
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto hide-scrollbar-on-hover">
          {allMovies.slice(0, visibleCount).map(movie => (
            <MovieCard key={movie.id} />
          ))}
        </div>

        {/* Right Arrow overlay */}
        {visibleCount < allMovies.length && (
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full p-1 cursor-pointer
                       hover:bg-yellow-400 transition-colors"
            onClick={loadMore}
          >
            <ChevronRightIcon className="h-6 w-6 text-white hover:text-black" />
          </div>
        )}
      </div>
    </section>
  );
};

export default MovieSection;
