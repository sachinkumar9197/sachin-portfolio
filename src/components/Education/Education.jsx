import { Award, Building2, Calendar, CheckCircle, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_LIST, PERSONAL_INFO } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './Education.css';

export function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">
            <GraduationCap size={14} />
            <span>Education &amp; Certifications</span>
          </span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="section-subtitle">
            Building a strong Computer Science foundation while applying full-stack and AI concepts
            directly in MERN projects.
          </p>
        </div>

        <div className="education-timeline">
          {EDUCATION_LIST.map((edu) => (
            <article key={edu.id} className="education-card glass-card">
              <div className="education-marker" aria-hidden="true">
                <GraduationCap size={20} />
              </div>

              <div className="education-body">
                <div className="education-header">
                  <div>
                    <span className="education-status">{edu.status}</span>
                    <h3 className="education-degree">{edu.degree}</h3>
                  </div>

                  <div className="education-meta">
                    <span className="edu-meta-pill">
                      <Calendar size={14} />
                      <span>{edu.period}</span>
                    </span>
                    {edu.cgpa && (
                      <span className="edu-meta-pill cgpa">
                        <span>CGPA: {edu.cgpa}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="education-institution-row">
                  {edu.institution && (
                    <span className="edu-inst-item">
                      <Building2 size={16} />
                      <strong>{edu.institution}</strong>
                    </span>
                  )}
                  <span className="edu-inst-item muted">
                    <MapPin size={15} />
                    <span>{PERSONAL_INFO.location}</span>
                  </span>
                </div>

                <ul className="education-highlights">
                  {edu.highlights.map((item) => (
                    <li key={item} className="education-highlight-item">
                      <CheckCircle size={15} className="edu-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="certifications-block">
          <h3 className="certifications-heading">
            <Award size={18} className="cert-heading-icon" />
            <span>Certifications</span>
          </h3>

          <div className="certifications-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="cert-card glass-card">
                <div className="cert-icon-box" aria-hidden="true">
                  <Award size={18} />
                </div>
                <div className="cert-body">
                  <h4>{cert.title}</h4>
                  <p>
                    {cert.issuer}
                    {cert.year ? ` • ${cert.year}` : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
