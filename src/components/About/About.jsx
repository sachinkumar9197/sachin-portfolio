import { BookOpen, Calendar, Code, Cpu, MapPin, User } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './About.css';

const ABOUT_HIGHLIGHTS = [
  {
    icon: BookOpen,
    label: 'Degree',
    value: PERSONAL_INFO.degree,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: PERSONAL_INFO.location,
  },
  {
    icon: Calendar,
    label: 'Batch',
    value: PERSONAL_INFO.batch,
  },
  {
    icon: Cpu,
    label: 'Target Stack',
    value: 'MERN (MongoDB, Express.js, React.js, Node.js)',
  },
];

export function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={14} />
            <span>About Me</span>
          </span>
          <h2 className="section-title">
            Driven by curiosity, focused on <span className="gradient-text">Full Stack Web</span>
          </h2>
          <p className="section-subtitle">
            Building clean interfaces and practical backend services while growing every day as a
            Computer Science student.
          </p>
        </div>

        <div className="about-grid">
          <article className="about-story glass-card">
            <div className="about-story-header">
              <span className="about-icon-box" aria-hidden="true">
                <Code size={20} />
              </span>
              <div>
                <h3>Who I Am</h3>
                <p className="about-subheading">{PERSONAL_INFO.role}</p>
              </div>
            </div>

            <p className="about-text">{PERSONAL_INFO.about}</p>

            <div className="about-pillars">
              <div className="pillar-item">
                <span className="pillar-dot cyan" />
                <span>Full Stack Web Development</span>
              </div>
              <div className="pillar-item">
                <span className="pillar-dot indigo" />
                <span>AI-Based App Integration (Gemini API)</span>
              </div>
              <div className="pillar-item">
                <span className="pillar-dot purple" />
                <span>Languages: {PERSONAL_INFO.languages.join(', ')}</span>
              </div>
            </div>
          </article>

          <div className="about-facts-grid">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="fact-card glass-card">
                  <div className="fact-icon">
                    <Icon size={18} />
                  </div>
                  <div className="fact-body">
                    <span className="fact-label">{item.label}</span>
                    <p className="fact-value">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
