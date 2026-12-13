import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';
import { IconExternal, IconGitHub } from './Icons';

export default function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Featured Work</span>
            <h2 className="section-title">Selected Production Systems</h2>
            <p className="section-subtitle">
              Flagship architectures and user-facing platforms engineered for reliability, speed, and measurable business impact.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 90}>
              <Tilt3D intensity={8} scale={1.018} style={{ height: '100%' }}>
                <article className="project-card glass-card">
                  <div className="project-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="project-media-img"
                    />
                    <div className="project-media-scrim" />

                    <div className="project-role-pill">{project.role}</div>
                    <div className="project-metric-pill">
                      <span>0{idx + 1}</span>
                      <span>•</span>
                      <span>{project.metrics}</span>
                    </div>
                  </div>

                  <div className="project-content">
                    <div>
                      <span className="project-subtitle">{project.subtitle}</span>
                      <h3 className="project-title">{project.title}</h3>
                    </div>

                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech-list">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary project-btn"
                      >
                        <span>Live Demo</span>
                        <IconExternal size={15} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary project-btn"
                      >
                        <IconGitHub size={16} />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          height: 100%;
        }

        .project-media {
          position: relative;
          height: 230px;
          overflow: hidden;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: #090b10;
        }

        .project-media-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s ease;
          filter: brightness(0.86) contrast(1.06);
        }

        .project-card:hover .project-media-img {
          transform: scale(1.06);
          filter: brightness(0.95) contrast(1.08);
        }

        .project-media-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(6, 7, 10, 0.2) 0%,
            rgba(6, 7, 10, 0.35) 55%,
            rgba(6, 7, 10, 0.88) 100%
          );
          pointer-events: none;
        }

        .project-role-pill {
          position: absolute;
          bottom: 14px;
          left: 16px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(6, 7, 10, 0.8);
          border: 1px solid rgba(251, 191, 36, 0.35);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--accent-gold);
          backdrop-filter: blur(8px);
        }

        .project-metric-pill {
          position: absolute;
          top: 14px;
          right: 14px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 11px;
          border-radius: 999px;
          background: rgba(6, 7, 10, 0.82);
          border: 1px solid rgba(45, 212, 191, 0.36);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--accent-emerald);
          backdrop-filter: blur(8px);
        }

        .project-content {
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          flex: 1;
        }

        .project-subtitle {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          color: var(--accent-emerald);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffffff;
          margin-top: 4px;
        }

        .project-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.65;
          flex: 1;
        }

        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .project-tech-chip {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          padding: 5px 11px;
          border-radius: 8px;
          background: rgba(15, 19, 28, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #e4e4e7;
        }

        .project-actions {
          display: flex;
          gap: 12px;
          margin-top: 6px;
        }

        .project-btn {
          padding: 10px 18px;
          font-size: 0.88rem;
          flex: 1;
        }

        @media (max-width: 860px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        @media (max-width: 480px) {
          .project-media {
            height: 185px;
          }
          .project-content {
            padding: 20px;
            gap: 14px;
          }
          .project-title {
            font-size: 1.24rem;
          }
          .project-actions {
            flex-wrap: wrap;
          }
          .project-btn {
            min-width: 120px;
          }
          .project-role-pill,
          .project-metric-pill {
            font-size: 0.68rem;
            padding: 4px 9px;
          }
        }
      `}</style>
    </section>
  );
}
