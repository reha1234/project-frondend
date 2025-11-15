import { Link } from "react-router-dom";
import { useAuth } from "../context/UseAuth";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold text-blue-600">
        MovieList
      </Link>

      {/* Menu */}
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/favorites" className="hover:text-blue-600">
          Favorites
        </Link>

        {/* Login / Logout Button */}
        {isAuthenticated ? (
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
