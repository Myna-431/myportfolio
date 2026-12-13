import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';
import { IconCode, IconDatabase, IconServer, IconTerminal, IconWrench } from './Icons';

const CATEGORY_ICON = {
  'Frontend Development': IconCode,
  'Backend Development': IconServer,
  Databases: IconDatabase,
  'Programming Languages': IconTerminal,
  'Development Tools': IconWrench,
};

const ACCENT_MAP = {
  emerald: { border: 'rgba(45, 212, 191, 0.34)', color: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.14)' },
  gold: { border: 'rgba(251, 191, 36, 0.34)', color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.13)' },
  teal: { border: 'rgba(16, 185, 129, 0.34)', color: '#34d399', glow: 'rgba(16, 185, 129, 0.14)' },
  amber: { border: 'rgba(245, 158, 11, 0.34)', color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.13)' },
  platinum: { border: 'rgba(226, 232, 240, 0.28)', color: '#e2e8f0', glow: 'rgba(226, 232, 240, 0.1)' },
};

export default function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Skills & Expertise</span>
            <h2 className="section-title">Technical Depth Across the Stack</h2>
            <p className="section-subtitle">
              Production-tested fluency across frontend systems, distributed backends, database internals, and cloud delivery.
            </p>
          </div>
        </Reveal>

        <div className="skills-grid">
          {skills.map((group, idx) => {
            const Icon = CATEGORY_ICON[group.category] || IconCode;
            const palette = ACCENT_MAP[group.accent] || ACCENT_MAP.emerald;

            return (
              <Reveal key={group.category} delay={idx * 70}>
                <Tilt3D intensity={9} scale={1.02} style={{ height: '100%' }}>
                  <div className="skill-card glass-card">
                    <div className="skill-card-head">
                      <div
                        className="skill-icon-box"
                        style={{
                          color: palette.color,
                          borderColor: palette.border,
                          background: palette.glow,
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="skill-category-title">{group.category}</h3>
                      </div>
                    </div>

                    <p className="skill-category-desc">{group.description}</p>

                    <div className="skill-items-list">
                      {group.items.map((skill) => (
                        <div key={skill.name} className="skill-item-row">
                          <div className="skill-item-info">
                            <span className="skill-item-name">{skill.name}</span>
                            <span
                              className="skill-tier-badge"
                              style={{ color: palette.color, borderColor: palette.border }}
                            >
                              {skill.tier}
                            </span>
                          </div>
                          <div className="skill-nodes" aria-hidden="true">
                            {[1, 2, 3, 4].map((node) => (
                              <span
                                key={node}
                                className={`skill-node ${node <= skill.pulse ? 'is-lit' : ''}`}
                                style={
                                  node <= skill.pulse
                                    ? {
                                        background: palette.color,
                                        boxShadow: `0 0 10px ${palette.color}`,
                                      }
                                    : undefined
                                }
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          gap: 24px;
        }

        .skill-card {
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          height: 100%;
        }

        .skill-card-head {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .skill-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .skill-category-title {
          font-size: 1.18rem;
          font-weight: 600;
          color: #ffffff;
        }

        .skill-category-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .skill-items-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 4px;
        }

        .skill-item-row {
          padding: 11px 14px;
          border-radius: 12px;
          background: rgba(8, 10, 16, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .skill-card:hover .skill-item-row:hover {
          border-color: rgba(45, 212, 191, 0.38);
          transform: translateX(4px);
        }

        .skill-item-info {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .skill-item-name {
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .skill-tier-badge {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          padding: 2px 7px;
          border-radius: 999px;
          border: 1px solid;
          background: rgba(15, 19, 28, 0.8);
        }

        .skill-nodes {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }

        .skill-node {
          width: 10px;
          height: 5px;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.14);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .skill-card:hover .skill-node.is-lit {
          animation: pulseGlow 2.2s ease-in-out infinite;
        }

        @media (max-width: 640px) {
          .skills-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .skill-card {
            padding: 20px;
            gap: 14px;
          }
          .skill-item-row {
            padding: 10px 12px;
          }
        }
      `}</style>
    </section>
  );
}
