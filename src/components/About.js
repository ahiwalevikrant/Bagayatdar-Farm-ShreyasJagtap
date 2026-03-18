import React from 'react';
import { AnimSection } from '../hooks/useInView';
import './About.css';

const FEATURES = [
  { icon: '💧', title: 'ठिबक सिंचन', desc: 'पाण्याची बचत करत अधिक उत्पादन' },
  { icon: '🌱', title: 'जैविक खते', desc: 'रासायनिक खतांशिवाय नैसर्गिक पद्धत' },
  { icon: '🔬', title: 'आधुनिक तंत्रज्ञान', desc: 'नवीन वाण व तंत्रज्ञानाचा वापर' },
  { icon: '🌿', title: 'सेंद्रिय शेती', desc: '100% नैसर्गिक, रसायनमुक्त उत्पादन' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner container">

        {/* Image side */}
        <AnimSection className="about__image-wrap">
          <div className="about__img-main-wrap">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=85"
              alt="बागायतदार फार्म शेत"
              className="about__img-main"
            />
            <div className="about__img-overlay" />
          </div>
          <div className="about__img-secondary-wrap">
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80"
              alt="शेती"
              className="about__img-secondary"
            />
          </div>
          <div className="about__badge about__badge--exp">
            <span className="about__badge-number">१०+</span>
            <span className="about__badge-text">वर्षांचा अनुभव</span>
          </div>
          <div className="about__badge about__badge--acres">
            <span className="about__badge-number">१०+</span>
            <span className="about__badge-text">एकर शेती</span>
          </div>
        </AnimSection>

        {/* Text side */}
        <AnimSection className="about__text" delay={0.15}>
          <span className="section-label">आमच्याबद्दल</span>
          <h2 className="section-title">
            सातारा जिल्ह्यातील<br />
            <span className="about__title-accent">दर्जेदार शेती</span>
          </h2>
          <div className="divider" />

          <p className="about__para">
            बागायतदार फार्म हे सातारा जिल्ह्यातील फलटण तालुक्यात जगताप वस्ती येथे वसलेले एक अग्रणी शेत आहे.
            श्रेयस जगताप यांच्या नेतृत्वाखाली हे शेत गेल्या अनेक वर्षांपासून उच्च दर्जाचे फळे,
            भाजीपाला आणि धान्य पिकवत आहे.
          </p>
          <p className="about__para">
            आम्ही आधुनिक तंत्रज्ञान आणि पारंपरिक शेती पद्धतींचा समन्वय साधून सेंद्रिय शेतीला
            प्रोत्साहन देतो. ठिबक सिंचन, जैविक खते आणि एकात्मिक कीड व्यवस्थापन आमच्या शेतीचे
            वैशिष्ट्य आहे.
          </p>

          <div className="about__features">
            {FEATURES.map((f) => (
              <div className="about__feature" key={f.title}>
                <div className="about__feature-icon">{f.icon}</div>
                <div>
                  <div className="about__feature-title">{f.title}</div>
                  <div className="about__feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="about__quote">
            "शेती हा आमचा धर्म आहे — निसर्गाशी समरस होऊन, प्रत्येक शेतकऱ्यांच्या घरात
            समृद्धी आणण्याचे आमचे ध्येय आहे."
            <cite>— श्रेयस जगताप</cite>
          </blockquote>
        </AnimSection>
      </div>
    </section>
  );
}
