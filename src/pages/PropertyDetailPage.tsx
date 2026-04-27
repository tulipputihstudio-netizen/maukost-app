import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { PropertyCard, type Property } from '../components/PropertyCard'
import { supabase } from '../lib/supabase'

type RoomType = 'Sendiri' | 'Berdua'
type TabKey = 'Deskripsi' | 'Fasilitas Kamar' | 'Fasilitas Kos' | 'Pin Lokasi'
const tabs: TabKey[] = ['Deskripsi', 'Fasilitas Kamar', 'Fasilitas Kos', 'Pin Lokasi']

type DbProperty = {
  id: string
  nama: string | null
  judul: string | null
  kode_properti: string | null
  harga: number | null
  harga_berdua: number | null
  tipe_sewa: string | null
  alamat: string | null
  provinsi: string | null
  kota: string | null
  kecamatan: string | null
  desa: string | null
  is_premium: boolean | null
  is_verified: boolean | null
  maps_url: string | null
  whatsapp: string | null
  fasilitas_kamar: string[] | null
  fasilitas_kos: string[] | null
  dekat_dengan: string | null
  skema: string[] | null
  lain_lain: string | null
  foto_urls: Array<{ url: string; caption: string }> | null
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function SegmentedToggle<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: readonly T[]
  onChange: (next: T) => void
}) {
  return (
    <div className="inline-flex rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface)] p-1 shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
      {options.map((opt) => {
        const active = opt === value
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={cx(
              'rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition',
              active
                ? 'bg-[color:var(--color-accent)] text-black shadow-[0_10px_20px_rgba(249,115,22,0.35)]'
                : 'text-white/70 hover:text-white hover:bg-white/5',
            )}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

function Tabs({
  active,
  onChange,
}: {
  active: TabKey
  onChange: (next: TabKey) => void
}) {
  return (
    <div className="flex items-center gap-5 border-b border-white/10">
      {tabs.map((t) => {
        const isActive = t === active
        return (
          <button
            key={t}
            type="button"
            onClick={() => onChange(t)}
            className={cx(
              'relative -mb-px pb-3 text-sm font-semibold transition',
              isActive ? 'text-white' : 'text-white/55 hover:text-white/80',
            )}
          >
            {t}
            <span
              className={cx(
                'absolute inset-x-0 -bottom-px h-0.5 rounded-full transition',
                isActive ? 'bg-[color:var(--color-accent)]' : 'bg-transparent',
              )}
              aria-hidden="true"
            />
          </button>
        )
      })}
    </div>
  )
}

export function PropertyDetailPage() {
  const { id } = useParams()
  const [property, setProperty] = useState<DbProperty | null>(null)
  const [recommendations, setRecommendations] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  const [activeImage, setActiveImage] = useState(0)
  const [roomType, setRoomType] = useState<RoomType>('Sendiri')
  const [duration, setDuration] = useState<string>('Bulanan')
  const [activeTab, setActiveTab] = useState<TabKey>('Deskripsi')

  useEffect(() => {
    const run = async () => {
      if (!id) {
        setLoading(false)
        return
      }

      setLoading(true)
      const { data, error } = await supabase
        .from('properties')
        .select(
          'id,nama,judul,kode_properti,harga,harga_berdua,tipe_sewa,alamat,provinsi,kota,kecamatan,desa,is_premium,is_verified,maps_url,whatsapp,fasilitas_kamar,fasilitas_kos,dekat_dengan,skema,lain_lain,foto_urls',
        )
        .eq('id', id)
        .single()

      if (!error) {
        setProperty({
          ...data,
          fasilitas_kamar: Array.isArray(data.fasilitas_kamar) ? data.fasilitas_kamar : [],
          fasilitas_kos: Array.isArray(data.fasilitas_kos) ? data.fasilitas_kos : [],
          skema: Array.isArray(data.skema) ? data.skema : [],
          foto_urls: Array.isArray(data.foto_urls) ? data.foto_urls : [],
        })
      }

      const { data: recs } = await supabase
        .from('properties')
        .select('id,nama,alamat,harga,foto_urls')
        .neq('id', id)
        .order('created_at', { ascending: false })
        .limit(3)

      setRecommendations(
        (recs ?? []).map((r) => ({
          id: String(r.id),
          nama: r.nama ?? 'Properti',
          alamat: r.alamat ?? '-',
          harga: r.harga ?? 0,
          foto_urls: Array.isArray(r.foto_urls) ? r.foto_urls.map(String) : [],
        })),
      )

      setLoading(false)
    }

    void run()
  }, [id])

  const images = useMemo(() => property?.foto_urls ?? [], [property?.foto_urls])
  const safeImages =
    images.length > 0
      ? images
      : [{ url: '/no-image.jpg', caption: 'No image' }]
  const roomTypes: RoomType[] = property?.harga_berdua ? ['Sendiri', 'Berdua'] : ['Sendiri']
  const durations = property?.skema?.length ? property.skema : ['Bulanan']

  useEffect(() => {
    if (!roomTypes.includes(roomType)) setRoomType(roomTypes[0])
  }, [roomType, roomTypes])

  useEffect(() => {
    if (!durations.includes(duration)) setDuration(durations[0])
  }, [duration, durations])

  const displayPrice =
    roomType === 'Berdua' && property?.harga_berdua != null
      ? property.harga_berdua
      : property?.harga ?? 0
  const waDigits = (property?.whatsapp ?? '').replace(/[^\d]/g, '')
  const breadcrumbParts = [
    property?.provinsi?.trim(),
    property?.kota?.trim(),
    property?.kecamatan?.trim(),
    property?.desa?.trim(),
  ].filter((part): part is string => Boolean(part))

  if (loading) {
    return (
      <div className="min-h-dvh bg-[var(--color-bg)]">
        <Header />
        <div className="mx-auto w-full max-w-[1100px] px-4 pb-14 pt-6 lg:px-6">
          <div className="rounded-lg border border-[var(--color-border)] bg-[color:var(--color-surface)] p-8 text-sm text-white/65 shadow-[0_22px_70px_rgba(0,0,0,0.6)]">
            Memuat detail properti...
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <Header />
      <div className="mx-auto w-full max-w-[1100px] px-4 pb-14 pt-6 lg:px-6">
        <div className="mb-5 text-xs text-white/45">
          {(breadcrumbParts.length ? breadcrumbParts : ['-']).map((part, idx) => (
            <span key={`${part}-${idx}`}>
              {idx > 0 ? <span className="mx-1 text-white/25">/</span> : null}
              {part === '-' ? (
                <span>{part}</span>
              ) : (
                <Link to={`/search?q=${encodeURIComponent(part)}`} className="transition hover:text-white/70">
                  {part}
                </Link>
              )}
            </span>
          ))}
        </div>

        <section className="rounded-lg border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_22px_70px_rgba(0,0,0,0.6)]">
        <div className="grid gap-8 p-6 lg:grid-cols-[0.92fr_1.08fr] lg:p-8">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[color:var(--color-surface-2)] shadow-[0_18px_55px_rgba(0,0,0,0.55)]">
              <div className="aspect-[4/3] w-full">
                <img
                  src={(safeImages[activeImage] ?? safeImages[0]).url}
                  alt="Property"
                  className="h-full w-full object-cover"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.src = '/no-image.jpg'
                  }}
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
            </div>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {safeImages.slice(0, 5).map((image, idx) => {
                const isActive = idx === activeImage
                return (
                  <button
                    key={`${image.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    onMouseEnter={() => setActiveImage(idx)}
                    className={cx(
                      'group relative overflow-hidden rounded-xl border bg-[color:var(--color-surface-2)] transition',
                      isActive
                        ? 'border-[color:color-mix(in_srgb,var(--color-accent)_70%,white)] shadow-[0_12px_28px_rgba(249,115,22,0.20)]'
                        : 'border-white/10 hover:border-white/20',
                    )}
                    aria-label={`Select image ${idx + 1}`}
                  >
                    <div className="aspect-[4/3] w-full">
                      <img
                        src={image.url}
                        alt=""
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        draggable={false}
                        onError={(e) => {
                          e.currentTarget.src = '/no-image.jpg'
                        }}
                      />
                    </div>
                    <div className={cx('absolute inset-0 ring-1 ring-inset', isActive ? 'ring-orange-400/30' : 'ring-transparent')} />
                  </button>
                )
              })}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
              <span className="font-semibold text-white/80">Share:</span>
              <a
                href="#"
                aria-label="Share to Facebook"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] font-bold text-white/80 transition hover:bg-white/10"
              >
                f
              </a>
              <a
                href="#"
                aria-label="Share to TikTok"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] font-bold text-white/80 transition hover:bg-white/10"
              >
                t
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share to WhatsApp"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] font-bold text-white/80 transition hover:bg-white/10"
              >
                wa
              </a>
              <a
                href="#"
                aria-label="Share to X"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] font-bold text-white/80 transition hover:bg-white/10"
              >
                x
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mt-1 flex items-center gap-2">
                  {property?.is_premium ? (
                    <div className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 px-3 py-1 text-xs font-semibold text-white shadow-sm ring-1 ring-yellow-300">
                      <span aria-hidden="true">👑</span>
                      <span>Premium</span>
                    </div>
                  ) : null}
                  <h1 className="text-3xl font-semibold tracking-tight text-white">
                    {property?.nama ?? '-'}
                  </h1>
                  {property?.is_verified ? (
                    <span
                      className="ml-2 mt-[1px] inline-flex h-4 w-4 items-center justify-center text-blue-500"
                      aria-label="Verified"
                      title="Verified"
                    >
                      ✓
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 text-sm text-white/55">
                  <span className="text-white/70">{property?.kecamatan ?? '-'}</span>
                  <span className="mx-2 text-white/25">|</span>
                  <span className="text-white/70">{property?.kode_properti ?? property?.judul ?? '-'}</span>
                </div>
                <div className="mt-1 text-sm text-white/55">
                  <span className="text-white/70">{property?.alamat ?? '-'}</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-4xl font-semibold tracking-tight text-[color:var(--color-accent)]">
                  Rp{Number(displayPrice || 0).toLocaleString('id-ID')} / {property?.tipe_sewa ?? 'bulan'}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-semibold text-white/60">Tipe Kamar</div>
                <SegmentedToggle value={roomType} options={roomTypes} onChange={setRoomType} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-semibold text-white/60">Skema</div>
                <SegmentedToggle value={duration} options={durations} onChange={setDuration} />
              </div>
            </div>

            <div className="mt-7 rounded-lg border border-white/10 bg-[color:var(--color-surface-2)] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
              <Tabs active={activeTab} onChange={setActiveTab} />

              <div className="pt-4 text-sm leading-relaxed text-white/65">
                {activeTab === 'Deskripsi' ? (
                  <div className="space-y-3">
                    <p>
                      {property?.lain_lain ?? 'Belum ada deskripsi properti.'}
                    </p>
                  </div>
                ) : activeTab === 'Fasilitas Kamar' ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {(property?.fasilitas_kamar ?? []).map((f) => (
                      <div
                        key={f}
                        className="rounded-xl border border-white/10 bg-black/15 px-3 py-2 text-xs text-white/70 transition hover:border-white/20"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                ) : activeTab === 'Fasilitas Kos' ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {(property?.fasilitas_kos ?? []).map((f) => (
                      <div
                        key={f}
                        className="rounded-xl border border-white/10 bg-black/15 px-3 py-2 text-xs text-white/70 transition hover:border-white/20"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-white/10 bg-black/15 p-4 text-xs text-white/65">
                      {property?.maps_url ? (
                        <a
                          href={property.maps_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white/80 underline underline-offset-4"
                        >
                          Buka pin lokasi di Google Maps
                        </a>
                      ) : (
                        'Pin lokasi belum tersedia.'
                      )}
                    </div>
                    <div className="text-xs text-white/50">
                      {roomType} • {duration} • {property?.dekat_dengan ?? '-'}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (!waDigits) return
                    window.open(`https://wa.me/${waDigits}`, '_blank', 'noopener,noreferrer')
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-white/80 shadow-[0_14px_30px_rgba(0,0,0,0.35)] transition hover:border-white/25 hover:bg-white/5 hover:text-white"
                >
                  Hubungi Pemilik
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-xl bg-[color:var(--color-accent)] px-5 py-3 text-sm font-semibold text-black shadow-[0_18px_40px_rgba(249,115,22,0.28)] transition hover:brightness-110"
                >
                  Ajukan Sewa
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center gap-4">
          <div className="text-sm font-semibold text-white/75">Mungkin Kamu Cocok</div>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      <Footer />
      </div>
    </div>
  )
}

