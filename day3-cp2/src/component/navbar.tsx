import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <header className="bg-white shadow p-4 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex justify-between">
        <h1 className="text-xl font-bold">E-Commerce Store</h1>

        <nav className="flex gap-3">
          <Button asChild variant="outline">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/products">Products</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/cart">Cart</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
