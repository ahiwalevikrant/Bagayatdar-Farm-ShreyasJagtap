import React, { useState } from 'react';
import { CONTACT_INFO, PRODUCTS } from '../constants/data';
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
            ताजे, निवडक <span className="products__title-accent">शेतमाल</span>
          </h2>
          <div className="divider centered" />
          <p className="products__subtitle">
            थेट शेतातून तुमच्यापर्यंत - ताजी भाजीपाला उत्पादने, मिरची, पोल्ट्री, अंडी आणि शेळीपालन
            यांचा विश्वासार्ह पुरवठा.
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
                {p.image ? (
                  <div className="product-card__image-wrap">
                    <img src={p.image} alt={p.name} className="product-card__image" loading="lazy" />
                  </div>
                ) : null}

                <div className="product-card__icon-wrap">
                  <span className="product-card__icon">{p.icon}</span>
                </div>

                <div className="product-card__badge" style={{ background: p.badgeColor }}>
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

        <AnimSection>
          <div className="products__cta-banner">
            <div>
              <p className="products__cta-title">🌾 बल्क ऑर्डरसाठी संपर्क करा</p>
              <p className="products__cta-sub">
                हॉटेल, रेस्टॉरंट, दुकानदार आणि थेट ग्राहकांसाठी विशेष पुरवठा उपलब्ध
              </p>
            </div>
            <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}>
              <button className="btn-primary">📞 आत्ताच कॉल करा</button>
            </a>
          </div>
        </AnimSection>
      </div>
    </section>
  );
}
