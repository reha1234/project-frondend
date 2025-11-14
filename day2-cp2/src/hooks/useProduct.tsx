import { useState, useEffect, useRef } from "react";
import type { SearchState } from "../type/type";
import { productApi } from "../services/productApi";

export const useProductSearch = () => {
  const [state, setState] = useState<SearchState>({
    query: "",
    products: [],
    loading: false,
    error: null,
  });

  const controllerRef = useRef<AbortController | null>(null);

  const executeSearch = async () => {
    const debouncedQuery = state.query.trim();

    if (!debouncedQuery) {
      setState((prev) => ({ ...prev, products: [], loading: false }));
      return;
    }

    if (controllerRef.current) controllerRef.current.abort();
    controllerRef.current = new AbortController();

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const products = await productApi.searchProducts(
        debouncedQuery,
        controllerRef.current.signal
      );

      setState((prev) => ({
        ...prev,
        loading: false,
        products,
      }));
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setState((prev) => ({
        ...prev,
        loading: false,
        products: [],
        error: err.message,
      }));
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      executeSearch();
    }, 500);

    return () => clearTimeout(delay);
  }, [state.query]);

  const setQuery = (q: string) => {
    setState((prev) => ({ ...prev, query: q }));
  };

  return {
    query: state.query,
    products: state.products,
    loading: state.loading,
    error: state.error,
    setQuery,
  };
};
