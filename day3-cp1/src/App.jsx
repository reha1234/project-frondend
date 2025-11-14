import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import PostDetail from "./pages/PostDetail";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <nav className="bg-primary text-white p-4 flex justify-between items-center">
        <h1 className="font-title text-xl font-semibold">My Blog</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
          <Link to="/about" className="hover:text-accent">
            About
          </Link>
        </div>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </div>
    </div>
  );
}
