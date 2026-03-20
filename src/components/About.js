import React from 'react';
import { ABOUT_IMAGES } from '../constants/data';
import { AnimSection } from '../hooks/useInView';
import './About.css';

const FEATURES = [
  { icon: '💧', title: 'ठिबक सिंचन', desc: 'पाण्याची बचत करत जास्त उत्पादन मिळवण्यावर भर' },
  { icon: '🌱', title: 'सेंद्रिय खत', desc: 'रासायनिक अवलंबित्व कमी करून नैसर्गिक शेती पद्धत' },
  { icon: '🔬', title: 'आधुनिक तंत्रज्ञान', desc: 'नवीन साधने, बेड पद्धती आणि नियोजनबद्ध लागवड' },
  { icon: '🌿', title: 'अवशेष मुक्त शेती', desc: 'ताजेपणा, स्वच्छता आणि मातीची सुपीकता जपणारी शेती' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner container">
        <AnimSection className="about__image-wrap">
          <div className="about__img-main-wrap">
            <img src={ABOUT_IMAGES.main} alt="बागायतदार फार्म शेत" className="about__img-main" />
            <div className="about__img-overlay" />
          </div>
          <div className="about__img-secondary-wrap">
            <img src={ABOUT_IMAGES.secondary} alt="मिरचीची काढणी" className="about__img-secondary" />
          </div>
          <div className="about__badge about__badge--exp">
            <span className="about__badge-number">१०+</span>
            <span className="about__badge-text">वर्षांचा अनुभव</span>
          </div>
          <div className="about__badge about__badge--acres">
            <span className="about__badge-number">५+</span>
            <span className="about__badge-text">एकर शेती</span>
          </div>
        </AnimSection>

        <AnimSection className="about__text" delay={0.15}>
          <span className="section-label">आमच्याबद्दल</span>
          <h2 className="section-title">
            सातारा जिल्ह्यातील<br />
            <span className="about__title-accent">दर्जेदार शेती</span>
          </h2>
          <div className="divider" />

          <p className="about__para">
            बागायतदार फार्म हे फलटण तालुक्यातील जगताप वस्ती येथे वसलेले शेत आहे. श्रेयस जगताप यांच्या
            नेतृत्वाखाली येथे भाजीपाला, मिरची, पोल्ट्री आणि शेळीपालन यांचा समतोल विकास केला जातो.
          </p>
          <p className="about__para">
            आम्ही आधुनिक तंत्रज्ञान आणि पारंपरिक शेती अनुभव यांचा मेळ घालतो. ठिबक सिंचन, नियोजनबद्ध बेड,
            रोपवाटिका आणि स्वच्छ उत्पादन प्रक्रिया यामुळे ग्राहकांना थेट शेतातून ताजे उत्पादन मिळते.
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
            "शेती हा आमचा व्यवसाय नाही तर विश्वास आहे. जमिनीशी नातं ठेवून, ताजं आणि प्रामाणिक उत्पादन
            ग्राहकांपर्यंत पोहोचवणं हेच आमचं ध्येय आहे."
            <cite>- श्रेयस जगताप</cite>
          </blockquote>
        </AnimSection>
      </div>
    </section>
  );
}
