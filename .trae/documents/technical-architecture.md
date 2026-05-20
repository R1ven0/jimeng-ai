## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        "A[React SPA 应用]"
        "A1[首页]"
        "A2[视频生成页]"
        "A3[作品详情页]"
        "A4[个人中心页]"
    end
    subgraph "状态管理层"
        "B[Zustand 全局状态]"
        "B1[用户状态]"
        "B2[生成状态]"
        "B3[作品状态]"
    end
    subgraph "数据层"
        "C[Mock 数据服务]"
        "C1[用户数据]"
        "C2[作品数据]"
        "C3[生成队列数据]"
    end
    subgraph "外部服务（Mock）"
        "D[AI视频生成API]"
        "E[文件存储服务]"
        "F[分享服务]"
    end
    "A" --> "B"
    "B" --> "C"
    "C" --> "D"
    "C" --> "E"
    "C" --> "F"
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3 + CSS Modules（复杂组件）
- **构建工具**：Vite
- **初始化工具**：vite-init
- **状态管理**：Zustand（轻量级全局状态管理）
- **路由**：React Router@6
- **动画库**：Framer Motion
- **图标库**：Lucide React
- **后端**：无（纯前端项目，使用Mock数据模拟API）
- **数据库**：无（使用localStorage + 内存Mock数据）

## 3. 路由定义

| 路由 | 用途 | 权限 |
|------|------|------|
| `/` | 首页，展示Hero区、产品特性、作品广场 | 公开 |
| `/generate` | 视频生成页，提示词输入和参数配置 | 登录用户 |
| `/generate/:id` | 查看指定生成任务的状态和结果 | 登录用户 |
| `/work/:id` | 作品详情页，视频播放、下载、分享 | 公开 |
| `/profile` | 个人中心，作品集、收藏、账户信息 | 登录用户 |
| `/profile/works` | 我的作品集子页 | 登录用户 |
| `/profile/favorites` | 我的收藏子页 | 登录用户 |

## 4. API定义（Mock）

### 4.1 视频生成相关

```typescript
interface GenerateVideoRequest {
  prompt: string;
  negativePrompt?: string;
  duration: 4 | 8 | 16;
  resolution: "720p" | "1080p" | "4k";
  style: "cinematic" | "anime" | "realistic" | "oil-painting";
  referenceImages?: string[];
}

interface GenerateVideoResponse {
  taskId: string;
  status: "queued" | "analyzing" | "generating-frames" | "rendering" | "completed" | "failed";
  progress: number;
  estimatedWaitTime?: number;
  result?: VideoResult;
}

interface VideoResult {
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  resolution: string;
  format: string;
}

interface TaskStatusResponse {
  taskId: string;
  status: GenerateVideoResponse["status"];
  progress: number;
  stage: string;
  estimatedWaitTime?: number;
  result?: VideoResult;
}
```

### 4.2 作品相关

```typescript
interface Work {
  id: string;
  title: string;
  prompt: string;
  negativePrompt?: string;
  duration: number;
  resolution: string;
  style: string;
  videoUrl: string;
  thumbnailUrl: string;
  createdAt: string;
  userId: string;
  username: string;
  avatar: string;
  likes: number;
  views: number;
  isPublic: boolean;
  tags: string[];
}

interface WorksResponse {
  works: Work[];
  total: number;
  page: number;
  pageSize: number;
}

interface DownloadUrlResponse {
  url: string;
  format: "mp4" | "webm" | "gif";
  resolution: string;
  watermark: boolean;
  expiresAt: string;
}

interface ShareResponse {
  shareUrl: string;
  qrCodeUrl: string;
  embedCode: string;
}
```

### 4.3 用户相关

```typescript
interface User {
  id: string;
  email: string;
  phone?: string;
  username: string;
  avatar: string;
  membership: "free" | "vip";
  remainingCredits: number;
  totalGenerated: number;
  totalDownloaded: number;
  totalShared: number;
  createdAt: string;
}

interface UserStats {
  monthlyGenerated: number;
  monthlyDownloaded: number;
  monthlyShared: number;
  trend: number[];
}
```

## 5. 服务端架构图（不适用）

本项目为纯前端应用，不涉及后端服务架构。所有API调用均通过Mock数据层模拟。

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    "User" {
        string id PK
        string email
        string phone
        string username
        string avatar
        string membership
        number remainingCredits
        number totalGenerated
        number totalDownloaded
        number totalShared
        string createdAt
    }
    "Work" {
        string id PK
        string userId FK
        string title
        string prompt
        string negativePrompt
        number duration
        string resolution
        string style
        string videoUrl
        string thumbnailUrl
        string createdAt
        boolean isPublic
        number likes
        number views
    }
    "GenerationTask" {
        string id PK
        string userId FK
        string prompt
        string negativePrompt
        number duration
        string resolution
        string style
        string status
        number progress
        string stage
        string resultVideoUrl
        string createdAt
    }
    "Favorite" {
        string id PK
        string userId FK
        string workId FK
        string createdAt
    }
    "User" ||--o{ "Work" : "creates"
    "User" ||--o{ "GenerationTask" : "submits"
    "User" ||--o{ "Favorite" : "collects"
    "Work" ||--o{ "Favorite" : "collected_by"
```

### 6.2 数据定义语言（Mock数据结构）

```sql
-- 用户表
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  phone TEXT UNIQUE,
  username TEXT NOT NULL,
  avatar TEXT,
  membership TEXT DEFAULT 'free' CHECK(membership IN ('free', 'vip')),
  remaining_credits INTEGER DEFAULT 10,
  total_generated INTEGER DEFAULT 0,
  total_downloaded INTEGER DEFAULT 0,
  total_shared INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- 作品表
CREATE TABLE works (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT,
  prompt TEXT NOT NULL,
  negative_prompt TEXT,
  duration INTEGER DEFAULT 4,
  resolution TEXT DEFAULT '1080p',
  style TEXT DEFAULT 'cinematic',
  video_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  is_public BOOLEAN DEFAULT TRUE,
  likes INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- 生成任务表
CREATE TABLE generation_tasks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  prompt TEXT NOT NULL,
  negative_prompt TEXT,
  duration INTEGER DEFAULT 4,
  resolution TEXT DEFAULT '1080p',
  style TEXT DEFAULT 'cinematic',
  status TEXT DEFAULT 'queued' CHECK(status IN ('queued', 'analyzing', 'generating_frames', 'rendering', 'completed', 'failed')),
  progress REAL DEFAULT 0,
  stage TEXT DEFAULT '排队中',
  result_video_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

-- 收藏表
CREATE TABLE favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  work_id TEXT NOT NULL REFERENCES works(id),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(user_id, work_id)
);

-- 索引
CREATE INDEX idx_works_user_id ON works(user_id);
CREATE INDEX idx_works_is_public ON works(is_public);
CREATE INDEX idx_works_created_at ON works(created_at DESC);
CREATE INDEX idx_tasks_user_id ON generation_tasks(user_id);
CREATE INDEX idx_tasks_status ON generation_tasks(status);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
```
