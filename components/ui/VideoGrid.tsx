'use client'
import { useState, useEffect, useRef } from 'react'
import { VIDEOS, CATEGORIES } from '@/lib/data'
import { cn } from '@/lib/cn'

export default function VideoGrid() {
  const [active, setActive] = useState<number | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Pause / reset when modal closes
  useEffect(() => {
    if (active === null && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [active])

  // Lock scroll & keyboard close
  useEffect(() => {
    document.body.style.overflow = active !== null ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const video = active !== null ? VIDEOS[active] : null
  const cat = video ? CATEGORIES.find(c => c.key === video.category) : null

  // Icon colors by category
  const iconColors: Record<string, string> = {
    peinture:    'from-olive-dim to-olive-bright',
    placo:       'from-amber-900 to-gold',
    platre:      'from-olive-base to-olive-light',
    ferronnerie: 'from-zinc-800 to-zinc-500',
    bricolage:   'from-stone-700 to-stone-400',
  }

  return (
    <>
      {/* ── Grid ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {VIDEOS.map((v, i) => {
          const c = CATEGORIES.find(x => x.key === v.category)
          const grad = iconColors[v.category] ?? 'from-olive-dim to-olive-bright'
          return (
            <button
              key={v.file}
              onClick={() => setActive(i)}
              className={cn(
                'group relative text-right overflow-hidden rounded-2xl',
                'border border-white/6 bg-card',
                'transition-all duration-400 cursor-pointer',
                'hover:border-olive-border hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
              )}
            >
              {/* Thumbnail — gradient placeholder with cinematic feel */}
              <div className={cn(
                'relative h-52 overflow-hidden',
                `bg-gradient-to-br ${grad}`,
                'flex items-center justify-center'
              )}>
                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-black/40" />
                {/* Pattern texture */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0,rgba(255,255,255,.1) 1px,transparent 0,transparent 50%)',
                    backgroundSize: '12px 12px',
                  }}
                />
                {/* Category icon */}
                <span className="relative z-10 text-5xl opacity-70 group-hover:opacity-100 transition-opacity">
                  {c?.key === 'peinture' ? '🎨' : c?.key === 'placo' ? '💡' : c?.key === 'platre' ? '✨' : c?.key === 'ferronnerie' ? '⚒️' : '🔧'}
                </span>
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className={cn(
                    'w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm',
                    'border-2 border-white/40 flex items-center justify-center',
                    'scale-90 group-hover:scale-110 transition-all duration-400',
                    'shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                  )}>
                    <svg className="w-7 h-7 text-white mr-[-3px]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-2 left-2 z-20">
                  <span className="text-[0.65rem] text-white/70 bg-black/60 backdrop-blur-sm
                    rounded px-1.5 py-0.5 font-body tracking-wide">
                    فيديو
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 text-right">
                <div className="flex items-center gap-2 mb-2 flex-row-reverse justify-end">
                  <span className="text-xs text-olive-bright border border-olive-border
                    rounded-full px-2.5 py-0.5 font-body">
                    {c?.fr}
                  </span>
                </div>
                <h3 className="text-white font-bold text-base leading-tight mb-1">
                  {v.titleAr}
                </h3>
                <p className="text-text-muted text-xs font-body font-light italic leading-relaxed">
                  {v.titleFr}
                </p>
                <p className="text-text-ghost text-xs mt-2 leading-relaxed line-clamp-2">
                  {v.descAr}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* ── Modal Lightbox ─────────────────────────────────────────── */}
      {video && (
        <div
          className="fixed inset-0 z-[1000] bg-black/97 backdrop-blur-2xl
            flex flex-col items-center justify-center p-4 md:p-8"
          onClick={(e) => { if (e.target === e.currentTarget) setActive(null) }}
        >
          {/* Close */}
          <button
            onClick={() => setActive(null)}
            className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full
              bg-white/10 hover:bg-white/20 flex items-center justify-center
              text-white transition-colors text-lg"
          >
            ✕
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2
            text-text-muted text-xs font-body">
            {(active ?? 0) + 1} / {VIDEOS.length}
          </div>

          {/* Prev */}
          {VIDEOS.length > 1 && (
            <button
              onClick={() => setActive(a => a !== null ? (a - 1 + VIDEOS.length) % VIDEOS.length : null)}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10
                w-12 h-12 rounded-full bg-white/10 hover:bg-white/20
                flex items-center justify-center text-white text-3xl transition-colors"
            >
              ›
            </button>
          )}

          {/* Next */}
          {VIDEOS.length > 1 && (
            <button
              onClick={() => setActive(a => a !== null ? (a + 1) % VIDEOS.length : null)}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10
                w-12 h-12 rounded-full bg-white/10 hover:bg-white/20
                flex items-center justify-center text-white text-3xl transition-colors"
            >
              ‹
            </button>
          )}

          {/* Video player */}
          <div className="w-full max-w-4xl">
            <video
              ref={videoRef}
              key={video.file}
              controls
              autoPlay
              playsInline
              className="w-full rounded-xl shadow-2xl bg-black"
              style={{ maxHeight: '65vh' }}
            >
              <source src={`/videos/${video.file}`} type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>

          {/* Caption */}
          <div className="mt-5 text-center max-w-xl px-4">
            <h3 className="text-white font-bold text-xl">{video.titleAr}</h3>
            <p className="text-text-muted font-body italic mt-1">{video.titleFr}</p>
            <p className="text-text-ghost text-sm mt-2">{video.descAr}</p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-[0.7rem] text-olive-bright border border-olive-border
                rounded-full px-3 py-0.5">
                {cat?.ar}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
