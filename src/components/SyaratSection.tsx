import { syaratSLTA, syaratKampus, dokumen, activePeriod } from '@/lib/data';

export default function SyaratSection() {
  return (
    <section className="section" id="syarat">
      <div className="container">
        <div className="syarat-grid">
          {/* Left: requirements per level */}
          <div>
            <div className="section-tag">Persyaratan</div>
            <h2 className="section-title">Siapa yang Bisa Mendaftar?</h2>
            <div className="syarat-group">
              {/* SLTA */}
              <div className="syarat-level">
                <div className="syarat-level-header">
                  <div className="level-icon slta">🏫</div>
                  <h4>Tingkat SLTA (SMA/SMK/MA)</h4>
                </div>
                <ul className="syarat-list">
                  {syaratSLTA.map(s => <li key={s}>{s}</li>)}
                </ul>
              </div>

              {/* Kampus */}
              <div className="syarat-level">
                <div className="syarat-level-header">
                  <div className="level-icon kampus">🎓</div>
                  <h4>Tingkat Kampus (D3/D4/S1)</h4>
                </div>
                <ul className="syarat-list">
                  {syaratKampus.map(s => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: documents + active period */}
          <div>
            <div className="section-tag">Dokumen</div>
            <h2 className="section-title">Dokumen yang Diperlukan</h2>
            <div className="dokumen-list">
              {dokumen.map(d => (
                <div className="dokumen-item" key={d.name}>
                  <div className="dok-icon">{d.icon}</div>
                  <div>
                    <div className="dok-name">{d.name}</div>
                    <div className="dok-note">{d.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="periode-card">
              <div className="periode-header">
                <div className="periode-dot" />
                <span>Periode Aktif Sekarang</span>
              </div>
              <div className="periode-name">{activePeriod.name}</div>
              <div className="periode-dates">
                <div>Pendaftaran: <strong>{activePeriod.registration}</strong></div>
                <div>Program: <strong>{activePeriod.program}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
