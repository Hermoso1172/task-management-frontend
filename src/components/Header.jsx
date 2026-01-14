import { UserIcon } from "@heroicons/react/24/outline";

const Header = ({ viewMode = false }) => {
  return (
    <header className="bg-[#3a4a55] text-white px-6 py-4 flex justify-between items-center">
      {/* Left */}
      <div className="flex items-center gap-2 text-xl font-bold">
        <span className="text-2xl">🎞️</span>
        <span>CineRate</span>
      </div>

      {/* Right */}
      {viewMode ? (
        <div className="flex items-center gap-4">
          {/* Profile pic */}
          <img
            src="https://via.placeholder.com/32"
            alt="Profile"
            className="w-8 h-8 rounded-full"
          />
          {/* Username */}
          <span className="text-sm uppercase">Bertabatumbakal</span>
          {/* Reviews */}
          <button className="px-3 py-1 border border-gray-500 rounded text-sm hover:bg-gray-700 transition">
            Reviews
          </button>
          {/* Search bar */}
          <div className="relative w-48">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-transparent border border-gray-500 text-gray-200 pl-3 pr-8 py-1 text-sm focus:outline-none rounded"
            />
          </div>
          {/* Sign out */}
          <button className="bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded">
            Sign Out
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <UserIcon className="h-5 w-5" />
          <span className="text-sm uppercase">Bertabatumbakal</span>
          <button className="bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded">
            SIGN OUT
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
