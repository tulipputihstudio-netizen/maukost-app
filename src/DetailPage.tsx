import { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { PropertyCard } from './components/PropertyCard'
import { properties } from './data/properties'

type RoomType = 'Deluxe' | 'Regular'
type Duration = '1 Bulan' | '3 Bulan' | '6 Bulan'
type TabKey = 'Deskripsi' | 'Fasilitas' | 'Pin Lokasi'

const roomTypes: RoomType[] = ['Deluxe', 'Regular']
const durations: Duration[] = ['1 Bulan', '3 Bulan', '6 Bulan']
const tabs: TabKey[] = ['Deskripsi', 'Fasilitas', 'Pin Lokasi']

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
            aria-pressed={active}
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
            aria-current={isActive ? 'page' : undefined}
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

export function DetailPage() {
  const images = useMemo(
    () => [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1400&q=80',
    ],
    [],
  )

  const [activeImage, setActiveImage] = useState(0)
  const [roomType, setRoomType] = useState<RoomType>('Deluxe')
  const [duration, setDuration] = useState<Duration>('6 Bulan')
  const [activeTab, setActiveTab] = useState<TabKey>('Deskripsi')

  const recommendations = useMemo(() => properties.slice(4, 7), [])

  return (
    <div className="min-h-dvh bg-[#0f0f0f]">
      <Header />

      <div className="mx-auto w-full max-w-[1100px] px-4 pb-14 pt-6 lg:px-6">
        <nav className="mb-5 text-xs text-white/45" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center">
            <li>Home</li>
            <li className="mx-1 text-white/25">/</li>
            <li>Malang</li>
            <li className="mx-1 text-white/25">/</li>
            <li>Lowokwaru</li>
            <li className="mx-1 text-white/25">/</li>
            <li>Kos Putri</li>
            <li className="mx-1 text-white/25">/</li>
            <li className="text-white/60">Premium</li>
          </ol>
        </nav>

        <section className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_22px_70px_rgba(0,0,0,0.6)]">
          <div className="grid gap-8 p-6 lg:grid-cols-[0.92fr_1.08fr] lg:p-8">
            <div className="min-w-0">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[color:var(--color-surface-2)] shadow-[0_18px_55px_rgba(0,0,0,0.55)]">
                <div className="aspect-[4/3] w-full">
                  <img
                    src={images[activeImage]}
                    alt="Property"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {images.slice(0, 5).map((src, idx) => {
                  const isActive = idx === activeImage
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={cx(
                        'group relative overflow-hidden rounded-xl border bg-[color:var(--color-surface-2)] transition',
                        isActive
                          ? 'border-[color:color-mix(in_srgb,var(--color-accent)_70%,white)] shadow-[0_12px_28px_rgba(249,115,22,0.20)]'
                          : 'border-white/10 hover:border-white/20',
                      )}
                      aria-label={`Select image ${idx + 1}`}
                      aria-pressed={isActive}
                    >
                      <div className="aspect-[4/3] w-full">
                        <img
                          src={src}
                          alt=""
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                          draggable={false}
                        />
                      </div>
                      <div
                        className={cx(
                          'absolute inset-0 ring-1 ring-inset',
                          isActive ? 'ring-orange-400/30' : 'ring-transparent',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/80">
                    PREMIUM
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" />
                    Terverifikasi
                  </div>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
                    Kos Putri Sinestrea
                  </h1>
                  <div className="mt-1 text-sm text-white/55">
                    <span className="text-white/70">Lowokwaru</span>
                    <span className="mx-2 text-white/25">•</span>
                    Kode Properti: <span className="text-white/70">ML-FI99</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-4xl font-semibold tracking-tight text-[color:var(--color-accent)]">
                    Rp1.500.000
                  </div>
                  <div className="mt-1 text-xs text-white/50">/bulan</div>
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

              <div className="mt-7 rounded-2xl border border-white/10 bg-[color:var(--color-surface-2)] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                <Tabs active={activeTab} onChange={setActiveTab} />

                <div className="pt-4 text-sm leading-relaxed text-white/65">
                  {activeTab === 'Deskripsi' ? (
                    <div className="space-y-3">
                      <p>
                        Kamar premium dengan suasana tenang, pencahayaan bagus, dan desain modern.
                        Cocok untuk mahasiswa maupun pekerja yang butuh akses cepat ke pusat kota.
                      </p>
                      <p>
                        Fasilitas umum bersih dan terawat, keamanan 24 jam, serta area parkir yang
                        nyaman. Lingkungan sekitar banyak pilihan kuliner dan minimarket.
                      </p>
                    </div>
                  ) : activeTab === 'Fasilitas' ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {[
                        'Wi‑Fi cepat',
                        'AC',
                        'Kamar mandi dalam',
                        'Kasur & lemari',
                        'Dapur bersama',
                        'Parkir motor',
                        'CCTV',
                        'Ruang tamu',
                        'Laundry dekat',
                      ].map((f) => (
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
                      <div className="rounded-2xl border border-white/10 bg-black/15 p-4 text-xs text-white/65">
                        Pin lokasi akan ditampilkan di sini. (Placeholder UI)
                      </div>
                      <div className="text-xs text-white/50">
                        {roomType} • {duration} • Lowokwaru
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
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
      </div>
    </div>
  )
}

export default DetailPage

