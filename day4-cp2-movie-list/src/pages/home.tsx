import { useEffect, useState } from "react";
import MovieGrid from "../components/movieGrid";

interface Movie {
  id: number;
  title: string;
  description: string;
  year: number;
  poster: string;
}

const Home: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchMovies = async (): Promise<void> => {
      try {
        // Fake API: Gunakan data dummy atau ganti dengan API nyata
        const dummyMovies: Movie[] = [
          {
            id: 1,
            title: "Inception",
            description: "A mind-bending thriller",
            year: 2010,
            poster: "https://via.placeholder.com/300x400?text=Inception",
          },
          {
            id: 2,
            title: "The Dark Knight",
            description: "Batman fights crime",
            year: 2008,
            poster: "https://via.placeholder.com/300x400?text=Dark+Knight",
          },
          // Tambah lebih banyak dummy data
        ];
        setMovies(dummyMovies);
        // Jika pakai API nyata: const response = await axios.get<Movie[]>('https://api.themoviedb.org/...'); setMovies(response.data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-6">Movie List</h1>
      <MovieGrid movies={movies} />
    </div>
  );
};

export default Home;
