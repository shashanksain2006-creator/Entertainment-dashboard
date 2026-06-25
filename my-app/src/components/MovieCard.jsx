const MovieCard = ({ movie, onDelete }) => {
  if (!movie) return null;

  return (
    <div className="card">
      <h3>{movie.title}</h3>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.rating}</p>

      <button onClick={() => onDelete(movie.id)}>
        Delete
      </button>
    </div>
  );
};

export default MovieCard;