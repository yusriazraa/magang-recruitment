import { benefits } from '@/lib/data';

export default function BenefitSection() {
  return (
    <section className="section" id="benefit">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Keuntungan</div>
          <h2 className="section-title">Mengapa Magang di Diskominfo?</h2>
          <p className="section-desc">
            Lebih dari sekadar magang biasa. Dapatkan pengalaman, jaringan, dan kompetensi
            yang diakui secara nasional.
          </p>
        </div>

        <div className="benefit-grid">
          {benefits.map(b => (
            <div className="benefit-card" key={b.title}>
              <div className="benefit-icon-wrap" style={{ '--c': b.bg } as React.CSSProperties}>
                <span>{b.icon}</span>
              </div>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
