import { alurSteps } from '@/lib/data';

export default function AlurSection() {
  return (
    <section className="section section-alt" id="alur">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Cara Daftar</div>
          <h2 className="section-title">Alur Pendaftaran Mudah & Cepat</h2>
          <p className="section-desc">
            Proses seluruhnya online. Dari pendaftaran hingga pengumuman hasil, semua bisa
            dilakukan dari mana saja.
          </p>
        </div>

        <div className="alur-flow">
          {alurSteps.map((step, i) => (
            <div className="alur-step" key={step.num}>
              <div className="alur-num">{step.num}</div>
              <div className="alur-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {i < alurSteps.length - 1 && <div className="alur-arrow">→</div>}
            </div>
          ))}
        </div>

        <div className="alur-note">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Hasil tes bersifat final. Pastikan koneksi internet stabil saat mengerjakan tes.
        </div>
      </div>
    </section>
  );
}
