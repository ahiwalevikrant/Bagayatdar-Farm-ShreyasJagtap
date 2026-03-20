import React, { useEffect, useState } from 'react';
import { HERO_VISUAL, STATS } from '../constants/data';
import './Hero.css';

export default function Hero({ scrollTo }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />
      <div className="hero__bg-orb hero__bg-orb--3" />
      <div className="hero__bg-grid" />

      <div className="hero__plant hero__plant--left">🌿</div>
      <div className="hero__plant hero__plant--right">🌾</div>

      <div className="hero__inner container">
        <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
          <div className="hero__badge-row">
            <div className="hero__badge">
              <span className="hero__badge-dot" />
              जगताप वस्ती, फलटण, सातारा
            </div>
          </div>

          <h1 className="hero__title">
            बागायतदार
            <br />
            <span className="hero__title-accent">फार्म</span>
          </h1>

          <p className="hero__subtitle">
            श्रेयस जगताप यांच्या फार्मवर ताजी मिरची, भाजीपाला, कोंबडी, अंडी आणि शेळीपालन यांचा समतोल
            संगम आहे. थेट शेतातून, प्रामाणिक आणि ताजे उत्पादन तुमच्यापर्यंत.
          </p>

          <div className="hero__actions">
            <button className="btn-primary hero__btn-main" onClick={() => scrollTo('products')}>
              🌾 आमची उत्पादने पहा
            </button>
            <button className="hero__btn-ghost" onClick={() => scrollTo('about')}>
              आमच्याबद्दल जाणून घ्या →
            </button>
          </div>

          <div className="hero__stats">
            {STATS.map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-icon">{s.icon}</span>
                <span className="hero__stat-number">{s.number}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`hero__visual ${visible ? 'hero__visual--visible' : ''}`}>
          <div className="hero__ring hero__ring--outer" />
          <div className="hero__ring hero__ring--mid" />
          <div className="hero__orb floating">
            <img src={HERO_VISUAL.image} alt={HERO_VISUAL.alt} className="hero__orb-image" />
            <div className="hero__orb-overlay" />
            {/* <div className="hero__orb-badge">
              <div className="hero__orb-name">बागायतदार फार्म</div>
              <div className="hero__orb-sub">शेतमाल · विश्वासू शेती</div>
            </div> */}
          </div>

          <div className="hero__float-badge hero__float-badge--top">
            <span>🌶️</span> मिरची
          </div>
          <div className="hero__float-badge hero__float-badge--right">
            <span>🐓</span> कोंबडी
          </div>
          <div className="hero__float-badge hero__float-badge--bottom">
            <span>🥚</span> अंडी
          </div>
        </div>
      </div>

      <div className="hero__scroll-cue">
        <span>खाली स्क्रोल करा</span>
        <div className="hero__scroll-line" />
      </div>

      <div className="hero__wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--cream)" />
        </svg>
      </div>
    </section>
  );
}
