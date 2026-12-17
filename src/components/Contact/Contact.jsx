import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../Icons/BrandIcons';
import { CONTACT_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import { useReveal } from '../../hooks/useReveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please write a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

const CHANNEL_ICONS = {
  email: Mail,
  phone: Phone,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

export function Contact() {
  const { ref, isVisible } = useReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    setSubmittedPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
    setFormData(INITIAL_FORM);
  };

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const contactEntries = Object.entries(CONTACT_LINKS);

  return (
    <section id="contact" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">
            <MessageSquare size={14} />
            <span>Contact</span>
          </span>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Interested in connecting with {PERSONAL_INFO.name} regarding Full Stack Web
            Development, MERN projects, or learning opportunities? Send a message below.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Channels Column */}
          <div className="contact-channels">
            {contactEntries.map(([key, item]) => {
              const Icon = CHANNEL_ICONS[key] || Mail;
              const isCopied = copiedKey === key;

              return (
                <article key={key} className="contact-channel-card glass-card">
                  <div className="channel-top">
                    <div className="channel-icon">
                      <Icon size={20} />
                    </div>
                    <div className="channel-meta">
                      <div className="channel-label-row">
                        <h3>{item.label}</h3>
                        {item.isPlaceholder && (
                          <span className="placeholder-tag" title={item.placeholderHint}>
                            Placeholder
                          </span>
                        )}
                      </div>
                      <p className="channel-value">{item.displayValue}</p>
                    </div>
                  </div>

                  <div className="channel-actions">
                    <button
                      type="button"
                      className="channel-action-btn"
                      onClick={() => handleCopy(key, item.displayValue)}
                    >
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>

                    {item.href && !item.isPlaceholder ? (
                      <a
                        href={item.href}
                        target={key === 'email' || key === 'phone' ? undefined : '_blank'}
                        rel={key === 'email' || key === 'phone' ? undefined : 'noopener noreferrer'}
                        className="channel-action-btn primary"
                      >
                        <ExternalLink size={14} />
                        <span>Open {item.label}</span>
                      </a>
                    ) : (
                      <span className="channel-hint">{item.placeholderHint}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Validated Contact Form Column */}
          <div className="contact-form-card glass-card">
            <h3 className="form-card-title">Send a Message</h3>
            <p className="form-card-subtitle">
              All fields are validated before submission.
            </p>

            {submittedPayload ? (
              <div className="form-success-box" role="status">
                <CheckCircle2 size={28} className="success-icon" />
                <h4>Message Validated &amp; Prepared</h4>
                <p>
                  Thank you, <strong>{submittedPayload.name}</strong>! Your message regarding{' '}
                  <strong>&ldquo;{submittedPayload.subject}&rdquo;</strong> passed validation.
                </p>
                <p className="form-backend-note">
                  Note: This static portfolio runs without a backend server. Connect Formspree,
                  EmailJS, or a Vercel Serverless Function to deliver emails automatically.
                </p>
                <div className="form-success-actions">
                  {CONTACT_LINKS.email.href && !CONTACT_LINKS.email.isPlaceholder && (
                    <a
                      href={`mailto:${CONTACT_LINKS.email.displayValue}?subject=${encodeURIComponent(
                        submittedPayload.subject
                      )}&body=${encodeURIComponent(
                        `From: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`
                      )}`}
                      className="btn btn-primary"
                    >
                      <Mail size={16} />
                      <span>Open in Email App</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmittedPayload(null)}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="contact-name">
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={errors.name ? 'has-error' : ''}
                    />
                    {errors.name && (
                      <span id="error-name" className="field-error" role="alert">
                        <AlertCircle size={13} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={errors.email ? 'has-error' : ''}
                    />
                    {errors.email && (
                      <span id="error-email" className="field-error" role="alert">
                        <AlertCircle size={13} />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration, internship, or inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className={errors.subject ? 'has-error' : ''}
                  />
                  {errors.subject && (
                    <span id="error-subject" className="field-error" role="alert">
                      <AlertCircle size={13} />
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message here (minimum 10 characters)..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={errors.message ? 'has-error' : ''}
                  />
                  {errors.message && (
                    <span id="error-message" className="field-error" role="alert">
                      <AlertCircle size={13} />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-primary form-submit-btn">
                  <Send size={17} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
