import React from "react";

interface Movie {
  id: number;
  title: string;
  description: string;
  year: number;
  poster: string;
}

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="w-full max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-bold">{movie.title}</h2>
        <p className="text-gray-600 mt-2">{movie.description}</p>
        <p className="text-sm text-gray-500 mt-2">Year: {movie.year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
