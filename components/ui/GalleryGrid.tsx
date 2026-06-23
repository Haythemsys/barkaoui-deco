'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { GALLERY, CATEGORIES, ROOMS, type Category, type RoomType } from '@/lib/data'
import { cn } from '@/lib/cn'

interface Props {
  category?: Category
  limit?: number
  showRoomFilter?: boolean
}

export default function GalleryGrid({ category, limit, showRoomFilter = true }: Props) {
  const [svc, setSvc] = useState<Category | 'all'>(category ?? 'all')
  const [room, setRoom] = useState<RoomType | 'all'>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = GALLERY.filter(img => {
    const svcOk = svc === 'all' || img.category === svc
    const roomOk = room === 'all' || img.room === room
    return svcOk && roomOk
  })
  const items = limit ? filtered.slice(0, limit) : filtered

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (lightbox === null) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown')
      setLightbox(l => l !== null ? (l + 1) % filtered.length : null)
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp')
      setLightbox(l => l !== null ? (l - 1 + filtered.length) % filtered.length : null)
    if (e.key === 'Escape') setLightbox(null)
  }, [lightbox, filtered.length])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const lb = lightbox !== null ? filtered[lightbox] : null

  const activeRooms = ROOMS.filter(r =>
    GALLERY.some(img => (svc === 'all' || img.category === svc) && img.room === r.key)
  )

  return (
    <>
      {/* ── Filter bars ─────────────────────────────────────────────────── */}
      {!category && (
        <div className="space-y-4 mb-10">
          {/* Service chips */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => { setSvc('all'); setRoom('all') }}
              className={cn('filter-btn', svc === 'all' && 'active')}
            >
              الكل — Tout
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                onClick={() => { setSvc(cat.key); setRoom('all') }}
                className={cn('filter-btn', svc === cat.key && 'active')}
              >
                {cat.ar}
                <span className="font-body text-[0.65rem] opacity-60 mr-1 hidden sm:inline">
                  / {cat.fr}
                </span>
              </button>
            ))}
          </div>

          {/* Room chips — enabled only when a service is selected */}
          {showRoomFilter && (
            <div className={cn(
              'flex flex-wrap justify-center gap-1.5 transition-all duration-300',
              svc === 'all' ? 'opacity-40 pointer-events-none select-none' : 'opacity-100'
            )}>
              <button
                onClick={() => setRoom('all')}
                className={cn('filter-btn-sm', room === 'all' && 'active')}
              >
                كل الأماكن
              </button>
              {activeRooms.map(r => (
                <button
                  key={r.key}
                  onClick={() => setRoom(r.key)}
                  className={cn('filter-btn-sm', room === r.key && 'active')}
                >
                  {r.ar}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Count ───────────────────────────────────────────────────────── */}
      <p className="text-center text-text-muted text-sm font-body mb-6">
        <span className="text-olive-bright font-bold">{items.length}</span>{' '}
        إنجاز{filtered.length > items.length ? ` من ${filtered.length}` : ''}
      </p>

      {/* ── Grid ────────────────────────────────────────────────────────── */}
      {items.length === 0 ? (
        <div className="text-center py-20 text-text-muted">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg">لا توجد نتائج لهذا التصفية</p>
          <button
            onClick={() => { setSvc('all'); setRoom('all') }}
            className="mt-4 btn btn-outline text-sm px-6 py-2"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>
      ) : (
        <div className="masonry">
          {items.map((img, i) => (
            <div
              key={img.file}
              className="masonry-item cinematic cursor-pointer group"
              onClick={() => setLightbox(filtered.findIndex(x => x.file === img.file))}
            >
              <Image
                src={`/images/${img.file}`}
                alt={img.labelFr}
                width={600}
                height={450}
                className="w-full h-auto"
                loading={i < 6 ? 'eager' : 'lazy'}
              />
              {/* Bottom caption on hover */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-4
                opacity-0 group-hover:opacity-100 transition-opacity duration-300
                bg-gradient-to-t from-void/90 via-void/30 to-transparent">
                <span className="text-white text-sm font-bold leading-tight">{img.labelAr}</span>
                <span className="text-olive-bright text-xs font-body mt-0.5">{img.labelFr}</span>
              </div>
              {/* Zoom icon center */}
              <div className="absolute inset-0 z-10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm
                  border border-white/30 flex items-center justify-center
                  scale-50 group-hover:scale-100 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Lightbox ─────────────────────────────────────────────────────── */}
      {lb && (
        <div
          className="fixed inset-0 z-[1000] bg-black/96 backdrop-blur-2xl
            flex flex-col items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setLightbox(null) }}
        >
          {/* Close */}
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full
              bg-white/10 hover:bg-white/20 flex items-center justify-center
              text-white transition-colors text-lg"
          >
            ✕
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-text-muted text-xs font-body">
            {(lightbox ?? 0) + 1} / {filtered.length}
          </div>

          {/* Prev (RTL: ‹ = aller vers la gauche = image précédente) */}
          <button
            onClick={() => setLightbox(l => l !== null ? (l - 1 + filtered.length) % filtered.length : null)}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10
              w-12 h-12 rounded-full bg-white/10 hover:bg-white/20
              flex items-center justify-center text-white text-3xl transition-colors"
          >
            ›
          </button>

          {/* Next */}
          <button
            onClick={() => setLightbox(l => l !== null ? (l + 1) % filtered.length : null)}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10
              w-12 h-12 rounded-full bg-white/10 hover:bg-white/20
              flex items-center justify-center text-white text-3xl transition-colors"
          >
            ‹
          </button>

          {/* Image */}
          <Image
            src={`/images/${lb.file}`}
            alt={lb.labelFr}
            width={1400}
            height={1050}
            className="max-w-[88vw] max-h-[76vh] object-contain rounded-xl shadow-2xl"
            priority
          />

          {/* Caption */}
          <div className="mt-5 text-center max-w-lg px-4">
            <p className="text-white font-bold">{lb.labelAr}</p>
            <p className="text-text-muted text-sm font-body italic mt-1">{lb.labelFr}</p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-[0.7rem] text-olive-bright border border-olive-border
                rounded-full px-3 py-0.5">
                {CATEGORIES.find(c => c.key === lb.category)?.ar}
              </span>
              <span className="text-[0.7rem] text-gold-light border border-gold/20
                rounded-full px-3 py-0.5">
                {ROOMS.find(r => r.key === lb.room)?.ar}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
