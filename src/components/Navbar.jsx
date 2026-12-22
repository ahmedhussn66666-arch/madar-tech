import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#services', label: 'الخدمات' },
  { href: '#work', label: 'أعمالنا' },
  { href: '#approach', label: 'منهجية العمل' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function BrandMark() {
  return (
    <a href="#top" className="brand-mark" aria-label="مدار — العودة للرئيسية">
      <svg
        className="brand-icon"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="11" stroke="#d4a862" strokeWidth="1.5" />
        <ellipse
          cx="18"
          cy="18"
          rx="14.5"
          ry="5.8"
          transform="rotate(-32 18 18)"
          stroke="#f4f2ec"
          strokeWidth="1.4"
        />
        <circle cx="18" cy="18" r="2.2" fill="#d4a862" />
      </svg>
      <span>مدار</span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <BrandMark />

          <nav className="nav-links" aria-label="التنقل الرئيسي">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a id="nav-cta" href="#contact" className="btn btn-primary btn-sm">
              ابدأ مشروعك
            </a>
            <button
              id="mobile-menu-toggle"
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <nav
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="قائمة الجوال"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-primary"
          onClick={() => setMenuOpen(false)}
        >
          ابدأ مشروعك
        </a>
      </nav>
    </>
  );
}
