# 即梦AI — 技术栈搭建详细步骤（小白专用版）

> 本文档手把手教你从零搭建项目，每一步都有"做什么"、"为什么"、"命令"、"验证"四个部分。
> 遇到问题不要慌，每个步骤都有"验证方法"确认你做对了。

---

## 第0步：前置准备 — 安装Node.js

### 做什么
安装Node.js，它是JavaScript的运行环境，所有前端工具都依赖它。

### 为什么
没有Node.js，就无法运行`npm`命令，后面的所有步骤都做不了。

### 怎么做

**方法1：检查是否已安装**
打开终端（PowerShell），输入：
```bash
node --version
```
- 如果显示类似 `v20.x.x`，说明已安装，跳过此步
- 如果显示"命令未找到"，需要安装

**方法2：安装Node.js**
1. 访问 https://nodejs.org/
2. 下载 **LTS版本**（长期支持版，更稳定）
3. 双击安装包，一路点"Next"即可
4. 安装完成后，重新打开终端，输入 `node --version` 验证

### 验证
```bash
node --version    # 应显示 v20.x.x 或更高
npm --version     # 应显示 10.x.x 或更高
```

---

## 第1步：创建项目 — 用Vite脚手架

### 做什么
用Vite创建一个React + TypeScript的空项目。

### 为什么
Vite是官方推荐的构建工具，一条命令就能生成完整的项目骨架，不用手动创建文件。

### 怎么做

在终端中，先进入你的工作目录：
```bash
cd d:\Trae\jimeng
```

然后执行创建命令（Windows系统专用）：
```bash
npm init vite-init@latest -y . "--" --template react-ts --force
```

**命令解释**：
| 部分 | 含义 |
|------|------|
| `npm init vite-init@latest` | 用npm运行Vite的初始化工具 |
| `-y` | 自动确认，不用手动按回车 |
| `.` | 在当前目录创建（不新建子文件夹） |
| `"--"` | 分隔符，后面的参数传给vite-init |
| `--template react-ts` | 选择React + TypeScript模板 |
| `--force` | 如果目录非空，强制覆盖 |

### 验证
创建完成后，你的目录应该有这些文件：
```
d:\Trae\jimeng\
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── ...
```

输入以下命令确认：
```bash
dir
```
能看到 `package.json` 和 `src` 文件夹就对了。

---

## 第2步：安装核心依赖

### 做什么
安装项目需要的所有第三方库。

### 为什么
Vite脚手架只自带了React，我们还需要路由、状态管理、样式、动画等库。

### 怎么做

**先安装基础依赖**（让项目先跑起来）：
```bash
npm install
```

**再安装我们的业务依赖**（一次性全部安装）：
```bash
npm install react-router-dom zustand framer-motion lucide-react
```

**最后安装开发依赖**（Tailwind CSS相关）：
```bash
npm install -D tailwindcss @tailwindcss/vite
```

**每个库是干什么的**：

| 库名 | 做什么 | 举例 |
|------|--------|------|
| `react-router-dom` | 页面跳转 | 从首页跳到生成页 |
| `zustand` | 全局数据管理 | 存储用户信息、生成状态 |
| `framer-motion` | 动画效果 | 页面淡入淡出、卡片悬浮 |
| `lucide-react` | 图标库 | 播放▶、下载⬇、分享🔗图标 |
| `tailwindcss` | CSS框架 | 用class写样式，不用写CSS文件 |
| `@tailwindcss/vite` | Tailwind的Vite插件 | 让Vite能处理Tailwind |

### 验证
```bash
# 查看已安装的依赖
cat package.json
```
在 `dependencies` 里应该能看到 `react-router-dom`、`zustand`、`framer-motion`、`lucide-react`。
在 `devDependencies` 里应该能看到 `tailwindcss`。

---

## 第3步：配置Tailwind CSS

### 做什么
让Tailwind CSS在项目中生效。

### 为什么
不配置的话，Tailwind的class名（如`bg-red-500`、`flex`）不会起作用。

### 怎么做

**3.1 修改 `vite.config.ts`**

打开 `vite.config.ts`，把内容替换为：

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

**解释**：
- `react()` — 启用React支持（JSX语法）
- `tailwindcss()` — 启用Tailwind CSS支持
- `alias: { '@': ... }` — 让你可以用 `@/components/...` 代替 `../../components/...`，路径更简洁

