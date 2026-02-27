'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { label: 'Tentang',  href: '#tentang'  },
  { label: 'Bidang',   href: '#bidang'   },
  { label: 'Benefit',  href: '#benefit'  },
  { label: 'Alur',     href: '#alur'     },
  { label: 'Syarat',   href: '#syarat'   },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : 'transparent'}`} id="navbar">
      <div className="container nav-inner">
        {/* Brand */}
        <div className="nav-brand">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#1a56db"/>
            <path d="M8 26V14l10-6 10 6v12H22v-7h-8v7H8Z" fill="white" opacity="0.9"/>
            <rect x="15" y="22" width="6" height="4" fill="#93c5fd"/>
          </svg>
          <div>
            <div className="nav-title">Diskominfo</div>
            <div className="nav-subtitle">Kota Tasikmalaya</div>
          </div>
        </div>

        {/* Desktop links */}
        <ul className="nav-links">
          {navLinks.map(l => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <Link href="/register" className="btn btn-nav">Daftar Sekarang</Link>

        {/* Hamburger */}
        <button
          className="hamburger"
          id="hamburger"
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span style={{ transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          background: 'rgba(15,23,42,0.98)',
          backdropFilter: 'blur(12px)',
          padding: '16px 24px 28px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          {navLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                padding: '12px 0',
                color: 'rgba(255,255,255,0.8)',
                fontSize: '15px',
                fontWeight: 500,
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {l.label}
            </a>
          ))}
          <Link
            href="/register"
            className="btn btn-primary"
            style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
          >
            Daftar Sekarang →
          </Link>
        </div>
      )}
    </nav>
  );
}
