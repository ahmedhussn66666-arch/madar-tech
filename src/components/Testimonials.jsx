import { PARTNERS, TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  return (
    <section id="clients" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-eyebrow">آراء عملائنا</div>
            <h2 className="section-title">شراكات مبنية على النتائج لا الوعود</h2>
          </div>
          <p className="section-lead">
            نفخر بثقة فرق تقنية وتنفيذية تعتمد على أنظمتنا في إدارة عملياتها
            اليومية الحساسة.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="quote-card reveal">
              <blockquote className="quote-text">«{item.quote}»</blockquote>
              <figcaption className="quote-author">
                <div className="author-name">{item.name}</div>
                <div className="author-role">{item.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="partners-bar reveal">
          <span className="partners-label">شركاء يثقون بخبراتنا</span>
          <ul className="partners-list">
            {PARTNERS.map((partner) => (
              <li key={partner} className="partner-name">
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
