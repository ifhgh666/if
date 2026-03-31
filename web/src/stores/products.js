import { defineStore } from "pinia";
import { api } from "../lib/api.js";

export const useProductsStore = defineStore("products", {
  state: () => ({
    products: [],
    isLoading: false,
    hasLoaded: false,
    error: ""
  }),
  getters: {
    categories(state) {
      return ["全部", ...new Set(state.products.map((product) => product.category).filter(Boolean))];
    }
  },
  actions: {
    async fetchProducts() {
      this.isLoading = true;
      this.error = "";

      try {
        const data = await api.getProducts();
        this.products = data.products || [];
        this.hasLoaded = true;
      } catch (error) {
        this.error = error.message;
      } finally {
        this.isLoading = false;
      }
    }
  }
});
