import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Info,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from '../Icons/BrandIcons';
import { PROJECTS } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './Projects.css';

function ProjectVisualPreview({ project }) {
  if (project.mockupType === 'interviewmate') {
    return (
      <div className="project-mockup mockup-cyan" aria-hidden="true">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-url">interviewmate-ai / session-report</span>
        </div>
        <div className="mockup-body">
          <div className="mockup-row-head">
            <span className="mockup-pill-badge">
              <Sparkles size={12} /> Gemini AI Evaluation
            </span>
            <span className="mockup-tag">React + Node + MongoDB</span>
          </div>
          <div className="mockup-panel">
            <div className="mockup-line title" />
            <div className="mockup-line sub" />
            <div className="mockup-chips">
              <span>AI Questions</span>
              <span>Ideal Answer</span>
              <span>Resume Analysis</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-mockup mockup-purple" aria-hidden="true">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">smarthire / ats-portal</span>
      </div>
      <div className="mockup-body">
        <div className="mockup-row-head">
          <span className="mockup-pill-badge purple">
            <Briefcase size={12} /> Student &amp; Recruiter Portal
          </span>
          <span className="mockup-tag">MERN Stack</span>
        </div>
        <div className="mockup-panel">
          <div className="mockup-ats-row">
            <span>ATS Resume Scoring</span>
            <span className="mockup-ats-badge">Resume Match</span>
          </div>
          <div className="mockup-progress-track">
            <div className="mockup-progress-fill" />
          </div>
          <div className="mockup-chips">
            <span>Job Listings</span>
            <span>Search &amp; Filters</span>
            <span>Resume Upload</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects({ onSelectProject }) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="projects" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} />
            <span>Featured Projects</span>
          </span>
          <h2 className="section-title">
            Full Stack <span className="gradient-text">MERN Applications</span>
          </h2>
          <p className="section-subtitle">
            Hands-on projects built with React.js, Node.js, Express.js, and MongoDB—focused on
            practical authentication, AI workflows, and clean user experiences.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card glass-card">
                <ProjectVisualPreview project={project} />

                <div className="project-card-content">
                  <div className="project-title-row">
                    <div>
                      <span className="project-tagline">{project.tagline}</span>
                      <h3 className="project-title">{project.title}</h3>
                    </div>
                  </div>

                  <p className="project-description">{project.extendedSummary}</p>

                  <div className="project-features-block">
                    <h4 className="project-block-label">Key Features</h4>
                    <ul className="project-features-list">
                      {project.features.map((feature) => (
                        <li key={feature} className="project-feature-item">
                          <CheckCircle2 size={15} className="feature-check" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-tech-block">
                    <h4 className="project-block-label">Tech Stack</h4>
                    <div className="project-tech-pills">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="project-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-actions">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary project-btn"
                      >
                        <GitHubIcon size={16} />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-secondary project-btn"
                        onClick={() => onSelectProject(project, 'github')}
                      >
                        <GitHubIcon size={16} />
                        <span>GitHub Repo</span>
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary project-btn"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary project-btn"
                        onClick={() => onSelectProject(project, 'demo')}
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn btn-ghost project-details-btn"
                      onClick={() => onSelectProject(project, 'overview')}
                      aria-label={`View full details for ${project.title}`}
                    >
                      <Info size={16} />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
