import { useState, useEffect } from "react";
import "../../style/screen/Goal/Goal.css";

const missionVisionData  = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e8352a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: "OUR MISSION",
    text: "To provide high-quality products and services at affordable prices, and to create real opportunities for people to become financially independent and self-reliant.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e8352a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "OUR VISION",
    text: "To become a globally recognized platform that not only delivers premium quality products, but also empowers individuals through robust business support, training, and continuous development.",
  },
];

const whyChooseData = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    title: "TRUSTED COMPANY",
    text: "Built on a foundation of reliability, transparency, and unwavering ethical standards.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: "HIGH-QUALITY PRODUCTS",
    text: "Certified materials and strict quality checks to ensure you get nothing but the best.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "TIMELY DELIVERY",
    text: "A robust distribution and supply network ensuring your orders reach you fast.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    title: "EXCELLENT SUPPORT",
    text: "Dedicated customer service to assist you at every step of your journey with us.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "GROWTH OPPORTUNITIES",
    text: "Empowering individuals to become self-reliant through our business support models.",
  },
];

export default function Goal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mv-page">

     
      <section className="mv-dark-section">
        <div className="mv-watermark">SSI-SUCCESS</div>
        <div className="mv-cards-row">
          {missionVisionData.map((item, i) => (
            <div
              key={i}
              className={`mv-card ${visible ? "mv-card--visible" : ""}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="mv-card-icon">{item.icon}</div>
              <h3 className="mv-card-title">{item.title}</h3>
              <p className="mv-card-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

     
      <section className="wcu-section">
        <div className="wcu-header">
          <h2 className="wcu-title">Why Choose Us?</h2>
          <div className="wcu-divider" />
          <p className="wcu-subtitle">
            We don't just promise excellence; we weave it into everything we do.
            Here is what makes our brand stand apart from the rest.
          </p>
        </div>

        <div className="wcu-grid">
          {whyChooseData.map((item, i) => (
            <div
              key={i}
              className={`wcu-card ${visible ? "wcu-card--visible" : ""}`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="wcu-icon-circle">{item.icon}</div>
              <h4 className="wcu-card-title">{item.title}</h4>
              <p className="wcu-card-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
