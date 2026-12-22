import { BrandMark } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandMark />
            <p className="footer-about">
              شركة هندسة برمجيات وحلول رقمية تبني منصات وأنظمة عالية الاعتمادية
              للمؤسسات الطموحة في العالم العربي.
            </p>
          </div>

          <div>
            <h3 className="footer-col-title">روابط سريعة</h3>
            <ul className="footer-links">
              <li><a href="#services">الخدمات</a></li>
              <li><a href="#work">أعمالنا</a></li>
              <li><a href="#approach">منهجية العمل</a></li>
              <li><a href="#faq">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">التخصصات</h3>
            <ul className="footer-links">
              <li><a href="#services">منصات الويب و SaaS</a></li>
              <li><a href="#services">تطبيقات الجوال</a></li>
              <li><a href="#services">البنية السحابية</a></li>
              <li><a href="#services">الذكاء الاصطناعي</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">تواصل</h3>
            <ul className="footer-links">
              <li><a href="mailto:hello@madar.tech" className="mono">hello@madar.tech</a></li>
              <li><a href="#contact">طلب استشارة تقنية</a></li>
              <li><a href="#clients">شركاء النجاح</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} مدار للحلول الرقمية. جميع الحقوق محفوظة.</span>
          <span className="mono">MADAR TECH</span>
        </div>
      </div>
    </footer>
  );
}
