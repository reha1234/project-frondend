import { useCart } from "../hooks/useCart";
import CartItem from "../components/CartItem";

export default function CartPage() {
  const { cart } = useCart();

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-5">Your Cart</h1>

      {cart.length === 0 && (
        <p className="text-gray-500 text-center">Cart masih kosong.</p>
      )}

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      {cart.length > 0 && (
        <div className="bg-white shadow p-4 rounded-xl mt-5 border text-right">
          <h2 className="text-lg font-semibold">
            Total: Rp {total.toLocaleString("id-ID")}
          </h2>
        </div>
      )}
    </div>
  );
}
