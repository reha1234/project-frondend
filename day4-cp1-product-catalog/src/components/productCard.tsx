import React from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void; // Optional callback for future cart functionality
}

const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, onAddToCart }) => {
    const handleAdd = () => {
      if (onAddToCart) onAddToCart(product);
      // Placeholder: In a real app, this would add to cart
    };

    return (
      <article className="card hover:shadow-xl transition-shadow duration-200 border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
        <div className="h-48 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain"
            loading="lazy"
          />
        </div>
        <h3 className="font-semibold text-sm line-clamp-2 mb-2 text-gray-900 dark:text-white">
          {product.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          {product.category}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg text-green-600 dark:text-green-400">
            ${product.price}
          </span>
          <button
            onClick={handleAdd}
            className="px-3 py-1 rounded-lg text-sm border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label={`Add ${product.title} to cart`}
          >
            Add
          </button>
        </div>
      </article>
    );
  }
);

ProductCard.displayName = "ProductCard";

export default ProductCard;
