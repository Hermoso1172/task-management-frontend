import { HandThumbUpIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarOutline } from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";
import { useState } from "react";

const ReviewCard = ({
  id,
  rating,
  likes,
  title,
  year,
  poster,
  onRatingChange, // pass function to update rating in parent
}) => {
  const [liked, setLiked] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const toggleLike = () => setLiked(!liked);

  const stars = [1, 2, 3, 4, 5];

  const getStarFill = (starIndex) => {
    const current = hoverRating || rating;
    if (current >= starIndex) return "full";
    if (current + 0.5 === starIndex) return "half";
    return "empty";
  };

  return (
    <div className="flex items-center gap-4 py-4">
      {/* Poster */}
      <div className="w-[90px] h-[135px] bg-gray-200 rounded overflow-hidden flex-shrink-0">
        <img src={poster} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex flex-col justify-between h-[135px] flex-1">
        <div>
          <h3 className="font-semibold text-sm leading-tight mb-1">{title}</h3>
          <p className="text-xs text-gray-300 mb-2">{year}</p>

          {/* Stars */}
          <div className="flex items-center gap-1 cursor-pointer">
            {stars.map((star) => {
              const fill = getStarFill(star);
              return (
                <div key={star} className="relative w-6 h-6">
                  {/* Clickable halves */}
                  <div
                    className="absolute left-0 top-0 w-1/2 h-full z-10"
                    onMouseEnter={() => setHoverRating(star - 0.5)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => onRatingChange(id, star - 0.5)}
                  />
                  <div
                    className="absolute right-0 top-0 w-1/2 h-full z-10"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => onRatingChange(id, star)}
                  />

                  {/* Star visual */}
                  {fill === "full" ? (
                    <StarSolid className="w-6 h-6 text-yellow-400" />
                  ) : fill === "half" ? (
                    <StarSolid
                      className="w-6 h-6 text-yellow-400 relative"
                      style={{ clipPath: "inset(0 50% 0 0)" }}
                    />
                  ) : (
                    <StarOutline className="w-6 h-6 text-gray-400" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Likes */}
        <div
          className="flex items-center gap-2 text-xs cursor-pointer"
          onClick={toggleLike}
        >
          <HandThumbUpIcon
            className={`h-4 w-4 transition-colors ${
              liked ? "text-red-500" : "text-gray-300"
            }`}
          />
          <span className={liked ? "text-red-500" : "text-gray-300"}>
            {Number(likes).toLocaleString()} likes
          </span>
        </div>
      </div>

      {/* Rating Display */}
      <div className="ml-auto pr-4 flex items-center h-[135px]">
        <span className="text-2xl font-bold">{rating.toFixed(1)}</span>
      </div>
    </div>
  );
};

export default ReviewCard;