**3.2 修改 `src/index.css`**

打开 `src/index.css`，把内容替换为：

```css
@import "tailwindcss";

:root {
  --primary: #6C5CE7;
  --primary-light: #A29BFE;
  --primary-dark: #5A4BD1;
  --accent: #FD79A8;
  --accent-light: #FDCB6E;
  --bg-dark: #0A0A1A;
  --bg-card: #141428;
  --bg-card-hover: #1A1A35;
  --bg-input: #1E1E3A;
  --border: #2D2D5E;
  --text-primary: #FFFFFF;
  --text-secondary: #A0A0C0;
  --text-muted: #6C6C8A;
  --success: #00B894;
  --warning: #FDCB6E;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Outfit', 'DM Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: var(--bg-dark);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
}

a {
  color: var(--primary-light);
  text-decoration: none;
}

a:hover {
  color: var(--accent);
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--bg-dark);
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary);
}
```

**解释**：
- `@import "tailwindcss"` — 引入Tailwind的所有工具类
- `:root { ... }` — 定义CSS变量，全项目通用
- `body { background: var(--bg-dark) }` — 全局深色背景
- `::-webkit-scrollbar` — 自定义滚动条样式（深色主题）

**3.3 修改 `tsconfig.json` 添加路径别名**

在 `tsconfig.json` 中找到 `compilerOptions`，添加：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

**解释**：让TypeScript也认识 `@/` 路径别名，否则编辑器会报红线。

### 验证
启动开发服务器：
```bash
npm run dev
```
浏览器打开显示的地址（通常是 `http://localhost:5173`），页面应该是深色背景。如果看到深色背景，Tailwind配置成功！

---

## 第4步：配置路由 — 让页面能跳转

### 做什么
设置React Router，让4个页面可以通过URL切换。

### 为什么
没有路由，你的应用只有一个页面，无法从首页跳到生成页。

### 怎么做

**4.1 创建4个页面文件**

先创建 `src/pages/` 文件夹，然后创建4个临时页面：

`src/pages/HomePage.tsx`：
```tsx
export default function HomePage() {
  return (
    <div className="pt-16 px-8">
      <h1 className="text-3xl font-bold text-white">首页</h1>
      <p className="text-gray-400 mt-4">这里将来放Hero区、风格模板、精选作品</p>
    </div>
  )
}
```

`src/pages/GeneratePage.tsx`：
```tsx
export default function GeneratePage() {
  return (
    <div className="pt-16 px-8">
      <h1 className="text-3xl font-bold text-white">视频生成页</h1>
      <p className="text-gray-400 mt-4">这里将来放提示词输入、参数配置、进度展示</p>
    </div>
  )
}
```

`src/pages/WorkDetailPage.tsx`：
```tsx
export default function WorkDetailPage() {
  return (
    <div className="pt-16 px-8">
      <h1 className="text-3xl font-bold text-white">作品详情页</h1>
      <p className="text-gray-400 mt-4">这里将来放视频播放器、下载、分享</p>
    </div>
  )
}
```

`src/pages/ProfilePage.tsx`：
```tsx
export default function ProfilePage() {
  return (
    <div className="pt-16 px-8">
      <h1 className="text-3xl font-bold text-white">个人中心</h1>
      <p className="text-gray-400 mt-4">这里将来放作品集、收藏、统计</p>
    </div>
  )
}
```

**4.2 修改 `src/App.tsx` — 配置路由**

把 `src/App.tsx` 的内容替换为：

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import GeneratePage from '@/pages/GeneratePage'
import WorkDetailPage from '@/pages/WorkDetailPage'
import ProfilePage from '@/pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/generate" element={<GeneratePage />} />
        <Route path="/work/:id" element={<WorkDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  )
}
```

**解释**：
| 代码 | 含义 |
|------|------|
| `<BrowserRouter>` | 使用浏览器URL做路由（最常用模式） |
| `<Routes>` | 路由容器，里面放所有路由规则 |
| `<Route path="/" element={<HomePage />}/>` | 访问`/`时显示首页 |
| `<Route path="/generate" .../>` | 访问`/generate`时显示生成页 |
| `<Route path="/work/:id" .../>` | `:id`是动态参数，如`/work/w001` |
| `<Route path="/profile" .../>` | 访问`/profile`时显示个人中心 |

### 验证
1. 运行 `npm run dev`
2. 浏览器访问 `http://localhost:5173/` → 应看到"首页"
3. 访问 `http://localhost:5173/generate` → 应看到"视频生成页"
4. 访问 `http://localhost:5173/work/test` → 应看到"作品详情页"
5. 访问 `http://localhost:5173/profile` → 应看到"个人中心"

