import ProductCard from "./productCard";
import { Product } from "../types/product";
import "./productList.css";

interface ProductListProps {
  products: Product[];
}

function ProductList({ products }: ProductListProps) {
  return (
    <div className="product-list">
      <h1 className="product-list__title">Product List</h1>

      <div className="product-list__grid">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
