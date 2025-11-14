import ProductList from "./component/productList";
import { products } from "./data/products";
import "./App.css";

function App() {
  return (
    <div className="app">
      <ProductList products={products} />
    </div>
  );
}

export default App;
