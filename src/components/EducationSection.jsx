import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';
import { IconGraduation } from './Icons';

export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Education</span>
            <h2 className="section-title">Academic Foundation</h2>
            <p className="section-subtitle">
              Strong computer science fundamentals paired with continuous specialization in modern engineering.
            </p>
          </div>
        </Reveal>

        <div className="education-grid">
          {education.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 90}>
              <Tilt3D intensity={8} scale={1.015} style={{ height: '100%' }}>
                <div className="education-card glass-card">
                  <div className="education-top">
                    <div className="education-icon-wrap">
                      <IconGraduation size={22} />
                    </div>
                    <span className="education-duration">{edu.duration}</span>
                  </div>

                  <div>
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-institution">{edu.institution}</p>
                  </div>

                  <span className="education-grade">{edu.grade}</span>

                  <ul className="education-highlights">
                    {edu.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .education-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .education-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 100%;
        }

        .education-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .education-icon-wrap {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(45, 212, 191, 0.16), rgba(251, 191, 36, 0.14));
          border: 1px solid rgba(45, 212, 191, 0.32);
          color: var(--accent-emerald);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .education-duration {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-secondary);
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(148, 163, 184, 0.16);
        }

        .education-degree {
          font-size: 1.2rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.35;
        }

        .education-institution {
          font-size: 0.96rem;
          color: var(--accent-emerald);
          font-weight: 500;
          margin-top: 6px;
        }

        .education-grade {
          align-self: flex-start;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          padding: 4px 10px;
          border-radius: 8px;
          background: rgba(251, 191, 36, 0.12);
          border: 1px solid rgba(251, 191, 36, 0.32);
          color: #fde68a;
        }

        .education-highlights {
          margin: 0;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.6;
        }

        .education-highlights li::marker {
          color: var(--accent-gold);
        }

        @media (max-width: 960px) {
          .education-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }

        @media (max-width: 480px) {
          .education-card {
            padding: 20px;
            gap: 12px;
          }
          .education-degree {
            font-size: 1.08rem;
          }
          .education-top {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </section>
  );
}
