import { Outlet, Link } from "react-router-dom";
import { Button } from "./component/ui/button";

export default function App() {
  return (
    <div>
      <header className="flex items-center justify-between p-4 shadow bg-white">
        <h1 className="text-xl font-bold">E-Commerce Store</h1>
        <nav className="flex gap-3">
          <Button asChild>
            <Link to="/">Home</Link>
          </Button>
          <Button asChild>
            <Link to="/products">Products</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/cart">Cart</Link>
          </Button>
        </nav>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
