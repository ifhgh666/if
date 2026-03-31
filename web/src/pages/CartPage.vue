<template>
  <section class="content-panel">
    <div class="section-head">
      <div>
        <p class="section-kicker">Cart</p>
        <h2>购物车清单</h2>
      </div>
      <div class="cart-summary-chip">
        共 {{ cartStore.summary.totalQuantity }} 件商品 / $ {{ cartStore.summary.totalAmount.toFixed(2) }}
      </div>
    </div>

    <p v-if="cartStore.error" class="status-banner is-error">{{ cartStore.error }}</p>
    <p v-if="cartStore.isLoading" class="status-banner">正在同步购物车...</p>

    <div v-else-if="cartStore.items.length === 0" class="empty-panel">
      <h3>购物车还是空的</h3>
      <p>先去商品列表挑选一些喜欢的商品，再回来查看总价和数量。</p>
    </div>

    <div v-else class="cart-layout">
      <div class="cart-table">
        <article v-for="item in cartStore.items" :key="item.productId" class="cart-row">
          <img :src="item.thumbnail" :alt="item.title" class="cart-image" />
          <div class="cart-info">
            <p class="product-brand">{{ item.brand }}</p>
            <h3>{{ item.title }}</h3>
            <p class="cart-meta">
              {{ item.category }} · 单价 $ {{ item.price.toFixed(2) }} · 库存 {{ item.stock }}
            </p>
          </div>
          <div class="quantity-box">
            <button class="quantity-button" @click="changeQuantity(item, item.quantity - 1)">-</button>
            <span>{{ item.quantity }}</span>
            <button class="quantity-button" @click="changeQuantity(item, item.quantity + 1)">+</button>
          </div>
          <div class="cart-subtotal">$ {{ item.subtotal.toFixed(2) }}</div>
          <button class="ghost-button" @click="removeItem(item.productId)">删除</button>
        </article>
      </div>

      <aside class="checkout-card">
        <p class="section-kicker">Summary</p>
        <h3>订单概览</h3>
        <div class="summary-row">
          <span>商品总数</span>
          <strong>{{ cartStore.summary.totalQuantity }}</strong>
        </div>
        <div class="summary-row">
          <span>总金额</span>
          <strong>$ {{ cartStore.summary.totalAmount.toFixed(2) }}</strong>
        </div>
        <button class="primary-button checkout-button" disabled>演示版暂不支持下单</button>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";
import { useCartStore } from "../stores/cart.js";

const cartStore = useCartStore();

const changeQuantity = async (item, nextQuantity) => {
  if (nextQuantity < 0) {
    return;
  }

  try {
    await cartStore.updateQuantity(item.productId, nextQuantity);
  } catch (_error) {
    // Store already keeps the visible error message.
  }
};

const removeItem = async (productId) => {
  try {
    await cartStore.removeItem(productId);
  } catch (_error) {
    // Store already keeps the visible error message.
  }
};

onMounted(() => {
  if (!cartStore.isLoading) {
    cartStore.fetchCart();
  }
});
</script>