4个URL都能正确显示对应页面，路由配置成功！

---

## 第5步：创建目录结构 — 把文件归位

### 做什么
按照开发计划创建所有需要的文件夹和空文件。

### 为什么
提前建好目录，后面开发时直接往里写代码，不用每次新建文件。

### 怎么做

在终端中执行（在项目根目录 `d:\Trae\jimeng` 下）：

```bash
# 创建组件目录
mkdir -p src/components/layout
mkdir -p src/components/home
mkdir -p src/components/generate
mkdir -p src/components/work
mkdir -p src/components/profile
mkdir -p src/components/ui

# 创建其他目录
mkdir -p src/stores
mkdir -p src/services
mkdir -p src/types
mkdir -p src/hooks
mkdir -p src/utils
```

**每个目录是干什么的**：

```
src/
├── components/           ← 所有UI组件
│   ├── layout/           ← 布局组件（导航栏、页面切换）
│   ├── home/             ← 首页专用组件
│   ├── generate/         ← 生成页专用组件
│   ├── work/             ← 详情页专用组件
│   ├── profile/          ← 个人中心专用组件
│   └── ui/               ← 通用组件（按钮、弹窗、标签）
├── pages/                ← 页面组件（组装components）✅ 已创建
├── stores/               ← Zustand状态仓库
├── services/             ← Mock数据服务
├── types/                ← TypeScript类型定义
├── hooks/                ← 自定义Hooks
└── utils/                ← 工具函数
```

### 验证
```bash
dir src
```
能看到 `components`、`pages`、`stores`、`services`、`types`、`hooks`、`utils` 这些文件夹。

---

## 第6步：创建TypeScript类型定义

### 做什么
在 `src/types/index.ts` 中定义所有数据类型。

### 为什么
TypeScript的核心就是类型，先定义好数据长什么样，后面写代码时编辑器会自动提示，减少bug。

### 怎么做

创建 `src/types/index.ts`，写入：

```typescript
export interface User {
  id: string
  email: string
  username: string
  avatar: string
  membership: 'free' | 'vip'
  remainingCredits: number
  totalGenerated: number
  totalDownloaded: number
  totalShared: number
  createdAt: string
}

export interface Work {
  id: string
  userId: string
  username: string
  avatar: string
  prompt: string
  negativePrompt?: string
  duration: number
  aspectRatio: string
  fps: number
  style: string
  videoUrl: string
  thumbnailGradient: string
  isPublic: boolean
  likes: number
  views: number
  status: 'completed' | 'processing' | 'failed'
  createdAt: string
  tags: string[]
}

export interface GenerationTask {
  id: string
  userId: string
  prompt: string
  negativePrompt?: string
  duration: number
  aspectRatio: string
  fps: number
  style: string
  motionIntensity: number
  cameraMotion: string
  generateCount: number
  referenceImages: string[]
  status: 'queued' | 'analyzing' | 'generating-frames' | 'rendering' | 'completed' | 'failed'
  progress: number
  stage: string
  resultVideoUrl?: string
  resultThumbnail?: string
  createdAt: string
}

export interface Favorite {
  id: string
  userId: string
  workId: string
  createdAt: string
}

export interface GenerateParams {
  duration: number
  aspectRatio: string
  fps: number
  style: string
  motionIntensity: number
  cameraMotion: string
  generateCount: number
}

export interface StyleTemplate {
  id: string
  name: string
  gradient: string
  hot?: boolean
}

export interface SmartTag {
  category: string
  tags: string[]
}
```

**解释**：
- `interface` — 定义一个数据结构，就像画图纸
- `string` — 文字类型，如 `"hello"`
- `number` — 数字类型，如 `42`
- `boolean` — 布尔类型，`true` 或 `false`
- `'free' | 'vip'` — 联合类型，只能是这两个值之一
- `?` — 可选属性，可以没有
- `[]` — 数组类型，如 `string[]` 是字符串数组

