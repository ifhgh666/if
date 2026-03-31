# PC 商城

一个适合练手和演示的 PC 商城全栈示例项目。是呀

项目包含 Vue 3 前端、Express 后端、购物车交互，以及可切换的 Mock / MySQL 数据源，开箱即可运行，也方便继续扩展成完整电商练习项目。

## 功能概览

- 商品列表页，支持分类筛选
- 购物车页，支持数量增减和删除商品
- 顶部导航实时展示购物车商品数量
- 后端提供商品与购物车 REST API
- 默认使用内置 Mock 数据，无需数据库即可演示
- 支持切换到 MySQL 模式，便于后续接入真实持久化

## 技术栈

- 前端：Vue 3、Vite、Vue Router、Pinia
- 后端：Node.js、Express
- 数据层：Mock 数据 / MySQL
- 包管理：npm workspaces

## 界面说明

- 商品列表页：展示商品图片、品牌、价格、评分、库存，并支持分类筛选与加入购物车
- 购物车页：展示已选商品、数量调整、单项小计和总金额汇总
- 导航区：支持在商品页和购物车页之间切换，并实时显示购物车数量

当前仓库还没有附带真实运行截图。如果你后面想补展示图，建议添加这两张：

- 商品列表页截图
- 购物车页截图

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

项目根目录提供了示例配置文件：

```bash
.env.example
```

你可以复制为 `.env` 后按需修改。默认配置已经可以直接跑通 Mock 模式。

示例配置：

```env
DATA_SOURCE=mock
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=123456
MYSQL_DATABASE=pc_mall
SERVER_PORT=3000
VITE_API_BASE_URL=http://localhost:3000/api
```

### 3. 启动开发环境

```bash
npm run dev
```

默认地址：

- 前端：[http://localhost:5173](http://localhost:5173)
- 后端：[http://localhost:3000](http://localhost:3000)

### 4. 生产构建

```bash
npm run build
```

### 5. 启动后端服务

```bash
npm run start
```

## 数据源模式

### Mock 模式

- 默认启用
- 不依赖 MySQL
- 商品数据来自内置假数据
- 购物车数据保存在服务进程内存中，重启后会重置

### MySQL 模式

把 `.env` 中的 `DATA_SOURCE` 改为 `mysql`：

```env
DATA_SOURCE=mysql
```

然后补全以下配置：

- `MYSQL_HOST`
- `MYSQL_PORT`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `MYSQL_DATABASE`

服务启动时会自动建表，并在商品表为空时从 DummyJSON 导入初始商品数据。

## API 概览

### 商品接口

- `GET /api/products` 获取商品列表

### 购物车接口

- `GET /api/cart` 获取购物车内容
- `POST /api/cart` 添加商品到购物车
- `PATCH /api/cart/:productId` 更新购物车商品数量
- `DELETE /api/cart/:productId` 删除购物车商品

## 项目结构

```text
pc商城/
├─ server/            # Express 后端
│  ├─ src/
│  │  ├─ routes/      # 路由
│  │  ├─ services/    # 业务逻辑
│  │  ├─ db.js        # 数据库初始化
│  │  ├─ schema.js    # 建表逻辑
│  │  └─ server.js    # 服务入口
├─ web/               # Vue 前端
│  ├─ src/
│  │  ├─ components/  # 通用组件
│  │  ├─ pages/       # 页面
│  │  ├─ stores/      # Pinia 状态管理
│  │  ├─ router/      # 前端路由
│  │  └─ lib/         # API 请求封装
├─ .env.example
├─ package.json
└─ README.md
```

## 适合继续扩展的方向

- 用户登录与订单流程
- 商品搜索、排序与分页
- 管理后台与商品管理
- 接入真实支付流程
- 购物车与订单持久化

## 说明

这是一个偏教学和练手定位的项目，适合用来学习：

- 前后端联调
- Vue 状态管理
- Express REST API 设计
- Mock 数据向数据库模式切换
