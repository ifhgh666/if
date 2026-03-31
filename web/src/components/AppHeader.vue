<template>
  <header class="hero-header">
    <div>
      <p class="eyebrow">Northstar Electronics</p>
      <h1>面向桌面端的轻量商城演示</h1>
      <p class="hero-copy">
        所有商品来自真实公开接口，页面读取的是 MySQL 入库后的数据，而不是前端硬编码假数据。
      </p>
    </div>
    <nav class="nav-links">
      <RouterLink to="/products" class="nav-link" active-class="is-active">商品列表</RouterLink>
      <RouterLink to="/cart" class="nav-link cart-link" active-class="is-active">
        购物车
        <span class="cart-badge">{{ cartStore.itemCount }}</span>
      </RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useCartStore } from "../stores/cart.js";

const cartStore = useCartStore();

onMounted(() => {
  if (!cartStore.hasLoaded && !cartStore.isLoading) {
    cartStore.fetchCart();
  }
});
</script>