### 验证
打开 `src/types/index.ts`，编辑器没有红线报错就对了。

---

## 第7步：创建工具函数

### 做什么
创建两个小工具函数，后面开发会频繁用到。

### 为什么
- `cn()` — 合并CSS类名，避免冲突
- `format.ts` — 格式化数字、日期等

### 怎么做

**7.1 创建 `src/utils/cn.ts`**

```typescript
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
```

**用法举例**：
```tsx
// 不用cn：手动拼接，容易出错
<div className={"bg-card " + (isActive ? "border-primary" : "border-border")}>

// 用cn：清晰简洁
<div className={cn("bg-card", isActive && "border-primary", !isActive && "border-border")}>
```

**7.2 创建 `src/utils/format.ts`**

```typescript
export function formatNumber(num: number): string {
  if (num >= 10000) {
    return (num / 10000).toFixed(1).replace(/\.0$/, '') + '万'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  }
  return num.toString()
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 30) return `${days}天前`
  return date.toLocaleDateString('zh-CN')
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10)
}
```

**用法举例**：
```tsx
formatNumber(2300)    // → "2.3k"
formatNumber(12000000) // → "1200万"
formatDate('2024-12-15T10:30:00Z')  // → "5天前"
generateId()  // → "a3x9k2m1"
```

### 验证
这些文件暂时不需要单独验证，后面用到时自然生效。

---

## 第8步：创建Mock数据

### 做什么
创建模拟数据，让页面有内容可显示。

### 为什么
我们没有真实后端，所以需要自己造数据。Mock数据让页面看起来像真实产品。

### 怎么做

创建 `src/services/mockData.ts`：

