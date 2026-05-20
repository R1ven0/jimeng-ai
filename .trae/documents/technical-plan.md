# 即梦AI视频生成网页 — 技术方案与开发计划

---

## 一、项目总览

### 1.1 项目目标
构建一个AI视频生成Web应用，用户输入文字提示词即可生成视频，支持预览、下载和分享。

### 1.2 核心页面（共4页）
| 页面 | 路由 | 说明 |
|------|------|------|
| 首页 | `/` | Hero展示 + 风格模板 + 社区作品广场 |
| 视频生成页 | `/generate` | 提示词输入 + 参数配置 + 生成进度 + 预览 |
| 作品详情页 | `/work/:id` | 视频播放 + 下载 + 分享 + 推荐 |
| 个人中心页 | `/profile` | 作品集 + 收藏 + 会员 + 统计 |

### 1.3 项目性质
**纯前端项目**，无后端服务器。所有数据使用Mock（模拟数据），视频生成过程使用定时器模拟。

---

## 二、技术选型详解（小白必读）

### 2.1 技术栈全景

```
┌─────────────────────────────────────────┐
│              即梦AI 技术栈               │
├─────────────────────────────────────────┤
│  框架：React 18 + TypeScript            │
│  样式：Tailwind CSS 3                   │
│  构建：Vite                             │
│  路由：React Router 6                   │
│  状态：Zustand                          │
│  动画：Framer Motion                    │
│  图标：Lucide React                     │
│  数据：Mock模拟（localStorage持久化）     │
└─────────────────────────────────────────┘
```

### 2.2 每个技术是什么？为什么选它？

| 技术 | 一句话解释 | 为什么选它 |
|------|-----------|-----------|
| **React 18** | Facebook出的UI框架，用组件拼页面 | 生态最大、组件复用性强、找工作也用得到 |
| **TypeScript** | JavaScript加类型检查，写代码更安全 | 避免低级bug、IDE提示更友好、大项目必备 |
| **Vite** | 超快的开发服务器和打包工具 | 启动秒开、热更新快、Vue/React官方推荐 |
| **Tailwind CSS** | 用class名直接写样式，不用写CSS文件 | 开发速度快、不用起类名、响应式方便 |
| **React Router 6** | 控制页面跳转的库 | React官方路由方案、声明式写法简单 |
| **Zustand** | 管理全局数据的仓库 | 比Redux简单10倍、代码少、性能好 |
| **Framer Motion** | React动画库 | 声明式动画、手势支持、页面切换动画 |
| **Lucide React** | 图标库（播放、下载、分享等图标） | 图标精美、Tree-shaking友好、React专用 |

### 2.3 项目目录结构

