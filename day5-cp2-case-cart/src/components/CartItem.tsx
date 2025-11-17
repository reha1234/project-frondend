import type { CartItem as CartItemType } from "../types/CartItem";
import { useCart } from "../hooks/useCart";

export default function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem, loading } = useCart();

  return (
    <div className="bg-white p-4 border rounded-lg shadow-sm flex justify-between items-center mb-3">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-gray-600 text-sm">
          Rp {item.price.toLocaleString("id-ID")}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={loading || item.quantity <= 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:bg-gray-100"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          disabled={loading}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          +
        </button>

        <button
          onClick={() => removeItem(item.id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}
