import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import cartRouter from "./routes/cart.js";

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: ["http://localhost:5173"]
    })
  );
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/products", productsRouter);
  app.use("/api/cart", cartRouter);

  app.use((error, _req, res, _next) => {
    const status = error.status || 500;
    res.status(status).json({
      message: error.message || "服务器内部错误。"
    });
  });

  return app;
};
