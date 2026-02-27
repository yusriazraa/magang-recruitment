import { siteConfig } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#1a56db" />
            <path d="M8 26V14l10-6 10 6v12H22v-7h-8v7H8Z" fill="white" opacity="0.9" />
            <rect x="15" y="22" width="6" height="4" fill="#93c5fd" />
          </svg>
          <div>
            <div className="footer-brand-name">{siteConfig.org}</div>
            <div className="footer-brand-sub">Dinas Komunikasi dan Informatika</div>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <div className="footer-col-title">Program</div>
            <a href="#bidang">Bidang Penempatan</a>
            <a href="#alur">Alur Pendaftaran</a>
            <a href="#syarat">Syarat & Dokumen</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Informasi</div>
            <a href="#tentang">Tentang Diskominfo</a>
            <a href="#benefit">Keuntungan Program</a>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Kontak</div>
            <span>📍 {siteConfig.address}</span>
            <span>📧 {siteConfig.email}</span>
            <span>📞 {siteConfig.phone}</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 {siteConfig.org}. Hak Cipta Dilindungi.</span>
          <span>Sistem PKL &amp; Magang v1.0</span>
        </div>
      </div>
    </footer>
  );
}
