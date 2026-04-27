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

export default function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('REGISTER CLICKED')

    if (!email.trim()) {
      alert('Email wajib diisi.')
      return
    }
    if (password.length < 6) {
      alert('Password minimal 6 karakter.')
      return
    }
    if (password !== confirmPassword) {
      alert('Konfirmasi password harus sama.')
      return
    }

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    })

    if (error) {
      alert(error.message)
      return
    }

    alert('Berhasil daftar')
    navigate('/login')
  }

  const bg = useMemo(
    () => (
      <div className="rp-bg" aria-hidden="true">
        <div className="rp-glow rp-glowA" />
        <div className="rp-glow rp-glowB" />
        <div className="rp-glow rp-glowC" />
        <div className="rp-vignette" />
        <div className="rp-noise" />
      </div>
    ),
    [],
  )

  return (
    <div className="rp-root">
      {bg}

      <main className="rp-main">
        <section className="rp-card" aria-label="Register owner kos">
          <div className="rp-top">
            <img
              src="/images/logoheader.png"
              alt="MauKost"
              className="rp-logo"
              draggable={false}
            />
            <h1 className="rp-title">Daftar sebagai Pemilik Kos</h1>
            <p className="rp-subtitle">Mulai kelola properti kamu sekarang</p>
          </div>

          <form className="rp-form" onSubmit={handleRegister}>
            <label className="rp-field">
              <span className="rp-label">Nama Lengkap</span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama lengkap"
                autoComplete="name"
                className="rp-input"
              />
            </label>

            <label className="rp-field">
              <span className="rp-label">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email kamu"
                type="email"
                autoComplete="email"
                className="rp-input"
              />
            </label>

            <label className="rp-field">
              <span className="rp-label">Password</span>
              <div className="rp-passWrap">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  className="rp-input rp-pass"
                />
                <button
                  type="button"
                  className="rp-eye"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  <IconEye open={showPass} />
                </button>
              </div>
            </label>

            <label className="rp-field">
              <span className="rp-label">Konfirmasi Password</span>
              <div className="rp-passWrap">
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Konfirmasi password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  className="rp-input rp-pass"
                />
                <button
                  type="button"
                  className="rp-eye"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  <IconEye open={showConfirm} />
                </button>
              </div>
            </label>

            <button type="submit" className="rp-submit">
              Daftar
            </button>

            <div className="rp-bottomText">
              Sudah punya akun?{' '}
              <Link to="/login" className={cx('rp-link', 'rp-linkAccent')}>
                Masuk
              </Link>
            </div>
          </form>
        </section>
      </main>

      <style>{`
        .rp-root{
          min-height: 100dvh;
          background: #0b0f14;
          position: relative;
          overflow: hidden;
          color: rgba(255,255,255,.9);
        }

        .rp-bg{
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
        .rp-glow{
          position: absolute;
          filter: blur(62px);
          opacity: .92;
          transform: translateZ(0);
        }
        .rp-glowA{
          width: 980px; height: 620px;
          left: 50%; top: 10%;
          transform: translateX(-55%);
          background: radial-gradient(circle at 35% 30%, rgba(59,130,246,0.62), transparent 58%),
                      radial-gradient(circle at 60% 55%, rgba(14,165,233,0.26), transparent 60%);
        }
        .rp-glowB{
          width: 1080px; height: 680px;
          left: 52%; top: 56%;
          transform: translateX(-42%);
          background: radial-gradient(circle at 45% 45%, rgba(249,115,22,0.58), transparent 60%),
                      radial-gradient(circle at 72% 60%, rgba(234,88,12,0.22), transparent 68%);
        }
        .rp-glowC{
          width: 700px; height: 540px;
          left: 18%; top: 66%;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.10), transparent 62%);
        }
        .rp-vignette{
          position: absolute;
          inset: -5%;
          background: radial-gradient(1300px 760px at 50% 50%, transparent 40%, rgba(0,0,0,0.80) 86%);
          pointer-events: none;
        }
        .rp-noise{
          position: absolute;
          inset: -20%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E");
          opacity: .18;
          mix-blend-mode: overlay;
          transform: rotate(2deg);
          pointer-events: none;
        }

        .rp-main{
          min-height: 100dvh;
          display: grid;
          place-items: center;
          padding: 28px 18px;
          position: relative;
          z-index: 1;
        }

        .rp-card{
          width: min(400px, 100%);
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.22);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 30px 100px rgba(0,0,0,0.70);
          padding: 28px;
          animation: rpIn .55s ease-out both;
        }
        @keyframes rpIn{
          from{ opacity: 0; transform: translateY(8px) scale(.99); }
          to{ opacity: 1; transform: translateY(0) scale(1); }
        }

        .rp-top{
          display: grid;
          justify-items: center;
          text-align: center;
          gap: 8px;
          margin-bottom: 18px;
        }
        .rp-logo{
          height: 38px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 45px rgba(0,0,0,0.55));
        }
        .rp-title{
          margin: 0;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.2px;
          color: rgba(255,255,255,0.92);
        }
        .rp-subtitle{
          margin: 0;
          font-size: 12px;
          color: rgba(255,255,255,0.60);
        }

        .rp-form{
          display: grid;
          gap: 12px;
        }
        .rp-field{
          display: grid;
          gap: 8px;
        }
        .rp-label{
          font-size: 12px;
          font-weight: 700;
          color: rgba(255,255,255,0.66);
        }
        .rp-input{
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
        .rp-input::placeholder{ color: rgba(255,255,255,0.40); }
        .rp-input:focus{
          border-color: rgba(249,115,22,0.65);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 20px 65px rgba(0,0,0,0.60);
          transform: translateY(-1px);
        }

        .rp-passWrap{
          position: relative;
        }
        .rp-pass{
          padding-right: 44px;
        }
        .rp-eye{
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
        .rp-eye:hover{
          transform: translateY(-50%) scale(1.02);
          color: rgba(255,255,255,0.92);
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.08);
        }

        .rp-submit{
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
        .rp-submit:hover{
          transform: translateY(-1px) scale(1.01);
          filter: brightness(1.05);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 28px 85px rgba(249,115,22,0.18);
        }

        .rp-bottomText{
          margin-top: 10px;
          text-align: center;
          font-size: 12px;
          color: rgba(255,255,255,0.60);
        }
        .rp-link{
          color: rgba(255,255,255,0.78);
          text-decoration: none;
          font-weight: 800;
          transition: color .15s ease, text-decoration-color .15s ease;
          text-decoration: underline;
          text-decoration-color: rgba(255,255,255,0.22);
          text-underline-offset: 3px;
        }
        .rp-link:hover{
          color: rgba(255,255,255,0.92);
          text-decoration-color: rgba(249,115,22,0.55);
        }
        .rp-linkAccent{
          color: rgba(249,115,22,0.92);
          text-decoration-color: rgba(249,115,22,0.28);
        }
        .rp-linkAccent:hover{
          color: rgba(255,255,255,0.95);
        }
      `}</style>
    </div>
  )
}