```
d:\Trae\jimeng\
├── public/                  # 静态资源（favicon等）
├── src/
│   ├── components/          # 可复用组件
│   │   ├── layout/          # 布局组件
│   │   │   ├── Navbar.tsx           # 顶部导航栏
│   │   │   └── PageTransition.tsx   # 页面切换动画
│   │   ├── home/            # 首页专用组件
│   │   │   ├── HeroSection.tsx      # Hero视觉区
│   │   │   ├── QuickCreateBar.tsx   # 快捷创建栏
│   │   │   ├── StatsBar.tsx         # 数据统计条
│   │   │   ├── StyleTemplates.tsx   # 风格模板网格
│   │   │   └── FeaturedWorks.tsx    # 精选作品网格
│   │   ├── generate/        # 生成页专用组件
│   │   │   ├── PromptInput.tsx      # 提示词输入区
│   │   │   ├── SmartTags.tsx        # 智能标签推荐
│   │   │   ├── ReferenceUpload.tsx  # 参考图上传
│   │   │   ├── StyleSelector.tsx    # 风格选择器
│   │   │   ├── ParamPanel.tsx       # 参数配置面板
│   │   │   ├── GenerateButton.tsx   # 生成按钮
│   │   │   ├── ProgressRing.tsx     # 环形进度条
│   │   │   └── VideoPreview.tsx     # 视频预览区
│   │   ├── work/            # 作品详情页专用组件
│   │   │   ├── VideoPlayer.tsx      # 视频播放器
│   │   │   ├── WorkInfo.tsx         # 作品信息卡
│   │   │   ├── DownloadModal.tsx    # 下载弹窗
│   │   │   ├── ShareModal.tsx       # 分享弹窗
│   │   │   └── RelatedWorks.tsx     # 相关推荐
│   │   ├── profile/         # 个人中心专用组件
│   │   │   ├── ProfileCard.tsx      # 个人信息卡
│   │   │   ├── MemberCard.tsx       # 会员卡
│   │   │   ├── StatsDashboard.tsx   # 统计面板
│   │   │   ├── WorksGallery.tsx     # 作品画廊
│   │   │   └── FavoritesList.tsx    # 收藏列表
│   │   └── ui/              # 通用UI组件
│   │       ├── Button.tsx           # 按钮组件
│   │       ├── Modal.tsx            # 弹窗组件
│   │       ├── Tag.tsx              # 标签组件
│   │       └── Toast.tsx            # 提示消息组件
│   ├── pages/               # 页面组件（组装components）
│   │   ├── HomePage.tsx             # 首页
│   │   ├── GeneratePage.tsx         # 视频生成页
│   │   ├── WorkDetailPage.tsx       # 作品详情页
│   │   └── ProfilePage.tsx          # 个人中心页
│   ├── stores/              # Zustand状态仓库
│   │   ├── useUserStore.ts          # 用户状态
│   │   ├── useGenerateStore.ts      # 生成状态
│   │   └── useWorksStore.ts         # 作品状态
│   ├── services/            # Mock数据服务
│   │   ├── mockData.ts              # 模拟数据
│   │   ├── generateService.ts       # 生成服务（模拟API）
│   │   ├── worksService.ts          # 作品服务
│   │   └── userService.ts           # 用户服务
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts                 # 所有类型定义
│   ├── hooks/               # 自定义Hooks
│   │   ├── useGenerate.ts           # 生成流程Hook
│   │   └── useLocalStorage.ts       # localStorage Hook
│   ├── utils/               # 工具函数
│   │   ├── cn.ts                    # className合并工具
│   │   └── format.ts                # 格式化工具
│   ├── App.tsx              # 根组件（路由配置）
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式 + Tailwind
├── .trae/documents/         # 产品文档
├── index.html               # HTML模板
├── package.json             # 依赖配置
├── tsconfig.json            # TypeScript配置
├── vite.config.ts           # Vite配置
├── tailwind.config.js       # Tailwind配置
└── postcss.config.js        # PostCSS配置
```

---

## 三、设计系统规范

### 3.1 色彩系统（CSS变量）

根据原型图提取的完整色彩体系：

```css
:root {
  /* 主色 - 紫色系 */
  --primary: #6C5CE7;          /* 主色 */
  --primary-light: #A29BFE;    /* 主色浅 */
  --primary-dark: #5A4BD1;     /* 主色深 */

  /* 强调色 - 粉色系 */
  --accent: #FD79A8;           /* 强调色 */
  --accent-light: #FDCB6E;     /* 强调浅（金色） */

  /* 背景色 */
  --bg-dark: #0A0A1A;          /* 页面深色背景 */
  --bg-card: #141428;          /* 卡片背景 */
  --bg-card-hover: #1A1A35;    /* 卡片悬浮背景 */
  --bg-input: #1E1E3A;         /* 输入框背景 */

  /* 边框与文字 */
  --border: #2D2D5E;           /* 边框色 */
  --text-primary: #FFFFFF;     /* 主文字 */
  --text-secondary: #A0A0C0;   /* 次要文字 */
  --text-muted: #6C6C8A;      /* 弱化文字 */

  /* 功能色 */
  --success: #00B894;          /* 成功/完成 */
  --warning: #FDCB6E;          /* 警告/处理中 */

  /* 渐变 */
  --gradient-1: linear-gradient(135deg, #6C5CE7, #A29BFE);   /* 紫色渐变 */
  --gradient-2: linear-gradient(135deg, #FD79A8, #FDCB6E);   /* 粉金渐变 */
  --gradient-3: linear-gradient(135deg, #6C5CE7, #FD79A8);   /* 紫粉渐变（主CTA） */

  /* 圆角 */
  --radius-sm: 8px;
  --radius: 12px;
  --radius-lg: 16px;

  /* 阴影 */
  --shadow: 0 4px 20px rgba(108, 92, 231, 0.15);
  --shadow-lg: 0 8px 40px rgba(108, 92, 231, 0.25);
}
```

