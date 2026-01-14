import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

const SearchBar = () => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1899 }, (_, i) => 1900 + i);

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [yearClicked, setYearClicked] = useState(false);

  const [selectedRating, setSelectedRating] = useState("Highest Rating");
  const [ratingClicked, setRatingClicked] = useState(false);

  const [selectedPopular, setSelectedPopular] = useState("All Time");
  const [popularClicked, setPopularClicked] = useState(false);

  return (
    <div className="bg-[#2f3b45] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
      
      {/* Browse By */}
      <div className="flex flex-wrap sm:flex-nowrap items-center text-sm text-gray-200 gap-2 sm:gap-3 w-full sm:w-auto">
        <span className="uppercase mr-0 sm:mr-10">Browse By</span>

        {["YEAR", "RATING", "POPULAR", "GENRE", "OTHER"].map(item => (
          <select
            key={item}
            className="bg-transparent border border-gray-500 px-2 py-1 text-xs text-gray-200 focus:outline-none"
            value={
              item === "YEAR" ? selectedYear :
              item === "RATING" ? selectedRating :
              item === "POPULAR" ? selectedPopular :
              ""
            }
            onChange={e => {
              if (item === "YEAR") {
                setSelectedYear(e.target.value);
                setYearClicked(true);
                console.log("Selected YEAR:", e.target.value);
              } else if (item === "RATING") {
                setSelectedRating(e.target.value);
                setRatingClicked(true);
                console.log("Selected RATING:", e.target.value);
              } else if (item === "POPULAR") {
                setSelectedPopular(e.target.value);
                setPopularClicked(true);
                console.log("Selected POPULAR:", e.target.value);
              } else {
                console.log(`${item} selected:`, e.target.value);
              }
            }}
          >
            {item === "YEAR" ? (
              <>
                {!yearClicked && (
                  <option value={currentYear} disabled className="text-gray-400">
                    YEAR
                  </option>
                )}
                {years.map(year => (
                  <option key={year} value={year} className="text-black">
                    {year}
                  </option>
                ))}
              </>
            ) : item === "RATING" ? (
              <>
                {!ratingClicked && (
                  <option value="Highest Rating" disabled className="text-gray-400">
                    RATING
                  </option>
                )}
                <option value="Highest Rating" className="text-black">Highest Rating</option>
                <option value="Lowest Rating" className="text-black">Lowest Rating</option>
              </>
            ) : item === "POPULAR" ? (
              <>
                {!popularClicked && (
                  <option value="All Time" disabled className="text-gray-400">
                    POPULAR
                  </option>
                )}
                <option value="All Time" className="text-black">All Time</option>
                <option value="This Week" className="text-black">This Week</option>
                <option value="This Month" className="text-black">This Month</option>
                <option value="This Year" className="text-black">This Year</option>
              </>
            ) : (
              <option className="text-black">{item}</option>
            )}
          </select>
        ))}
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-64">
        <input
          className="w-full bg-transparent border border-gray-500 text-gray-200 pl-3 pr-8 py-1 text-sm focus:outline-none"
        />
        <MagnifyingGlassIcon className="h-4 w-4 absolute right-2 top-1.5 text-gray-300" />
      </div>
    </div>
  );
};

export default SearchBar;
