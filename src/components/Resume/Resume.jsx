import { Download, Eye, FileText, Info } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './Resume.css';

export function Resume({ onOpenResumePreview }) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="resume" className="section resume-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="resume-banner glass-card">
          <div className="resume-banner-glow" aria-hidden="true" />

          <div className="resume-info">
            <span className="section-eyebrow">
              <FileText size={14} />
              <span>Resume</span>
            </span>
            <h2 className="resume-title">
              Grab a copy of my <span className="gradient-text">Resume</span>
            </h2>
            <p className="resume-desc">
              Clean one-page summary of {PERSONAL_INFO.name}&apos;s B.Tech Computer Science &amp;
              IT education, technical skills, and MERN stack projects.
            </p>
            {RESUME_CONFIG.hasPlaceholders && (
              <p className="resume-placeholder-note">
                <Info size={15} />
                <span>{RESUME_CONFIG.note}</span>
              </p>
            )}
          </div>

          <div className="resume-actions">
            <a
              href={RESUME_CONFIG.filePath}
              download={RESUME_CONFIG.fileName}
              className="btn btn-primary resume-btn"
            >
              <Download size={18} />
              <span>Download Resume (PDF)</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary resume-btn"
              onClick={onOpenResumePreview}
            >
              <Eye size={18} />
              <span>Preview &amp; Print</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