```typescript
import type { User, Work, StyleTemplate, SmartTag } from '@/types'

export const CURRENT_USER: User = {
  id: 'u001',
  email: 'creator@jimeng.ai',
  username: '创意探索者',
  avatar: 'U',
  membership: 'vip',
  remainingCredits: 120,
  totalGenerated: 328,
  totalDownloaded: 156,
  totalShared: 89,
  createdAt: '2024-06-01T00:00:00Z',
}

export const STYLE_TEMPLATES: StyleTemplate[] = [
  { id: 'cinematic', name: '电影大片', gradient: 'linear-gradient(135deg, #1a1a2e, #0f3460, #e94560)', hot: true },
  { id: 'cyberpunk', name: '赛博朋克', gradient: 'linear-gradient(135deg, #2d1b69, #6c5ce7, #a29bfe)' },
  { id: 'anime', name: '日系动漫', gradient: 'linear-gradient(135deg, #e17055, #fdcb6e, #ffeaa7)' },
  { id: 'ink', name: '水墨国风', gradient: 'linear-gradient(135deg, #00b894, #00cec9, #81ecec)' },
  { id: 'documentary', name: '纪实摄影', gradient: 'linear-gradient(135deg, #636e72, #b2bec3, #dfe6e9)' },
  { id: 'vaporwave', name: '蒸汽波', gradient: 'linear-gradient(135deg, #fd79a8, #e84393, #6c5ce7)' },
  { id: 'pixar', name: '皮克斯3D', gradient: 'linear-gradient(135deg, #ffeaa7, #fab1a0, #ff7675)' },
  { id: 'minimal', name: '极简线条', gradient: 'linear-gradient(135deg, #0984e3, #74b9ff, #dfe6e9)' },
]

export const SMART_TAGS: SmartTag[] = [
  { category: '场景', tags: ['云海翻涌', '星空银河', '海底世界', '古城街巷', '未来都市'] },
  { category: '风格', tags: ['电影质感', '水墨画风', '赛博朋克', '宫崎骏风', '皮克斯3D'] },
  { category: '镜头', tags: ['航拍俯瞰', '特写镜头', '慢动作', '延时摄影', '跟随镜头'] },
  { category: '光影', tags: ['金色夕阳', '霓虹灯光', '逆光剪影', '丁达尔效应'] },
]

export const FEATURED_WORKS: Work[] = [
  {
    id: 'w001',
    userId: 'u002',
    username: '创作者小王',
    avatar: 'gradient-1',
    prompt: '赛博朋克城市的雨夜，霓虹灯倒映在湿漉漉的街道上，飞行汽车穿梭于摩天大楼之间',
    duration: 5,
    aspectRatio: '16:9',
    fps: 30,
    style: '赛博朋克',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #0f3460, #533483, #e94560)',
    isPublic: true,
    likes: 2300,
    views: 8560,
    status: 'completed',
    createdAt: '2024-12-15T10:30:00Z',
    tags: ['赛博朋克', '城市', '雨夜'],
  },
  {
    id: 'w002',
    userId: 'u003',
    username: '自然之眼',
    avatar: 'gradient-2',
    prompt: '一只小鹿在清晨的森林中漫步，阳光透过树叶洒下金色光斑，电影级画面',
    duration: 5,
    aspectRatio: '16:9',
    fps: 30,
    style: '电影大片',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #00b894, #55efc4, #ffeaa7)',
    isPublic: true,
    likes: 1800,
    views: 6230,
    status: 'completed',
    createdAt: '2024-12-14T15:20:00Z',
    tags: ['自然', '森林', '电影质感'],
  },
  {
    id: 'w003',
    userId: 'u004',
    username: '美食猎人',
    avatar: 'gradient-3',
    prompt: '一碗热气腾腾的日式拉面特写，筷子夹起面条，暖色调灯光，美食纪录片风格',
    duration: 3,
    aspectRatio: '1:1',
    fps: 30,
    style: '纪实摄影',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #fdcb6e, #e17055, #d63031)',
    isPublic: true,
    likes: 3100,
    views: 12000,
    status: 'completed',
    createdAt: '2024-12-13T09:15:00Z',
    tags: ['美食', '特写', '纪录片'],
  },
  {
    id: 'w004',
    userId: 'u005',
    username: '墨染清风',
    avatar: 'gradient-4',
    prompt: '古风仙侠场景，白衣剑客立于云端，周围仙鹤环绕，水墨画风格渲染',
    duration: 10,
    aspectRatio: '16:9',
    fps: 24,
    style: '水墨国风',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #a29bfe, #6c5ce7, #fd79a8)',
    isPublic: true,
    likes: 4500,
    views: 21000,
    status: 'completed',
    createdAt: '2024-12-12T20:45:00Z',
    tags: ['古风', '仙侠', '水墨'],
  },
  {
    id: 'w005',
    userId: 'u001',
    username: '创意探索者',
    avatar: 'U',
    prompt: '深海水母在蓝色光线中缓缓漂浮，梦幻氛围，4K画质',
    duration: 5,
    aspectRatio: '9:16',
    fps: 30,
    style: '电影大片',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #0984e3, #74b9ff, #dfe6e9)',
    isPublic: true,
    likes: 890,
    views: 3400,
    status: 'completed',
    createdAt: '2024-12-11T14:30:00Z',
    tags: ['海洋', '梦幻', '4K'],
  },
  {
    id: 'w006',
    userId: 'u001',
    username: '创意探索者',
    avatar: 'U',
    prompt: '黑白纪录片风格，老北京胡同里的日常生活，烟火气十足',
    duration: 5,
    aspectRatio: '4:3',
    fps: 24,
    style: '纪实摄影',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #636e72, #2d3436, #636e72)',
    isPublic: true,
    likes: 560,
    views: 2100,
    status: 'completed',
    createdAt: '2024-12-10T11:00:00Z',
    tags: ['纪实', '胡同', '黑白'],
  },
  {
    id: 'w007',
    userId: 'u001',
    username: '创意探索者',
    avatar: 'U',
    prompt: '蒸汽波风格的日落海滩，棕榈树剪影，粉紫天空',
    duration: 5,
    aspectRatio: '16:9',
    fps: 30,
    style: '蒸汽波',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #fd79a8, #e84393, #fdcb6e)',
    isPublic: true,
    likes: 1200,
    views: 4500,
    status: 'completed',
    createdAt: '2024-12-09T16:20:00Z',
    tags: ['蒸汽波', '日落', '复古'],
  },
  {
    id: 'w008',
    userId: 'u001',
    username: '创意探索者',
    avatar: 'U',
    prompt: '皮克斯3D风格的小机器人在大森林中探险，温暖治愈',
    duration: 5,
    aspectRatio: '16:9',
    fps: 30,
    style: '皮克斯3D',
    videoUrl: '',
    thumbnailGradient: 'linear-gradient(135deg, #ffeaa7, #fab1a0, #ff7675)',
    isPublic: true,
    likes: 2300,
    views: 8900,
    status: 'completed',
    createdAt: '2024-12-08T08:45:00Z',
    tags: ['3D', '机器人', '治愈'],
  },
]

export const USER_WORKS: Work[] = FEATURED_WORKS.filter(w => w.userId === 'u001')
```

