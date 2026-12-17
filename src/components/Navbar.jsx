import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BIONN_ASSETS, BIONN_CONTACT } from '../data/bionnData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Support', href: '#support' },
  { label: 'Caare', href: BIONN_CONTACT.caareUrl, external: true },
  { label: 'Contacts', href: '#contacts' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand-link" href="#home" onClick={() => setMobileOpen(false)}>
          <img src={BIONN_ASSETS.logoWhite} alt="Bionn Logo" />
          <span className="brand-divider" aria-hidden="true" />
          <span>
            <span className="brand-sub">Deepmouli Innovations</span>
            <span className="brand-name">Health Monitoring AI</span>
          </span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li className="nav-item" key={item.label}>
              {item.external ? (
                <a
                  className="nav-trigger"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <a className="nav-trigger" href={item.href}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-cta-group">
          <a
            className="btn-outline-nav"
            href={BIONN_CONTACT.caareUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Caare Ecosystem</span>
            <ArrowUpRight size={14} />
          </a>
          <a className="btn-emerald-nav" href="#contacts">
            Get In Touch
          </a>
        </div>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) =>
          item.external ? (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              {item.label} ↗
            </a>
          ) : (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          )
        )}
      </div>
    </header>
  );
}
