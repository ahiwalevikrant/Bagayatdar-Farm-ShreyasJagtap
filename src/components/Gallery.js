import React, { useCallback, useEffect, useState } from 'react';
import { GALLERY_IMAGES } from '../constants/data';
import { AnimSection } from '../hooks/useInView';
import './Gallery.css';

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);

  const prev = useCallback(() => {
    setLightbox((i) => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  }, []);

  const next = useCallback(() => {
    setLightbox((i) => (i + 1) % GALLERY_IMAGES.length);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, prev, next]);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <AnimSection className="gallery__header">
          <span className="section-label">फोटो गॅलरी</span>
          <h2 className="section-title">
            आमच्या <span className="gallery__title-accent">फार्मचे</span> क्षण
          </h2>
          <div className="divider centered" />
          {/* <p className="gallery__subtitle">नवीन अपलोड केलेले फोटो आता संपूर्ण गॅलरीमध्ये जोडले आहेत</p> */}
        </AnimSection>

        <div className="gallery__grid">
          {GALLERY_IMAGES.map((img, i) => (
            <AnimSection key={`${img.caption}-${i}`} delay={i * 0.05}>
              <div className="gallery__item" onClick={() => openLightbox(i)}>
                <img src={img.thumb} alt={img.caption} className="gallery__img" loading="lazy" />
                <div className="gallery__item-overlay">
                  <div className="gallery__item-info">
                    <span className="gallery__item-category">{img.category}</span>
                    <p className="gallery__item-caption">{img.caption}</p>
                  </div>
                  <div className="gallery__zoom-icon">🔍</div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Close">
            ✕
          </button>

          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            ‹
          </button>

          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY_IMAGES[lightbox].src} alt={GALLERY_IMAGES[lightbox].caption} className="lightbox__img" />
            <div className="lightbox__caption">
              <span className="lightbox__category">{GALLERY_IMAGES[lightbox].category}</span>
              <p>{GALLERY_IMAGES[lightbox].caption}</p>
              <span className="lightbox__counter">
                {lightbox + 1} / {GALLERY_IMAGES.length}
              </span>
            </div>
          </div>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