### 3.2 Tailwind自定义配置

```javascript
// tailwind.config.js 自定义扩展
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#6C5CE7', light: '#A29BFE', dark: '#5A4BD1' },
        accent: { DEFAULT: '#FD79A8', light: '#FDCB6E' },
        dark: { DEFAULT: '#0A0A1A', card: '#141428', hover: '#1A1A35', input: '#1E1E3A' },
        border: '#2D2D5E',
        muted: '#6C6C8A',
        success: '#00B894',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'lg': '16px',
      },
    },
  },
}
```

### 3.3 组件设计规范

| 组件 | 样式规则 |
|------|----------|
| **主按钮** | 渐变背景(gradient-3) + 圆角20px + 白色文字 + 阴影 + 悬浮上移2px |
| **次按钮** | 透明背景 + 边框(border色) + 悬浮边框变primary-light |
| **胶囊标签** | 圆角16px + 浅紫背景(10%透明度) + 悬浮变20%透明度 + 选中实色 |
| **卡片** | bg-card背景 + border边框 + 圆角12px + 悬浮上移4px + 阴影 |
| **输入框** | bg-input背景 + border边框 + 聚焦边框变primary + 圆角12px |
| **弹窗** | 毛玻璃背景(backdrop-blur) + 深色半透明 + 圆角16px |

---

## 四、数据模型与Mock服务设计

### 4.1 核心数据类型

```typescript
// types/index.ts

// ===== 用户 =====
interface User {
  id: string;
  email: string;
  username: string;
  avatar: string;
  membership: 'free' | 'vip';
  remainingCredits: number;
  totalGenerated: number;
  totalDownloaded: number;
  totalShared: number;
  createdAt: string;
}

// ===== 作品 =====
interface Work {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  prompt: string;
  negativePrompt?: string;
  duration: number;           // 秒数：3/5/10
  aspectRatio: string;        // 16:9 / 9:16 / 1:1 / 4:3
  fps: number;                // 24/30/60
  style: string;              // 电影大片/赛博朋克/日系动漫/水墨国风...
  videoUrl: string;           // 视频地址（Mock用占位）
  thumbnailGradient: string;  // 封面渐变色（Mock用）
  isPublic: boolean;
  likes: number;
  views: number;
  status: 'completed' | 'processing' | 'failed';
  createdAt: string;
  tags: string[];
}

// ===== 生成任务 =====
interface GenerationTask {
  id: string;
  userId: string;
  prompt: string;
  negativePrompt?: string;
  duration: number;
  aspectRatio: string;
  fps: number;
  style: string;
  motionIntensity: number;    // 0-100
  cameraMotion: string;       // 无/推/拉/摇/跟
  generateCount: number;      // 1/2/4
  referenceImages: string[];
  status: 'queued' | 'analyzing' | 'generating-frames' | 'rendering' | 'completed' | 'failed';
  progress: number;           // 0-100
  stage: string;              // 当前阶段描述
  resultVideoUrl?: string;
  resultThumbnail?: string;
  createdAt: string;
}

// ===== 收藏 =====
interface Favorite {
  id: string;
  userId: string;
  workId: string;
  createdAt: string;
}

// ===== 生成参数 =====
interface GenerateParams {
  duration: number;
  aspectRatio: string;
  fps: number;
  style: string;
  motionIntensity: number;
  cameraMotion: string;
  generateCount: number;
}
```

