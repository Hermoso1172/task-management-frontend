import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieSection from "./components/MovieSection";
import PopularReviews from "./components/PopularReviews";
import ViewMode from "./components/ViewMode";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#2f3b45] text-white">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <SearchBar />
                <div className="px-6 mt-6 space-y-12">
                  <MovieSection title="NEW ON CINERATE" />
                  <MovieSection title="POPULAR ON CINERATE" />
                  <PopularReviews />
                </div>
              </>
            }
          />
          <Route path="/view/:id" element={<ViewMode />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;