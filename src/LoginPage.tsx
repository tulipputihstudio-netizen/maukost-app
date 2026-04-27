import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'

function IconEye({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.3 7.3C2.2 8.6 1.5 10 1.5 10s3.5 7 10.5 7c2 0 3.7-.5 5.1-1.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M21 14s-3.5 7-10.5 7S0 14 0 14"
        stroke="none"
      />
      <path
        d="M20.7 16.7 3.3 7.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 8.6c1.9 0 3.4 1.5 3.4 3.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email.trim()) {
      alert('Email wajib diisi.')
      return
    }
    if (password.length < 6) {
      alert('Password minimal 6 karakter.')
      return
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      alert(error.message)
      return
    }

    navigate('/dashboard')
  }

  const bg = useMemo(
    () => (
      <div className="lp-bg" aria-hidden="true">
        <div className="lp-glow lp-glowA" />
        <div className="lp-glow lp-glowB" />
        <div className="lp-glow lp-glowC" />
        <div className="lp-vignette" />
        <div className="lp-noise" />
      </div>
    ),
    [],
  )

  return (
    <div className="lp-root">
      {bg}

      <main className="lp-main">
        <section className="lp-card" aria-label="Login owner kos">
          <div className="lp-top">
            <img
              src="/images/logoheader.png"
              alt="MauKost"
              className="lp-logo"
              draggable={false}
            />
            <h1 className="lp-title">Masuk sebagai Pemilik Kos</h1>
            <p className="lp-subtitle">Kelola properti kamu dengan mudah</p>
          </div>

          <form className="lp-form" onSubmit={handleLogin}>
            <label className="lp-field">
              <span className="lp-label">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email kamu"
                type="email"
                autoComplete="email"
                className="lp-input"
              />
            </label>

            <label className="lp-field">
              <span className="lp-label">Password</span>
              <div className="lp-passWrap">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="lp-input lp-pass"
                />
                <button
                  type="button"
                  className="lp-eye"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  <IconEye open={showPass} />
                </button>
              </div>
            </label>

            <div className="lp-row">
              <button type="button" className="lp-linkBtn">
                Lupa password?
              </button>
            </div>

            <button type="submit" className="lp-submit">
              Masuk
            </button>

            <div className="lp-bottomText">
              Belum punya akun?{' '}
              <Link to="/register" className={cx('lp-link', 'lp-linkAccent')}>
                Daftar
              </Link>
            </div>
          </form>
        </section>
      </main>

      <style>{`
        .lp-root{
          min-height: 100dvh;
          background: #0b0f14;
          position: relative;
          overflow: hidden;
          color: rgba(255,255,255,.9);
        }

        .lp-bg{
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          background:
            radial-gradient(900px 420px at 50% 42%, rgba(255,255,255,0.10), rgba(255,255,255,0.05) 28%, transparent 68%),
            radial-gradient(900px 520px at 50% 18%, rgba(59,130,246,0.16), transparent 62%),
            radial-gradient(980px 560px at 50% 78%, rgba(249,115,22,0.14), transparent 66%),
            linear-gradient(180deg, rgba(10,18,30,0.92), rgba(8,8,10,0.97));
        }
        .lp-glow{
          position: absolute;
          filter: blur(62px);
          opacity: .92;
          transform: translateZ(0);
        }
        .lp-glowA{
          width: 980px; height: 620px;
          left: 50%; top: 10%;
          transform: translateX(-55%);
          background: radial-gradient(circle at 35% 30%, rgba(59,130,246,0.62), transparent 58%),
                      radial-gradient(circle at 60% 55%, rgba(14,165,233,0.26), transparent 60%);
        }
        .lp-glowB{
          width: 1080px; height: 680px;
          left: 52%; top: 56%;
          transform: translateX(-42%);
          background: radial-gradient(circle at 45% 45%, rgba(249,115,22,0.58), transparent 60%),
                      radial-gradient(circle at 72% 60%, rgba(234,88,12,0.22), transparent 68%);
        }
        .lp-glowC{
          width: 700px; height: 540px;
          left: 18%; top: 66%;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.10), transparent 62%);
        }
        .lp-vignette{
          position: absolute;
          inset: -5%;
          background: radial-gradient(1300px 760px at 50% 50%, transparent 40%, rgba(0,0,0,0.80) 86%);
          pointer-events: none;
        }
        .lp-noise{
          position: absolute;
          inset: -20%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E");
          opacity: .18;
          mix-blend-mode: overlay;
          transform: rotate(2deg);
          pointer-events: none;
        }

        .lp-main{
          min-height: 100dvh;
          display: grid;
          place-items: center;
          padding: 28px 18px;
          position: relative;
          z-index: 1;
        }

        .lp-card{
          width: min(400px, 100%);
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.22);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 30px 100px rgba(0,0,0,0.70);
          padding: 28px;
          animation: lpIn .55s ease-out both;
        }
        @keyframes lpIn{
          from{ opacity: 0; transform: translateY(8px) scale(.99); }
          to{ opacity: 1; transform: translateY(0) scale(1); }
        }

        .lp-top{
          display: grid;
          justify-items: center;
          text-align: center;
          gap: 8px;
          margin-bottom: 18px;
        }
        .lp-logo{
          height: 38px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 45px rgba(0,0,0,0.55));
        }
        .lp-title{
          margin: 0;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.2px;
          color: rgba(255,255,255,0.92);
        }
        .lp-subtitle{
          margin: 0;
          font-size: 12px;
          color: rgba(255,255,255,0.60);
        }

        .lp-form{
          display: grid;
          gap: 12px;
        }
        .lp-field{
          display: grid;
          gap: 8px;
        }
        .lp-label{
          font-size: 12px;
          font-weight: 700;
          color: rgba(255,255,255,0.66);
        }
        .lp-input{
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.30);
          color: rgba(255,255,255,0.90);
          padding: 11px 14px;
          font-size: 13px;
          outline: none;
          box-shadow: 0 18px 55px rgba(0,0,0,0.45);
          transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
        }
        .lp-input::placeholder{ color: rgba(255,255,255,0.40); }
        .lp-input:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 20px 65px rgba(0,0,0,0.60);
          transform: translateY(-1px);
        }

        .lp-passWrap{
          position: relative;
        }
        .lp-pass{
          padding-right: 44px;
        }
        .lp-eye{
          position: absolute;
          right: 6px;
          top: 50%;
          transform: translateY(-50%);
          height: 34px;
          width: 34px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.70);
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: transform .15s ease, border-color .15s ease, color .15s ease, background-color .15s ease;
        }
        .lp-eye:hover{
          transform: translateY(-50%) scale(1.02);
          color: rgba(255,255,255,0.92);
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.08);
        }

        .lp-row{
          display: flex;
          justify-content: flex-end;
          margin-top: -2px;
        }
        .lp-linkBtn{
          border: 0;
          background: transparent;
          padding: 0;
          font-size: 12px;
          color: rgba(255,255,255,0.55);
          cursor: pointer;
          transition: color .15s ease;
        }
        .lp-linkBtn:hover{ color: rgba(255,255,255,0.78); }

        .lp-submit{
          margin-top: 4px;
          width: 100%;
          border: 1px solid rgba(255,255,255,0.10);
          background: #f97316;
          color: rgba(20,20,20,0.96);
          border-radius: 999px;
          padding: 12px 14px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 22px 70px rgba(249,115,22,0.22);
          transition: transform .15s ease, box-shadow .15s ease, filter .15s ease;
        }
        .lp-submit:hover{
          transform: translateY(-1px) scale(1.01);
          filter: brightness(1.05);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 28px 85px rgba(249,115,22,0.18);
        }

        .lp-bottomText{
          margin-top: 10px;
          text-align: center;
          font-size: 12px;
          color: rgba(255,255,255,0.60);
        }
        .lp-link{
          color: rgba(255,255,255,0.78);
          text-decoration: none;
          font-weight: 800;
          transition: color .15s ease, text-decoration-color .15s ease;
          text-decoration: underline;
          text-decoration-color: rgba(255,255,255,0.22);
          text-underline-offset: 3px;
        }
        .lp-link:hover{
          color: rgba(255,255,255,0.92);
          text-decoration-color: rgba(249,115,22,0.55);
        }
        .lp-linkAccent{
          color: rgba(249,115,22,0.92);
          text-decoration-color: rgba(249,115,22,0.28);
        }
        .lp-linkAccent:hover{
          color: rgba(255,255,255,0.95);
        }
      `}</style>
    </div>
  )
}

