import { useEffect, useMemo, useState } from 'react'

type Banner = {
  id: string
  title: string
  subtitle: string
  bg: string
}

export function HeroBanner() {
  const banners = useMemo<Banner[]>(() => [
    {
      id: 'b1',
      title: 'Premium',
      subtitle: 'Kos terbaik minggu ini',
      bg: 'bg-[radial-gradient(900px_260px_at_20%_10%,rgba(249,115,22,0.35),transparent_55%),radial-gradient(900px_260px_at_80%_40%,rgba(255,255,255,0.12),transparent_55%),linear-gradient(135deg,#1b1b1b,#121212_45%,#1a1a1a)]'
    },
    {
      id: 'b2',
      title: 'Diskon',
      subtitle: 'Banyak promo kos bulanan',
      bg: 'bg-[radial-gradient(800px_240px_at_30%_25%,rgba(249,115,22,0.26),transparent_55%),radial-gradient(700px_260px_at_70%_15%,rgba(255,255,255,0.10),transparent_50%),linear-gradient(135deg,#1a1a1a,#121212_45%,#191919)]'
    },
    {
      id: 'b3',
      title: 'Dekat kampus',
      subtitle: 'Lokasi strategis & nyaman',
      bg: 'bg-[radial-gradient(850px_260px_at_25%_20%,rgba(249,115,22,0.22),transparent_60%),radial-gradient(700px_240px_at_85%_40%,rgba(255,255,255,0.10),transparent_55%),linear-gradient(135deg,#1b1b1b,#111111_45%,#1a1a1a)]'
    },
  ], [])

  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = window.setInterval(() => {
      setActive((v) => (v + 1) % banners.length)
    }, 4500)
    return () => window.clearInterval(t)
  }, [banners.length])

  const banner = banners[active]

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      <div className="relative h-[200px] md:h-[220px]">
        <div className={['absolute inset-0', banner.bg].join(' ')} />
        <div className="absolute inset-0 opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_110%)]">
          <div className="absolute left-[6%] top-[18%] h-40 w-40 rounded-[40px] bg-white/10 blur-[2px]" />
          <div className="absolute left-[14%] top-[42%] h-16 w-16 rounded-3xl bg-white/10" />
          <div className="absolute right-[12%] top-[16%] h-36 w-52 rounded-[38px] bg-white/5" />
        </div>

        <div className="relative flex h-full items-center justify-between px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/80">
              BRAND
              <span className="h-1 w-1 rounded-full bg-[color:var(--color-accent)]" />
              MAUKOST
            </div>
            <div className="mt-3 text-3xl font-semibold leading-none tracking-tight text-white md:text-4xl">
              {banner.title}
            </div>
            <div className="mt-1 text-xl font-semibold tracking-tight text-white/80 md:text-2xl">
              {banner.subtitle}
            </div>
          </div>

          <div className="hidden h-[150px] w-[260px] rounded-[34px] border border-white/10 bg-gradient-to-b from-white/12 to-white/5 shadow-[0_30px_60px_rgba(0,0,0,0.35)] md:block" />
        </div>

        <div className="absolute bottom-4 left-6 flex items-center gap-2">
          {banners.map((b, idx) => (
            <button
              key={b.id}
              aria-label={`Go to banner ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={[
                'h-2.5 rounded-full transition',
                idx === active
                  ? 'w-8 bg-[color:var(--color-accent)]'
                  : 'w-2.5 bg-white/35 hover:bg-white/55',
              ].join(' ')}
            />
          ))}
        </div>

        <div className="absolute bottom-4 right-6 hidden items-center gap-2 sm:flex">
          <button
            type="button"
            aria-label="Previous banner"
            onClick={() => setActive((v) => (v - 1 + banners.length) % banners.length)}
            className="grid size-9 place-items-center rounded-xl border border-white/10 bg-black/30 text-white/80 transition hover:border-white/20 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6 9 12l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() => setActive((v) => (v + 1) % banners.length)}
            className="grid size-9 place-items-center rounded-xl border border-white/10 bg-black/30 text-white/80 transition hover:border-white/20 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

