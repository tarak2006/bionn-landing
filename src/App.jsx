import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import {
  ABOUT_HERITAGE,
  BIONN_ASSETS,
  BIONN_CONTACT,
  CREDENTIALS,
  FEATURE_PANELS,
  HERO_KPIS,
  SUPPORT_PILLARS,
  SUPPORT_STATS,
  TRUST_PILLS,
} from './data/bionnData';

const PILLAR_ICONS = {
  proactive: Activity,
  accessible: WifiOff,
  privacy: ShieldCheck,
};

export default function App() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', companyTrap: '' });
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  const updateField = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (formStatus.state !== 'idle') {
      setFormStatus({ state: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const cleanName = formState.name.trim();
    const cleanEmail = formState.email.trim();
    const cleanMessage = formState.message.trim();
    return `mailto:${BIONN_CONTACT.email}?subject=${encodeURIComponent(
      `Bionn Inquiry from ${cleanName || 'Website Visitor'}`
    )}&body=${encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus.state === 'submitting') return;

    // Honeypot check to block automated bot submissions
    if (formState.companyTrap) {
      setFormStatus({ state: 'sent', message: 'Thank you. Your inquiry has been received.' });
      return;
    }

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setFormStatus({ state: 'error', message: 'Please fill in Name, Email, and Message.' });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      setFormStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setFormStatus({ state: 'submitting', message: '' });

    try {
      const response = await fetch(BIONN_CONTACT.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Bionn Website Inquiry from ${name}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isOk = response.ok && data.success !== false && data.success !== 'false';

      if (!isOk) {
        setFormStatus({
          state: 'error',
          message:
            data.message ||
            `Could not deliver automatically right now. Please use the email button below to send directly to ${BIONN_CONTACT.email}.`,
        });
        return;
      }

      setFormStatus({
        state: 'sent',
        message: `Thank you, ${name}. Your message has been sent to ${BIONN_CONTACT.email}.`,
      });
      setFormState({ name: '', email: '', message: '', companyTrap: '' });
    } catch {
      setFormStatus({
        state: 'error',
        message: `Network error while sending. Please send directly to ${BIONN_CONTACT.email} using your email app.`,
      });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        {/* 1. HERO (CAARE THEME) */}
        <section className="ags-hero" id="home">
          <div className="container">
            <div className="ags-hero-grid">
              <div>
                <div className="eyebrow-chip">
                  <Cpu size={15} />
                  <span>Deepmouli Innovations • bionn.online</span>
                </div>
                <h1 className="hero-h1">
                  Our Mission: <span>Contactless</span> Health Monitoring for Everyone.
                </h1>
                <p className="hero-lead">
                  To democratize healthcare by making advanced, contactless health monitoring
                  accessible to everyone, anytime, anywhere.
                </p>
                <div className="btn-row">
                  <a className="btn-primary-ags" href="#contacts">
                    <span>Just Do It!</span>
                    <ArrowRight size={17} />
                  </a>
                  <a className="btn-navy-ags" href="#features">
                    <span>Explore Features</span>
                    <ArrowRight size={17} />
                  </a>
                  <a
                    className="btn-secondary-ags"
                    href={BIONN_CONTACT.caareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Caare</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div className="hero-visual-stack">
                <div className="hero-photo-frame hero-photo-fit">
                  <img
                    src={BIONN_ASSETS.heroGraphic}
                    alt="Bionn Multi-Sensor Fusion Wearable, Edge AI Processing and Biomarker Prediction"
                  />
                </div>
                <div className="hero-floating-kpi">
                  {HERO_KPIS.map((kpi) => (
                    <div className="kpi-cell" key={kpi.value}>
                      <strong>{kpi.value}</strong>
                      <span>{kpi.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST STRIP */}
        <div className="trust-strip">
          <div className="container">
            <div className="trust-strip-inner">
              <span className="trust-label">Regulatory, IP &amp; Ecosystem Backing</span>
              <div className="trust-badges">
                {TRUST_PILLS.map((pill) => (
                  <a className="trust-pill" href="#credentials" key={pill}>
                    <span className="trust-dot" />
                    <span>{pill}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. ABOUT */}
        <section className="sec" id="about">
          <div className="container">
            <div className="sub-hero-grid">
              <div className="hero-photo-frame">
                <img
                  src={BIONN_ASSETS.aboutPhoto}
                  alt="Clinician conducting assisted teleconsultation with patient"
                  style={{ maxHeight: '470px' }}
                />
              </div>

              <div>
                <span className="sec-kicker">About</span>
                <h2 className="sec-title">
                  Deepmouli Innovations: Pioneering the Future of AI-Driven Health Monitoring
                </h2>
                <p className="sec-desc" style={{ marginBottom: '1.5rem' }}>
                  Our founding team brings proven expertise from{' '}
                  <a
                    href={BIONN_CONTACT.caareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--bionn-accent)', fontWeight: 700 }}
                  >
                    Caare Healthtech
                  </a>
                  , where we pioneered:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.65rem' }}>
                  {ABOUT_HERITAGE.map((item) => (
                    <div className="callout-box" key={item.title}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                        <CheckCircle2 size={18} color="#67B8FF" style={{ flexShrink: 0 }} />
                        <strong style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>
                          {item.title}
                        </strong>
                      </div>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-body)', lineHeight: 1.58 }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="btn-row">
                  <a className="btn-primary-ags" href="#features">
                    <span>Explore Features</span>
                    <ArrowRight size={16} />
                  </a>
                  <a
                    className="btn-secondary-ags"
                    href={BIONN_CONTACT.caareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Caare Healthtech</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURES */}
        <section className="sec bg-gray" id="features">
          <div className="container">
            <div className="sec-header">
              <span className="sec-kicker">Features</span>
              <h2 className="sec-title">Bridging Clinical Accuracy and Everyday Accessibility</h2>
              <p className="sec-desc">
                Bionn combines multi-sensor fusion (ECG, BP, SpO₂, temperature) with AI-driven
                biomarker prediction (HbA1c, cholesterol) in a single, affordable wearable,
                delivering continuous, non-invasive, medical-grade monitoring at a fraction of the
                cost.
              </p>
            </div>

            <div className="products-split">
              {FEATURE_PANELS.map((panel) => (
                <div className={`product-panel-uniform ${panel.accentClass}`} key={panel.title}>
                  <div>
                    <span className={`product-badge-tag ${panel.accentClass ? 'navy' : ''}`}>
                      {panel.badge}
                    </span>
                    <h3
                      className="card-title"
                      style={{ fontSize: '1.45rem', marginTop: '0.7rem', marginBottom: '0.65rem' }}
                    >
                      {panel.title}
                    </h3>
                    <p className="card-text" style={{ marginBottom: '0.85rem' }}>
                      {panel.summary}
                    </p>
                    <ul className="product-bullets-clean">
                      {panel.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckCircle2
                            size={16}
                            color={panel.accentClass ? '#93C5FD' : '#67B8FF'}
                            style={{ flexShrink: 0, marginTop: '3px' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      marginTop: '1.5rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-light)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Provisional Patent, MD-13 License &amp; NDA with Analog Devices
                    </span>
                    <a
                      className={panel.accentClass ? 'btn-navy-ags' : 'btn-primary-ags'}
                      style={{ padding: '0.55rem 1.25rem', fontSize: '0.86rem' }}
                      href="#contacts"
                    >
                      <span>Contact Us</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. REGULATORY, IP & PARTNERS */}
        <section className="sec" id="credentials">
          <div className="container">
            <div className="sec-header">
              <span className="sec-kicker">Recognition &amp; Backing</span>
              <h2 className="sec-title">Backed by Patent, MD-13 License &amp; Analog Devices NDA</h2>
              <p className="sec-desc">
                Backed by MeitY, a provisional patent, CDSCO MD-13 license, and NDA with Analog
                Devices.
              </p>
            </div>

            <div className="grid-4">
              {CREDENTIALS.map((cred) => (
                <div className="media-card" key={cred.name}>
                  <img
                    className="img-contain"
                    src={cred.image}
                    alt={`${cred.name}, ${cred.org}`}
                    style={{ height: '165px' }}
                  />
                  <div className="media-card-body">
                    <span className="sec-kicker" style={{ marginBottom: '0.25rem' }}>
                      {cred.org}
                    </span>
                    <h3 className="card-title" style={{ fontSize: '1.05rem' }}>
                      {cred.name}
                    </h3>
                    <p className="card-text" style={{ fontSize: '0.87rem', marginBottom: 0 }}>
                      {cred.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SUPPORT (DARK NAVY BAND MATCHING CAARE) */}
        <section className="sec bg-dark" id="support">
          <div className="container">
            <div className="sec-header">
              <span className="sec-kicker" style={{ color: '#67B8FF' }}>
                Support
              </span>
              <h2 className="sec-title">Proactive Care, Accessible &amp; Privacy-First</h2>
              <p className="sec-desc">
                Enabling preventive healthcare at scale across urban and rural communities.
              </p>
            </div>

            <div className="grid-3" style={{ marginBottom: '3rem' }}>
              {SUPPORT_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <div className="dark-pillar-card" key={pillar.id}>
                    <div className="dark-pillar-icon">
                      <Icon size={22} />
                    </div>
                    <h3 className="dark-pillar-title">{pillar.title}</h3>
                    <p className="dark-pillar-text">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            <div
              className="stats-grid-4"
              style={{ paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}
            >
              {SUPPORT_STATS.map((st) => (
                <div key={st.label}>
                  <div className="stat-num">{st.value}</div>
                  <div className="stat-lbl">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CONTACTS (MATCHING CAARE) */}
        <section id="contacts">
          <div className="contact-cards-band">
            <div className="container">
              <div className="sec-header" style={{ marginBottom: '2rem' }}>
                <span className="sec-kicker">Contacts</span>
                <h2 className="sec-title">Get in Touch with Deepmouli Innovations</h2>
                <p className="sec-desc">
                  You will find the latest information about us on this page. Our company is
                  constantly evolving and growing. We provide a wide range of services. Our mission
                  is to provide the best solution that helps everyone.
                </p>
              </div>

              <div className="contact-info-grid-4">
                <div className="contact-info-card">
                  <div className="contact-card-head">
                    <span className="contact-icon-ring">
                      <MapPin size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="contact-card-title">Address</h3>
                      <div className="contact-card-sub">Visit us at :</div>
                    </div>
                  </div>
                  <p className="contact-card-val">{BIONN_CONTACT.address}</p>
                </div>

                <div className="contact-info-card">
                  <div className="contact-card-head">
                    <span className="contact-icon-ring">
                      <PhoneCall size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="contact-card-title">Phone</h3>
                      <div className="contact-card-sub">Call us on :</div>
                    </div>
                  </div>
                  <p className="contact-card-val">
                    <a href={BIONN_CONTACT.phoneHref}>{BIONN_CONTACT.phone}</a>
                  </p>
                </div>

                <div className="contact-info-card">
                  <div className="contact-card-head">
                    <span className="contact-icon-ring">
                      <Mail size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="contact-card-title">Email</h3>
                      <div className="contact-card-sub">Mail address :</div>
                    </div>
                  </div>
                  <p className="contact-card-val">
                    <a href={BIONN_CONTACT.emailHref}>{BIONN_CONTACT.email}</a>
                  </p>
                </div>

                <div className="contact-info-card">
                  <div className="contact-card-head">
                    <span className="contact-icon-ring">
                      <Globe size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="contact-card-title">Caare</h3>
                      <div className="contact-card-sub">Founding team :</div>
                    </div>
                  </div>
                  <p className="contact-card-val">
                    <a href={BIONN_CONTACT.caareUrl} target="_blank" rel="noopener noreferrer">
                      caare.in ↗
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="sec" style={{ borderBottom: 'none' }}>
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'center', gap: '2.75rem' }}>
                <div>
                  <span className="sec-kicker">Contacts</span>
                  <h2 className="sec-title">Contact Us</h2>
                  <p className="sec-desc" style={{ marginBottom: '1.5rem' }}>
                    If you want to contact us, please fill the contact form on this page or reach
                    us directly via phone or email.
                  </p>
                  <div className="callout-box" style={{ marginBottom: '1.5rem' }}>
                    <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                      {BIONN_CONTACT.company}
                    </strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
                      {BIONN_CONTACT.address}
                    </span>
                  </div>
                  <div className="btn-row">
                    <a
                      className="btn-navy-ags"
                      href={BIONN_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight size={16} />
                    </a>
                    <a className="btn-secondary-ags" href={BIONN_CONTACT.emailHref}>
                      <span>{BIONN_CONTACT.email}</span>
                      <Mail size={15} />
                    </a>
                  </div>
                </div>

                <div className="form-card">
                  <h3 className="card-title">Send Us a Message</h3>
                  <p className="card-text" style={{ marginBottom: '1.25rem' }}>
                    Write to {BIONN_CONTACT.email}.
                  </p>
                  <form onSubmit={handleSubmit} noValidate>
                    <input
                      type="text"
                      name="companyTrap"
                      value={formState.companyTrap}
                      onChange={(e) => updateField('companyTrap', e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                    />
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">
                        Name <span style={{ color: '#F87171' }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        className="form-input"
                        type="text"
                        placeholder="Your name"
                        required
                        value={formState.name}
                        onChange={(e) => updateField('name', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">
                        Email <span style={{ color: '#F87171' }}>*</span>
                      </label>
                      <input
                        id="contact-email"
                        className="form-input"
                        type="email"
                        placeholder="Your email"
                        required
                        value={formState.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">
                        Message <span style={{ color: '#F87171' }}>*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        className="form-input"
                        rows="4"
                        placeholder="Your message"
                        required
                        value={formState.message}
                        onChange={(e) => updateField('message', e.target.value)}
                      />
                    </div>
                    <button
                      className="btn-primary-ags"
                      type="submit"
                      disabled={formStatus.state === 'submitting'}
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        opacity: formStatus.state === 'submitting' ? 0.75 : 1,
                        cursor: formStatus.state === 'submitting' ? 'wait' : 'pointer',
                      }}
                    >
                      <span>{formStatus.state === 'submitting' ? 'Sending...' : 'Submit'}</span>
                      <ArrowRight size={16} />
                    </button>
                    {formStatus.state === 'sent' && (
                      <div
                        role="status"
                        style={{
                          marginTop: '1rem',
                          padding: '0.85rem 1rem',
                          borderRadius: '8px',
                          background: 'var(--bionn-accent-soft)',
                          border: '1px solid var(--border-accent)',
                          color: '#FFFFFF',
                          fontSize: '0.86rem',
                          fontWeight: 600,
                        }}
                      >
                        {formStatus.message}
                      </div>
                    )}
                    {formStatus.state === 'error' && (
                      <div
                        role="alert"
                        style={{
                          marginTop: '1rem',
                          padding: '0.85rem 1rem',
                          borderRadius: '8px',
                          background: 'rgba(239, 68, 68, 0.14)',
                          border: '1px solid rgba(248, 113, 113, 0.35)',
                          color: '#FCA5A5',
                          fontSize: '0.86rem',
                          fontWeight: 600,
                        }}
                      >
                        <div>{formStatus.message}</div>
                        <a
                          href={buildMailtoHref()}
                          style={{
                            display: 'inline-block',
                            marginTop: '0.45rem',
                            color: '#FFFFFF',
                            textDecoration: 'underline',
                          }}
                        >
                          Open in your email app ({BIONN_CONTACT.email})
                        </a>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
