import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'
import { useGenerate } from '@/hooks/useGenerate'
import PromptInput from '@/components/generate/PromptInput'
import SmartTags from '@/components/generate/SmartTags'
import ReferenceUpload from '@/components/generate/ReferenceUpload'
import StyleSelector from '@/components/generate/StyleSelector'
import ParamPanel from '@/components/generate/ParamPanel'
import VideoPreview from '@/components/generate/VideoPreview'

export default function GeneratePage() {
  const isGenerating = useGenerateStore((s) => s.isGenerating)
  const { handleGenerate } = useGenerate()
  const [btnHovered, setBtnHovered] = useState(false)

  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - 64px)',
      }}
    >
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .gen-page-inner {
            flex-direction: column !important;
          }
          .gen-left {
            border-right: none !important;
            border-bottom: 1px solid var(--border) !important;
          }
          .gen-right {
            width: 100% !important;
          }
        }
      `}</style>

      <div
        className="gen-left"
        style={{
          flex: 1,
          padding: 24,
          overflowY: 'auto',
          borderRight: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            marginBottom: 28,
            paddingBottom: 20,
            borderBottom: '1px solid var(--border)',
          }}
        >
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            <span style={{ fontSize: 22, marginRight: 8 }}>✏️</span>
            描述你想要的视频
          </h2>
        </div>

        <PromptInput />
        <SmartTags />
        <ReferenceUpload />
        <StyleSelector />
      </div>

      <div
        className="gen-right"
        style={{
          width: 420,
          padding: 24,
          overflowY: 'auto',
          background: 'rgba(20,20,40,0.5)',
        }}
      >
        <ParamPanel />

        <div style={{ marginBottom: 24 }}>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              border: 'none',
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              background: 'var(--gradient-3)',
              color: '#FFFFFF',
              boxShadow: btnHovered && !isGenerating
                ? '0 6px 30px rgba(253,121,168,0.4)'
                : '0 4px 20px rgba(253,121,168,0.3)',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: isGenerating ? 0.5 : 1,
              transform: btnHovered && !isGenerating ? 'translateY(-2px)' : 'none',
            }}
          >
            {isGenerating ? (
              <>
                <span
                  style={{
                    width: 18,
                    height: 18,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#FFFFFF',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    display: 'inline-block',
                  }}
                />
                生成中...
              </>
            ) : (
              <>✦ 生成视频</>
            )}
          </button>
        </div>

        <VideoPreview />
      </div>
    </div>
  )
}
