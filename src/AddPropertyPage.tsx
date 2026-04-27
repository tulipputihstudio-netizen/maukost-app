import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from './components/Header'
import { supabase } from './lib/supabase'

type RoomFacility =
  | 'Kasur'
  | 'Dipan'
  | 'Springbed'
  | 'Bantal'
  | 'Guling'
  | 'Sprei'
  | 'Meja'
  | 'Kursi'
  | 'Lemari'
  | 'Jendela'
  | 'Kamar mandi dalam'
  | 'AC'
  | 'Water Heater'
  | 'TV'
  | 'Token listrik'

type KosFacility =
  | 'Wifi'
  | 'Air'
  | 'Listrik'
  | 'CCTV'
  | 'Dapur'
  | 'Kamar mandi luar'
  | 'Kulkas'
  | 'Dispenser'
  | 'Parkiran Motor'
  | 'Gym'
  | 'Laundry'
  | 'Jemuran'
  | 'Rooftop'
  | 'Balkon'
  | 'Ruang Tamu'

type Scheme = 'Harian' | 'Mingguan' | 'Bulanan' | '3 Bulan' | '6 Bulan' | '1 Tahun'
type TipeKos = 'Putra' | 'Putri' | 'Campuran'

type PhotoEntry = {
  id: string
  file: File
  previewUrl: string
  caption: string
}

