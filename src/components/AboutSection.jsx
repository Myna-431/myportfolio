import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">{about.title}</h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <div className="about-story glass-card">
              <div className="about-workspace-media">
                <img
                  src={about.workspaceImage}
                  alt="Engineering multi-screen workspace"
                  loading="lazy"
                />
                <div className="about-workspace-overlay">
                  <span>{about.workspaceCaption}</span>
                </div>
              </div>

              {about.paragraphs.map((text, idx) => (
                <p key={idx} className="about-paragraph">
                  {text}
                </p>
              ))}

              <div className="about-quote-bar">
                <span className="about-quote-accent" />
                <span>
                  Engineering discipline, thoughtful architecture, and interfaces built to endure.
                </span>
              </div>
            </div>
          </Reveal>

          <div className="about-highlights">
            {about.highlights.map((item, idx) => (
              <Reveal key={item.label} delay={120 + idx * 70}>
                <Tilt3D intensity={8} scale={1.02} style={{ height: '100%' }}>
                  <div className="about-highlight-card glass-card">
                    <span className="about-highlight-label">{item.label}</span>
                    <h3 className="about-highlight-value">{item.value}</h3>
                    <p className="about-highlight-detail">{item.detail}</p>
                  </div>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 28px;
          align-items: stretch;
        }

        .about-story {
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          height: 100%;
        }

        .about-workspace-media {
          position: relative;
          height: 210px;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .about-workspace-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .about-story:hover .about-workspace-media img {
          transform: scale(1.04);
        }

        .about-workspace-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 35%, rgba(6, 7, 10, 0.88) 100%);
          display: flex;
          align-items: flex-end;
          padding: 14px 18px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: #e4e4e7;
        }

        .about-paragraph {
          font-size: 1.01rem;
          color: var(--text-secondary);
          line-height: 1.78;
        }

        .about-quote-bar {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 15px 18px;
          border-radius: 12px;
          background: rgba(45, 212, 191, 0.06);
          border: 1px solid rgba(45, 212, 191, 0.2);
          color: var(--text-primary);
          font-size: 0.93rem;
          font-weight: 500;
        }

        .about-quote-accent {
          width: 4px;
          height: 28px;
          border-radius: 99px;
          background: linear-gradient(180deg, var(--accent-emerald), var(--accent-gold));
          flex-shrink: 0;
        }

        .about-highlights {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .about-highlight-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          height: 100%;
        }

        .about-highlight-label {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--accent-gold);
        }

        .about-highlight-value {
          font-size: 1.12rem;
          font-weight: 600;
          color: #ffffff;
        }

        .about-highlight-detail {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        @media (max-width: 920px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 560px) {
          .about-highlights {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .about-story {
            padding: 18px;
            gap: 16px;
          }
          .about-workspace-media {
            height: 168px;
          }
          .about-highlight-card {
            padding: 18px;
          }
          .about-paragraph {
            font-size: 0.95rem;
          }
          .about-quote-bar {
            padding: 12px 14px;
            font-size: 0.86rem;
          }
        }
      `}</style>
    </section>
  );
}
