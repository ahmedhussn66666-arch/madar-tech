import { useEffect, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/content';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-eyebrow">أعمال مختارة</div>
            <h2 className="section-title">
              مشاريع أحدثت فرقاً حقيقياً في أداء عملائنا
            </h2>
          </div>
          <p className="section-lead">
            نماذج من الأنظمة والمنصات التي صممناها وأطلقناها لشركات مالية
            ولوجستية وتقنية في المنطقة.
          </p>
        </div>

        <div
          className="filter-bar reveal"
          role="tablist"
          aria-label="تصفية الأعمال حسب النوع"
        >
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              id={`filter-${category.id}`}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`filter-btn ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              id={`open-${project.id}`}
              type="button"
              className="project-card reveal is-visible"
              onClick={() => setSelectedProject(project)}
              aria-label={`عرض تفاصيل مشروع ${project.title}`}
            >
              <div className="project-media">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.categoryLabel}</span>
                  <span className="mono">{project.year}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-footer">
                  <span>قراءة دراسة الحالة</span>
                  <ArrowLeft
                    size={16}
                    className="project-footer-icon"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel">
            <button
              id="modal-close-btn"
              type="button"
              className="modal-close"
              aria-label="إغلاق تفاصيل المشروع"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>

            <div className="modal-media">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>

            <div className="modal-content">
              <div className="project-meta" style={{ marginBottom: '0.75rem' }}>
                <span className="project-category">
                  {selectedProject.categoryLabel} — {selectedProject.client}
                </span>
                <span className="mono">{selectedProject.year}</span>
              </div>

              <h3 id="modal-project-title" className="section-title" style={{ fontSize: '1.75rem' }}>
                {selectedProject.title}
              </h3>

              <div className="modal-stats">
                {selectedProject.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="modal-stat-value mono">{stat.value}</div>
                    <div className="modal-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--accent)', marginBottom: '0.35rem' }}>
                    التحدي
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8 }}>
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--accent)', marginBottom: '0.35rem' }}>
                    الحل الهندسي
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8 }}>
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="modal-stack" aria-label="التقنيات المستخدمة">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
