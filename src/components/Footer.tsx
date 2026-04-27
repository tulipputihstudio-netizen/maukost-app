import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-12 rounded-lg border border-[var(--color-border)] bg-[color:var(--color-surface)] shadow-[0_14px_35px_rgba(0,0,0,0.35)]">
      <div className="h-1 w-full rounded-t-lg bg-[color:var(--color-accent)]" />

      <div className="grid gap-8 px-6 py-8 text-sm text-white/75 md:grid-cols-3">
        <div>
          <div className="mb-3 text-sm font-semibold text-white">Layanan Pelanggan</div>
          <div className="grid gap-2">
            <span className="transition hover:text-white">Bantuan</span>
            <a
              href="https://wa.me/6289514348790"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              Hubungi Kami
            </a>
          </div>
        </div>

        <div>
          <div className="mb-3 text-sm font-semibold text-white">Jelajahi Maukost</div>
          <div className="grid gap-2">
            <Link to="/tentang" className="transition hover:text-white">
              Tentang Kami
            </Link>
            <Link to="/kebijakan" className="transition hover:text-white">
              Kebijakan
            </Link>
            <Link to="/blog" className="transition hover:text-white">
              Blog
            </Link>
            <Link to="/kontak-media" className="transition hover:text-white">
              Kontak Media
            </Link>
          </div>
        </div>

        <div>
          <div className="mb-3 text-sm font-semibold text-white">Ikuti Kami</div>
          <div className="grid gap-2">
            <span className="transition hover:text-white">Instagram</span>
            <span className="transition hover:text-white">TikTok</span>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-white/10" />

      <div className="flex flex-col gap-2 px-6 py-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <span>Maukost 2026. Hak cipta dilindungi</span>
        <span>Negara: Indonesia</span>
      </div>
    </footer>
  )
}
