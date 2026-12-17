import {
  ArrowRight,
  ChevronDown,
  Download,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../../data/portfolioData';
import './Hero.css';

const STACK_PILLS = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'];

export function Hero({ onOpenResumePreview }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} className="hero-badge-icon" />
            <span>
              {PERSONAL_INFO.degree} &bull; {PERSONAL_INFO.batch}
            </span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="hero-role">{PERSONAL_INFO.role}</p>

          <p className="hero-description">
            Computer Science &amp; IT undergraduate with hands-on experience in building full-stack
            web applications using MongoDB, Express.js, React.js, and Node.js. Interested in
            developing AI-powered applications and creating responsive, user-friendly web
            solutions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </a>

            <a
              href={RESUME_CONFIG.filePath}
              download={RESUME_CONFIG.fileName}
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onOpenResumePreview}
            >
              <Mail size={16} className="sr-only" />
              <span>Preview Resume</span>
            </button>
          </div>

          <div className="hero-stack-row" aria-label="Core technologies">
            <span className="hero-stack-label">Core Stack:</span>
            <div className="hero-stack-pills">
              {STACK_PILLS.map((tech) => (
                <span key={tech} className="hero-stack-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Photo Frame beside Introduction */}
        <div className="hero-visual">
          <div className="hero-photo-wrapper">
            <div className="hero-photo-glow" aria-hidden="true" />
            <div className="hero-photo-frame">
              <img
                src="/images/profile.png"
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                className="hero-profile-img"
                width={1208}
                height={1536}
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="hero-photo-caption glass-card">
              <Sparkles size={15} className="footer-icon" />
              <span className="hero-photo-caption-text">
                Building AI-Powered Web Applications
              </span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
