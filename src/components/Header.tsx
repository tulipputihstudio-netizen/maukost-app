import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

export function Header() {
  const { isAuthenticated, session } = useAuth()
  const displayUser =
    (session?.user?.user_metadata?.name as string | undefined) ||
    (session?.user?.user_metadata?.full_name as string | undefined) ||
    session?.user?.email ||
    'User'

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[color:var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center gap-4 px-4 lg:px-6">
        <Link to="/" className="inline-flex items-center gap-2">
          <img
            src="/images/logoheader.png"
            alt="MauKost"
            className="h-9 w-auto rounded-md object-contain"
            draggable={false}
          />
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <div className="flex w-full max-w-[640px] items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="opacity-70"
            >
              <path
                d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M16.25 16.25 21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              className="w-full bg-transparent text-sm text-[color:var(--color-strong)] placeholder:text-white/45 focus:outline-none"
              placeholder="Cari kos, area, atau nama properti"
            />
            <button className="rounded-xl bg-[color:var(--color-surface-2)] px-3 py-1.5 text-xs font-medium text-white/80 transition hover:text-white">
              Search
            </button>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button className="hidden rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20 hover:text-white sm:inline-flex">
            Nyari Apa?
          </button>
          {isAuthenticated ? (
            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20 hover:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="max-w-[180px] truncate">{displayUser}</span>
              </button>

              <div className="absolute right-0 mt-2 pt-2">
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface)] p-1 opacity-0 shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-opacity duration-200 delay-100 group-hover:opacity-100">
                  <Link
                    to="/dashboard"
                    className="block rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                  >
                    Lihat Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      void supabase.auth.signOut()
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl border border-[var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 text-sm text-white/80 transition hover:border-white/20 hover:text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

