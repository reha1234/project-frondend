import { useAuth } from "../context/useAuth";
import ProductCard from "../components/productCard";

const products = [
  {
    id: 1,
    title: "Laptop Gaming",
    description: "Powerful laptop for gaming",
    category: "Electronics",
    price: 15000000,
    image: "https://via.placeholder.com/300",
    rating: { rate: 4.8, count: 200 },
  },
  {
    id: 2,
    title: "Keyboard Mechanical",
    description: "RGB blue switch keyboard",
    category: "Accessories",
    price: 800000,
    image: "https://via.placeholder.com/300",
    rating: { rate: 4.5, count: 120 },
  },
  {
    id: 3,
    title: "Headset RGB",
    description: "Surround sound headset",
    category: "Accessories",
    price: 500000,
    image: "https://via.placeholder.com/300",
    rating: { rate: 4.2, count: 85 },
  },
];

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="text-center py-16 text-gray-700 dark:text-gray-300">
        Please login to see products.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Welcome, {user?.name}! 👋
      </h1>

      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
        Product Catalog
      </h2>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Home;
