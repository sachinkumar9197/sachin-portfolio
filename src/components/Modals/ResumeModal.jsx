import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  CONTACT_LINKS,
  EDUCATION_LIST,
  PERSONAL_INFO,
  PROJECTS,
  RESUME_CONFIG,
  SKILL_CATEGORIES,
} from '../../data/portfolioData';
import './Modals.css';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-panel-lg glass-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <span className="modal-eyebrow">Printable Resume Preview</span>
            <h3 id="resume-modal-title" className="modal-title">
              {PERSONAL_INFO.name} &mdash; Resume
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close resume preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="resume-sheet">
            <header className="sheet-header centered-sheet-header">
              <h2 className="sheet-name">{PERSONAL_INFO.name.toUpperCase()}</h2>
              <p className="sheet-location">{PERSONAL_INFO.location}</p>
              <div className="sheet-contacts-inline">
                <a href={CONTACT_LINKS.phone.href}>{CONTACT_LINKS.phone.displayValue}</a>
                <span>|</span>
                <a href={CONTACT_LINKS.email.href}>{CONTACT_LINKS.email.displayValue}</a>
              </div>
              <div className="sheet-contacts-inline">
                <a href={CONTACT_LINKS.linkedin.href} target="_blank" rel="noopener noreferrer">
                  LinkedIn Profile
                </a>
                <span>|</span>
                <a href={CONTACT_LINKS.github.href} target="_blank" rel="noopener noreferrer">
                  GitHub Profile
                </a>
              </div>
            </header>

            <section className="sheet-section">
              <h4>Professional Summary</h4>
              <p>{PERSONAL_INFO.about}</p>
            </section>

            <section className="sheet-section">
              <h4>Education</h4>
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="sheet-edu-row">
                  <div>
                    <strong>Bachelor of Technology (B.Tech)</strong>
                    <p>Computer Science and Information Technology</p>
                    {edu.institution && <p>{edu.institution}</p>}
                    {edu.cgpa && (
                      <p>
                        <strong>Current CGPA: {edu.cgpa}</strong>
                      </p>
                    )}
                  </div>
                  <span className="sheet-period">{edu.period}</span>
                </div>
              ))}
            </section>

            <section className="sheet-section">
              <h4>Technical Skills</h4>
              <div className="sheet-skills-list">
                {SKILL_CATEGORIES.map((cat) => (
                  <p key={cat.id}>
                    <strong>{cat.title}:</strong> {cat.skills.map((s) => s.name).join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section className="sheet-section">
              <h4>Projects</h4>
              {PROJECTS.map((project) => (
                <div key={project.id} className="sheet-project">
                  <div className="sheet-project-head">
                    <strong>
                      {project.title} &mdash; {project.tagline}
                    </strong>
                  </div>
                  <p>{project.extendedSummary}</p>
                  <ul>
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="sheet-section">
              <h4>Certifications</h4>
              <ul className="sheet-bullet-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id}>
                    {cert.title} &mdash; {cert.issuer}
                    {cert.year ? ` (${cert.year})` : ''}
                  </li>
                ))}
              </ul>
            </section>

            <section className="sheet-section">
              <h4>Soft Skills</h4>
              <p>{PERSONAL_INFO.softSkills.join(', ')}.</p>
            </section>

            <section className="sheet-section">
              <h4>Languages</h4>
              <p>{PERSONAL_INFO.languages.join(', ')}</p>
            </section>
          </div>
        </div>

        <div className="modal-footer no-print">
          <button type="button" className="btn btn-secondary" onClick={handlePrint}>
            <Printer size={16} />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href={RESUME_CONFIG.filePath}
            download={RESUME_CONFIG.fileName}
            className="btn btn-primary"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
