export interface User {
  id: string
  email: string
  username: string
  avatar: string
  bio?: string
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
