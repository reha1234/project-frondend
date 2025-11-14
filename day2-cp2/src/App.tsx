import React from "react";
import { useProductSearch } from "./hooks/useProduct";
import { useDebounce } from "./hooks/usedebounce";
import { SearchInput } from "./component/searchInput";
import { ProductList } from "./component/productList";
import "./App.css";

const App: React.FC = () => {
  const { query, products, loading, error, setQuery } = useProductSearch();
  const debouncedQuery = useDebounce(query, 500);

  // Set query → otomatis memicu pencarian dalam hook
  const handleSearchChange = (value: string) => {
    setQuery(value);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Search</h1>
        <p>Find your favorite products</p>
      </header>

      <main className="app-main">
        <div className="search-section">
          <SearchInput
            value={query}
            onChange={handleSearchChange}
            placeholder="Search for products, categories, brands..."
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <ProductList products={products} loading={loading} query={query} />
      </main>
    </div>
  );
};

export default App;