### 4.2 Mock数据设计

```typescript
// services/mockData.ts

// 风格模板数据
const STYLE_TEMPLATES = [
  { id: 'cinematic', name: '电影大片', gradient: 'linear-gradient(135deg, #1a1a2e, #0f3460, #e94560)', hot: true },
  { id: 'cyberpunk', name: '赛博朋克', gradient: 'linear-gradient(135deg, #2d1b69, #6c5ce7, #a29bfe)' },
  { id: 'anime', name: '日系动漫', gradient: 'linear-gradient(135deg, #e17055, #fdcb6e, #ffeaa7)' },
  { id: 'ink', name: '水墨国风', gradient: 'linear-gradient(135deg, #00b894, #00cec9, #81ecec)' },
  { id: 'documentary', name: '纪实摄影', gradient: 'linear-gradient(135deg, #636e72, #b2bec3, #dfe6e9)' },
  { id: 'vaporwave', name: '蒸汽波', gradient: 'linear-gradient(135deg, #fd79a8, #e84393, #6c5ce7)' },
  { id: 'pixar', name: '皮克斯3D', gradient: 'linear-gradient(135deg, #ffeaa7, #fab1a0, #ff7675)' },
  { id: 'minimal', name: '极简线条', gradient: 'linear-gradient(135deg, #0984e3, #74b9ff, #dfe6e9)' },
];

// 智能标签数据
const SMART_TAGS = {
  scenes: ['云海翻涌', '星空银河', '海底世界', '古城街巷', '未来都市'],
  styles: ['电影质感', '水墨画风', '赛博朋克', '宫崎骏风', '皮克斯3D'],
  shots: ['航拍俯瞰', '特写镜头', '慢动作', '延时摄影', '跟随镜头'],
  lighting: ['金色夕阳', '霓虹灯光', '逆光剪影', '丁达尔效应'],
};

// 精选作品数据（8-12条）
const FEATURED_WORKS: Work[] = [
  {
    id: 'w001',
    userId: 'u001', username: '创作者小王', avatar: 'gradient-1',
    prompt: '赛博朋克城市的雨夜，霓虹灯倒映在湿漉漉的街道上，飞行汽车穿梭于摩天大楼之间',
    duration: 5, aspectRatio: '16:9', fps: 30, style: '赛博朋克',
    videoUrl: '', thumbnailGradient: 'linear-gradient(135deg, #0f3460, #533483, #e94560)',
    isPublic: true, likes: 2300, views: 8560, status: 'completed',
    createdAt: '2024-12-15T10:30:00Z', tags: ['赛博朋克', '城市', '雨夜'],
  },
  // ... 更多作品
];

// 当前用户数据
const CURRENT_USER: User = {
  id: 'u001', email: 'creator@jimeng.ai', username: '创意探索者',
  avatar: 'U', membership: 'vip', remainingCredits: 120,
  totalGenerated: 328, totalDownloaded: 156, totalShared: 89,
  createdAt: '2024-06-01T00:00:00Z',
};
```

### 4.3 Mock服务API设计

```typescript
// services/generateService.ts

// 模拟视频生成（核心！用定时器模拟AI处理过程）
async function simulateGeneration(task: GenerationTask): Promise<Work> {
  // 阶段1：排队（0-10%）
  await delay(500);
  updateProgress(task.id, 10, '排队中...');

  // 阶段2：分析提示词（10-30%）
  await delay(800);
  updateProgress(task.id, 30, '正在分析提示词...');

  // 阶段3：生成关键帧（30-70%）
  for (let i = 30; i <= 70; i += 5) {
    await delay(300);
    updateProgress(task.id, i, '正在生成关键帧...');
  }

  // 阶段4：渲染视频（70-95%）
  for (let i = 70; i <= 95; i += 5) {
    await delay(200);
    updateProgress(task.id, i, '正在渲染视频...');
  }

  // 阶段5：完成（100%）
  await delay(300);
  updateProgress(task.id, 100, '生成完成！');

  // 返回生成的作品
  return createWorkFromTask(task);
}
```

