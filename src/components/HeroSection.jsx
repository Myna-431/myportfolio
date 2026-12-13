import { portfolioData } from '../data/portfolioData';
import Hero3DVisual from './Hero3DVisual';
import Tilt3D from './Tilt3D';
import { IconArrowRight, IconFileText, IconGitHub, IconLinkedIn, IconSparkles } from './Icons';

export default function HeroSection({ onOpenResume }) {
  const { profile } = portfolioData;

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Typography & CTA */}
          <div className="hero-copy">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-greeting">{profile.greeting}</h1>

            <h2 className="hero-headline gradient-text">{profile.headline}</h2>

            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={onOpenResume}>
                <IconFileText size={18} />
                <span>Resume</span>
              </button>

              <button type="button" className="btn btn-secondary" onClick={scrollToContact}>
                <span>Contact Me</span>
                <IconArrowRight size={17} />
              </button>
            </div>

            <div className="hero-meta">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
                aria-label="GitHub"
              >
                <IconGitHub size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
                aria-label="LinkedIn"
              >
                <IconLinkedIn size={16} />
                <span>LinkedIn</span>
              </a>
              <span className="hero-location">{profile.location}</span>
            </div>
          </div>

          {/* Right Column: 3D Profile Frame + Interactive 3D Polyhedron */}
          <div className="hero-visual-stage">
            <Hero3DVisual />

            <Tilt3D intensity={12} scale={1.03} className="hero-profile-tilt">
              <div className="hero-profile-wrapper">
                <div className="hero-orbit-ring" aria-hidden="true" />
                <div className="hero-orbit-ring-secondary" aria-hidden="true" />

                <div className="hero-profile-frame">
                  <img
                    src={profile.image}
                    alt={profile.imageAlt}
                    className="hero-profile-img"
                  />
                </div>

                <div className="hero-float-card hero-float-top glass-card">
                  <IconSparkles size={15} />
                  <span>{profile.tagline}</span>
                </div>

                <div className="hero-float-card hero-float-bottom glass-card">
                  <span className="hero-pulse-indicator" />
                  <span>{profile.fullName}</span>
                </div>
              </div>
            </Tilt3D>
          </div>
        </div>

        {/* Senior Experience & Impact Bar */}
        <div className="hero-stats-strip glass-card">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="hero-stat-item">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 72px;
          z-index: 2;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          align-items: center;
          gap: 56px;
        }

        .hero-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 7px 15px;
          border-radius: 999px;
          background: rgba(15, 19, 28, 0.78);
          border: 1px solid rgba(45, 212, 191, 0.3);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          color: var(--accent-emerald);
          backdrop-filter: blur(12px);
        }

        .hero-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-emerald);
          box-shadow: 0 0 12px var(--accent-emerald);
          animation: pulseGlow 2.4s ease-in-out infinite;
        }

        .hero-greeting {
          font-size: clamp(2.55rem, 5.2vw, 4.15rem);
          font-weight: 700;
          line-height: 1.06;
          color: #ffffff;
        }

        .hero-headline {
          font-size: clamp(1.55rem, 3vw, 2.35rem);
          font-weight: 600;
          line-height: 1.2;
          margin-top: -6px;
        }

        .hero-intro {
          font-size: 1.06rem;
          color: var(--text-secondary);
          max-width: 570px;
          line-height: 1.75;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 6px;
        }

        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin-top: 10px;
        }

        .hero-social-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 13px;
          border-radius: 10px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          background: rgba(15, 19, 28, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: all 0.25s ease;
        }

        .hero-social-pill:hover {
          color: #ffffff;
          border-color: rgba(45, 212, 191, 0.45);
          transform: translateY(-2px);
        }

        .hero-location {
          font-size: 0.85rem;
          color: var(--text-muted);
          padding-left: 4px;
        }

        /* 3D Profile Stage */
        .hero-visual-stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 430px;
        }

        .hero-profile-tilt {
          z-index: 2;
        }

        .hero-profile-wrapper {
          position: relative;
          width: 310px;
          height: 310px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
        }

        .hero-orbit-ring {
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            rgba(45, 212, 191, 0.85),
            rgba(251, 191, 36, 0.72),
            rgba(16, 185, 129, 0.2),
            rgba(45, 212, 191, 0.85)
          );
          animation: spinSlow 11s linear infinite;
          filter: blur(1px);
          z-index: 1;
        }

        .hero-orbit-ring-secondary {
          position: absolute;
          inset: -26px;
          border-radius: 50%;
          border: 1px dashed rgba(251, 191, 36, 0.28);
          animation: spinSlow 26s linear infinite reverse;
          z-index: 0;
        }

        .hero-profile-frame {
          position: relative;
          width: 294px;
          height: 294px;
          border-radius: 50%;
          padding: 5px;
          background: linear-gradient(145deg, #111622, #06070a);
          box-shadow:
            0 25px 60px rgba(0, 0, 0, 0.92),
            0 0 42px rgba(45, 212, 191, 0.2),
            0 0 75px rgba(251, 191, 36, 0.12);
          z-index: 2;
          overflow: hidden;
        }

        .hero-profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          border-radius: 50%;
          display: block;
        }

        .hero-float-card {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #f8fafc;
          z-index: 4;
          white-space: nowrap;
        }

        .hero-float-top {
          top: 12px;
          right: -28px;
          color: var(--accent-gold);
          transform: translateZ(36px);
          animation: floatSlow 5.5s ease-in-out infinite;
        }

        .hero-float-bottom {
          bottom: 18px;
          left: -34px;
          transform: translateZ(42px);
          animation: floatReverse 6s ease-in-out infinite;
        }

        .hero-pulse-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-emerald);
          box-shadow: 0 0 10px var(--accent-emerald);
        }

        /* Senior Impact Strip */
        .hero-stats-strip {
          margin-top: 56px;
          padding: 22px 28px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .hero-stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-left: 16px;
          border-left: 2px solid rgba(45, 212, 191, 0.28);
        }

        .hero-stat-value {
          font-family: var(--font-display);
          font-size: 1.55rem;
          font-weight: 700;
          color: #ffffff;
        }

        .hero-stat-label {
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        @media (max-width: 960px) {
          .hero-section {
            min-height: auto;
            padding: 96px 0 56px;
          }
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 38px;
            text-align: center;
          }
          .hero-copy {
            align-items: center;
            gap: 16px;
          }
          .hero-actions,
          .hero-meta {
            justify-content: center;
          }
          .hero-visual-stage {
            min-height: 310px;
            overflow: hidden;
          }
          .hero-profile-wrapper {
            width: 240px;
            height: 240px;
          }
          .hero-profile-frame {
            width: 226px;
            height: 226px;
          }
          .hero-float-top {
            right: -6px;
            top: 4px;
          }
          .hero-float-bottom {
            left: -6px;
            bottom: 8px;
          }
          .hero-stats-strip {
            margin-top: 38px;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            padding: 18px 16px;
          }
        }

        @media (max-width: 480px) {
          .hero-badge {
            font-size: 0.7rem;
            padding: 6px 12px;
          }
          .hero-intro {
            font-size: 0.96rem;
          }
          .hero-actions {
            width: 100%;
          }
          .hero-actions .btn {
            flex: 1 1 135px;
          }
          .hero-profile-wrapper {
            width: 210px;
            height: 210px;
          }
          .hero-profile-frame {
            width: 198px;
            height: 198px;
          }
          .hero-float-card {
            font-size: 0.7rem;
            padding: 6px 10px;
          }
          .hero-float-top {
            right: -4px;
            top: 0;
          }
          .hero-float-bottom {
            left: -4px;
            bottom: 4px;
          }
          .hero-stat-value {
            font-size: 1.25rem;
          }
          .hero-stat-label {
            font-size: 0.76rem;
          }
        }
      `}</style>
    </section>
  );
}
