import { useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { IconClose, IconFileText } from './Icons';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { profile, achievements, education, skills } = portfolioData;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Developer Resume"
      onClick={onClose}
    >
      <div className="resume-modal glass-card" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <IconFileText size={20} />
            <h3>Resume Overview</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.84rem' }}
              onClick={() => window.print()}
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="resume-close-btn"
            >
              <IconClose size={20} />
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <div className="resume-top">
            <div>
              <h2>{profile.fullName}</h2>
              <p className="resume-role">{profile.tagline}</p>
            </div>
            <div className="resume-contact-meta">
              <span>{profile.email}</span>
              <span>{profile.mobile}</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="resume-block">
            <h4>Achievements &amp; Hackathons</h4>
            {achievements.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="resume-entry">
                <div className="resume-entry-head">
                  <strong>
                    {exp.role} — {exp.company}
                  </strong>
                  <span>{exp.duration}</span>
                </div>
                <ul>
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h4>Education</h4>
            {education.map((edu) => (
              <div key={edu.degree} className="resume-entry">
                <div className="resume-entry-head">
                  <strong>{edu.degree}</strong>
                  <span>{edu.duration}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {edu.institution} • {edu.grade}
                </p>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h4>Core Skills</h4>
            <div className="resume-skills-wrap">
              {skills.flatMap((group) => group.items).map((item, idx) => (
                <span key={`${item.name}-${idx}`} className="resume-skill-tag">
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .resume-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 4, 12, 0.82);
          backdrop-filter: blur(10px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .resume-modal {
          width: 100%;
          max-width: 760px;
          max-height: 86vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .resume-modal-header {
          padding: 18px 24px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.14);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .resume-close-btn {
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: var(--text-primary);
          border-radius: 10px;
          padding: 6px;
          cursor: pointer;
          display: inline-flex;
        }
        .resume-modal-body {
          padding: 26px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .resume-top {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.12);
        }
        .resume-role {
          color: var(--accent-emerald);
          margin-top: 4px;
        }
        .resume-contact-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-size: 0.86rem;
          color: var(--text-secondary);
        }
        .resume-block h4 {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--accent-emerald);
          margin-bottom: 12px;
        }
        .resume-entry {
          margin-bottom: 14px;
        }
        .resume-entry-head {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 6px;
        }
        .resume-entry-head span {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .resume-entry ul {
          margin: 0;
          padding-left: 18px;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .resume-skills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .resume-skill-tag {
          font-size: 0.8rem;
          padding: 5px 11px;
          border-radius: 8px;
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(148, 163, 184, 0.16);
          color: var(--text-primary);
        }
        @media (max-width: 640px) {
          .resume-backdrop {
            padding: 10px;
          }
          .resume-modal {
            max-height: 92vh;
          }
          .resume-modal-header {
            padding: 14px 16px;
            flex-wrap: wrap;
            gap: 10px;
          }
          .resume-modal-body {
            padding: 18px 16px;
            gap: 18px;
          }
          .resume-contact-meta {
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
