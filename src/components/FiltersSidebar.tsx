const chipBase =
  'inline-flex items-center rounded-full border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-1 text-xs text-white/80 transition hover:border-white/20 hover:text-white focus-visible:outline-none'

const chipActive =
  'border-[color:color-mix(in_srgb,var(--color-accent)_50%,white)] bg-[radial-gradient(600px_60px_at_30%_10%,rgba(249,115,22,0.25),transparent_60%),color:var(--color-surface-2)] text-white'

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="text-xs font-semibold uppercase tracking-wider text-white/70">
      {children}
    </div>
  )
}

export function FiltersSidebar() {
  return (
    <div className="space-y-5 text-left">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Filter</div>
        <button className="text-xs text-white/60 transition hover:text-white">
          Reset
        </button>
      </div>

      <div className="space-y-2">
        <SectionTitle>Lokasi</SectionTitle>
        <div className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="opacity-70"
          >
            <path
              d="M12 22s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M12 13.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
          <input
            className="w-full bg-transparent text-sm text-[color:var(--color-strong)] placeholder:text-white/45 focus:outline-none"
            placeholder="Cari lokasi"
          />
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle>Harga</SectionTitle>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2">
            <div className="text-[11px] text-white/55">Min</div>
            <input
              inputMode="numeric"
              className="mt-0.5 w-full bg-transparent text-sm text-[color:var(--color-strong)] placeholder:text-white/45 focus:outline-none"
              placeholder="Rp 500k"
            />
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2">
            <div className="text-[11px] text-white/55">Max</div>
            <input
              inputMode="numeric"
              className="mt-0.5 w-full bg-transparent text-sm text-[color:var(--color-strong)] placeholder:text-white/45 focus:outline-none"
              placeholder="Rp 2jt"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <button className={[chipBase, chipActive].join(' ')}>Rp 500k+</button>
          <button className={chipBase}>Rp 1jt+</button>
          <button className={chipBase}>Rp 1.5jt+</button>
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle>Skema</SectionTitle>
        <div className="flex flex-wrap gap-2">
          <button className={chipBase}>Harian</button>
          <button className={chipBase}>Mingguan</button>
          <button className={[chipBase, chipActive].join(' ')}>Bulanan</button>
        </div>
      </div>

      <div className="space-y-2">
        <SectionTitle>Fasilitas</SectionTitle>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20">
            <input type="checkbox" className="accent-[color:var(--color-accent)]" defaultChecked />
            AC
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20">
            <input type="checkbox" className="accent-[color:var(--color-accent)]" />
            WiFi
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20">
            <input type="checkbox" className="accent-[color:var(--color-accent)]" defaultChecked />
            KM dalam
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20">
            <input type="checkbox" className="accent-[color:var(--color-accent)]" />
            Parkir
          </label>
          <label className="col-span-2 flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20">
            <input type="checkbox" className="accent-[color:var(--color-accent)]" />
            Dapur / Pantry
          </label>
        </div>
      </div>
    </div>
  )
}

