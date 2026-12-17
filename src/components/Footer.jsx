import { BIONN_ASSETS, BIONN_CONTACT } from '../data/bionnData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src={BIONN_ASSETS.logoWhite}
              alt="Bionn - Deepmouli Innovations"
              style={{ height: '48px', width: 'auto', marginBottom: '1rem' }}
            />
            <p style={{ lineHeight: 1.65, color: '#CBD5E1', marginBottom: '1rem' }}>
              To democratize healthcare by making advanced, contactless health monitoring accessible
              to everyone, anytime, anywhere.
            </p>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.55 }}>
              <strong style={{ color: '#FFFFFF' }}>{BIONN_CONTACT.company}</strong>
              <br />
              {BIONN_CONTACT.address}
            </p>
          </div>

          <div>
            <div className="footer-head">Navigation</div>
            <ul className="footer-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#credentials">Recognition</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Caare Ecosystem</div>
            <ul className="footer-list">
              <li>
                <a href={BIONN_CONTACT.caareUrl} target="_blank" rel="noopener noreferrer">
                  Caare ↗
                </a>
              </li>
              <li>
                <a href={BIONN_CONTACT.caareAppUrl} target="_blank" rel="noopener noreferrer">
                  Caare Super App ↗
                </a>
              </li>
              <li>
                <a href={BIONN_CONTACT.medrepUrl} target="_blank" rel="noopener noreferrer">
                  MedRep 360 ↗
                </a>
              </li>
              <li>
                <a href={BIONN_CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer">
                  bionn.online ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Contacts</div>
            <ul className="footer-list">
              <li>
                <a href={BIONN_CONTACT.phoneHref}>{BIONN_CONTACT.phone}</a>
              </li>
              <li>
                <a href={BIONN_CONTACT.emailHref}>{BIONN_CONTACT.email}</a>
              </li>
              <li>
                <a href={BIONN_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              </li>
              <li style={{ color: '#94A3B8', fontSize: '0.82rem' }}>
                Medivalley, AMTZ Campus, Visakhapatnam
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 {BIONN_CONTACT.company} (Bionn). All rights reserved.</div>
          <div>
            <span>Medivalley, AMTZ Campus, Visakhapatnam, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
