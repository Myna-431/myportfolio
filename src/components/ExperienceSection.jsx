import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';
import { IconBriefcase } from './Icons';

export default function ExperienceSection() {
  const { achievements } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Achievements</span>
            <h2 className="section-title">Hackathons &amp; Technical Recognition</h2>
            <p className="section-subtitle">
              Collaborating in competitive hackathons and digital transformation challenges to build practical solutions.
            </p>
          </div>
        </Reveal>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />

          {achievements.map((item, idx) => (
            <Reveal key={`${item.company}-${item.role}`} delay={idx * 90}>
              <div className="timeline-item">
                <div className="timeline-node" aria-hidden="true">
                  <IconBriefcase size={15} />
                </div>

                <Tilt3D intensity={6} scale={1.01}>
                  <div className="timeline-card glass-card">
                    <div className="timeline-card-header">
                      <div>
                        <h3 className="timeline-role">{item.role}</h3>
                        <p className="timeline-company">{item.company}</p>
                      </div>
                      <div className="timeline-meta">
                        <span className="timeline-duration">{item.duration}</span>
                        <span className="timeline-location">{item.location}</span>
                      </div>
                    </div>

                    <ul className="timeline-list">
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </Tilt3D>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .timeline-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 28px;
          padding-left: 36px;
        }

        .timeline-spine {
          position: absolute;
          left: 15px;
          top: 12px;
          bottom: 12px;
          width: 2px;
          background: linear-gradient(
            180deg,
            rgba(45, 212, 191, 0.85) 0%,
            rgba(251, 191, 36, 0.6) 65%,
            rgba(45, 212, 191, 0.1) 100%
          );
          border-radius: 99px;
        }

        .timeline-item {
          position: relative;
        }

        .timeline-node {
          position: absolute;
          left: -36px;
          top: 26px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #080a10;
          border: 1.5px solid rgba(45, 212, 191, 0.72);
          color: var(--accent-emerald);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(45, 212, 191, 0.32);
          z-index: 2;
        }

        .timeline-card {
          padding: 28px 30px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .timeline-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-wrap: wrap;
        }

        .timeline-role {
          font-size: 1.24rem;
          font-weight: 700;
          color: #ffffff;
        }

        .timeline-company {
          font-size: 0.98rem;
          font-weight: 500;
          color: var(--accent-emerald);
          margin-top: 4px;
        }

        .timeline-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }

        .timeline-duration {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(45, 212, 191, 0.1);
          border: 1px solid rgba(45, 212, 191, 0.28);
          color: #f4f4f5;
        }

        .timeline-location {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .timeline-list {
          margin: 0;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 9px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.65;
        }

        .timeline-list li::marker {
          color: var(--accent-emerald);
        }

        @media (max-width: 640px) {
          .timeline-wrapper {
            padding-left: 22px;
            gap: 20px;
          }
          .timeline-spine {
            left: 9px;
          }
          .timeline-node {
            left: -22px;
            width: 22px;
            height: 22px;
            top: 20px;
          }
          .timeline-card {
            padding: 18px;
            gap: 14px;
          }
          .timeline-role {
            font-size: 1.1rem;
          }
          .timeline-meta {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
