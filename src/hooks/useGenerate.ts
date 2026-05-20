import { useGenerateStore } from '@/stores/useGenerateStore'
import { useUserStore } from '@/stores/useUserStore'

const STAGES = [
  { end: 10, stage: '排队中...', status: 'queued' as const, delay: 1000 },
  { end: 30, stage: '分析提示词...', status: 'analyzing' as const, delay: 2000 },
  { end: 70, stage: '生成关键帧...', status: 'generating-frames' as const, delay: 3000 },
  { end: 95, stage: '渲染视频...', status: 'rendering' as const, delay: 3000 },
  { end: 100, stage: '生成完成！', status: 'completed' as const, delay: 1500 },
]

export function useGenerate() {
  const { isGenerating, prompt, startGeneration, updateProgress, completeGeneration } = useGenerateStore()
  const { isLoggedIn, consumeCredit } = useUserStore()

  const handleGenerate = () => {
    if (isGenerating) return
    if (!isLoggedIn) {
      alert('请先登录')
      return
    }
    if (!prompt.trim()) {
      alert('请输入视频描述')
      return
    }
    if (!consumeCredit()) {
      alert('生成次数不足，请充值')
      return
    }

    startGeneration()

    let currentProgress = 0
    let stageIndex = 0

    const runStage = () => {
      if (stageIndex >= STAGES.length) {
        completeGeneration(
          'https://example.com/video.mp4',
          'linear-gradient(135deg, #6C5CE7, #A29BFE, #FD79A8)'
        )
        return
      }

      const stage = STAGES[stageIndex]
      const steps = 5
      const increment = (stage.end - currentProgress) / steps
      let step = 0

      const tick = () => {
        step++
        currentProgress = Math.min(currentProgress + increment, stage.end)
        updateProgress(
          Math.round(currentProgress),
          stage.stage,
          stage.status
        )

        if (step < steps) {
          setTimeout(tick, stage.delay / steps)
        } else {
          currentProgress = stage.end
          stageIndex++
          setTimeout(runStage, 200)
        }
      }

      tick()
    }

    setTimeout(runStage, 300)
  }

  return { handleGenerate }
}
