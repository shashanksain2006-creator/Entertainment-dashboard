import { useContext, useState } from "react";
import { MovieContext } from "../context/MovieContext";

const GENRE_OPTIONS = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "Horror",
  "Musical",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Sport",
  "Thriller",
  "War",
  "Western"
];

const Home = () => {
  const { movies, deleteMovie, addMovie } = useContext(MovieContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newMovie, setNewMovie] = useState({ title: "", genre: "", rating: "" });

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRatingClass = (rating) => {
    const r = parseInt(rating);
    if (r <= 3) return "rating-low";
    if (r <= 6) return "rating-medium";
    return "rating-high";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.genre && newMovie.rating) {
      addMovie(newMovie);
      setNewMovie({ title: "", genre: "", rating: "" });
      setShowForm(false);
    }
  };

  return (
    <div className="container">
      <h1>Entertainment Dashboard</h1>
      <p>Manage your favorite movies and shows in one place</p>

      <div className="main-layout">
        <div className="movies-section">
          <div className="section-header">
            <button className="btn" onClick={() => setShowForm(!showForm)}>
              {showForm ? "Close" : "Add Movie"}
            </button>
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-bar"
            />
          </div>

          <div className="grid">
            {filteredMovies.length === 0 ? (
              <div className="empty-state">
                <p>{movies.length === 0 ? "No movies yet!" : "No matches found"}</p>
              </div>
            ) : (
              filteredMovies.map((movie) => (
                <div className="card" key={movie.id}>
                  <button className="delete-btn" onClick={() => deleteMovie(movie.id)}>×</button>
                  <h3>{movie.title}</h3>
                  <p>Genre: {movie.genre}</p>
                  <div className="rating-wheel-container">
                    <svg className="rating-wheel" viewBox="0 0 100 100">
                      <circle className="wheel-bg" cx="50" cy="50" r="40" />
                      <circle 
                        className="wheel-progress" 
                        cx="50" 
                        cy="50" 
                        r="40"
                        strokeDasharray={`${movie.rating * 25.13} 251.3`}
                      />
                    </svg>
                    <span className="rating-text">{movie.rating}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {showForm && (
          <div className="form-section">
            <div className="form-container">
              <h2>Add New Movie</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Movie Name"
                  value={newMovie.title}
                  onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                  required
                />
                <select
                  value={newMovie.genre}
                  onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
                  required
                >
                  <option value="">Select Genre</option>
                  {GENRE_OPTIONS.map((genre) => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Rating (1-10)"
                  value={newMovie.rating}
                  onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
                  min="1"
                  max="10"
                  required
                />
                <button type="submit">Save Movie</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;