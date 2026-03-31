import { config } from "../config.js";
import { getPool } from "../db.js";
import { mockProducts } from "../mockData.js";

const mockState = {
  products: mockProducts.map((product) => ({ ...product })),
  cartItems: []
};

const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const formatCartFromProducts = (items) => {
  const mappedItems = items.map((item) => ({
    productId: item.productId,
    title: item.title,
    category: item.category,
    brand: item.brand,
    price: Number(item.price),
    thumbnail: item.thumbnail,
    stock: item.stock,
    quantity: item.quantity,
    subtotal: Number((item.price * item.quantity).toFixed(2))
  }));

  const totalQuantity = mappedItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = Number(
    mappedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
  );

  return {
    items: mappedItems,
    summary: {
      totalQuantity,
      totalAmount
    }
  };
};

const formatCartRows = (rows) => {
  return formatCartFromProducts(
    rows.map((row) => ({
      productId: row.product_id,
      title: row.title,
      category: row.category,
      brand: row.brand,
      price: Number(row.price),
      thumbnail: row.thumbnail,
      stock: row.stock,
      quantity: row.quantity
    }))
  );
};

const getMockProductById = (productId) =>
  mockState.products.find((product) => product.id === Number(productId)) || null;

const getMockCart = () => {
  const items = mockState.cartItems
    .map((item) => {
      const product = getMockProductById(item.productId);

      if (!product) {
        return null;
      }

      return {
        productId: product.id,
        ...product,
        quantity: item.quantity
      };
    })
    .filter(Boolean);

  return formatCartFromProducts(items);
};

const getDemoUserId = async () => {
  const pool = getPool();
  const [rows] = await pool.query("SELECT id FROM users WHERE username = ? LIMIT 1", [
    config.demoUser.username
  ]);

  if (!rows[0]) {
    throw new Error("Demo user was not found.");
  }

  return rows[0].id;
};

const getProductByIdFromMysql = async (productId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    `
      SELECT id, title, stock, price
      FROM products
      WHERE id = ?
      LIMIT 1
    `,
    [productId]
  );

  return rows[0] || null;
};

const getExistingCartItemFromMysql = async (userId, productId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    `
      SELECT id, quantity
      FROM cart_items
      WHERE user_id = ? AND product_id = ?
      LIMIT 1
    `,
    [userId, productId]
  );

  return rows[0] || null;
};

export const getProducts = async () => {
  if (config.dataSource !== "mysql") {
    return mockState.products.map((product) => ({ ...product }));
  }

  const pool = getPool();
  const [rows] = await pool.query(`
    SELECT id, source_id, title, description, category, brand, price, thumbnail, stock, rating
    FROM products
    ORDER BY id ASC
  `);

  return rows.map((row) => ({
    id: row.id,
    sourceId: row.source_id,
    title: row.title,
    description: row.description,
    category: row.category,
    brand: row.brand,
    price: Number(row.price),
    thumbnail: row.thumbnail,
    stock: row.stock,
    rating: Number(row.rating)
  }));
};

export const getCart = async () => {
  if (config.dataSource !== "mysql") {
    return getMockCart();
  }

  const pool = getPool();
  const demoUserId = await getDemoUserId();

  const [rows] = await pool.query(
    `
      SELECT
        ci.product_id,
        ci.quantity,
        p.title,
        p.category,
        p.brand,
        p.price,
        p.thumbnail,
        p.stock
      FROM cart_items ci
      INNER JOIN products p ON p.id = ci.product_id
      WHERE ci.user_id = ?
      ORDER BY ci.updated_at DESC
    `,
    [demoUserId]
  );

  return formatCartRows(rows);
};

export const addToCart = async (productId, quantity) => {
  if (config.dataSource !== "mysql") {
    const product = getMockProductById(productId);

    if (!product) {
      throw createError("商品不存在。", 404);
    }

    const existing = mockState.cartItems.find((item) => item.productId === product.id);
    const nextQuantity = (existing?.quantity || 0) + quantity;

    if (nextQuantity > product.stock) {
      throw createError("加入数量超过库存。", 400);
    }

    if (existing) {
      existing.quantity = nextQuantity;
    } else {
      mockState.cartItems.unshift({ productId: product.id, quantity });
    }

    return getMockCart();
  }

  const pool = getPool();
  const demoUserId = await getDemoUserId();
  const product = await getProductByIdFromMysql(productId);

  if (!product) {
    throw createError("商品不存在。", 404);
  }

  const existingItem = await getExistingCartItemFromMysql(demoUserId, productId);
  const nextQuantity = (existingItem?.quantity || 0) + quantity;

  if (nextQuantity > product.stock) {
    throw createError("加入数量超过库存。", 400);
  }

  await pool.query(
    `
      INSERT INTO cart_items (user_id, product_id, quantity)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE quantity = VALUES(quantity) + quantity
    `,
    [demoUserId, productId, quantity]
  );

  return getCart();
};

export const updateCartQuantity = async (productId, quantity) => {
  if (config.dataSource !== "mysql") {
    const index = mockState.cartItems.findIndex((item) => item.productId === Number(productId));

    if (quantity === 0) {
      if (index >= 0) {
        mockState.cartItems.splice(index, 1);
      }

      return getMockCart();
    }

    const product = getMockProductById(productId);

    if (!product) {
      throw createError("商品不存在。", 404);
    }

    if (quantity > product.stock) {
      throw createError("修改后的数量超过库存。", 400);
    }

    if (index < 0) {
      throw createError("购物车中没有这个商品。", 404);
    }

    mockState.cartItems[index].quantity = quantity;
    return getMockCart();
  }

  const pool = getPool();
  const demoUserId = await getDemoUserId();

  if (quantity === 0) {
    await pool.query("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", [
      demoUserId,
      productId
    ]);

    return getCart();
  }

  const product = await getProductByIdFromMysql(productId);

  if (!product) {
    throw createError("商品不存在。", 404);
  }

  if (quantity > product.stock) {
    throw createError("修改后的数量超过库存。", 400);
  }

  const [result] = await pool.query(
    "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
    [quantity, demoUserId, productId]
  );

  if (result.affectedRows === 0) {
    throw createError("购物车中没有这个商品。", 404);
  }

  return getCart();
};

export const removeFromCart = async (productId) => {
  if (config.dataSource !== "mysql") {
    mockState.cartItems = mockState.cartItems.filter((item) => item.productId !== Number(productId));
    return getMockCart();
  }

  const pool = getPool();
  const demoUserId = await getDemoUserId();

  await pool.query("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", [
    demoUserId,
    productId
  ]);

  return getCart();
};
