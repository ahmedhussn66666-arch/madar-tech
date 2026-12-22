import { SERVICES } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-eyebrow">قدراتنا وخدماتنا</div>
            <h2 className="section-title">
              حلول تقنية متكاملة من الفكرة إلى التشغيل المستمر
            </h2>
          </div>
          <p className="section-lead">
            نركز على بناء برمجيات واضحة المعمارية وسهلة الصيانة تخدم أهداف
            الأعمال مباشرة دون تعقيد تقني زائد أو حشو غير ضروري.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-row reveal">
              <span className="service-index">{service.index}</span>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.description}</p>
              <div className="service-tags" aria-label="أبرز التقنيات">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
