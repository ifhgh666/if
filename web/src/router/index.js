import { createRouter, createWebHistory } from "vue-router";
import ProductsPage from "../pages/ProductsPage.vue";
import CartPage from "../pages/CartPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/products"
    },
    {
      path: "/products",
      name: "products",
      component: ProductsPage
    },
    {
      path: "/cart",
      name: "cart",
      component: CartPage
    }
  ]
});

export default router;
