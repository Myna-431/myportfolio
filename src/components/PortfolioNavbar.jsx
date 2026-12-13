import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { IconClose, IconMenu } from './Icons';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function PortfolioNavbar() {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
    >
      <nav
        aria-label="Primary navigation"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 20px',
          borderRadius: 16,
          background: scrolled
            ? 'rgba(8, 10, 16, 0.86)'
            : 'rgba(8, 10, 16, 0.48)',
          border: scrolled
            ? '1px solid rgba(45, 212, 191, 0.22)'
            : '1px solid rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: scrolled
            ? '0 16px 40px -12px rgba(2, 6, 23, 0.85)'
            : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.05rem',
            letterSpacing: '0.02em',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2dd4bf, #fbbf24)',
              boxShadow: '0 0 14px rgba(45, 212, 191, 0.85)',
            }}
          />
          <span>{portfolioData.profile.brandName}</span>
        </a>

        {/* Desktop Links */}
        <div className="nav-desktop-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="nav-mobile-drawer glass-card">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`nav-mobile-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          padding: 18px 20px;
          transition: padding 0.3s ease;
        }
        .site-header.is-scrolled {
          padding: 12px 20px;
        }
        .nav-desktop-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-pill {
          padding: 7px 14px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .nav-pill:hover {
          color: var(--text-primary);
          background: rgba(45, 212, 191, 0.08);
        }
        .nav-pill.is-active {
          color: #ffffff;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(245, 158, 11, 0.2));
          box-shadow: inset 0 0 0 1px rgba(45, 212, 191, 0.42);
        }
        .nav-mobile-toggle {
          display: none;
          background: transparent;
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: var(--text-primary);
          border-radius: 10px;
          padding: 6px;
          cursor: pointer;
        }
        .nav-mobile-drawer {
          max-width: 1200px;
          margin: 10px auto 0;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: calc(100vh - 90px);
          overflow-y: auto;
        }
        .nav-mobile-link {
          padding: 12px 14px;
          min-height: 44px;
          display: flex;
          align-items: center;
          border-radius: 10px;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .nav-mobile-link.is-active {
          color: #ffffff;
          background: rgba(45, 212, 191, 0.16);
        }
        @media (max-width: 860px) {
          .nav-desktop-links {
            display: none;
          }
          .nav-mobile-toggle {
            display: inline-flex;
            min-width: 40px;
            min-height: 40px;
            align-items: center;
            justify-content: center;
          }
        }
        @media (max-width: 520px) {
          .site-header,
          .site-header.is-scrolled {
            padding: 10px 12px;
          }
        }
      `}</style>
    </header>
  );
}
