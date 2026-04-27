export type Property = {
  id: string
  title?: string
  nama?: string
  price?: string
  harga?: number | string | null
  location?: string
  alamat?: string
  foto_urls?: Array<string | { url?: string; caption?: string }> | null
  beds?: number
  baths?: number
  area?: string
  tag?: 'Premium' | 'Promo' | 'New'
}

import { Link } from 'react-router-dom'

export function PropertyCard({ property }: { property: Property }) {
  const firstImage = property.foto_urls?.[0]
  const thumbnail = typeof firstImage === 'string' ? firstImage : firstImage?.url
  const displayName = property.nama ?? property.title ?? 'Properti'
  const displayLocation = property.alamat ?? property.location ?? '-'
  const rawPrice = property.harga ?? property.price ?? '0'
  const displayPrice =
    typeof rawPrice === 'number'
      ? rawPrice.toLocaleString('id-ID')
      : String(rawPrice).replace(/[^\d.]/g, '') || '0'

  return (
    <Link to={`/property/${property.id}`} className="block">
      <article className="group rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_14px_35px_rgba(0,0,0,0.35)] transition will-change-transform hover:-translate-y-0.5 hover:scale-[1.01] hover:border-[color:color-mix(in_srgb,var(--color-accent)_55%,white)] hover:shadow-[0_22px_65px_rgba(0,0,0,0.6)]">
      <div className="relative overflow-hidden rounded-2xl p-2">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={thumbnail || '/no-image.jpg'}
            alt={displayName}
            className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.035]"
            onError={(e) => {
              e.currentTarget.src = '/no-image.jpg'
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />

          {property.tag ? (
            <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" />
              {property.tag}
            </div>
          ) : null}
        </div>

        <div className="mt-3 px-1 pb-1">
          <div className="truncate text-sm font-semibold text-white/90">
            {displayName}
          </div>
          <div className="mt-0.5 text-xs text-white/55">{displayLocation}</div>

          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="text-sm font-semibold text-white">
              Rp{displayPrice}
              <span className="ml-1 text-[11px] font-medium text-white/55">
                /bulan
              </span>
            </div>
          </div>
        </div>
      </div>
      </article>
    </Link>
  )
}

