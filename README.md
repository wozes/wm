# Vue电商后台管理系统

## 项目简介
基于Vue.js 2.x和Element UI构建的电商后台管理系统，包含商品管理、订单管理、用户权限管理等功能模块。

## 功能特性
- 用户认证与权限管理
- 商品分类与商品管理
- 订单处理与统计
- 数据可视化展示(ECharts)
- 响应式布局(适配不同设备)

## 技术栈
- 前端框架：Vue 2.x
- UI组件库：Element UI
- 图表库：ECharts
- HTTP客户端：Axios
- 路由管理：Vue Router
- 构建工具：Vue CLI

## 安装与运行
```bash
# 安装依赖
npm install

# 开发模式运行
npm run serve

# 生产环境构建
npm run build
```

## 项目结构
```
src/
├── api/            # 接口定义
├── assets/         # 静态资源
├── components/     # 公共组件
├── router/         # 路由配置
├── utils/          # 工具函数
└── views/          # 页面组件
```

## 注意事项
1. 需要配置后端API地址(修改src/utils/request.js中的baseURL)
2. 开发环境默认运行在http://localhost:8080
3. 生产构建前请检查环境变量配置

## 许可证
MIT License
