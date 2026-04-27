import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Header } from './components/Header'
import { HeroBanner } from './components/HeroBanner'
import { PropertyCard, type Property } from './components/PropertyCard'
import { supabase } from './lib/supabase'

type Skema = 'Putra' | 'Putri' | 'Campur'
type Fasilitas =
  | 'WiFi'
  | 'AC'
  | 'Kamar Mandi'
  | 'Parkir'
  | 'Dapur'
  | 'Laundry'
  | 'CCTV'
  | 'Security'

function formatRupiah(v: string) {
  const digits = v.replace(/[^\d]/g, '')
  if (!digits) return ''
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const [allProperties, setAllProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const query = (searchParams.get('q') ?? '').trim()

  const skemaOptions: Skema[] = ['Putra', 'Putri', 'Campur']
  const fasilitasOptions: Fasilitas[] = [
    'WiFi',
    'AC',
    'Kamar Mandi',
    'Parkir',
    'Dapur',
    'Laundry',
    'CCTV',
    'Security',
  ]

  const [lokasi, setLokasi] = useState('')
  const [hargaMin, setHargaMin] = useState('')
  const [hargaMax, setHargaMax] = useState('')
  const [skema, setSkema] = useState<Skema>('Putri')
  const [fasilitas, setFasilitas] = useState<Set<Fasilitas>>(() => new Set())

  useEffect(() => {
    let mounted = true

    const fetchProperties = async () => {
      setLoading(true)

      let request = supabase
        .from('properties')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      if (query) {
        const q = `%${query}%`
        request = request.or(`nama.ilike.${q},judul.ilike.${q},alamat.ilike.${q}`)
      }

      const { data, error } = await request

      if (error) {
        console.error('Failed to fetch properties:', error.message)
        if (mounted) {
          setAllProperties([])
          setLoading(false)
        }
        return
      }

      if (!mounted) return

      const mapped: Property[] = (data ?? []).map((row: any) => ({
        id: String(row.id),
        nama: row.nama ?? row.judul ?? 'Properti',
        title: row.judul ?? row.nama ?? 'Properti',
        alamat: row.alamat ?? '-',
        location: row.alamat ?? '-',
        harga: row.harga ?? 0,
        foto_urls: Array.isArray(row.foto_urls)
          ? row.foto_urls.map((item: any) => ({
              url: typeof item?.url === 'string' ? item.url : '',
              caption: typeof item?.caption === 'string' ? item.caption : '',
            }))
          : [],
      }))

      setAllProperties(mapped)
      setLoading(false)
    }

    void fetchProperties()
    return () => {
      mounted = false
    }
  }, [query])

  const filtered = useMemo(() => {
    const min = Number(hargaMin.replace(/[^\d]/g, '') || 0)
    const max = Number(hargaMax.replace(/[^\d]/g, '') || 0)
    const hasMax = max > 0

    return allProperties.filter((p) => {
      if (lokasi.trim() && !p.location.toLowerCase().includes(lokasi.trim().toLowerCase())) {
        return false
      }
      const price = Number(String(p.price).replace(/[^\d]/g, '') || 0)
      if (min > 0 && price < min) return false
      if (hasMax && price > max) return false
      return true
    })
  }, [allProperties, lokasi, hargaMin, hargaMax])

  const maybeLike = useMemo(() => filtered.slice(0, Math.min(3, filtered.length || 3)), [filtered])

  return (
    <div className="sp-root">
      <Header />

      <main className="sp-main">
        <div className="sp-shell">
          <aside className="sp-aside" aria-label="Filter">
            <div className="sp-panel">
              <div className="sp-panelTitle">Filter</div>

              <div className="sp-block">
                <div className="sp-label">Lokasi</div>
                <input
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Cari lokasi"
                  className="sp-input"
                />
              </div>

              <div className="sp-block">
                <div className="sp-label">Harga</div>
                <div className="sp-grid2">
                  <input
                    inputMode="numeric"
                    value={hargaMin}
                    onChange={(e) => setHargaMin(formatRupiah(e.target.value))}
                    placeholder="Min"
                    className="sp-input"
                  />
                  <input
                    inputMode="numeric"
                    value={hargaMax}
                    onChange={(e) => setHargaMax(formatRupiah(e.target.value))}
                    placeholder="Max"
                    className="sp-input"
                  />
                </div>
              </div>

              <div className="sp-block">
                <div className="sp-label">Skema</div>
                <div className="sp-chips">
                  {skemaOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={cx('sp-chip', opt === skema && 'is-active')}
                      onClick={() => setSkema(opt)}
                      aria-pressed={opt === skema}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sp-block">
                <div className="sp-label">Fasilitas</div>
                <div className="sp-chips">
                  {fasilitasOptions.map((opt) => {
                    const active = fasilitas.has(opt)
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cx('sp-chip', active && 'is-active')}
                        onClick={() => {
                          setFasilitas((prev) => {
                            const next = new Set(prev)
                            if (next.has(opt)) next.delete(opt)
                            else next.add(opt)
                            return next
                          })
                        }}
                        aria-pressed={active}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </aside>

          <section className="sp-content" aria-label="Hasil pencarian">
            <div className="sp-contentInner">
              <HeroBanner />

              <div className="sp-resultsRow">
                <div className="sp-resultsText">
                  Menampilkan <span className="sp-resultsNum">{filtered.length}</span> Properti
                </div>
                <Link to="/owner" className="sp-ownerBtn">
                  Owner Dashboard
                </Link>
              </div>

              <div className="sp-grid">
                {loading ? (
                  <div className="col-span-full rounded-2xl border border-white/10 bg-black/15 p-4 text-sm text-white/65">
                    Memuat properti...
                  </div>
                ) : (
                  filtered.map((p) => <PropertyCard key={p.id} property={p} />)
                )}
              </div>

              <div className="sp-bottom">
                <div className="sp-divider" />
                <div className="sp-bottomTitle">Kamu Mungkin Cocok</div>
                <div className="sp-maybeGrid">
                  {maybeLike.map((p) => (
                    <PropertyCard key={`maybe-${p.id}`} property={p} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <style>{`
        .sp-root{
          min-height: 100dvh;
          background: #0f0f0f;
          color: rgba(255,255,255,.9);
        }
        .sp-main{
          width: 100%;
        }
        .sp-shell{
          margin: 0 auto;
          max-width: 1400px;
          padding: 18px 16px 64px;
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 22px;
          align-items: start;
        }
        .sp-aside{
          position: sticky;
          top: 88px; /* below sticky header */
          height: calc(100dvh - 88px);
          overflow: auto;
          padding-right: 2px;
        }
        .sp-panel{
          border-radius: 22px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 18px 55px rgba(0,0,0,0.55);
          padding: 16px 14px;
        }
        .sp-panelTitle{
          font-weight: 700;
          letter-spacing: .2px;
          font-size: 13px;
          color: rgba(255,255,255,0.85);
          padding: 4px 6px 10px;
        }
        .sp-block{
          padding: 10px 6px;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .sp-block:first-of-type{
          border-top: 0;
        }
        .sp-label{
          font-size: 12px;
          color: rgba(255,255,255,0.6);
          margin-bottom: 8px;
          font-weight: 600;
        }
        .sp-input{
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(0,0,0,0.30);
          color: rgba(255,255,255,0.88);
          padding: 10px 12px;
          font-size: 13px;
          outline: none;
          transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
          box-shadow: 0 10px 28px rgba(0,0,0,0.35);
        }
        .sp-input::placeholder{ color: rgba(255,255,255,0.38); }
        .sp-input:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.18), 0 14px 40px rgba(0,0,0,0.45);
        }
        .sp-grid2{
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .sp-chips{
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .sp-chip{
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.72);
          padding: 8px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: transform .16s ease, border-color .16s ease, background-color .16s ease, color .16s ease, box-shadow .16s ease;
          box-shadow: 0 12px 30px rgba(0,0,0,0.35);
          user-select: none;
        }
        .sp-chip:hover{
          transform: translateY(-1px);
          border-color: rgba(255,255,255,0.22);
          color: rgba(255,255,255,0.9);
        }
        .sp-chip.is-active{
          border-color: rgba(249,115,22,0.80);
          background: rgba(249,115,22,0.12);
          color: rgba(255,255,255,0.95);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.14), 0 18px 45px rgba(0,0,0,0.45);
        }

        .sp-content{
          min-width: 0;
        }
        .sp-contentInner{
          display: grid;
          gap: 14px;
        }
        .sp-resultsRow{
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 4px 2px;
        }
        .sp-resultsText{
          font-size: 12px;
          color: rgba(255,255,255,0.65);
          font-weight: 600;
        }
        .sp-resultsNum{
          color: rgba(255,255,255,0.92);
          font-weight: 800;
        }
        .sp-ownerBtn{
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 34px;
          padding: 0 12px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.22);
          color: rgba(255,255,255,0.78);
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 14px 35px rgba(0,0,0,0.35);
          transition: transform .15s ease, border-color .15s ease, color .15s ease, background-color .15s ease, box-shadow .15s ease;
        }
        .sp-ownerBtn:hover{
          transform: translateY(-1px);
          border-color: rgba(249,115,22,0.35);
          background: rgba(249,115,22,0.10);
          color: rgba(255,255,255,0.92);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.14), 0 18px 45px rgba(0,0,0,0.45);
        }

        .sp-grid{
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .sp-bottom{
          padding-top: 10px;
          margin-top: 6px;
        }
        .sp-divider{
          height: 1px;
          width: 100%;
          background: linear-gradient(to right, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
          margin: 14px 0 12px;
        }
        .sp-bottomTitle{
          font-size: 14px;
          font-weight: 800;
          color: rgba(255,255,255,0.85);
          margin-bottom: 10px;
        }
        .sp-maybeGrid{
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        @media (max-width: 1200px){
          .sp-shell{ grid-template-columns: 300px 1fr; }
          .sp-grid{ grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 980px){
          .sp-shell{
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .sp-aside{
            position: static;
            height: auto;
            overflow: visible;
          }
          .sp-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sp-maybeGrid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 560px){
          .sp-grid{ grid-template-columns: 1fr; }
          .sp-maybeGrid{ grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

