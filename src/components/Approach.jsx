import { APPROACH_STEPS } from '../data/content';

export default function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container">
        <div className="approach-layout">
          <div className="approach-summary reveal">
            <div className="section-eyebrow">منهجية العمل</div>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              تنفيذ منضبط وشفافية كاملة في كل مرحلة
            </h2>
            <p className="section-lead">
              نعمل كامتداد حقيقي لفريقك؛ بدون وسطاء غير ضروريين وبدون تسليمات
              غامضة. في نهاية كل أسبوعين ترى تقدماً عملياً قابلاً للاختبار
              والمراجعة.
            </p>
          </div>

          <div className="approach-steps">
            {APPROACH_STEPS.map((step) => (
              <div key={step.num} className="step-card reveal">
                <div className="step-head">
                  <span className="step-num">{step.num}</span>
                  <span className="step-duration">{step.duration}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
