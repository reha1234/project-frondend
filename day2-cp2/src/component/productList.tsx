import React from "react";
import type { Product } from "../type/type";
import { ProductCard } from "./productCard";

interface ProductListProps {
  products: Product[];
  loading: boolean;
  query: string;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  loading,
  query,
}) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Searching products...</p>
      </div>
    );
  }

  if (!query.trim()) {
    return (
      <div className="empty-state">
        <p>Enter a product name to start searching</p>
      </div>
    );
  }

  if (products.length === 0 && query.trim()) {
    return (
      <div className="empty-state">
        <p>No products found for "{query}"</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="results-info">
        Found {products.length} products for "{query}"
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
