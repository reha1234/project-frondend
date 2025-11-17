import { useCart } from "../hooks/useCart";
import CartItem from "./CartItem";

export default function CartList() {
  const { cart } = useCart();

  return (
    <div className="w-full max-w-md mt-6">
      <h2 className="text-xl font-bold mb-2">Cart</h2>

      {cart.length === 0 && <p className="text-gray-500">Cart masih kosong.</p>}

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
