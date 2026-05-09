# Aggregate AI

一站式 AI 聚合桌面客户端，集成多个主流 AI 助手，统一窗口内自由切换。
单纯学习使用，不涉及任何商业用途。

## 功能特性

- **多 AI 集成** — 豆包、DeepSeek、通义千问、腾讯元宝、Gemini、ChatGPT
- **独立会话持久化** — 各平台登录状态独立保存，重启无需重新登录
- **浏览器导航** — 前进、后退、刷新按钮
- **系统托盘** — 关闭窗口最小化到托盘，双击恢复，右键退出
- **启动偏好** — 设置默认启动页，打开即用
- **启动过渡动画** — 加载时展示品牌动画

## 技术栈 

- [Electron](https://www.electronjs.org/) v35
- 原生 HTML / CSS / JavaScript

## 项目结构

```
aggregate-ai/
├── main.js               # Electron 主进程
├── preload.js            # 预加载脚本
├── renderer.js           # 渲染进程逻辑（Tab 切换、导航、设置）
├── index.html            # 主页面
├── styles/
│   ├── variables.css     # 设计变量（色值、间距、圆角等）
│   └── main.css          # 全局样式
├── assets/               # 图标资源
└── package.json
```

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 10

### 安装依赖

```bash
npm install
```

> 国内用户如遇 Electron 下载缓慢，可使用镜像：
> ```bash
> ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install
> ```

### 开发运行

```bash
npm start
```

### 打包

```bash
npm run build
```

打包产物在 `dist/Aggregate AI-win32-x64/` 目录下，双击 `Aggregate AI.exe` 即可运行。

## 使用说明

1. 启动后默认进入豆包，首次使用需在对应平台登录
2. 登录后 Session 会自动保存，下次打开无需重复登录
3. 点击顶部菜单切换不同 AI 平台
4. 关闭窗口后程序在系统托盘运行，双击托盘图标恢复窗口
5. 在「设置」页可选择默认启动页

## License

MIT
