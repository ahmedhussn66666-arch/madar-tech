import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  service: 'منصة ويب أو نظام مؤسسي',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'يرجى إدخال الاسم الكامل.';
    if (!form.email.trim()) {
      nextErrors.email = 'يرجى إدخال البريد الإلكتروني.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'صيغة البريد الإلكتروني غير صحيحة.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'يرجى كتابة نبذة مختصرة عن مشروعك (10 أحرف على الأقل).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-layout">
          <div className="reveal">
            <div className="section-eyebrow">تواصل معنا</div>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              هل لديك مشروع قيد التخطيط؟
            </h2>
            <p className="section-lead">
              شاركنا فكرتك أو التحدي التقني الذي تواجهه، وسيتواصل معك أحد
              مستشارينا الهندسيين خلال يوم عمل واحد بخطة مبدئية واضحة.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-label">البريد الإلكتروني</span>
                <a
                  href="mailto:hello@madar.tech"
                  className="contact-info-value mono"
                >
                  hello@madar.tech
                </a>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-label">الهاتف</span>
                <a
                  href="tel:+966114002890"
                  className="contact-info-value mono"
                >
                  +966 11 400 2890
                </a>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-label">أوقات العمل</span>
                <span className="contact-info-value">الأحد – الخميس، 9ص – 6م</span>
              </div>
            </div>
          </div>

          <div className="contact-form-card reveal">
            {submitted ? (
              <div className="form-success" role="status" aria-live="polite">
                <div className="form-success-icon">
                  <Check size={24} />
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 600 }}>
                  تم استلام رسالتك بنجاح
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '38ch' }}>
                  شكراً لك يا {form.name}. سيقوم فريقنا بمراجعة تفاصيل مشروعك
                  والرد عليك عبر البريد الإلكتروني{' '}
                  <span className="mono">{form.email}</span> خلال 24 ساعة عمل.
                </p>
                <button
                  id="contact-reset-btn"
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '0.5rem' }}
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                >
                  إرسال رسالة جديدة
                </button>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      الاسم الكامل *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="مثال: أحمد العلي"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <span className="form-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      البريد الإلكتروني *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      style={{ textAlign: 'right' }}
                      className="form-control"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span className="form-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-company" className="form-label">
                      الشركة / الجهة
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      className="form-control"
                      placeholder="اختياري"
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-service" className="form-label">
                      نوع المشروع
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      className="form-control"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option>منصة ويب أو نظام مؤسسي</option>
                      <option>تطبيق جوال (iOS / Android)</option>
                      <option>بنية سحابية وأمن سيبراني</option>
                      <option>حلول ذكاء اصطناعي وأتمتة</option>
                      <option>استشارة تقنية عامة</option>
                    </select>
                  </div>

                  <div className="form-field is-full">
                    <label htmlFor="contact-message" className="form-label">
                      نبذة عن المشروع *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-control"
                      placeholder="اذكر أهداف المشروع، الجدول الزمني المتوقع، وأي متطلبات مهمة..."
                      value={form.message}
                      onChange={handleChange}
                    />
                    {errors.message && (
                      <span className="form-error">{errors.message}</span>
                    )}
                  </div>
                </div>

                <div className="form-submit-row">
                  <span className="form-note">نلتزم بسرية جميع تفاصيل مشروعك</span>
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="btn btn-primary"
                  >
                    <span>إرسال الطلب</span>
                    <ArrowLeft size={17} className="btn-arrow" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
