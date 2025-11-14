import { useState } from "react";
import { ProductCardProps } from "../types/product";
import "./ProductCard.css";

function ProductCard({ product }: ProductCardProps) {
  const [count, setCount] = useState(0);

  const isAdded = count > 0;

  const toggleAdd = () => {
    if (isAdded) {
      setCount(0);
    } else {
      setCount(1);
    }
  };

  const decrementCount = () => {
    setCount((c) => Math.max(0, c - 1));
  };

  const incrementCount = () => {
    setCount((c) => c + 1);
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card__image"
      />

      <h2 className="product-card__name">{product.name}</h2>
      <p className="product-card__price">Rp {product.price.toLocaleString()}</p>

      <button
        onClick={toggleAdd}
        className={`product-card__toggle-btn ${
          isAdded ? "product-card__toggle-btn--added" : ""
        }`}
      >
        {isAdded ? "Added" : "Add to Cart"}
      </button>

      {isAdded && (
        <div className="product-card__counter">
          <button
            onClick={decrementCount}
            className="product-card__counter-btn"
          >
            -
          </button>
          <span className="product-card__count">{count}</span>
          <button
            onClick={incrementCount}
            className="product-card__counter-btn"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
