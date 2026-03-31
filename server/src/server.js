import { createApp } from "./app.js";
import { config } from "./config.js";
import { initializeDatabase } from "./db.js";
import { ensureSchema } from "./schema.js";
import { seedProductsIfNeeded } from "./seedProducts.js";

const start = async () => {
  try {
    if (config.dataSource === "mysql") {
      await initializeDatabase();
      await ensureSchema();
      const result = await seedProductsIfNeeded();

      if (result.seeded) {
        console.log(`Seeded ${result.total} products from DummyJSON.`);
      }
    } else {
      console.log("Running with mock product data.");
    }

    const app = createApp();
    app.listen(config.serverPort, () => {
      console.log(`Server listening on http://localhost:${config.serverPort}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

start();
