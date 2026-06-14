import { useParams } from "react-router-dom";
import "./css/Workers.css";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Workers() {
  const { job } = useParams();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const workers = [
    {
      name: "أحمد محمد",
      job: "كهربائي",
      address: "العجمي",
      rating: "4.9",
      whatsapp: "https://wa.me/201000000000",
      facebook: "https://facebook.com"
    },
    {
      name: "محمد علي",
      job: "كهربائي",
      address: "البيطاش",
      rating: "4.8",
      whatsapp: "https://wa.me/201000000000",
      facebook: "https://facebook.com"
    },
    {
      name: "محمود حسن",
      job: "سباك",
      address: "أبو يوسف",
      rating: "4.7",
      whatsapp: "https://wa.me/201000000000",
      facebook: "https://facebook.com"
    }
  ];

  const filteredWorkers = workers.filter(
    (worker) => worker.job === job
  );

  return (
    <div className="workers">

      <div
        className="workers-header"
        data-aos="fade-down"
      >
        <h1>{job}</h1>

        <p>
          أفضل الفنيين المتاحين حالياً
        </p>
      </div>

      {filteredWorkers.length === 0 ? (
        <div className="empty-workers">
          لا يوجد فنيون متاحون حالياً
        </div>
      ) : (
        <div className="workers-grid">

          {filteredWorkers.map(
            (worker, index) => (
              <div
                key={index}
                className="worker-card"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >

                <div className="worker-avatar">
                  {worker.name.charAt(0)}
                </div>

                <div className="worker-info">

                  <h2>{worker.name}</h2>

                  <span className="job-badge">
                    {worker.job}
                  </span>

                  <p className="address">
                    📍 {worker.address}
                  </p>

                  <p className="rating">
                    ⭐ {worker.rating}
                  </p>

                  <div className="buttons">

                    <a
                      href={worker.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="whatsapp-btn"
                    >
                      واتساب
                    </a>

                    <a
                      href={worker.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="facebook-btn"
                    >
                      فيسبوك
                    </a>

                  </div>

                </div>

              </div>
            )
          )}

        </div>
      )}

    </div>
  );
}