### 验证
文件创建后，编辑器没有红线报错即可。

---

## 第9步：创建Zustand状态仓库

### 做什么
创建3个全局状态仓库，管理用户、生成、作品数据。

### 为什么
组件之间需要共享数据（比如用户信息在导航栏和个人中心都要用），Zustand就是管这个的。

### 怎么做

**9.1 创建 `src/stores/useUserStore.ts`**

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { CURRENT_USER } from '@/services/mockData'

interface UserState {
  user: User | null
  isLoggedIn: boolean
  login: () => void
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  consumeCredit: () => boolean
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      login: () => set({ user: CURRENT_USER, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
      updateProfile: (data) => set((state) => ({
        user: state.user ? { ...state.user, ...data } : null,
      })),
      consumeCredit: () => {
        const { user } = get()
        if (!user || user.remainingCredits <= 0) return false
        set({ user: { ...user, remainingCredits: user.remainingCredits - 1 } })
        return true
      },
    }),
    { name: 'jimeng-user' }
  )
)
```

**9.2 创建 `src/stores/useGenerateStore.ts`**

```typescript
import { create } from 'zustand'
import type { GenerateParams, GenerationTask } from '@/types'
import { generateId } from '@/utils/format'

interface GenerateState {
  prompt: string
  negativePrompt: string
  selectedStyle: string
  referenceImages: string[]
  params: GenerateParams
  isGenerating: boolean
  currentTask: GenerationTask | null
  taskHistory: GenerationTask[]

  setPrompt: (text: string) => void
  setNegativePrompt: (text: string) => void
  setStyle: (style: string) => void
  setParams: (params: Partial<GenerateParams>) => void
  addReferenceImage: (url: string) => void
  removeReferenceImage: (index: number) => void
  startGeneration: () => void
  updateProgress: (progress: number, stage: string, status?: GenerationTask['status']) => void
  completeGeneration: (videoUrl: string, thumbnail: string) => void
  resetForm: () => void
}

const defaultParams: GenerateParams = {
  duration: 5,
  aspectRatio: '16:9',
  fps: 30,
  style: 'cinematic',
  motionIntensity: 50,
  cameraMotion: '无',
  generateCount: 1,
}

export const useGenerateStore = create<GenerateState>()((set) => ({
  prompt: '',
  negativePrompt: '',
  selectedStyle: 'cinematic',
  referenceImages: [],
  params: defaultParams,
  isGenerating: false,
  currentTask: null,
  taskHistory: [],

  setPrompt: (text) => set({ prompt: text }),
  setNegativePrompt: (text) => set({ negativePrompt: text }),
  setStyle: (style) => set({ selectedStyle: style }),
  setParams: (newParams) => set((state) => ({
    params: { ...state.params, ...newParams },
  })),
  addReferenceImage: (url) => set((state) => ({
    referenceImages: [...state.referenceImages, url],
  })),
  removeReferenceImage: (index) => set((state) => ({
    referenceImages: state.referenceImages.filter((_, i) => i !== index),
  })),
  startGeneration: () => set((state) => {
    const task: GenerationTask = {
      id: generateId(),
      userId: 'u001',
      prompt: state.prompt,
      negativePrompt: state.negativePrompt,
      duration: state.params.duration,
      aspectRatio: state.params.aspectRatio,
      fps: state.params.fps,
      style: state.selectedStyle,
      motionIntensity: state.params.motionIntensity,
      cameraMotion: state.params.cameraMotion,
      generateCount: state.params.generateCount,
      referenceImages: state.referenceImages,
      status: 'queued',
      progress: 0,
      stage: '排队中...',
      createdAt: new Date().toISOString(),
    }
    return { isGenerating: true, currentTask: task }
  }),
  updateProgress: (progress, stage, status) => set((state) => ({
    currentTask: state.currentTask
      ? { ...state.currentTask, progress, stage, status: status || state.currentTask.status }
      : null,
  })),
  completeGeneration: (videoUrl, thumbnail) => set((state) => ({
    isGenerating: false,
    currentTask: state.currentTask
      ? { ...state.currentTask, status: 'completed', progress: 100, stage: '生成完成！', resultVideoUrl: videoUrl, resultThumbnail: thumbnail }
      : null,
    taskHistory: state.currentTask
      ? [{ ...state.currentTask, status: 'completed', progress: 100, resultVideoUrl: videoUrl, resultThumbnail: thumbnail }, ...state.taskHistory]
      : state.taskHistory,
  })),
  resetForm: () => set({
    prompt: '',
    negativePrompt: '',
    selectedStyle: 'cinematic',
    referenceImages: [],
    params: defaultParams,
    isGenerating: false,
    currentTask: null,
  }),
}))
```

**9.3 创建 `src/stores/useWorksStore.ts`**

```typescript
import { create } from 'zustand'
import type { Work, Favorite } from '@/types'
import { FEATURED_WORKS, USER_WORKS } from '@/services/mockData'

