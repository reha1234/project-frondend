import ProductCard from "./components/ProductCard";
import CartList from "./components/CartList";
import { CartProvider } from "./context/CartProvider";
import { products } from "./data/Product";

function App() {
  return (
    <CartProvider>
      <div className="p-10 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-5">Cart Management</h1>

        <div className="grid grid-cols-3 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <CartList />
      </div>
    </CartProvider>
  );
}

export default App;
