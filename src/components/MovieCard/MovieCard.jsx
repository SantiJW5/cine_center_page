import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      {movie.estreno && <span className="tag">ESTRENO</span>}

      {movie.image ? (
        <img src={movie.image} alt={movie.title} />
      ) : (
        <div className="empty-poster">
          <span>{movie.title}</span>
        </div>
      )}
    </div>
  );
}

export default MovieCard;