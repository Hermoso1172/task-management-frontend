import { useNavigate } from "react-router-dom";

const MovieCard = ({ id, title, img }) => {
  const navigate = useNavigate();

  return (
    <div
      className="cursor-pointer w-60"
      onClick={() => navigate(`/view/${id}`)}
    >
      {/* Movie Poster */}
      <div className="bg-black rounded shadow hover:scale-105 transition cursor-pointer">
        <img
          src={img || "https://via.placeholder.com/300x450"}
          alt={title}
          className="w-full h-84 object-cover"
        />
      </div>

      {/* Movie Title below the image */}
      <div className="mt-2">
        <h3 className="text-sm font-semibold text-center text-white">
          {title || "Movie Name"}
        </h3>
      </div>
    </div>
  );
};

export default MovieCard;
