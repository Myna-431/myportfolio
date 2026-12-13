import { portfolioData } from '../data/portfolioData';
import { IconGitHub, IconLinkedIn, IconMail } from './Icons';

export default function Footer() {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-dot" />
          <span>{profile.fullName}</span>
          <span className="footer-divider">•</span>
          <span className="footer-copy">© {year} All rights reserved.</span>
        </div>

        <div className="footer-socials">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="footer-social-btn"
          >
            <IconMail size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="footer-social-btn"
          >
            <IconLinkedIn size={17} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="footer-social-btn"
          >
            <IconGitHub size={17} />
          </a>
        </div>
      </div>

      <style>{`
        .site-footer {
          position: relative;
          z-index: 2;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(6, 7, 10, 0.8);
          backdrop-filter: blur(12px);
          padding: 28px 0;
        }
        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .footer-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2dd4bf, #fbbf24);
        }
        .footer-divider {
          color: var(--text-muted);
        }
        .footer-copy {
          color: var(--text-muted);
        }
        .footer-socials {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(148, 163, 184, 0.16);
          color: var(--text-secondary);
          transition: all 0.25s ease;
        }
        .footer-social-btn:hover {
          color: #ffffff;
          border-color: rgba(45, 212, 191, 0.45);
          transform: translateY(-2px);
        }
        @media (max-width: 600px) {
          .footer-inner {
            flex-direction: column;
            text-align: center;
          }
          .footer-brand {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
