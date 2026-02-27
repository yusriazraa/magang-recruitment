export default function AboutSection() {
  return (
    <section className="section" id="tentang">
      <div className="container">
        <div className="about-grid">
          {/* Visual side */}
          <div className="about-visual">
            <div className="about-card about-card-main">
              <div className="about-icon-row">
                <div className="icon-chip blue">🏛️</div>
                <span>Instansi Resmi Pemerintah</span>
              </div>
              <h3>Diskominfo Kota Tasikmalaya</h3>
              <p>
                Dinas Komunikasi dan Informatika bertugas mengkoordinasi, mengelola, dan
                mengembangkan infrastruktur teknologi informasi serta komunikasi publik di
                lingkungan Pemerintah Kota Tasikmalaya.
              </p>
            </div>
            <div className="about-card about-card-mini about-card-mini-1">
              <div className="mini-stat">
                <div className="mini-num">2018</div>
                <div className="mini-lbl">Tahun Berdiri</div>
              </div>
            </div>
            <div className="about-card about-card-mini about-card-mini-2">
              <div className="mini-stat">
                <div className="mini-num">50+</div>
                <div className="mini-lbl">ASN Profesional</div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="about-content">
            <div className="section-tag">Tentang Kami</div>
            <h2 className="section-title">
              Pusat Transformasi Digital<br />Pemerintah Kota Tasikmalaya
            </h2>
            <p className="section-desc">
              Diskominfo Kota Tasikmalaya adalah ujung tombak digitalisasi layanan publik.
              Kami mengelola infrastruktur jaringan kota, sistem informasi pemerintahan,
              keamanan siber, serta komunikasi dan informasi publik berbasis digital.
            </p>

            <div className="about-pillars">
              {[
                {
                  icon: '⚙️',
                  title: 'Inovasi Teknologi',
                  desc: 'Mengembangkan sistem dan aplikasi digital yang melayani ratusan ribu warga Kota Tasikmalaya',
                },
                {
                  icon: '🔒',
                  title: 'Keamanan Data',
                  desc: 'Menjaga integritas dan keamanan data pemerintahan dengan standar nasional',
                },
                {
                  icon: '📡',
                  title: 'Konektivitas Publik',
                  desc: 'Memastikan akses internet publik dan komunikasi digital yang merata di seluruh wilayah kota',
                },
              ].map(p => (
                <div className="pillar" key={p.title}>
                  <div className="pillar-icon">{p.icon}</div>
                  <div>
                    <div className="pillar-title">{p.title}</div>
                    <div className="pillar-desc">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
