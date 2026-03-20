import React, { useEffect, useState } from 'react';
import { BRAND_ASSETS, NAV_ITEMS } from '../constants/data';
import './Navbar.css';

export default function Navbar({ activeSection, scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__brand" onClick={() => handleNav('home')}>
          <div className="navbar__logo-circle">
            <img src={BRAND_ASSETS.markLogo} alt="बागायतदार फार्म लोगो" className="navbar__logo-image" />
          </div>
          <div className="navbar__brand-text">
            <span className="navbar__name">बागायतदार फार्म</span>
            <span className="navbar__sub">FRESH AND NATURAL PRODUCT</span>
          </div>
        </div>

        <div className="navbar__links desktop-only">
          {NAV_ITEMS.map((n) => (
            <button
              key={n.id}
              className={`navbar__link ${activeSection === n.id ? 'navbar__link--active' : ''}`}
              onClick={() => handleNav(n.id)}
            >
              {n.label}
            </button>
          ))}
          <button className="btn-primary navbar__cta" onClick={() => handleNav('contact')}>
            📞 संपर्क करा
          </button>
        </div>

        <button className="navbar__hamburger mobile-only" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={`hamburger-icon ${menuOpen ? 'open' : ''}`}>{menuOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      <div className={`mobile-menu mobile-only ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {NAV_ITEMS.map((n) => (
          <button
            key={n.id}
            className={`mobile-menu__link ${activeSection === n.id ? 'mobile-menu__link--active' : ''}`}
            onClick={() => handleNav(n.id)}
          >
            {n.label}
          </button>
        ))}
        <button className="btn-primary mobile-menu__cta" onClick={() => handleNav('contact')}>
          📞 संपर्क करा
        </button>
      </div>
    </>
  );
}