---

## 五、状态管理设计（Zustand）

### 5.1 用户状态仓库

```typescript
// stores/useUserStore.ts

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  login: () => void;           // 模拟登录
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  consumeCredit: () => boolean; // 消耗一次生成次数，返回是否成功
}
```

### 5.2 生成状态仓库

```typescript
// stores/useGenerateStore.ts

interface GenerateState {
  // 输入状态
  prompt: string;
  negativePrompt: string;
  selectedStyle: string;
  referenceImages: string[];
  params: GenerateParams;

  // 生成状态
  isGenerating: boolean;
  currentTask: GenerationTask | null;
  taskHistory: GenerationTask[];

  // 操作
  setPrompt: (text: string) => void;
  setStyle: (style: string) => void;
  setParams: (params: Partial<GenerateParams>) => void;
  addReferenceImage: (url: string) => void;
  removeReferenceImage: (index: number) => void;
  startGeneration: () => Promise<void>;
  resetForm: () => void;
}
```

### 5.3 作品状态仓库

```typescript
// stores/useWorksStore.ts

interface WorksState {
  works: Work[];               // 所有作品
  featuredWorks: Work[];       // 精选作品
  favorites: Favorite[];       // 收藏列表
  currentWork: Work | null;    // 当前查看的作品

  // 操作
  loadFeaturedWorks: () => void;
  loadWorkDetail: (id: string) => void;
  toggleFavorite: (workId: string) => void;
  deleteWork: (id: string) => void;
  getUserWorks: (userId: string) => Work[];
}
```

---

## 六、分阶段开发计划

### 🏗️ 阶段0：项目初始化（基础搭建）

**目标**：让项目跑起来，看到空白页面

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 0.1 | 创建项目 | 用Vite脚手架创建React+TS项目 | `npm run dev` 能启动 |
| 0.2 | 安装依赖 | 安装tailwindcss、react-router-dom、zustand、framer-motion、lucide-react | package.json里有这些包 |
| 0.3 | 配置Tailwind | 配置tailwind.config.js，加入自定义颜色 | 能使用自定义class |
| 0.4 | 配置路由 | 在App.tsx配置4个页面路由 | 访问各路径能切换页面 |
| 0.5 | 全局样式 | 设置CSS变量、深色背景、字体引入 | 页面是深色背景 |
| 0.6 | 创建目录 | 按目录结构创建所有空文件 | 文件结构完整 |

**关键文件**：
- `vite.config.ts` — 配置路径别名`@/`
- `tailwind.config.js` — 自定义颜色和字体
- `src/index.css` — CSS变量 + Tailwind指令
- `src/App.tsx` — 路由配置
- `src/types/index.ts` — 所有类型定义

---

### 🏗️ 阶段1：通用组件 + 布局

**目标**：搭建页面骨架，导航栏可切换页面

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 1.1 | 导航栏 | 创建Navbar组件：Logo + 导航链接 + 创作按钮 + 头像 | 顶部固定、毛玻璃效果 |
| 1.2 | 页面切换动画 | 创建PageTransition组件，用Framer Motion | 页面切换有淡入淡出 |
| 1.3 | 按钮组件 | 创建Button组件（primary/secondary/hero变体） | 渐变、悬浮效果正确 |
| 1.4 | 标签组件 | 创建Tag组件（可选中/不可选中） | 胶囊样式、选中变色 |
| 1.5 | 弹窗组件 | 创建Modal组件（毛玻璃遮罩 + 居中内容） | 打开/关闭动画流畅 |
| 1.6 | 提示组件 | 创建Toast组件（成功/错误提示） | 自动消失、动画 |

**关键文件**：
- `src/components/layout/Navbar.tsx`
- `src/components/layout/PageTransition.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Tag.tsx`
- `src/components/ui/Modal.tsx`
- `src/components/ui/Toast.tsx`

---

### 🏗️ 阶段2：首页开发

