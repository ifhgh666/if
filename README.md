# PC 商城

一个最小可运行的 PC 商城示例，包含：

- 商品列表页
- 购物车页
- Express 后端接口
- Vue 3 + Vite 前端
- 默认内置假商品数据，可直接演示
- 可选切换到 MySQL 模式

## 环境要求

- Node.js 18+

## 启动前准备

1. 根目录已经提供默认 `.env`
2. 当前默认是 `DATA_SOURCE=mock`，无需 MySQL 也能运行
3. 如果后续想切回数据库模式，把 `DATA_SOURCE` 改成 `mysql`，并补全 MySQL 连接信息

## 安装依赖

```bash
npm install
```

## 开发启动

```bash
npm run dev
```

- 前端默认地址：[http://localhost:5173](http://localhost:5173)
- 后端默认地址：[http://localhost:3000](http://localhost:3000)

## 构建

```bash
npm run build
```

## 接口

- `GET /api/products`
- `GET /api/cart`
- `POST /api/cart`
- `PATCH /api/cart/:productId`
- `DELETE /api/cart/:productId`

## 数据模式

### Mock 模式

- 默认启用
- 后端使用内置商品假数据
- 购物车数据保存在服务进程内存中，重启后会重置

### MySQL 模式

- 将 `.env` 中的 `DATA_SOURCE=mock` 改为 `DATA_SOURCE=mysql`
- 配置 `MYSQL_HOST`、`MYSQL_PORT`、`MYSQL_USER`、`MYSQL_PASSWORD`、`MYSQL_DATABASE`
- 服务启动时会自动建表，并在商品表为空时从 DummyJSON 首次导入商品
