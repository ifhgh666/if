<template>
  <article class="product-card">
    <div class="product-image-wrap">
      <img :src="product.thumbnail" :alt="product.title" class="product-image" />
      <span class="category-chip">{{ product.category }}</span>
    </div>
    <div class="product-body">
      <p class="product-brand">{{ product.brand }}</p>
      <h3>{{ product.title }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-meta">
        <span class="product-price">$ {{ product.price.toFixed(2) }}</span>
        <span class="product-rating">评分 {{ product.rating.toFixed(1) }}</span>
      </div>
      <div class="product-footer">
        <span class="stock-text">库存 {{ product.stock }}</span>
        <button
          class="primary-button"
          :disabled="disabled || product.stock < 1"
          @click="$emit('add', product.id)"
        >
          {{ disabled ? "加入中..." : "加入购物车" }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

defineEmits(["add"]);
</script>