**目标**：完成首页所有模块，从上到下完整呈现

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 2.1 | Hero区 | 创建HeroSection：大标题+渐变文字+副标题+CTA按钮+脉冲动画背景 | 视觉震撼、按钮可点击跳转 |
| 2.2 | 快捷创建栏 | 创建QuickCreateBar：输入框+生成按钮 | 点击跳转到生成页 |
| 2.3 | 数据统计条 | 创建StatsBar：4个统计数字（1200万+/50万+/50+/4K） | 渐变数字、动画计数 |
| 2.4 | 风格模板 | 创建StyleTemplates：6-8个风格卡片网格 | 悬浮上移、点击跳转生成页 |
| 2.5 | 精选作品 | 创建FeaturedWorks：4个作品卡片 | 悬浮显示播放按钮、点击进详情 |
| 2.6 | 组装首页 | 在HomePage.tsx中组合以上组件 | 页面完整、滚动流畅 |

**关键文件**：
- `src/components/home/HeroSection.tsx`
- `src/components/home/QuickCreateBar.tsx`
- `src/components/home/StatsBar.tsx`
- `src/components/home/StyleTemplates.tsx`
- `src/components/home/FeaturedWorks.tsx`
- `src/pages/HomePage.tsx`

---

### 🏗️ 阶段3：视频生成页开发（核心页面）

**目标**：完成生成页全部交互，包括模拟生成流程

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 3.1 | 页面布局 | 左右分栏布局：左侧输入区(flex:1) + 右侧参数预览区(420px) | 布局与原型一致 |
| 3.2 | 提示词输入 | 创建PromptInput：大文本框+字数统计+质量指示器 | 输入时质量条实时变化 |
| 3.3 | 智能标签 | 创建SmartTags：4类标签（场景/风格/镜头/光影） | 点击标签追加到提示词 |
| 3.4 | 参考图上传 | 创建ReferenceUpload：3个上传框，支持拖拽 | 拖拽时边框发光、显示缩略图 |
| 3.5 | 风格选择 | 创建StyleSelector：横向滚动风格缩略图 | 选中高亮边框 |
| 3.6 | 参数面板 | 创建ParamPanel：时长/比例/帧率/运动强度/镜头运动/数量 | 胶囊按钮组选中态正确 |
| 3.7 | 生成按钮 | 创建GenerateButton：渐变大按钮+加载状态 | 点击后变loading态 |
| 3.8 | 环形进度条 | 创建ProgressRing：SVG环形+百分比+阶段文字 | 进度流畅动画 |
| 3.9 | 视频预览 | 创建VideoPreview：3种状态（空/生成中/结果） | 状态切换正确、有播放控件 |
| 3.10 | 生成流程 | 实现useGenerate Hook + Zustand store | 完整模拟：输入→生成→进度→完成 |
| 3.11 | 操作按钮 | 结果区4个操作按钮（下载/分享/收藏/重新生成） | 按钮可点击（Mock行为） |
| 3.12 | 组装页面 | 在GeneratePage.tsx中组合所有组件 | 完整生成流程可跑通 |

**关键文件**：
- `src/components/generate/PromptInput.tsx`
- `src/components/generate/SmartTags.tsx`
- `src/components/generate/ReferenceUpload.tsx`
- `src/components/generate/StyleSelector.tsx`
- `src/components/generate/ParamPanel.tsx`
- `src/components/generate/GenerateButton.tsx`
- `src/components/generate/ProgressRing.tsx`
- `src/components/generate/VideoPreview.tsx`
- `src/hooks/useGenerate.ts`
- `src/stores/useGenerateStore.ts`
- `src/services/generateService.ts`
- `src/pages/GeneratePage.tsx`

---

### 🏗️ 阶段4：作品详情页开发

