import { useState, useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { useNavigate } from "react-router-dom";

const AddMovie = () => {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  const { addMovie } = useContext(MovieContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addMovie({ title, genre, rating });
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Add Movie</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Rating (1-10)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddMovie;