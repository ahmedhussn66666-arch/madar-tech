import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/content';

export default function Faq() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="faq-layout">
          <div className="reveal">
            <div className="section-eyebrow">الأسئلة الشائعة</div>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              إجابات سريعة قبل بدء التعاون
            </h2>
            <p className="section-lead">
              كل ما تحتاج معرفته حول آلية العمل، مدد التنفيذ، وملكية الأنظمة
              والدعم بعد الإطلاق.
            </p>
          </div>

          <div className="faq-list reveal">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    id={`trigger-${faq.id}`}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${faq.id}`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <Plus size={19} className="faq-icon" aria-hidden="true" />
                  </button>
                  <div
                    id={`panel-${faq.id}`}
                    className="faq-panel"
                    role="region"
                    aria-labelledby={`trigger-${faq.id}`}
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-answer">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
