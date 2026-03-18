import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants/data';
import { AnimSection } from '../hooks/useInView';
import './Testimonials.css';

function StarRating({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="star">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="testimonials">
      <div className="testimonials__bg-pattern" />
      <div className="container">
        <AnimSection className="testimonials__header">
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            ग्राहकांचे अभिप्राय
          </span>
          <h2 className="section-title" style={{ color: 'white' }}>
            आमचे <span className="testimonials__accent">समाधानी ग्राहक</span>
          </h2>
          <div className="divider centered" style={{ background: 'var(--gold-light)' }} />
        </AnimSection>

        {/* Big testimonial spotlight */}
        <div className="testimonials__spotlight">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`testimonials__item ${i === active ? 'testimonials__item--active' : ''}`}
            >
              <div className="testimonials__quote-mark">"</div>
              <p className="testimonials__text">{t.text}</p>
              <StarRating count={t.rating} />
              <div className="testimonials__author">
                <div className="testimonials__avatar">{t.avatar}</div>
                <div>
                  <div className="testimonials__name">{t.name}</div>
                  <div className="testimonials__village">📍 {t.village}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="testimonials__dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* All cards row */}
        <div className="testimonials__cards">
          {TESTIMONIALS.map((t, i) => (
            <AnimSection key={i} delay={i * 0.08}>
              <div
                className={`testimonials__card ${i === active ? 'testimonials__card--active' : ''}`}
                onClick={() => setActive(i)}
              >
                <StarRating count={t.rating} />
                <p className="testimonials__card-text">"{t.text.slice(0, 80)}…"</p>
                <div className="testimonials__card-author">
                  <span className="testimonials__card-avatar">{t.avatar}</span>
                  <div>
                    <div className="testimonials__card-name">{t.name}</div>
                    <div className="testimonials__card-village">{t.village}</div>
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}
