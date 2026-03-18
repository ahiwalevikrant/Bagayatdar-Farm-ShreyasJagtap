import React, { useState } from 'react';
import { PRODUCTS } from '../constants/data';
import { AnimSection } from '../hooks/useInView';
import './Products.css';

export default function Products() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="products" className="products">
      <div className="container">
        <AnimSection className="products__header">
          <span className="section-label">आमची उत्पादने</span>
          <h2 className="section-title">
            ताजे, सेंद्रिय <span className="products__title-accent">शेतमाल</span>
          </h2>
          <div className="divider centered" />
          <p className="products__subtitle">
            थेट शेतातून तुमच्यापर्यंत — रसायनमुक्त, पौष्टिक आणि ताजे उत्पादन
          </p>
        </AnimSection>

        <div className="products__grid">
          {PRODUCTS.map((p, i) => (
            <AnimSection key={p.name} delay={i * 0.07}>
              <div
                className={`product-card ${hovered === i ? 'product-card--hovered' : ''}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="product-card__icon-wrap">
                  <span className="product-card__icon">{p.icon}</span>
                </div>

                <div
                  className="product-card__badge"
                  style={{ background: p.badgeColor }}
                >
                  {p.badge}
                </div>

                <h3 className="product-card__name">{p.name}</h3>
                <p className="product-card__name-en">{p.nameEn}</p>
                <p className="product-card__desc">{p.desc}</p>

                <div className="product-card__season">
                  <span className="product-card__season-icon">📅</span>
                  <span>{p.season}</span>
                </div>

                <div className="product-card__available">
                  <span className="product-card__dot" />
                  उपलब्ध आहे
                </div>
              </div>
            </AnimSection>
          ))}
        </div>

        {/* CTA Banner */}
        <AnimSection>
          <div className="products__cta-banner">
            <div>
              <p className="products__cta-title">🌾 बल्क ऑर्डर साठी संपर्क करा</p>
              <p className="products__cta-sub">हॉटेल, रेस्टॉरंट, दुकानदार — विशेष सवलत उपलब्ध</p>
            </div>
            <a href="tel:+919876543210">
              <button className="btn-primary">📞 आत्ताच कॉल करा</button>
            </a>
          </div>
        </AnimSection>
      </div>
    </section>
  );
}
