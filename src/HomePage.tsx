import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function Icon({
  name,
  className,
}: {
  name: 'tiktok' | 'whatsapp' | 'instagram'
  className?: string
}) {
  const paths = useMemo(() => {
    switch (name) {
      case 'tiktok':
        return (
          <>
            <path
              d="M14.5 4.5c.9 1.7 2.2 2.8 4 3.2v3.2c-1.7-.1-3.2-.7-4.5-1.7v6.1c0 3-2.5 5.2-5.5 4.8-1.9-.2-3.6-1.7-4-3.6-.6-3 1.7-5.6 4.7-5.6.3 0 .7 0 1 .1V14c-.3-.2-.6-.2-1-.2-1.2 0-2.2 1-2.2 2.2 0 1.4 1.3 2.4 2.7 2.2 1-.2 1.7-1.1 1.7-2.1V4.5h3.1Z"
              fill="currentColor"
            />
          </>
        )
      case 'whatsapp':
        return (
          <>
            <path
              d="M12 3.5a8.5 8.5 0 0 0-7.4 12.6L4 21l4.9-1.3A8.5 8.5 0 1 0 12 3.5Zm0 15.3c-1.3 0-2.6-.4-3.8-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A6.8 6.8 0 1 1 12 18.8Z"
              fill="currentColor"
              opacity=".9"
            />
            <path
              d="M16.3 14.6c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1.1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.3-.3c.1-.1.1-.2.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.2-.7-1.6-.2-.4-.3-.3-.5-.3h-.4c-.1 0-.4 0-.6.3-.2.3-.8.8-.8 2s.8 2.3.9 2.4c.1.2 1.5 2.3 3.7 3.2.5.2.9.4 1.2.5.5.2.9.2 1.2.1.4-.1 1.3-.6 1.5-1.1.2-.5.2-.9.1-1Z"
              fill="currentColor"
            />
          </>
        )
      case 'instagram':
        return (
          <>
            <path
              d="M8 3.8h8A4.2 4.2 0 0 1 20.2 8v8A4.2 4.2 0 0 1 16 20.2H8A4.2 4.2 0 0 1 3.8 16V8A4.2 4.2 0 0 1 8 3.8Zm8 1.7H8A2.5 2.5 0 0 0 5.5 8v8A2.5 2.5 0 0 0 8 18.5h8a2.5 2.5 0 0 0 2.5-2.5V8A2.5 2.5 0 0 0 16 5.5Z"
              fill="currentColor"
            />
            <path
              d="M12 8.4A3.6 3.6 0 1 0 12 15.6 3.6 3.6 0 0 0 12 8.4Zm0 1.7A1.9 1.9 0 1 1 12 14a1.9 1.9 0 0 1 0-3.9Z"
              fill="currentColor"
            />
            <path d="M16.9 7.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" fill="currentColor" />
          </>
        )
    }
  }, [name])

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      {paths}
    </svg>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [q, setQ] = useState(() => params.get('q') ?? '')

  const submit = () => {
    const keyword = q.trim()
    navigate(`/search?q=${encodeURIComponent(keyword)}`)
  }

  return (
    <div className="hp-root">
      <div className="hp-bg" aria-hidden="true">
        <div className="hp-glow hp-glowA" />
        <div className="hp-glow hp-glowB" />
        <div className="hp-glow hp-glowC" />
        <div className="hp-noise" />
      </div>

      <main className="hp-main">
        <div className="hp-center">
          <div className="hp-brand" aria-label="MauKost">
            <img
              src="/images/HomepageMAUKOST.png"
              alt="MauKost"
              className="hp-brandImg"
              draggable={false}
            />
          </div>

          <form
            className="hp-search"
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari kos impian kamu..."
              className="hp-input"
            />
            <button type="submit" className="hp-go" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
            </button>
          </form>

          <div className="hp-mid">
            <div className="hp-divider" />
            <div className="hp-owner">Anda Pemilik Kos?</div>
            <button
              type="button"
              className="hp-ownerBtn"
              onClick={() => navigate('/login')}
            >
              Klik di sini
            </button>
          </div>
        </div>

        <footer className="hp-footer">
          <div className="hp-footText">MauKost 2026</div>
          <div className="hp-icons" aria-label="Social links">
            <a className="hp-ic" href="#" aria-label="TikTok">
              <Icon name="tiktok" />
            </a>
            <a className="hp-ic" href="#" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
            <a className="hp-ic" href="#" aria-label="Instagram">
              <Icon name="instagram" />
            </a>
          </div>
        </footer>
      </main>

      <style>{`
        .hp-root{
          min-height: 100dvh;
          background: #0b0f14;
          color: rgba(255,255,255,.9);
          position: relative;
          overflow: hidden;
        }
        .hp-main{
          min-height: 100dvh;
          display: grid;
          place-items: center;
          padding: 24px;
          position: relative;
          z-index: 1;
        }
        .hp-bg{
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          background:
            /* soft center lighting */
            radial-gradient(900px 420px at 50% 42%, rgba(255,255,255,0.11), rgba(255,255,255,0.05) 28%, transparent 68%),
            /* subtle blue base from top */
            radial-gradient(900px 520px at 50% 18%, rgba(59,130,246,0.16), transparent 62%),
            /* warm lift near bottom */
            radial-gradient(980px 560px at 50% 78%, rgba(249,115,22,0.14), transparent 66%),
            /* dark vignette edges */
            radial-gradient(1400px 780px at 50% 50%, transparent 42%, rgba(0,0,0,0.78) 86%),
            linear-gradient(180deg, rgba(10,18,30,0.92), rgba(8,8,10,0.97));
        }
        .hp-glow{
          position: absolute;
          filter: blur(62px);
          opacity: .92;
          transform: translateZ(0);
        }
        .hp-glowA{
          width: 980px; height: 620px;
          left: 50%; top: 10%;
          transform: translateX(-55%);
          background: radial-gradient(circle at 35% 30%, rgba(59,130,246,0.62), transparent 58%),
                      radial-gradient(circle at 60% 55%, rgba(14,165,233,0.26), transparent 60%);
        }
        .hp-glowB{
          width: 1080px; height: 680px;
          left: 52%; top: 54%;
          transform: translateX(-42%);
          background: radial-gradient(circle at 45% 45%, rgba(249,115,22,0.56), transparent 60%),
                      radial-gradient(circle at 72% 60%, rgba(234,88,12,0.20), transparent 68%);
        }
        .hp-glowC{
          width: 680px; height: 520px;
          left: 18%; top: 64%;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.10), transparent 62%);
        }
        .hp-noise{
          position: absolute;
          inset: -20%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E");
          opacity: .22;
          mix-blend-mode: overlay;
          transform: rotate(2deg);
        }

        .hp-center{
          width: min(720px, 100%);
          display: grid;
          place-items: center;
          gap: 18px;
          text-align: center;
        }
        .hp-brand{
          display: inline-flex;
          align-items: center;
          gap: 10px;
          user-select: none;
        }
        .hp-brandImg{
          height: 72px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 45px rgba(0,0,0,0.65));
          opacity: 0;
          animation: hpFadeIn .55s ease-out forwards;
        }
        @keyframes hpFadeIn{
          from{ opacity: 0; transform: translateY(4px); }
          to{ opacity: 1; transform: translateY(0); }
        }
        .hp-logo{
          width: 34px; height: 34px;
          border-radius: 12px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 18px 55px rgba(0,0,0,0.55);
          position: relative;
          overflow: hidden;
        }
        .hp-logoDot{
          position: absolute;
          width: 14px; height: 14px;
          border-radius: 999px;
          background: #f97316;
          left: 6px; top: 10px;
          filter: blur(.1px);
        }
        .hp-logoFace{
          position: absolute;
          right: 6px; top: 9px;
          width: 14px; height: 16px;
          border-radius: 8px;
          background: rgba(255,255,255,0.10);
          border: 1px solid rgba(255,255,255,0.10);
        }
        .hp-eye{
          position: absolute;
          top: 6px;
          width: 3px; height: 3px;
          border-radius: 999px;
          background: rgba(255,255,255,0.8);
        }
        .hp-eyeL{ left: 3px; }
        .hp-eyeR{ right: 3px; }

        .hp-brandText{
          font-weight: 700;
          letter-spacing: .2px;
          font-size: 26px;
          color: rgba(255,255,255,0.92);
          text-shadow: 0 14px 40px rgba(0,0,0,0.6);
        }
        .hp-brandName{ font-weight: 800; }
        .hp-brandTld{
          font-weight: 700;
          opacity: .88;
          margin-left: 2px;
          font-size: 14px;
          vertical-align: middle;
        }

        .hp-search{
          width: min(620px, 100%);
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 10px;
          padding: 10px 10px 10px 14px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(0,0,0,0.18);
          box-shadow: 0 30px 90px rgba(0,0,0,0.65);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: box-shadow .2s ease, border-color .2s ease, transform .2s ease;
        }
        .hp-search:focus-within{
          border-color: rgba(249,115,22,0.55);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 34px 100px rgba(0,0,0,0.75);
          transform: translateY(-1px);
        }
        .hp-input{
          width: 100%;
          background: transparent;
          border: 0;
          outline: 0;
          color: rgba(255,255,255,0.92);
          font-size: 13px;
          padding: 8px 2px;
        }
        .hp-input::placeholder{
          color: rgba(255,255,255,0.48);
        }
        .hp-go{
          width: 36px; height: 36px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          background: #f97316;
          color: #141414;
          display: grid;
          place-items: center;
          cursor: pointer;
          box-shadow: 0 16px 40px rgba(249,115,22,0.22);
          transition: transform .15s ease, filter .15s ease, box-shadow .15s ease;
        }
        .hp-go:hover{
          transform: translateY(-1px);
          filter: brightness(1.05);
          box-shadow: 0 20px 55px rgba(249,115,22,0.28);
        }

        .hp-mid{
          margin-top: 18px;
          display: grid;
          place-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.70);
        }
        .hp-divider{
          width: min(560px, 90vw);
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent);
          opacity: .55;
        }
        .hp-owner{
          font-size: 12px;
          font-style: italic;
          opacity: .9;
        }
        .hp-ownerBtn{
          border-radius: 999px;
          padding: 7px 16px;
          font-size: 12px;
          font-weight: 700;
          color: rgba(20,20,20,0.96);
          background: rgba(249,115,22,0.65);
          border: 1px solid rgba(249,115,22,0.35);
          box-shadow: 0 18px 55px rgba(0,0,0,0.55);
          cursor: pointer;
          transition: transform .15s ease, box-shadow .15s ease, filter .15s ease;
        }
        .hp-ownerBtn:hover{
          transform: translateY(-1px);
          filter: brightness(1.05);
          box-shadow: 0 0 0 3px rgba(249,115,22,0.16), 0 26px 75px rgba(0,0,0,0.7);
        }

        .hp-footer{
          position: fixed;
          right: 18px;
          bottom: 16px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.55);
          font-size: 11px;
          z-index: 2;
          user-select: none;
        }
        .hp-icons{
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .hp-ic{
          width: 26px; height: 26px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.18);
          display: grid;
          place-items: center;
          color: rgba(255,255,255,0.62);
          text-decoration: none;
          transition: transform .15s ease, color .15s ease, border-color .15s ease, background-color .15s ease;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .hp-ic:hover{
          transform: translateY(-1px);
          color: rgba(255,255,255,0.9);
          border-color: rgba(249,115,22,0.35);
          background: rgba(249,115,22,0.08);
        }
      `}</style>
    </div>
  )
}

