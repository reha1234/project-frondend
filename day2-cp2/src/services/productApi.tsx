// services/productApi.ts
import axios from "axios";
import type { Product } from "../type/type";

const API_BASE_URL = "https://dummyjson.com/products";

export const productApi = {
  searchProducts: async (
    query: string,
    signal?: AbortSignal
  ): Promise<Product[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/search`, {
        params: {
          q: query,
          limit: 20,
        },
        signal, // Pass AbortSignal ke axios
      });
      return response.data.products;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log("Request canceled:", error.message);
        throw error; // Re-throw cancellation error
      }
      console.error("API Error:", error);
      throw new Error("Failed to search products");
    }
  },
};
