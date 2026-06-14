import "./css/Home.css";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          🔧 خدمة <span>بلس</span>
        </div>

        <div className="nav-links">
          <a href="/">الرئيسية</a>
          <a href="/services">الخدمات</a>
          <a href="#tips">النصائح</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">

        <div
          className="hero-content"
          data-aos="fade-right"
        >
          <h1>
            ابحث عن أفضل فني
            <br />
            في منطقتك خلال دقائق
          </h1>

          <p>
            سباكين - كهربائيين - نجارين - تكييف
            في مكان واحد.
          </p>

          <Link
            to="/services"
            className="hero-btn"
          >
            تصفح الخدمات
          </Link>
        </div>

        <div
          className="hero-image"
          data-aos="fade-left"
        >
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd"
            alt="worker"
          />
        </div>

      </section>

      {/* Stats */}
      <section className="stats">

        <div
          className="stat-box"
          data-aos="zoom-in"
        >
          <h2>+50</h2>
          <p>فني</p>
        </div>

        <div
          className="stat-box"
          data-aos="zoom-in"
        >
          <h2>+200</h2>
          <p>عميل</p>
        </div>

        <div
          className="stat-box"
          data-aos="zoom-in"
        >
          <h2>+4</h2>
          <p>مهن</p>
        </div>

      </section>

      {/* Services */}
      <section className="services-preview">

        <h2 data-aos="fade-up">
          الخدمات الأكثر طلبًا
        </h2>

        <div className="services-grid">

          <div
            className="service-card"
            data-aos="flip-left"
          >
            ⚡
            <h3>كهربائي</h3>
          </div>

          <div
            className="service-card"
            data-aos="flip-left"
          >
            🔧
            <h3>سباك</h3>
          </div>

          <div
            className="service-card"
            data-aos="flip-left"
          >
            🪚
            <h3>نجار</h3>
          </div>

          <div
            className="service-card"
            data-aos="flip-left"
          >
            ❄️
            <h3>تكييف</h3>
          </div>

        </div>

      </section>

      {/* Tips */}
      <section
        className="tips"
        id="tips"
      >
        <h2 data-aos="fade-up">
          نصائح مهمة
        </h2>

        <div className="tips-grid">

          <div
            className="tip-card"
            data-aos="fade-up"
          >
            <h3>
              ⚡ فحص الكهرباء
            </h3>

            <p>
              افحص الأسلاك والتوصيلات بشكل
              دوري لتجنب الأعطال.
            </p>
          </div>

          <div
            className="tip-card"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h3>
              🔧 تسرب المياه
            </h3>

            <p>
              لا تؤجل إصلاح التسربات
              للحفاظ على منزلك.
            </p>
          </div>

          <div
            className="tip-card"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <h3>
              ❄️ تنظيف التكييف
            </h3>

            <p>
              تنظيف الفلاتر يساعد على
              تحسين التبريد.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section
        className="cta"
        data-aos="zoom-in"
      >
        <h2>
          هل تحتاج إلى فني الآن؟
        </h2>

        <Link
          to="/services"
          className="cta-btn"
        >
          عرض الخدمات
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>خدمة بلس</h3>

        <p>
          جميع الحقوق محفوظة © 2026
        </p>
      </footer>

    </div>
  );
}