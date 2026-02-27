import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="cta-section" id="daftar">
      <div className="cta-bg">
        <div className="cta-orb cta-orb-1" />
        <div className="cta-orb cta-orb-2" />
      </div>
      <div className="container cta-inner">
        <div className="cta-badge">🎯 Kuota Terbatas</div>
        <h2 className="cta-title">
          Siap Memulai Petualanganmu<br />di Diskominfo?
        </h2>
        <p className="cta-desc">
          Jangan lewatkan kesempatan ini. Daftar sekarang sebelum kuota penuh dan jadilah
          bagian dari transformasi digital Kota Tasikmalaya.
        </p>
        <Link href="/register" className="btn btn-cta" id="btn-daftar">
          Daftar Magang Sekarang
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <div className="cta-meta">
          <span>✅ Gratis</span>
          <span>✅ Online 100%</span>
          <span>✅ Hasil Instan</span>
          <span>✅ Sertifikat Resmi</span>
        </div>
      </div>
    </section>
  );
}
