import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants/data';
import { AnimSection } from '../hooks/useInView';
import './ContactSection.css';

const INIT = { name: '', phone: '', email: '', message: '', subject: 'सामान्य चौकशी' };

const SUBJECTS = [
  'सामान्य चौकशी',
  'उत्पादन खरेदी',
  'बल्क ऑर्डर',
  'शेत भेट',
  'इतर',
];

export default function ContactSection() {
  const [form, setForm] = useState(INIT);
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'नाव आवश्यक आहे';
    if (!form.phone.trim()) e.phone = 'फोन नंबर आवश्यक आहे';
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'वैध भारतीय मोबाइल नंबर द्या';
    if (!form.message.trim()) e.message = 'संदेश आवश्यक आहे';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('sending');

    // Simulate submission (replace with real API / EmailJS / FormSubmit)
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
    setForm(INIT);
    setTimeout(() => setStatus(null), 5000);
  };

  const INFO_CARDS = [
    { icon: '📍', label: 'पत्ता', value: CONTACT_INFO.address },
    { icon: '📞', label: 'दूरध्वनी', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
    { icon: '💬', label: 'व्हॉट्सअ‍ॅप', value: 'WhatsApp वर संपर्क', href: `https://wa.me/${CONTACT_INFO.whatsapp}` },
    { icon: '✉️', label: 'ईमेल', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { icon: '🕐', label: 'वेळ', value: CONTACT_INFO.hours },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <AnimSection className="contact__header">
          <span className="section-label">संपर्क करा</span>
          <h2 className="section-title">
            आमच्याशी <span className="contact__title-accent">बोला</span>
          </h2>
          <div className="divider" />
          <p className="contact__subtitle">
            प्रश्न, ऑर्डर किंवा शेत भेटीसाठी आम्हाला संपर्क करा
          </p>
        </AnimSection>

        <div className="contact__layout">
          {/* Left: Info + Map */}
          <AnimSection className="contact__left">
            <div className="contact__info-cards">
              {INFO_CARDS.map((c) => (
                <div key={c.label} className="contact__info-card">
                  <div className="contact__info-icon">{c.icon}</div>
                  <div className="contact__info-body">
                    <div className="contact__info-label">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="contact__info-value contact__info-link" target="_blank" rel="noopener noreferrer">
                        {c.value}
                      </a>
                    ) : (
                      <div className="contact__info-value">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="contact__map-wrap">
              <iframe
                src={CONTACT_INFO.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bagayatdar Farm Location"
              />
              <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="contact__map-btn">
                🗺️ Google Maps वर उघडा
              </a>
            </div>
          </AnimSection>

          {/* Right: Form */}
          <AnimSection className="contact__right" delay={0.15}>
            <div className="contact__form-card">
              <h3 className="contact__form-title">संदेश पाठवा</h3>
              <p className="contact__form-sub">आम्ही लवकरात लवकर उत्तर देऊ</p>

              {status === 'success' && (
                <div className="contact__success">
                  ✅ तुमचा संदेश यशस्वीरित्या पाठवला! आम्ही लवकरच संपर्क करू.
                </div>
              )}

              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__label">पूर्ण नाव *</label>
                    <input
                      className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="तुमचे नाव"
                      autoComplete="name"
                    />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>

                  <div className="contact__field">
                    <label className="contact__label">मोबाइल नंबर *</label>
                    <input
                      className={`contact__input ${errors.phone ? 'contact__input--error' : ''}`}
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      autoComplete="tel"
                      maxLength={10}
                    />
                    {errors.phone && <span className="contact__error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="contact__field">
                  <label className="contact__label">ईमेल (ऐच्छिक)</label>
                  <input
                    className="contact__input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@gmail.com"
                    autoComplete="email"
                  />
                </div>

                <div className="contact__field">
                  <label className="contact__label">विषय</label>
                  <select className="contact__input contact__select" name="subject" value={form.subject} onChange={handleChange}>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="contact__field">
                  <label className="contact__label">संदेश *</label>
                  <textarea
                    className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="तुमचा संदेश येथे लिहा..."
                    rows={5}
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className={`btn-primary contact__submit ${status === 'sending' ? 'contact__submit--loading' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <><span className="contact__spinner" /> संदेश पाठवत आहे...</>
                  ) : (
                    <>📤 संदेश पाठवा</>
                  )}
                </button>
              </form>
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  );
}
