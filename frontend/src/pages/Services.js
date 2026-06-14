import { Link } from "react-router-dom";
import "./css/Services.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    name: "كهربائي",
    icon: "⚡",
    desc: "أفضل فنيي الكهرباء والصيانة"
  },
  {
    name: "سباك",
    icon: "🔧",
    desc: "حل مشاكل المياه والتسريبات"
  },
  {
    name: "نجار",
    icon: "🪚",
    desc: "أعمال النجارة والأثاث"
  },
  {
    name: "تكييف",
    icon: "❄️",
    desc: "تركيب وصيانة التكييفات"
  }
];

export default function Services() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true
    });
  }, []);

  return (
    <div className="services">

      <div className="services-header">
        <h1>الخدمات المتاحة</h1>

        <p>
          اختر المهنة المناسبة للوصول إلى أفضل الفنيين
        </p>
      </div>

      <div className="services-grid">

        {services.map((service, index) => (
          <Link
            key={service.name}
            to={`/workers/${service.name}`}
            className="service-card"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <div className="service-icon">
              {service.icon}
            </div>

            <h2>{service.name}</h2>

            <p>{service.desc}</p>

            <span className="service-btn">
              عرض الفنيين →
            </span>
          </Link>
        ))}

      </div>

    </div>
  );
}