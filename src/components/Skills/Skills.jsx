import { useState } from 'react';
import {
  Braces,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './Skills.css';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  database: Database,
  tools: Wrench,
  ai: Sparkles,
};

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Databases' },
  { id: 'tools', label: 'Tools' },
  { id: 'ai', label: 'AI' },
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref, isVisible } = useReveal();

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="skills-top-row">
          <div className="section-header skills-header-block">
            <span className="section-eyebrow">
              <Layers size={14} />
              <span>Technical Skills</span>
            </span>
            <h2 className="section-title">
              Technologies &amp; <span className="gradient-text">Developer Toolkit</span>
            </h2>
            <p className="section-subtitle">
              Focused on the MERN stack and modern development workflows to build full-stack web
              applications from UI to database.
            </p>
          </div>

          <div className="skills-filter-group" role="tablist" aria-label="Filter skills by category">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`skills-filter-btn ${activeFilter === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`skills-categories-grid ${activeFilter !== 'all' ? 'is-single' : ''}`}>
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Braces;
            return (
              <article key={category.id} className={`skill-category-card glass-card accent-${category.accent}`}>
                <div className="skill-card-head">
                  <div className="skill-card-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-desc">{category.description}</p>
                  </div>
                </div>

                <div className="skill-items-grid">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-item-pill">
                      <div className="skill-item-top">
                        <TerminalSquare size={14} className="skill-item-marker" />
                        <span className="skill-item-name">{skill.name}</span>
                      </div>
                      <span className="skill-item-tag">{skill.tag}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
