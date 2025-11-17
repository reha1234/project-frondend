import type { Product } from "../types/Product";
import { useCart } from "../hooks/useCart";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart, loading } = useCart();

  return (
    <div className="w-full max-w-xs bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow">
      {/* Product thumbnail */}
      <div className="h-32 bg-gray-100 rounded-xl mb-4 flex items-center justify-center">
        <span className="text-gray-400 text-sm">No Image</span>
      </div>

      {/* Title */}
      <h2 className="font-semibold text-lg text-gray-800">{product.name}</h2>

      {/* Price */}
      <p className="text-gray-600 mt-1">
        Rp {product.price.toLocaleString("id-ID")}
      </p>

      {/* Button */}
      <button
        onClick={() => addToCart(product)}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-4 font-medium transition-all disabled:bg-blue-300"
      >
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
