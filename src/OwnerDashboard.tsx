import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from './components/Header'
import { useAuth } from './context/AuthContext'
import { supabase } from './lib/supabase'

type NavKey = 'dashboard' | 'properti' | 'logout'

type DbProperty = {
  id: string
  nama: string | null
  harga: number | null
  status: string | null
  alamat: string | null
  is_premium: boolean | null
  is_verified: boolean | null
  foto_urls: Array<string | { url?: string; caption?: string }> | null
}

export default function OwnerDashboard() {
  const navigate = useNavigate()
  const { isAuthenticated, loading, session } = useAuth()
  const [active, setActive] = useState<NavKey>('dashboard')
  const [properties, setProperties] = useState<DbProperty[]>([])

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login', { replace: true })
    }
  }, [isAuthenticated, loading, navigate])

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert(error.message)
      return
    }
    navigate('/', { replace: true })
  }

  const fetchProperties = useCallback(async () => {
    if (!session?.user) return

    const { data, error } = await supabase
      .from('properties')
      .select('id,nama,harga,status,alamat,is_premium,is_verified,foto_urls,user_id')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Failed to fetch owner properties:', error.message)
      return
    }

    setProperties(
      (data ?? []).map((row: any) => ({
        id: String(row.id),
        nama: row.nama,
        harga: row.harga,
        status: row.status,
        alamat: row.alamat,
        is_premium: row.is_premium ?? false,
        is_verified: row.is_verified ?? false,
        foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
      })),
    )
  }, [session?.user])

  useEffect(() => {
    void fetchProperties()
  }, [fetchProperties])

  const handleStatusUpdate = async (
    propertyId: string,
    status: 'active' | 'inactive',
  ) => {
    const { error } = await supabase
      .from('properties')
      .update({ status })
      .eq('id', propertyId)

    if (error) {
      console.error(error)
      alert(error.message)
      return
    }

    console.log(`Status updated to ${status}`)
    alert(`Status diubah ke ${status}`)
    await fetchProperties()
  }

  const handleFlagToggle = async (
    propertyId: string,
    field: 'is_premium' | 'is_verified',
    value: boolean,
  ) => {
    const { error } = await supabase
      .from('properties')
      .update({ [field]: value })
      .eq('id', propertyId)

    if (error) {
      console.error(error)
      alert(error.message)
      return
    }

    await fetchProperties()
  }

  const stats = useMemo(() => {
    const total = properties.length
    const aktif = properties.filter((p) => p.status === 'active').length
    const nonaktif = properties.filter((p) => p.status === 'inactive').length
    const pengajuan = properties.filter((p) => p.status === 'pending').length

    return [
      { label: 'Total Properti', value: String(total), hint: 'Semua properti terdaftar' },
      { label: 'Aktif', value: String(aktif), hint: 'Sedang tayang' },
      { label: 'Nonaktif', value: String(nonaktif), hint: 'Butuh pembaruan' },
      { label: 'Pengajuan', value: String(pengajuan), hint: 'Menunggu respon' },
    ]
  }, [properties])

  const navItems = useMemo(
    () =>
      [
        { key: 'dashboard' as const, label: 'Dashboard' },
        { key: 'properti' as const, label: 'Properti' },
        { key: 'logout' as const, label: 'Logout' },
      ] satisfies Array<{ key: NavKey; label: string }>,
    [],
  )

  if (loading || !isAuthenticated) {
    return null
  }

  const formatPrice = (v: number | null) =>
    typeof v === 'number' ? v.toLocaleString('id-ID') : '0'

  const statusBadgeClass = (status: string | null) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
      case 'pending':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/25'
      case 'inactive':
      default:
        return 'bg-white/5 text-white/60 border-white/15'
    }
  }

  return (
    <div className="min-h-dvh bg-[#0f0f0f]">
      <Header />

      <main className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-6 lg:px-6">
        <div className="grid gap-5 lg:grid-cols-[280px_1fr] lg:gap-6">
          <aside className="lg:sticky lg:top-[92px] lg:h-[calc(100dvh-92px)]">
            <div className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-surface)] p-3 shadow-[0_18px_55px_rgba(0,0,0,0.55)]">
              <div className="px-2 pb-2 pt-1 text-xs font-semibold tracking-wide text-white/55">
                Menu
              </div>

              <nav className="grid gap-1" aria-label="Owner navigation">
                <button
                  type="button"
                  onClick={() => navigate('/dashboard/add-property')}
                  className="mb-1 flex items-center justify-center gap-2 rounded-2xl border border-orange-500/25 bg-orange-500/10 px-3 py-2.5 text-sm font-semibold text-white shadow-[0_14px_35px_rgba(249,115,22,0.12)] transition hover:border-orange-400/35 hover:bg-orange-500/14"
                >
                  <span className="grid size-8 place-items-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-200">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 5v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                  Tambahkan Properti
                </button>
                {navItems.map((it) => {
                  const isActive = it.key === active
                  return (
                    <button
                      key={it.key}
                      type="button"
                      onClick={() => {
                        if (it.key === 'logout') {
                          void handleLogout()
                          return
                        }
                        setActive(it.key)
                      }}
                      className={[
                        'flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-semibold transition',
                        isActive
                          ? 'border border-orange-500/30 bg-orange-500/10 text-white shadow-[0_14px_35px_rgba(249,115,22,0.12)]'
                          : 'border border-transparent text-white/70 hover:border-white/10 hover:bg-white/5 hover:text-white',
                      ].join(' ')}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span>{it.label}</span>
                      <span
                        className={[
                          'grid size-8 place-items-center rounded-xl border text-white/70 transition',
                          isActive
                            ? 'border-orange-500/25 bg-orange-500/10 text-orange-200'
                            : 'border-white/10 bg-black/20',
                        ].join(' ')}
                        aria-hidden="true"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path
                            d="m10 7 5 5-5 5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[0_22px_70px_rgba(0,0,0,0.60)]">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-white">
                    Dashboard Pemilik Kos
                  </h1>
                  <div className="mt-1 text-sm text-white/55">
                    Ringkasan performa dan aktivitas properti kamu.
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" />
                  Status: <span className="font-semibold text-white/80">Owner</span>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-[color:var(--color-surface-2)] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition hover:border-white/15"
                  >
                    <div className="text-xs font-semibold text-white/55">{s.label}</div>
                    <div className="mt-2 text-3xl font-semibold tracking-tight text-white">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs text-white/45">{s.hint}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/15 p-4 text-sm text-white/60">
                {active === 'dashboard' ? (
                  <div className="space-y-2">
                    <div className="text-white/80 font-semibold">Ringkasan</div>
                    <div>
                      Kamu punya{' '}
                      <span className="text-white/85 font-semibold">
                        {stats[0]?.value ?? '0'}
                      </span>{' '}
                      properti terdaftar. Cek bagian{' '}
                      <span className="text-white/85 font-semibold">Properti</span>{' '}
                      untuk mengelola listing, harga, dan ketersediaan.
                    </div>
                  </div>
                ) : active === 'properti' ? (
                  <div className="space-y-2">
                    <div className="text-white/80 font-semibold">Properti</div>
                    {properties.length === 0 ? (
                      <div className="text-xs text-white/50">
                        Belum ada properti. Tambahkan properti pertama kamu dari menu di sebelah
                        kiri.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {properties.map((p) => {
                          const firstImage = p.foto_urls?.[0]
                          const thumb =
                            typeof firstImage === 'string' ? firstImage : firstImage?.url
                          return (
                            <div
                              key={p.id}
                              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3 text-xs"
                            >
                              <div className="h-14 w-16 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.45),transparent_55%),linear-gradient(135deg,#1f1f1f,#141414)]">
                                {thumb ? (
                                  <img
                                    src={thumb}
                                    alt={p.nama ?? 'Thumbnail'}
                                    className="h-full w-full object-cover"
                                  />
                                ) : null}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[13px] font-semibold text-white/90">
                                  {p.nama ?? 'Tanpa nama'}
                                </div>
                                <div className="mt-0.5 truncate text-[11px] text-white/55">
                                  {p.alamat ?? '-'}
                                </div>
                                <div className="mt-1 flex items-center justify-between gap-2">
                                  <div className="text-[11px] font-semibold text-white">
                                    Rp{formatPrice(p.harga)}
                                  </div>
                                  <div
                                    className={[
                                      'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                                      statusBadgeClass(p.status),
                                    ].join(' ')}
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                                    <span className="capitalize">
                                      {p.status ?? 'inactive'}
                                    </span>
                                  </div>
                                </div>
                                <div className="mt-2 flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => void handleStatusUpdate(p.id, 'active')}
                                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300 transition hover:border-emerald-400/45"
                                  >
                                    Aktifkan
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleStatusUpdate(p.id, 'inactive')}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-semibold text-white/70 transition hover:border-white/30 hover:text-white/85"
                                  >
                                    Nonaktifkan
                                  </button>
                                </div>
                                <div className="mt-2 flex items-center gap-3">
                                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-white/70">
                                    <span>Premium</span>
                                    <button
                                      type="button"
                                      role="switch"
                                      aria-checked={!!p.is_premium}
                                      onClick={() =>
                                        void handleFlagToggle(p.id, 'is_premium', !p.is_premium)
                                      }
                                      className={[
                                        'relative h-5 w-9 rounded-full border transition',
                                        p.is_premium
                                          ? 'border-orange-400/45 bg-orange-500/25'
                                          : 'border-white/20 bg-white/10',
                                      ].join(' ')}
                                    >
                                      <span
                                        className={[
                                          'absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white transition',
                                          p.is_premium ? 'translate-x-4' : 'translate-x-0',
                                        ].join(' ')}
                                      />
                                    </button>
                                  </label>
                                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-white/70">
                                    <span>Verified</span>
                                    <button
                                      type="button"
                                      role="switch"
                                      aria-checked={!!p.is_verified}
                                      onClick={() =>
                                        void handleFlagToggle(p.id, 'is_verified', !p.is_verified)
                                      }
                                      className={[
                                        'relative h-5 w-9 rounded-full border transition',
                                        p.is_verified
                                          ? 'border-blue-400/45 bg-blue-500/25'
                                          : 'border-white/20 bg-white/10',
                                      ].join(' ')}
                                    >
                                      <span
                                        className={[
                                          'absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white transition',
                                          p.is_verified ? 'translate-x-4' : 'translate-x-0',
                                        ].join(' ')}
                                      />
                                    </button>
                                  </label>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-white/80 font-semibold">Logout</div>
                    <div>Placeholder UI. Integrasi auth nanti bisa ditambahkan.</div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

