const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || "请求失败，请稍后重试。");
  }

  return payload;
};

export const api = {
  getProducts() {
    return fetch(`${API_BASE_URL}/products`).then(handleResponse);
  },
  getCart() {
    return fetch(`${API_BASE_URL}/cart`).then(handleResponse);
  },
  addToCart(productId, quantity = 1) {
    return fetch(`${API_BASE_URL}/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ productId, quantity })
    }).then(handleResponse);
  },
  updateCartQuantity(productId, quantity) {
    return fetch(`${API_BASE_URL}/cart/${productId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ quantity })
    }).then(handleResponse);
  },
  removeCartItem(productId) {
    return fetch(`${API_BASE_URL}/cart/${productId}`, {
      method: "DELETE"
    }).then(handleResponse);
  }
};
