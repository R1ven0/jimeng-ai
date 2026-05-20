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
