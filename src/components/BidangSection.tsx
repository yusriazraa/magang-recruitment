import { divisions } from '@/lib/data';

export default function BidangSection() {
  return (
    <section className="section section-alt" id="bidang">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Pilih Bidang</div>
          <h2 className="section-title">4 Bidang Penempatan Tersedia</h2>
          <p className="section-desc">
            Pilih bidang yang sesuai dengan minat dan latar belakang pendidikanmu.
            Setiap bidang menawarkan pengalaman dan pembelajaran yang unik.
          </p>
        </div>

        <div className="bidang-grid">
          {divisions.map(d => (
            <div
              className={`bidang-card${d.featured ? ' featured' : ''}`}
              data-color={d.color}
              key={d.code}
            >
              {d.featured && <div className="featured-badge">Paling Diminati</div>}

              <div className="bidang-header">
                <div className="bidang-icon">{d.icon}</div>
                <div className="bidang-tag">{d.name}</div>
              </div>

              <h3 className="bidang-title">{d.fullName}</h3>
              <p className="bidang-desc">{d.description}</p>

              <ul className="bidang-skills">
                {d.skills.map(s => <li key={s}>{s}</li>)}
              </ul>

              <div className="bidang-level">
                {d.levels.map(l => <span className="level-badge" key={l}>{l}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
