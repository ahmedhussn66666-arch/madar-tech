import { ArrowLeft } from 'lucide-react';
import heroArchitecture from '../assets/hero-architecture.jpg';
import { METRICS } from '../data/content';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="hero-kicker-line" aria-hidden="true" />
              <span>هندسة برمجيات وحلول رقمية للمؤسسات</span>
            </div>

            <h1 className="hero-title">
              نبني أنظمة رقمية تدوم وتنمو مع طموح مؤسستك
            </h1>

            <p className="hero-description">
              مدار شركة تقنية متخصصة في تصميم وتطوير المنصات السحابية، تطبيقات
              الويب والجوال، وحلول الأتمتة الذكية بدقة هندسية وتجربة عربية
              متكاملة.
            </p>

            <div className="hero-cta-group">
              <a id="hero-primary-cta" href="#contact" className="btn btn-primary">
                <span>ناقش مشروعك معنا</span>
                <ArrowLeft size={18} className="btn-arrow" aria-hidden="true" />
              </a>
              <a id="hero-secondary-cta" href="#work" className="btn btn-secondary">
                استعرض أعمالنا
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <figure>
              <div className="hero-frame">
                <img
                  src={heroArchitecture}
                  alt="مجسم معماري داكن من الزجاج المدخن والتيتانيوم المصقول يرمز للدقة الهندسية"
                />
              </div>
              <figcaption className="hero-caption">
                <span>بنية هندسية مصممة للاستقرار والتوسع</span>
                <span className="mono">EST. 2018</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-strip" aria-label="أبرز المؤشرات">
          {METRICS.map((metric) => {
            const isArabicSuffix = /[\u0600-\u06FF]/.test(metric.suffix);
            return (
              <div key={metric.label} className="metric-item">
                <div className="metric-value">
                  {isArabicSuffix ? (
                    <>
                      <span className="mono" style={{ color: 'var(--text-primary)' }}>
                        {metric.value}
                      </span>
                      <span>{metric.suffix}</span>
                    </>
                  ) : (
                    <span className="mono" style={{ color: 'var(--text-primary)', display: 'inline-flex', alignItems: 'baseline' }}>
                      <span>{metric.value}</span>
                      <span style={{ color: 'var(--accent)' }}>{metric.suffix}</span>
                    </span>
                  )}
                </div>
                <div className="metric-label">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
