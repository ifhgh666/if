<template>
  <section class="content-panel">
    <div class="section-head">
      <div>
        <p class="section-kicker">Products</p>
        <h2>精选商品列表</h2>
      </div>
      <div class="filter-wrap">
        <label for="category">筛选分类</label>
        <select id="category" v-model="selectedCategory" class="filter-select">
          <option v-for="category in productStore.categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
    </div>

    <p v-if="cartStore.error" class="status-banner is-error">{{ cartStore.error }}</p>
    <p v-if="productStore.error" class="status-banner is-error">{{ productStore.error }}</p>
    <p v-if="productStore.isLoading" class="status-banner">正在加载商品数据...</p>

    <div v-else class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        :disabled="cartStore.pendingProductId === product.id"
        @add="handleAddToCart"
      />
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import ProductCard from "../components/ProductCard.vue";
import { useProductsStore } from "../stores/products.js";
import { useCartStore } from "../stores/cart.js";

const productStore = useProductsStore();
const cartStore = useCartStore();
const selectedCategory = ref("全部");

const filteredProducts = computed(() => {
  if (selectedCategory.value === "全部") {
    return productStore.products;
  }

  return productStore.products.filter((product) => product.category === selectedCategory.value);
});

const handleAddToCart = async (productId) => {
  try {
    await cartStore.addToCart(productId, 1);
  } catch (_error) {
    // Store already keeps the visible error message.
  }
};

onMounted(() => {
  if (!productStore.hasLoaded && !productStore.isLoading) {
    productStore.fetchProducts();
  }

  if (!cartStore.hasLoaded && !cartStore.isLoading) {
    cartStore.fetchCart();
  }
});
</script>
