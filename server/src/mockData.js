const image = (seed) => `https://picsum.photos/seed/${seed}/640/480`;

export const mockProducts = [
  {
    id: 1,
    sourceId: 1001,
    title: "Northstar 27 Pro 显示器",
    description: "27 英寸 2K IPS 面板，适合办公、多任务和轻度设计使用。",
    category: "显示器",
    brand: "Northstar",
    price: 249.0,
    thumbnail: image("monitor-27"),
    stock: 18,
    rating: 4.6
  },
  {
    id: 2,
    sourceId: 1002,
    title: "AeroType K87 机械键盘",
    description: "87 键紧凑布局，线性轴体，支持有线与蓝牙双模连接。",
    category: "键盘",
    brand: "AeroType",
    price: 89.0,
    thumbnail: image("keyboard-k87"),
    stock: 32,
    rating: 4.4
  },
  {
    id: 3,
    sourceId: 1003,
    title: "Glide X1 无线鼠标",
    description: "轻量化设计，支持 2.4G 与蓝牙切换，适合日常办公和图形操作。",
    category: "鼠标",
    brand: "Glide",
    price: 39.0,
    thumbnail: image("mouse-x1"),
    stock: 40,
    rating: 4.3
  },
  {
    id: 4,
    sourceId: 1004,
    title: "PulseDesk Mini 主机",
    description: "搭载 16GB 内存与 512GB SSD 的轻量桌面主机，适合商城演示与办公。",
    category: "主机",
    brand: "PulseDesk",
    price: 599.0,
    thumbnail: image("mini-pc"),
    stock: 9,
    rating: 4.7
  },
  {
    id: 5,
    sourceId: 1005,
    title: "CloudSound H5 头戴耳机",
    description: "封闭式耳罩设计，兼顾通勤听歌和桌面会议语音。",
    category: "耳机",
    brand: "CloudSound",
    price: 129.0,
    thumbnail: image("headphone-h5"),
    stock: 21,
    rating: 4.5
  },
  {
    id: 6,
    sourceId: 1006,
    title: "StreamCam C2 摄像头",
    description: "1080P 自动对焦摄像头，适合直播、会议和远程面试。",
    category: "摄像头",
    brand: "StreamCam",
    price: 75.0,
    thumbnail: image("camera-c2"),
    stock: 15,
    rating: 4.2
  },
  {
    id: 7,
    sourceId: 1007,
    title: "DockHub 8 合 1 扩展坞",
    description: "支持 HDMI、USB-A、USB-C 和网口扩展，适合笔记本桌面化方案。",
    category: "扩展坞",
    brand: "DockHub",
    price: 68.0,
    thumbnail: image("dock-8in1"),
    stock: 26,
    rating: 4.4
  },
  {
    id: 8,
    sourceId: 1008,
    title: "VoltPad 65W 氮化镓充电器",
    description: "双口快充，小体积设计，适合手机、平板和轻薄本混合供电。",
    category: "充电器",
    brand: "VoltPad",
    price: 49.0,
    thumbnail: image("charger-65w"),
    stock: 34,
    rating: 4.1
  }
];