type RegionOption = {
  id: string
  name: string
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export default function AddPropertyPage() {
  const navigate = useNavigate()
  const photoInputRef = useRef<HTMLInputElement | null>(null)
  const roomFacilities = useMemo<RoomFacility[]>(
    () => [
      'Kasur',
      'Dipan',
      'Springbed',
      'Bantal',
      'Guling',
      'Sprei',
      'Meja',
      'Kursi',
      'Lemari',
      'Jendela',
      'Kamar mandi dalam',
      'AC',
      'Water Heater',
      'TV',
      'Token listrik',
    ],
    [],
  )

  const kosFacilities = useMemo<KosFacility[]>(
    () => [
      'Wifi',
      'Air',
      'Listrik',
      'CCTV',
      'Dapur',
      'Kamar mandi luar',
      'Kulkas',
      'Dispenser',
      'Parkiran Motor',
      'Gym',
      'Laundry',
      'Jemuran',
      'Rooftop',
      'Balkon',
      'Ruang Tamu',
    ],
    [],
  )

  const schemes = useMemo<Scheme[]>(
    () => ['Harian', 'Mingguan', 'Bulanan', '3 Bulan', '6 Bulan', '1 Tahun'],
    [],
  )
  const tipeKosOptions: TipeKos[] = ['Putra', 'Putri', 'Campuran']

  const [namaKos, setNamaKos] = useState('')
  const [judul, setJudul] = useState('')
  const [tipeKos, setTipeKos] = useState<TipeKos | null>(null)
  const [harga, setHarga] = useState<number | ''>('')
  const [hargaBerdua, setHargaBerdua] = useState<number | ''>('')
  const [provinces, setProvinces] = useState<RegionOption[]>([])
  const [cities, setCities] = useState<RegionOption[]>([])
  const [districts, setDistricts] = useState<RegionOption[]>([])
  const [villages, setVillages] = useState<RegionOption[]>([])
  const [provinsiId, setProvinsiId] = useState('')
  const [kotaId, setKotaId] = useState('')
  const [kecamatanId, setKecamatanId] = useState('')
  const [desaId, setDesaId] = useState('')
  const [provinsi, setProvinsi] = useState('')
  const [kota, setKota] = useState('')
  const [kecamatan, setKecamatan] = useState('')
  const [desa, setDesa] = useState('')
  const [alamatDetail, setAlamatDetail] = useState('')
  const [googleMapsPin, setGoogleMapsPin] = useState('')
  const [whatsApp, setWhatsApp] = useState('')
  const [dekatDengan, setDekatDengan] = useState('')
  const [lainLain, setLainLain] = useState('')

  const [selectedRoomFacilities, setSelectedRoomFacilities] = useState<Set<RoomFacility>>(
    () => new Set(),
  )
  const [selectedKosFacilities, setSelectedKosFacilities] = useState<Set<KosFacility>>(
    () => new Set(),
  )
  const [selectedSchemes, setSelectedSchemes] = useState<Set<Scheme>>(() => new Set())

  const [pricelist, setPricelist] = useState<File | null>(null)
  const [photoEntries, setPhotoEntries] = useState<PhotoEntry[]>([])
  const [selectedImage, setSelectedImage] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const provinsiOptions = provinces
  const kotaOptions = cities
  const kecamatanOptions = districts
  const desaOptions = villages

  const fullAlamat = [provinsi, kota, kecamatan, desa, alamatDetail.trim()]
    .filter(Boolean)
    .join(', ')

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const res = await fetch(
          'https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json',
        )
        const data: RegionOption[] = await res.json()
        setProvinces(data)
      } catch (err) {
        console.error('Failed to fetch provinces:', err)
      }
    }
    void fetchProvinces()
  }, [])

  useEffect(() => {
    if (!provinsiId) return
    const fetchCities = async () => {
      try {
        const res = await fetch(
          `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provinsiId}.json`,
        )
        const data: RegionOption[] = await res.json()
        setCities(data)
      } catch (err) {
        console.error('Failed to fetch cities:', err)
      }
    }
    void fetchCities()
  }, [provinsiId])

  useEffect(() => {
    if (!kotaId) return
    const fetchDistricts = async () => {
      try {
        const res = await fetch(
          `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${kotaId}.json`,
        )
        const data: RegionOption[] = await res.json()
        setDistricts(data)
      } catch (err) {
        console.error('Failed to fetch districts:', err)
      }
    }
    void fetchDistricts()
  }, [kotaId])

  useEffect(() => {
    if (!kecamatanId) return
    const fetchVillages = async () => {
      try {
        const res = await fetch(
          `https://www.emsifa.com/api-wilayah-indonesia/api/villages/${kecamatanId}.json`,
        )
        const data: RegionOption[] = await res.json()
        setVillages(data)
      } catch (err) {
        console.error('Failed to fetch villages:', err)
      }
    }
    void fetchVillages()
  }, [kecamatanId])

  const uploadAsset = async (file: File, path: string) => {
    const { error: uploadError } = await supabase.storage
      .from('property-assets')
      .upload(path, file, { upsert: false })

    if (uploadError) {
      throw uploadError
    }

    const { data } = supabase.storage.from('property-assets').getPublicUrl(path)
    return data.publicUrl
  }

  return (
    <div className="min-h-dvh bg-[#0f0f0f]">
      <Header />

      <main className="mx-auto w-full max-w-[820px] px-4 pb-16 pt-7 lg:px-6">
        <div className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_22px_70px_rgba(0,0,0,0.60)]">
          <div className="border-b border-white/10 px-6 py-5">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Tambahkan Properti
            </h1>
            <div className="mt-1 text-sm text-white/55">
              Lengkapi detail properti kos kamu untuk mulai ditampilkan.
            </div>
          </div>

          <form
            className="grid gap-5 p-6"
            onSubmit={async (e) => {
              e.preventDefault()

              try {
                setSubmitting(true)

                const {
                  data: { user },
                  error: userError,
                } = await supabase.auth.getUser()

                if (userError) {
                  console.error(userError)
                  alert(userError.message)
                  return
                }

                if (!user) {
                  alert('Harus login dulu')
                  return
                }

                const pricelistUrl = pricelist
                  ? await uploadAsset(pricelist, `pricelist/${Date.now()}-${pricelist.name}`)
                  : null

                const fotoObjects: Array<{ url: string; caption: string }> = []
                for (const entry of photoEntries) {
                  const path = `photos/${Date.now()}-${entry.file.name}`
                  const url = await uploadAsset(entry.file, path)
                  fotoObjects.push({
                    url,
                    caption: entry.caption.trim(),
                  })
                }

                const { error } = await supabase.from('properties').insert({
                  nama: namaKos.trim(),
                  judul: judul.trim(),
                  tipe_kos: tipeKos,
                  harga: harga === '' ? null : harga,
                  harga_berdua: hargaBerdua === '' ? null : hargaBerdua,
                  provinsi: provinsi || null,
                  kota: kota || null,
                  kecamatan: kecamatan || null,
                  desa: desa || null,
                  alamat_detail: alamatDetail.trim() || null,
                  full_alamat: fullAlamat || null,
                  alamat: fullAlamat || null,
                  maps_url: googleMapsPin.trim() || null,
                  whatsapp: whatsApp.trim() || null,
                  fasilitas_kamar: Array.from(selectedRoomFacilities),
                  fasilitas_kos: Array.from(selectedKosFacilities),
                  dekat_dengan: dekatDengan.trim() || null,
                  skema: Array.from(selectedSchemes),
                  lain_lain: lainLain.trim() || null,
                  pricelist_url: pricelistUrl,
                  foto_urls: fotoObjects,
                  user_id: user.id,
                })

                if (error) {
                  throw error
                }

                alert('Properti berhasil disimpan')
                navigate('/dashboard')
              } catch (err) {
                console.error(err)
                const message =
                  err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan properti.'
                alert(message)
              } finally {
                setSubmitting(false)
              }
            }}
          >
            <div className="ap-section">
              <div className="ap-sectionTitle">Informasi Utama</div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Nama Kos</div>
                  <input
                    value={namaKos}
                    onChange={(e) => setNamaKos(e.target.value)}
                    placeholder="Nama kos"
                    className="ap-input"
                  />
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Judul</div>
                  <input
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    placeholder="Judul iklan"
                    className="ap-input"
                  />
                </label>
              </div>

              <div className="grid gap-2">
                <div className="text-xs font-semibold text-white/60">Tipe Kos</div>
                <div className="flex flex-wrap gap-2">
                  {tipeKosOptions.map((opt) => {
                    const active = tipeKos === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTipeKos(opt)}
                        className={cx('ap-chip', active && 'is-active')}
                        aria-pressed={active}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Harga & Lokasi</div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Harga</div>
                  <input
                    value={harga}
                    onChange={(e) => setHarga(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="Harga"
                    type="number"
                    inputMode="numeric"
                    className="ap-input"
                  />
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Harga Berdua</div>
                  <input
                    value={hargaBerdua}
                    onChange={(e) =>
                      setHargaBerdua(e.target.value === '' ? '' : Number(e.target.value))
                    }
                    placeholder="Harga berdua"
                    type="number"
                    inputMode="numeric"
                    className="ap-input"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Provinsi</div>
                  <select
                    value={provinsiId}
                    onChange={(e) => {
                      const nextId = e.target.value
                      const selected = provinces.find((p) => p.id === nextId)
                      setProvinsiId(nextId)
                      setProvinsi(selected?.name ?? '')
                      setCities([])
                      setDistricts([])
                      setVillages([])
                      setKotaId('')
                      setKecamatanId('')
                      setDesaId('')
                      setKota('')
                      setKecamatan('')
                      setDesa('')
                    }}
                    className="ap-select"
                  >
                    <option value="">Pilih provinsi</option>
                    {provinsiOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Kota/Kabupaten</div>
                  <select
                    value={kotaId}
                    onChange={(e) => {
                      const nextId = e.target.value
                      const selected = cities.find((c) => c.id === nextId)
                      setKotaId(nextId)
                      setKota(selected?.name ?? '')
                      setDistricts([])
                      setVillages([])
                      setKecamatanId('')
                      setDesaId('')
                      setKecamatan('')
                      setDesa('')
                    }}
                    className="ap-select"
                  >
                    <option value="">Pilih kota/kabupaten</option>
                    {kotaOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Kecamatan</div>
                  <select
                    value={kecamatanId}
                    onChange={(e) => {
                      const nextId = e.target.value
                      const selected = districts.find((d) => d.id === nextId)
                      setKecamatanId(nextId)
                      setKecamatan(selected?.name ?? '')
                      setVillages([])
                      setDesaId('')
                      setDesa('')
                    }}
                    className="ap-select"
                  >
                    <option value="">Pilih kecamatan</option>
                    {kecamatanOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Desa</div>
                  <select
                    value={desaId}
                    onChange={(e) => {
                      const nextId = e.target.value
                      const selected = villages.find((v) => v.id === nextId)
                      setDesaId(nextId)
                      setDesa(selected?.name ?? '')
                    }}
                    className="ap-select"
                  >
                    <option value="">Pilih desa</option>
                    {desaOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Detail alamat</div>
                  <input
                    value={alamatDetail}
                    onChange={(e) => setAlamatDetail(e.target.value)}
                    placeholder="Jl. Mawar No. 12"
                    className="ap-input"
                  />
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Google Maps Pin</div>
                  <input
                    value={googleMapsPin}
                    onChange={(e) => setGoogleMapsPin(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="ap-input"
                  />
                </label>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/65">
                Full alamat: <span className="text-white/85">{fullAlamat || '-'}</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">WhatsApp</div>
                  <input
                    value={whatsApp}
                    onChange={(e) => setWhatsApp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="ap-input"
                  />
                </label>

                <label className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Dekat Dengan</div>
                  <input
                    value={dekatDengan}
                    onChange={(e) => setDekatDengan(e.target.value)}
                    placeholder="Kampus, stasiun, mall, dll"
                    className="ap-input"
                  />
                </label>
              </div>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Fasilitas Kamar</div>
              <div className="flex flex-wrap gap-2">
                {roomFacilities.map((f) => {
                  const active = selectedRoomFacilities.has(f)
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setSelectedRoomFacilities((prev) => {
                          const next = new Set(prev)
                          if (next.has(f)) next.delete(f)
                          else next.add(f)
                          return next
                        })
                      }}
                      className={cx('ap-chip', active && 'is-active')}
                      aria-pressed={active}
                    >
                      {f}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Fasilitas Kos</div>
              <div className="flex flex-wrap gap-2">
                {kosFacilities.map((f) => {
                  const active = selectedKosFacilities.has(f)
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setSelectedKosFacilities((prev) => {
                          const next = new Set(prev)
                          if (next.has(f)) next.delete(f)
                          else next.add(f)
                          return next
                        })
                      }}
                      className={cx('ap-chip', active && 'is-active')}
                      aria-pressed={active}
                    >
                      {f}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Skema</div>
              <div className="flex flex-wrap gap-2">
                {schemes.map((s) => {
                  const active = selectedSchemes.has(s)
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSelectedSchemes((prev) => {
                          const next = new Set(prev)
                          if (next.has(s)) next.delete(s)
                          else next.add(s)
                          return next
                        })
                      }}
                      className={cx('ap-chip', active && 'is-active')}
                      aria-pressed={active}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Keterangan Tambahan</div>
              <label className="grid gap-2">
                <div className="text-xs font-semibold text-white/60">Lain-lain</div>
                <textarea
                  value={lainLain}
                  onChange={(e) => setLainLain(e.target.value)}
                  placeholder="Tambahkan keterangan lain-lain"
                  rows={4}
                  className="ap-textarea"
                />
              </label>
            </div>

            <div className="ap-section">
              <div className="ap-sectionTitle">Upload Dokumen & Foto</div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Pricelist</div>
                  <div className="rounded-2xl border border-white/10 bg-[color:var(--color-surface-2)] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                    <input
                      type="file"
                      className="block w-full text-xs text-white/70 file:mr-3 file:rounded-xl file:border file:border-white/10 file:bg-black/25 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white/75 file:shadow-[0_14px_35px_rgba(0,0,0,0.35)] hover:file:border-white/20 hover:file:text-white"
                      onChange={(e) => setPricelist(e.target.files?.[0] ?? null)}
                    />
                    <div className="mt-3 text-xs text-white/45">
                      {pricelist ? `File: ${pricelist.name}` : 'Belum ada file dipilih.'}
                    </div>
                  </div>
                </div>

                <div className="grid gap-2">
                  <div className="text-xs font-semibold text-white/60">Foto</div>
                  <div className="rounded-2xl border border-white/10 bg-[color:var(--color-surface-2)] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const previewUrl = URL.createObjectURL(file)
                        setPhotoEntries((prev) => [
                          ...prev,
                          {
                            id: crypto.randomUUID(),
                            file,
                            previewUrl,
                            caption: '',
                          },
                        ])
                        e.currentTarget.value = ''
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      className="block w-full text-xs text-white/70 file:mr-3 file:rounded-xl file:border file:border-white/10 file:bg-black/25 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white/75 file:shadow-[0_14px_35px_rgba(0,0,0,0.35)] hover:file:border-white/20 hover:file:text-white"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const previewUrl = URL.createObjectURL(file)
                        setPhotoEntries((prev) => [
                          ...prev,
                          {
                            id: crypto.randomUUID(),
                            file,
                            previewUrl,
                            caption: '',
                          },
                        ])
                        e.currentTarget.value = ''
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="mt-3 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 transition hover:border-white/25 hover:text-white"
                    >
                      Tambah Foto
                    </button>
                    <div className="mt-3 text-xs text-white/45">
                      {photoEntries.length > 0
                        ? `${photoEntries.length} foto ditambahkan`
                        : 'Upload foto satu per satu.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {photoEntries.length > 0 ? (
              <div className="ap-section">
                <div className="ap-sectionTitle">Caption Tiap Foto</div>
                <div className="grid gap-3">
                  {photoEntries.map((entry, idx) => (
                    <label key={entry.id} className="grid gap-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white/60">
                        <span>
                          Caption foto {idx + 1} ({entry.file.name})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(entry.previewUrl)
                            setPhotoEntries((prev) => prev.filter((p) => p.id !== entry.id))
                            setSelectedImage((prev) => {
                              if (prev > idx) return prev - 1
                              if (prev === idx) return Math.max(0, prev - 1)
                              return prev
                            })
                          }}
                          className="rounded-lg border border-red-500/25 bg-red-500/10 px-2 py-1 text-[10px] font-semibold text-red-300 transition hover:border-red-400/40"
                        >
                          Hapus
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-white/60">
                        Caption foto {idx + 1}
                      </div>
                      <input
                        value={entry.caption}
                        onChange={(e) => {
                          setPhotoEntries((prev) => {
                            const next = [...prev]
                            next[idx] = { ...next[idx], caption: e.target.value }
                            return next
                          })
                        }}
                        placeholder="Masukkan caption foto"
                        className="ap-input"
                      />
                    </label>
                  ))}
                </div>
              </div>
            ) : null}

            {photoEntries.length > 0 ? (
              <div className="ap-section">
                <div className="ap-sectionTitle">Preview Foto</div>

                <div className="ap-mainPreview">
                  <img
                    src={photoEntries[selectedImage]?.previewUrl}
                    alt={`Preview foto ${selectedImage + 1}`}
                    className="h-full w-full object-cover transition-opacity duration-300"
                  />
                  <div className="ap-mainCaption">
                    {photoEntries[selectedImage]?.caption?.trim() || 'Tanpa caption'}
                  </div>
                </div>

                <div className="ap-previewGrid">
                  {photoEntries.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className={cx('ap-previewItem', idx === selectedImage && 'is-active')}
                      onMouseEnter={() => setSelectedImage(idx)}
                    >
                      <img
                        src={entry.previewUrl}
                        alt={`Preview foto ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <button type="submit" className="ap-submit">
              {submitting ? 'Menyimpan...' : 'Simpan Properti'}
            </button>
          </form>
        </div>
      </main>

      <style>{`
        .ap-section{
          display: grid;
          gap: 14px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          border-radius: 20px;
          padding: 14px;
        }
        .ap-sectionTitle{
          font-size: 13px;
          font-weight: 800;
          color: rgba(255,255,255,0.80);
          letter-spacing: .2px;
        }
        .ap-input{
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.26);
          color: rgba(255,255,255,0.90);
          padding: 11px 14px;
          font-size: 13px;
          outline: none;
          box-shadow: 0 18px 55px rgba(0,0,0,0.45);
          transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
        }
        .ap-input::placeholder{ color: rgba(255,255,255,0.40); }
        .ap-input:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 20px 65px rgba(0,0,0,0.60);
          transform: translateY(-1px);
        }
        .ap-select{
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.26);
          color: rgba(255,255,255,0.90);
          padding: 11px 14px;
          font-size: 13px;
          outline: none;
          box-shadow: 0 18px 55px rgba(0,0,0,0.45);
          transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
        }
        .ap-select:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 20px 65px rgba(0,0,0,0.60);
          transform: translateY(-1px);
        }

        .ap-textarea{
          width: 100%;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.26);
          color: rgba(255,255,255,0.90);
          padding: 12px 14px;
          font-size: 13px;
          outline: none;
          resize: vertical;
          min-height: 88px;
          box-shadow: 0 18px 55px rgba(0,0,0,0.45);
          transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
        }
        .ap-textarea::placeholder{ color: rgba(255,255,255,0.40); }
        .ap-textarea:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 20px 65px rgba(0,0,0,0.60);
          transform: translateY(-1px);
        }

        .ap-chip{
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.72);
          padding: 8px 10px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .16s ease, border-color .16s ease, background-color .16s ease, color .16s ease, box-shadow .16s ease;
          box-shadow: 0 12px 30px rgba(0,0,0,0.35);
          user-select: none;
        }
        .ap-chip:hover{
          transform: translateY(-1px);
          border-color: rgba(255,255,255,0.22);
          color: rgba(255,255,255,0.92);
        }
        .ap-chip.is-active{
          border-color: rgba(249,115,22,0.80);
          background: rgba(249,115,22,0.12);
          color: rgba(255,255,255,0.95);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.14), 0 18px 45px rgba(0,0,0,0.45);
        }
        .ap-previewGrid{
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .ap-mainPreview{
          position: relative;
          height: 240px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.12);
          background: #121212;
          box-shadow: 0 12px 30px rgba(0,0,0,0.35);
        }
        .ap-mainCaption{
          position: absolute;
          left: 10px;
          bottom: 10px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(0,0,0,0.45);
          padding: 6px 10px;
          font-size: 11px;
          color: rgba(255,255,255,0.88);
          max-width: calc(100% - 20px);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          backdrop-filter: blur(4px);
        }
        .ap-previewItem{
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.10);
          background: #121212;
          height: 92px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.35);
          transition: border-color .18s ease, transform .18s ease, box-shadow .18s ease;
        }
        .ap-previewItem:hover{
          transform: translateY(-1px);
          border-color: rgba(255,255,255,0.25);
        }
        .ap-previewItem.is-active{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.14), 0 16px 40px rgba(0,0,0,0.45);
        }
        @media (min-width: 700px){
          .ap-previewGrid{
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .ap-submit{
          width: 100%;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.10);
          background: #f97316;
          color: rgba(20,20,20,0.96);
          padding: 13px 14px;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 22px 70px rgba(249,115,22,0.22);
          transition: transform .15s ease, box-shadow .15s ease, filter .15s ease;
        }
        .ap-submit:hover{
          transform: translateY(-1px) scale(1.01);
          filter: brightness(1.05);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 28px 85px rgba(249,115,22,0.18);
        }
      `}</style>
    </div>
  )
}

