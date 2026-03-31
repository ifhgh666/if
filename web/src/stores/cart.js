import { defineStore } from "pinia";
import { api } from "../lib/api.js";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [],
    summary: {
      totalQuantity: 0,
      totalAmount: 0
    },
    isLoading: false,
    hasLoaded: false,
    pendingProductId: null,
    error: ""
  }),
  getters: {
    itemCount(state) {
      return state.summary.totalQuantity;
    },
    totalAmount(state) {
      return state.summary.totalAmount;
    }
  },
  actions: {
    applyCart(cart) {
      this.items = cart.items || [];
      this.summary = cart.summary || {
        totalQuantity: 0,
        totalAmount: 0
      };
    },
    async fetchCart() {
      this.isLoading = true;
      this.error = "";

      try {
        const cart = await api.getCart();
        this.applyCart(cart);
        this.hasLoaded = true;
      } catch (error) {
        this.error = error.message;
      } finally {
        this.isLoading = false;
      }
    },
    async addToCart(productId, quantity = 1) {
      this.pendingProductId = productId;
      this.error = "";

      try {
        const cart = await api.addToCart(productId, quantity);
        this.applyCart(cart);
      } catch (error) {
        this.error = error.message;
        throw error;
      } finally {
        this.pendingProductId = null;
      }
    },
    async updateQuantity(productId, quantity) {
      this.pendingProductId = productId;
      this.error = "";

      try {
        const cart = await api.updateCartQuantity(productId, quantity);
        this.applyCart(cart);
      } catch (error) {
        this.error = error.message;
        throw error;
      } finally {
        this.pendingProductId = null;
      }
    },
    async removeItem(productId) {
      this.pendingProductId = productId;
      this.error = "";

      try {
        const cart = await api.removeCartItem(productId);
        this.applyCart(cart);
      } catch (error) {
        this.error = error.message;
        throw error;
      } finally {
        this.pendingProductId = null;
      }
    }
  }
});
