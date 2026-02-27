import Link from 'next/link';
import { heroStats, activePeriod } from '@/lib/data';

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-inner">
        {/* Active period badge */}
        <div className="hero-badge">
          <span className="badge-dot" />
          Periode Pendaftaran Aktif — {activePeriod.name}
        </div>

        {/* Headline */}
        <h1 className="hero-title">
          Mulai Kariermu di<br />
          <span className="gradient-text">Pusat Digital</span><br />
          Kota Tasikmalaya
        </h1>

        {/* Description */}
        <p className="hero-desc">
          Program PKL dan Magang resmi di Dinas Komunikasi dan Informatika Kota Tasikmalaya.
          Dapatkan pengalaman nyata di bidang teknologi informasi, keamanan siber,
          komunikasi publik, dan tata kelola data pemerintahan.
        </p>

        {/* CTAs */}
        <div className="hero-actions">
          <Link href="/register" className="btn btn-primary" id="cta-hero">
            Daftar Sekarang
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <a href="#tentang" className="btn btn-ghost">Pelajari Lebih Lanjut</a>
        </div>

        {/* Stats bar */}
        <div className="hero-stats">
          {heroStats.map((s, i) => (
            <div key={s.label} style={{ display: 'contents' }}>
              <div className="stat-item">
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
              {i < heroStats.length - 1 && <div className="stat-divider" />}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