**目标**：完成作品查看、下载、分享功能

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 4.1 | 视频播放器 | 创建VideoPlayer：自定义控件（播放/进度/时间/全屏） | 播放控件可交互 |
| 4.2 | 作品信息卡 | 创建WorkInfo：提示词+参数标签+风格标签+时间 | 信息展示完整 |
| 4.3 | 下载弹窗 | 创建DownloadModal：格式选择(MP4/WebM/GIF)+分辨率选择 | 选中态正确、点击模拟下载 |
| 4.4 | 分享弹窗 | 创建ShareModal：链接复制+二维码+社交平台图标 | 复制链接有Toast提示 |
| 4.5 | 相关推荐 | 创建RelatedWorks：横向滚动推荐卡片 | 左右箭头可点击 |
| 4.6 | 组装页面 | 在WorkDetailPage.tsx中组合 | 从首页/生成页可跳转进来 |

**关键文件**：
- `src/components/work/VideoPlayer.tsx`
- `src/components/work/WorkInfo.tsx`
- `src/components/work/DownloadModal.tsx`
- `src/components/work/ShareModal.tsx`
- `src/components/work/RelatedWorks.tsx`
- `src/pages/WorkDetailPage.tsx`

---

### 🏗️ 阶段5：个人中心页开发

**目标**：完成个人中心所有模块

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 5.1 | 个人信息卡 | 创建ProfileCard：头像+昵称+ID+简介+编辑按钮 | 信息展示正确 |
| 5.2 | 会员卡 | 创建MemberCard：会员标识+到期时间+剩余次数进度条 | 进度条显示正确 |
| 5.3 | 统计面板 | 创建StatsDashboard：4个统计卡片（生成/下载/分享/获赞） | 渐变数字、变化趋势 |
| 5.4 | Tab切换 | 全部作品/收藏作品/生成中/创作数据 四个Tab | 切换内容正确 |
| 5.5 | 作品画廊 | 创建WorksGallery：网格视图+悬浮操作按钮 | 播放/下载/分享/删除按钮 |
| 5.6 | 收藏列表 | 创建FavoritesList：收藏作品展示+取消收藏 | 心形动画 |
| 5.7 | 组装页面 | 在ProfilePage.tsx中组合 | 页面完整 |

**关键文件**：
- `src/components/profile/ProfileCard.tsx`
- `src/components/profile/MemberCard.tsx`
- `src/components/profile/StatsDashboard.tsx`
- `src/components/profile/WorksGallery.tsx`
- `src/components/profile/FavoritesList.tsx`
- `src/pages/ProfilePage.tsx`

---

### 🏗️ 阶段6：数据联调 + 交互完善

**目标**：所有页面数据打通，交互流畅

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 6.1 | Mock数据完善 | 补充完整的Mock数据（12+作品、标签、用户） | 数据丰富真实 |
| 6.2 | Zustand联调 | 所有store连接到组件，数据流通 | 操作响应正确 |
| 6.3 | localStorage持久化 | 用户作品和收藏存入localStorage | 刷新不丢数据 |
| 6.4 | 页面间跳转 | 首页→详情页、生成页→详情页、导航切换 | 路由跳转正确 |
| 6.5 | 空状态处理 | 无作品、无收藏等空状态展示 | 有引导提示 |
| 6.6 | 加载状态 | 数据加载时显示骨架屏/pulse动画 | 加载体验好 |

---

### 🏗️ 阶段7：动画打磨 + 响应式

**目标**：动效精致、多端适配

| 步骤 | 做什么 | 具体操作 | 验证标准 |
|------|--------|----------|----------|
| 7.1 | 页面切换动画 | Framer Motion淡入淡出+轻微上移 | 切换流畅 |
| 7.2 | 卡片悬浮动效 | 上移+阴影增强+边框发光 | 悬浮反馈明显 |
| 7.3 | 生成进度动画 | 环形进度条流畅旋转+阶段文字淡入 | 进度感强 |
| 7.4 | 按钮微交互 | 涟漪效果+悬浮发光+点击缩放 | 点击有反馈 |
| 7.5 | 响应式适配 | 平板(768-1023px)和移动端(<768px) | 布局不错乱 |
| 7.6 | 最终测试 | 全流程走一遍：浏览→生成→预览→下载→分享 | 无明显bug |

