# UniApp 项目

这是一个使用 `uniboot` 创建的 UniApp 跨平台应用项目。

## 项目结构

```
├── pages/              # 页面目录
│   └── index/          # 首页
├── static/             # 静态资源目录
├── App.vue             # 应用入口组件
├── main.js             # 应用入口文件
├── manifest.json       # 应用配置文件
├── pages.json          # 页面配置文件
├── uni.scss            # 全局样式变量
└── vite.config.js      # Vite 配置文件
```

## 开发命令

```bash
# 安装依赖
npm install

# H5 开发
npm run dev:h5

# H5 构建
npm run build:h5

# 微信小程序开发
npm run dev:mp-weixin

# 微信小程序构建
npm run build:mp-weixin

# App 开发
npm run dev:app

# App 构建
npm run build:app
```

## 相关文档

- [UniApp 官方文档](https://uniapp.dcloud.net.cn/)
- [Vue 3 文档](https://cn.vuejs.org/)
