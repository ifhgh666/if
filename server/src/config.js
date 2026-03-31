import dotenv from "dotenv";

dotenv.config({ path: new URL("../../.env", import.meta.url) });

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const config = {
  serverPort: toNumber(process.env.SERVER_PORT, 3000),
  dataSource: process.env.DATA_SOURCE || "mock",
  mysql: {
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: toNumber(process.env.MYSQL_PORT, 3306),
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "123456",
    database: process.env.MYSQL_DATABASE || "pc_mall"
  },
  demoUser: {
    username: "demo_user",
    nickname: "演示用户"
  }
};
