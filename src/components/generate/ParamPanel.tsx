import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'
import type { GenerateParams } from '@/types'

interface ParamOption {
  label: string
  value: number | string
}

type ParamKey = keyof GenerateParams

interface ParamGroup {
  label: string
  key: ParamKey
  options: ParamOption[]
  type?: 'select' | 'range'
}

const PARAM_GROUPS: ParamGroup[] = [
  {
    label: '视频时长',
    key: 'duration',
    options: [
      { label: '3秒', value: 3 },
      { label: '5秒', value: 5 },
      { label: '10秒', value: 10 },
    ],
  },
  {
    label: '画面比例',
    key: 'aspectRatio',
    options: [
      { label: '16:9', value: '16:9' },
      { label: '9:16', value: '9:16' },
      { label: '1:1', value: '1:1' },
      { label: '4:3', value: '4:3' },
    ],
  },
  {
    label: '帧率',
    key: 'fps',
    options: [
      { label: '24fps', value: 24 },
      { label: '30fps', value: 30 },
      { label: '60fps', value: 60 },
    ],
  },
  {
    label: '运动强度',
    key: 'motionIntensity',
    options: [],
    type: 'range',
  },
  {
    label: '镜头运动',
    key: 'cameraMotion',
    options: [
      { label: '无', value: '无' },
      { label: '推', value: '推' },
      { label: '拉', value: '拉' },
      { label: '摇', value: '摇' },
      { label: '跟', value: '跟' },
    ],
  },
  {
    label: '生成数量',
    key: 'generateCount',
    options: [
      { label: '1个', value: 1 },
      { label: '2个', value: 2 },
      { label: '4个', value: 4 },
    ],
  },
]

export default function ParamPanel() {
  const params = useGenerateStore((s) => s.params)
  const setParams = useGenerateStore((s) => s.setParams)
  const [hoveredOpt, setHoveredOpt] = useState<string | null>(null)

  const updateParam = (key: ParamKey, value: number | string) => {
    setParams({ [key]: value } as Partial<GenerateParams>)
  }

  const getOptionStyle = (groupKey: ParamKey, optValue: number | string) => {
    const isActive = params[groupKey] === optValue
    const optKey = `${String(groupKey)}-${String(optValue)}`
    const isHovered = hoveredOpt === optKey

    if (isActive) {
      return {
        padding: '6px 14px',
        borderRadius: 8,
        fontSize: 13,
        background: 'var(--primary)',
        border: '1px solid var(--primary)',
        color: '#FFFFFF',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }
    }

    return {
      padding: '6px 14px',
      borderRadius: 8,
      fontSize: 13,
      background: 'var(--bg-input)',
      border: `1px solid ${isHovered ? 'var(--primary-light)' : 'var(--border)'}`,
      color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
      cursor: 'pointer',
      transition: 'all 0.2s',
    }
  }

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>⚙️</span>
        <span>生成参数</span>
      </div>

      {PARAM_GROUPS.map((group) => (
        <div key={group.key} style={{ marginBottom: 16 }}>
          <div
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              marginBottom: 6,
            }}
          >
            {group.label}
          </div>

          {group.type === 'range' ? (
            <div style={{ width: '100%', marginTop: 4 }}>
              <style>{`
                .param-range::-webkit-slider-runnable-track {
                  height: 4px;
                  background: var(--bg-input);
                  border-radius: 2px;
                }
                .param-range::-webkit-slider-thumb {
                  width: 16px;
                  height: 16px;
                  border-radius: 50%;
                  background: var(--primary);
                  cursor: pointer;
                  margin-top: -6px;
                  -webkit-appearance: none;
                  appearance: none;
                }
                .param-range {
                  -webkit-appearance: none;
                  appearance: none;
                  width: 100%;
                  height: 4px;
                  background: var(--bg-input);
                  border-radius: 2px;
                  outline: none;
                }
              `}</style>
              <input
                type="range"
                min={0}
                max={100}
                value={params[group.key] as number}
                onChange={(e) => updateParam(group.key, Number(e.target.value))}
                className="param-range"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  marginTop: 4,
                }}
              >
                <span>低</span>
                <span>中</span>
                <span>高</span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {group.options.map((opt) => {
                const optKey = `${String(group.key)}-${String(opt.value)}`
                return (
                  <span
                    key={String(opt.value)}
                    style={getOptionStyle(group.key, opt.value)}
                    onClick={() => updateParam(group.key, opt.value)}
                    onMouseEnter={() => setHoveredOpt(optKey)}
                    onMouseLeave={() => setHoveredOpt(null)}
                  >
                    {opt.label}
                  </span>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