---

## 七、开发顺序总结（一张图看懂）

```
阶段0: 项目初始化 ──────────────────────────── 基础设施
  │
阶段1: 通用组件 + 布局 ─────────────────────── 骨架搭建
  │
阶段2: 首页 ────────────────────────────────── 第一印象
  │
阶段3: 视频生成页 ──────────────────────────── 核心功能 ⭐
  │
阶段4: 作品详情页 ──────────────────────────── 消费场景
  │
阶段5: 个人中心页 ──────────────────────────── 用户管理
  │
阶段6: 数据联调 + 交互完善 ────────────────── 打通全链路
  │
阶段7: 动画打磨 + 响应式 ──────────────────── 精细化
```

---

## 八、关键技术难点与解决方案

### 8.1 视频生成模拟

**难点**：没有真实AI后端，如何让用户感受到"生成过程"？

**方案**：
1. 点击"生成视频"后，启动一个定时器（总时长约8-12秒）
2. 分5个阶段推进进度：排队(0-10%) → 分析(10-30%) → 关键帧(30-70%) → 渲染(70-95%) → 完成(95-100%)
3. 每个阶段用不同的文字提示，进度条平滑过渡
4. 完成后展示一个渐变色占位视频（模拟生成结果）

### 8.2 环形进度条

**难点**：如何用SVG画一个渐变色的环形进度条？

**方案**：
```tsx
// 使用SVG circle的stroke-dasharray和stroke-dashoffset
// 周长 = 2 * π * r = 2 * 3.14 * 36 ≈ 226
// offset = 226 - (226 * progress / 100)
// 通过CSS transition实现平滑动画
```

### 8.3 毛玻璃效果

**难点**：导航栏和弹窗的毛玻璃效果如何实现？

**方案**：
```css
/* 核心三件套 */
background: rgba(10, 10, 26, 0.85);  /* 半透明背景 */
backdrop-filter: blur(20px);          /* 背景模糊 */
border-bottom: 1px solid var(--border); /* 边框增强层次 */
```

### 8.4 渐变文字

**难点**：标题的渐变色文字效果

**方案**：
```css
.gradient-text {
  background: linear-gradient(135deg, #6C5CE7, #FD79A8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### 8.5 状态持久化

**难点**：刷新页面后数据不丢失

**方案**：
- 使用Zustand的`persist`中间件
- 自动将store数据序列化到localStorage
- 页面加载时自动恢复

---

## 九、验收标准

### 9.1 功能验收

| 功能 | 验收标准 |
|------|----------|
| 首页展示 | Hero区、风格模板、精选作品全部正确渲染 |
| 提示词输入 | 可输入、字数统计、质量指示器工作 |
| 智能标签 | 点击标签追加到提示词，再次点击取消 |
| 参数配置 | 所有参数可切换，选中态正确 |
| 视频生成 | 点击生成→进度条推进→完成展示结果 |
| 作品详情 | 从首页/生成页可跳转，信息展示完整 |
| 下载功能 | 弹窗选择格式，点击下载（Mock） |
| 分享功能 | 弹窗展示链接和社交图标，复制链接有提示 |
| 个人中心 | 作品列表、收藏、统计全部展示 |
| 页面跳转 | 所有路由跳转正确，无404 |

### 9.2 视觉验收

| 项目 | 验收标准 |
|------|----------|
| 深色主题 | 背景深色、文字清晰、对比度足够 |
| 渐变效果 | 按钮、标题、数字的渐变色正确 |
| 毛玻璃 | 导航栏、弹窗有模糊背景效果 |
| 悬浮动效 | 卡片上移+阴影、按钮发光 |
| 响应式 | 1024px和768px断点布局正确 |

### 9.3 性能验收

| 项目 | 验收标准 |
|------|----------|
| 首屏加载 | < 2秒 |
| 页面切换 | < 300ms |
| 动画帧率 | ≥ 30fps |
| 无报错 | Console无错误 |
