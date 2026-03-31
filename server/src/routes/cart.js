import { Router } from "express";
import { addToCart, getCart, removeFromCart, updateCartQuantity } from "../services/storeService.js";

const router = Router();

const parseQuantity = (value, allowZero = false) => {
  const quantity = Number(value);
  const isInteger = Number.isInteger(quantity);
  const valid = allowZero ? quantity >= 0 : quantity > 0;

  if (!isInteger || !valid) {
    const error = new Error(allowZero ? "数量必须是大于等于 0 的整数。" : "数量必须是正整数。");
    error.status = 400;
    throw error;
  }

  return quantity;
};

const parseProductId = (value) => {
  const productId = Number(value);

  if (!Number.isInteger(productId) || productId <= 0) {
    const error = new Error("无效的商品 ID。");
    error.status = 400;
    throw error;
  }

  return productId;
};

router.get("/", async (_req, res, next) => {
  try {
    const cart = await getCart();
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const productId = parseProductId(req.body.productId);
    const quantity = parseQuantity(req.body.quantity);
    const cart = await addToCart(productId, quantity);
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
});

router.patch("/:productId", async (req, res, next) => {
  try {
    const productId = parseProductId(req.params.productId);
    const quantity = parseQuantity(req.body.quantity, true);
    const cart = await updateCartQuantity(productId, quantity);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.delete("/:productId", async (req, res, next) => {
  try {
    const productId = parseProductId(req.params.productId);
    const cart = await removeFromCart(productId);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

export default router;
