import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import "./App.css";
function MoviesList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getData() {
      const res = await fetch("/api/movies");
      const data = await res.json();
      setMovies(data);
    }
    getData();
  }, []);

  if (!movies.length) return <p className="loading">Loading movies…</p>;

  return (
    <div className="container">
      <h1 className="title">Movies</h1>
      <div className="grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="card">
            <h3>{movie.title}</h3>
            <p className="tagline">{movie.tagline}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const res = await fetch(`/api/movies/${id}`);
      const data = await res.json();
      setMovie(data);
    }
    getMovie();
  }, [id]);

  if (!movie) return <p className="loading">Loading movie details…</p>;

  return (
    <div className="container">
      <div className="detail-card">
        <h2>{movie.title}</h2>
        {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}

        <p><strong>Original Title:</strong> {movie.original_title || "N/A"}</p>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
        <p><strong>Runtime:</strong> {movie.runtime ? `${movie.runtime} minutes` : "N/A"}</p>
        <p><strong>Status:</strong> {movie.status || "N/A"}</p>
        <p><strong>Vote Average:</strong> {movie.vote_average ?? "N/A"}</p>
        <p><strong>Vote Count:</strong> {movie.vote_count ?? "N/A"}</p>

        
        {movie.overview && (
          <div className="overview">
            <h3>Overview</h3>
            <p>{movie.overview}</p>
          </div>
        )}

        <Link to="/" className="back-link">← Back to list</Link>
      </div>
    </div>
  );
}
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MoviesList />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </Router>
  );
}
