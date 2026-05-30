import { useParams, Navigate } from 'react-router-dom';
import { movies } from '../../data/movies';
import './MovieDetail.css';

function MovieDetail() {
  const { slug } = useParams();

  const movie = movies.find((item) => item.slug === slug);

  if (!movie) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="movie-detail-page">
      <section className="movie-detail-container">
        
        <div className="movie-top">
          <div className="movie-poster-box">
            <img src={movie.poster} alt={movie.title} className="movie-detail-poster" />
          </div>

          <div className="movie-trailer-box">
            <iframe
              src={movie.trailer}
              title={`Trailer de ${movie.title}`}
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <section className="movie-info">
          <h1>{movie.title}</h1>

          <p><strong>Género:</strong> {movie.genre}</p>
          <p><strong>Duración:</strong> {movie.duration}</p>

          <span className="age-badge">{movie.age}</span>

          <button className="synopsis-button">
            Sinopsis⌄
          </button>

          <p className="synopsis-text">
            {movie.synopsis}
          </p>
        </section>

        <section className="movie-dates">
          <button className="date-arrow">‹</button>

          <div className="dates-list">
            {movie.dates.map((date) => (
              <div
                key={`${date.day}-${date.number}`}
                className={date.active ? 'date-card active' : 'date-card'}
              >
                <span>{date.day}</span>
                <strong>{date.number}</strong>
                <small>{date.month}</small>
              </div>
            ))}
          </div>

          <button className="date-arrow">›</button>
        </section>

        <div className="separator"></div>

        <section className="movie-formats">
          <h2>Formatos</h2>

          <div className="formats-list">
            {movie.formats.map((format, index) => (
              <button
                key={format}
                className={index === 0 ? 'active' : ''}
              >
                {format}
              </button>
            ))}
          </div>
        </section>

        <section className="movie-times">
          <h2>Horarios</h2>

          <div className="times-list">
            {movie.times.map((time) => (
              <button key={time}>
                {time}
              </button>
            ))}
          </div>
        </section>

      </section>
    </main>
  );
}

export default MovieDetail;