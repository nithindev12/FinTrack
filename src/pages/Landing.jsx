import { SignInButton, SignUpButton, SignedIn, SignedOut } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logoRow}>
          <div style={s.icon}>💸</div>
          <span style={s.logo}>Spend<span style={{ color: 'var(--accent)' }}>ly</span></span>
        </div>

        <h1 style={s.h1}>Track every rupee,<br />own your money.</h1>
        <p style={s.sub}>
          A beautiful, free expense tracker. Log what you spend, see where it goes,
          download bank-style PDF reports.
        </p>

        <div style={s.features}>
          {[
            ['📊', 'Dashboard with daily & monthly totals'],
            ['➕', 'Quick expense logging with categories'],
            ['📋', 'Date-filtered history view'],
            ['📄', 'Download PDF reports'],
            ['☁️', 'Synced to cloud — access anywhere'],
          ].map(([ic, txt]) => (
            <div key={txt} style={s.feature}>
              <span style={s.featIcon}>{ic}</span>
              <span style={s.featTxt}>{txt}</span>
            </div>
          ))}
        </div>

        <SignedOut>
          <div style={s.buttons}>
            <SignUpButton mode="modal" afterSignUpUrl="/app/dashboard">
              <button style={s.primary}>Get started free</button>
            </SignUpButton>
            <SignInButton mode="modal" afterSignInUrl="/app/dashboard">
              <button style={s.secondary}>Sign in</button>
            </SignInButton>
          </div>
        </SignedOut>

        <SignedIn>
          <button style={s.primary} onClick={() => navigate('/app/dashboard')}>
            Go to Dashboard →
          </button>
        </SignedIn>

        <p style={s.footer}>Free forever · No credit card required · Open source</p>
      </div>
    </div>
  )
}

const s = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    background: 'var(--surface)',
  },
  card: {
    background: 'var(--white)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: '48px 40px',
    maxWidth: 480,
    width: '100%',
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 28,
  },
  icon: {
    width: 44,
    height: 44,
    background: 'var(--accent)',
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
  },
  logo: {
    fontSize: 26,
    fontWeight: 700,
    color: 'var(--ink)',
    letterSpacing: '-0.5px',
  },
  h1: {
    fontSize: 30,
    fontWeight: 700,
    color: 'var(--ink)',
    lineHeight: 1.25,
    marginBottom: 14,
    letterSpacing: '-0.5px',
  },
  sub: {
    fontSize: 15,
    color: 'var(--muted)',
    lineHeight: 1.6,
    marginBottom: 28,
  },
  features: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    textAlign: 'left',
    background: 'var(--surface)',
    borderRadius: 'var(--radius)',
    padding: '16px 20px',
    marginBottom: 28,
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  featIcon: { fontSize: 16 },
  featTxt: { fontSize: 13, color: 'var(--ink)', fontWeight: 500 },
  buttons: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  primary: {
    padding: '13px 28px',
    background: 'var(--accent)',
    color: 'white',
    border: 'none',
    borderRadius: 10,
    fontFamily: 'var(--font)',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.15s',
  },
  secondary: {
    padding: '13px 28px',
    background: 'transparent',
    color: 'var(--accent)',
    border: '1.5px solid var(--accent)',
    borderRadius: 10,
    fontFamily: 'var(--font)',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
  footer: {
    fontSize: 12,
    color: 'var(--muted2)',
    marginTop: 16,
  },
}
