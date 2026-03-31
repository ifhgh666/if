import { getPool } from "./db.js";

const PRODUCTS_URL = "https://dummyjson.com/products?limit=24";

const mapProduct = (product) => ({
  sourceId: product.id,
  title: product.title,
  description: product.description,
  category: product.category || "未分类",
  brand: product.brand || "Unknown",
  price: Number(product.price || 0),
  thumbnail: product.thumbnail || product.images?.[0] || "",
  stock: Number(product.stock || 0),
  rating: Number(product.rating || 0)
});

export const seedProductsIfNeeded = async () => {
  const pool = getPool();
  const [[{ total }]] = await pool.query("SELECT COUNT(*) AS total FROM products");

  if (total > 0) {
    return { seeded: false, total };
  }

  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch products from DummyJSON: ${response.status}`);
  }

  const payload = await response.json();
  const products = Array.isArray(payload.products) ? payload.products.map(mapProduct) : [];

  if (products.length === 0) {
    throw new Error("DummyJSON returned no products.");
  }

  await pool.query(
    `
      INSERT INTO products (
        source_id, title, description, category, brand, price, thumbnail, stock, rating
      )
      VALUES ?
    `,
    [
      products.map((product) => [
        product.sourceId,
        product.title,
        product.description,
        product.category,
        product.brand,
        product.price,
        product.thumbnail,
        product.stock,
        product.rating
      ])
    ]
  );

  return { seeded: true, total: products.length };
};