interface WorksState {
  allWorks: Work[]
  featuredWorks: Work[]
  userWorks: Work[]
  favorites: Favorite[]
  currentWork: Work | null

  loadFeaturedWorks: () => void
  loadWorkDetail: (id: string) => void
  toggleFavorite: (workId: string) => void
  isFavorite: (workId: string) => boolean
  deleteWork: (id: string) => void
  addWork: (work: Work) => void
}

export const useWorksStore = create<WorksState>()((set, get) => ({
  allWorks: FEATURED_WORKS,
  featuredWorks: FEATURED_WORKS,
  userWorks: USER_WORKS,
  favorites: [],
  currentWork: null,

  loadFeaturedWorks: () => set({ featuredWorks: FEATURED_WORKS }),
  loadWorkDetail: (id) => {
    const work = get().allWorks.find(w => w.id === id) || null
    set({ currentWork: work })
  },
  toggleFavorite: (workId) => set((state) => {
    const exists = state.favorites.find(f => f.workId === workId)
    if (exists) {
      return { favorites: state.favorites.filter(f => f.workId !== workId) }
    }
    return {
      favorites: [...state.favorites, {
        id: `fav-${Date.now()}`,
        userId: 'u001',
        workId,
        createdAt: new Date().toISOString(),
      }],
    }
  }),
  isFavorite: (workId) => get().favorites.some(f => f.workId === workId),
  deleteWork: (id) => set((state) => ({
    allWorks: state.allWorks.filter(w => w.id !== id),
    userWorks: state.userWorks.filter(w => w.id !== id),
    featuredWorks: state.featuredWorks.filter(w => w.id !== id),
  })),
  addWork: (work) => set((state) => ({
    allWorks: [work, ...state.allWorks],
    userWorks: [work, ...state.userWorks],
  })),
}))
```

### 验证
3个store文件创建后，编辑器没有红线报错即可。

---

## 第10步：启动项目 — 最终验证

### 做什么
启动开发服务器，确认一切正常。

### 怎么做

```bash
npm run dev
```

### 验证清单

| 检查项 | 期望结果 |
|--------|----------|
| 终端输出 | 显示 `Local: http://localhost:5173/` |
| 浏览器打开 | 页面是深色背景 |
| 访问 `/` | 显示"首页" |
| 访问 `/generate` | 显示"视频生成页" |
| 访问 `/profile` | 显示"个人中心" |
| Console无报错 | F12打开控制台，没有红色错误 |

---

## 🎉 恭喜！技术栈搭建完成

到这里，你的项目已经具备了：
- ✅ React + TypeScript 运行环境
- ✅ Tailwind CSS 深色主题样式
- ✅ 4个页面的路由跳转
- ✅ 完整的目录结构
- ✅ TypeScript类型定义
- ✅ Mock模拟数据
- ✅ Zustand状态管理
- ✅ 工具函数

**下一步**：开始开发通用组件和首页（阶段1-2），让页面从"骨架"变成"有血有肉"的产品！
