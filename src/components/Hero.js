import React, { useEffect, useState } from 'react';
import { STATS } from '../constants/data';
import './Hero.css';

export default function Hero({ scrollTo }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="hero">
      {/* BG layers */}
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />
      <div className="hero__bg-orb hero__bg-orb--3" />
      <div className="hero__bg-grid" />

      {/* Decorative plants */}
      <div className="hero__plant hero__plant--left">🌿</div>
      <div className="hero__plant hero__plant--right">🌾</div>

      <div className="hero__inner container">
        {/* Left Content */}
        <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            🌿 जगताप वस्ती,फलटण, सातारा · महाराष्ट्र
          </div>
          <h1 className="hero__title">
            बागायतदार<br />
            <span className="hero__title-accent">फार्म</span>
          </h1>

          <p className="hero__subtitle">
            श्रेयस जगताप यांच्या बागायतदार फार्मवर स्वागत आहे.<br />
            ताजी फळे, भाजीपाला आणि सेंद्रिय उत्पादने थेट शेतातून तुमच्यापर्यंत.
          </p>

          <div className="hero__actions">
            <button className="btn-primary hero__btn-main" onClick={() => scrollTo('products')}>
              🌾 आमची उत्पादने पहा
            </button>
            <button className="hero__btn-ghost" onClick={() => scrollTo('about')}>
              आमच्याबद्दल जाणून घ्या →
            </button>
          </div>

          {/* Stats */}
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

        {/* Right: Logo orb */}
        <div className={`hero__visual ${visible ? 'hero__visual--visible' : ''}`}>
          <div className="hero__ring hero__ring--outer" />
          <div className="hero__ring hero__ring--mid" />
          <div className="hero__orb floating">
            <div className="hero__orb-inner">
              <div className="hero__orb-emoji">🌾</div>
              <div className="hero__orb-name">बागायतदार<br />फार्म</div>
              <div className="hero__orb-sub">SHREYAS JAGTAP</div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__float-badge hero__float-badge--top">
            <span>🍇</span> द्राक्षे
          </div>
          <div className="hero__float-badge hero__float-badge--right">
            <span>🎋</span> ऊस
          </div>
          <div className="hero__float-badge hero__float-badge--bottom">
            <span>🌱</span> सेंद्रिय
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue">
        <span>खाली स्क्रोल करा</span>
        <div className="hero__scroll-line" />
      </div>

      {/* Bottom wave */}
      <div className="hero__wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--cream)" />
        </svg>
      </div>
    </section>
  );
}
