export const BIONN_ASSETS = {
  logoWhite: '/assets/bionn-logo-white.png',
  favicon: '/assets/favicon.png',
  heroGraphic: '/assets/bionn-graphic.png',
  aboutPhoto: '/assets/about-photo.jpg',
  meityLogo: '/assets/partner-badge.png',
  patentLogo: '/assets/patent-logo.png',
  cdscoLogo: '/assets/cdsco-logo.jpg',
  chandramouliPhoto: '/assets/chandramouli.png',
  deepaPhoto: '/assets/deepa-swamy.png',
  harshithPhoto: '/assets/harshith-shankar.png',
};

export const BIONN_CONTACT = {
  brand: 'Bionn',
  company: 'Deepmouli Innovations',
  address: 'Medivalley, AMTZ Campus, Visakhapatnam, Andhra Pradesh, India - 530031',
  phone: '+91 8897208298',
  phoneHref: 'tel:+918897208298',
  email: 'contact@bionn.online',
  emailHref: 'mailto:contact@bionn.online',
  whatsappUrl:
    'https://api.whatsapp.com/send?phone=918897208298&text=Hi,%20I%20would%20like%20to%20know%20more%20about%20Bionn.',
  caareUrl: 'https://caare.in/',
  caareAppUrl: 'https://app.caare.in/',
  medrepUrl: 'https://medrep360.cc/',
  websiteUrl: 'https://bionn.online/',
  formEndpoint: 'https://formsubmit.co/ajax/contact@bionn.online',
};

export const DISCLAIMER_TEXT =
  'Not a medical device for diagnosis. Research and development stage. Accuracy not yet validated.';

export const HERO_KPIS = [
  { value: 'PPG, Temp, Motion', label: 'MVP Built (ECG Planned)' },
  { value: 'BP, HbA1c, Lipids', label: 'Research Targets (Not Validated)' },
  { value: 'TRL 5 · Pre-Revenue', label: 'CDSCO Test Licence Obtained' },
];

export const TRUST_PILLS = [
  'TRL 5 · MVP Built',
  'DPIIT-Recognised',
  'Provisional Patent Filed',
  'CDSCO Test Licence Obtained',
  'MeitY ₹5L Grant',
];

export const FOUNDER_HERITAGE = [
  {
    title: 'Contactless Vital Monitoring (Caare Healthtech)',
    desc: 'Developed India’s first rPPG-based (Remote Photoplethysmography) technology at Caare Healthtech to measure heart rate, SpO₂, and stress levels via smartphone cameras.',
  },
  {
    title: 'National Digital Health Integration (Caare Healthtech)',
    desc: 'Successfully implemented Ayushman Bharat Digital Mission (ABDM) compliance at Caare Healthtech, enabling seamless EHR interoperability.',
  },
];

export const FEATURE_PANELS = [
  {
    badge: 'Wearable Hardware & Edge DSP',
    title: 'MVP: PPG, Temperature, Motion (ECG Planned)',
    accentClass: '',
    summary:
      'Bionn is a low-cost, cuffless wrist-worn wearable for continuous vitals and AI-based HbA1c and cholesterol risk estimation.',
    bullets: [
      'MVP: PPG, temperature, motion. ECG planned.',
      'On-device DSP (ESP32 now; nRF52840 target) with quantised TFLite Micro.',
      'On-device processing; BLE sync to phone app. Clinician/cloud dashboard planned.',
      'Research-stage accuracy targets; clinical validation planned 2027.',
    ],
  },
  {
    badge: 'AI Biomarker Research (Not Validated)',
    title: 'Research Targets: BP, HbA1c & Cholesterol',
    accentClass: 'navy-accent',
    summary:
      'Research targets: BP, HbA1c, cholesterol. Not validated. AI research models are under development prior to clinical validation.',
    bullets: [
      'AI research models targeting HbA1c ±0.5 pp and cholesterol ±30 mg/dL vs lab (not yet validated).',
      'Research targets: BP, HbA1c, cholesterol (not yet validated).',
      'CDSCO test licence obtained; Class B filing after validation.',
      'Provisional patent filed; complete specification Sep 2026.',
    ],
  },
];

export const CREDENTIALS = [
  {
    name: 'MeitY ₹5L Grant',
    org: 'Government of India',
    image: BIONN_ASSETS.meityLogo,
    desc: 'Supported by a ₹5L grant under Ministry of Electronics and Information Technology (MeitY) startup initiatives.',
  },
  {
    name: 'Provisional Patent Filed',
    org: 'Intellectual Property India',
    image: BIONN_ASSETS.patentLogo,
    desc: 'Provisional patent filed; complete specification Sep 2026.',
  },
  {
    name: 'CDSCO Test Licence Obtained',
    org: 'CDSCO, Ministry of Health',
    image: BIONN_ASSETS.cdscoLogo,
    desc: 'CDSCO test licence obtained; Class B filing after validation.',
  },
];

export const STAGE_FACTS = [
  { label: 'Company Stage', value: 'Pre-revenue · MVP built · TRL 5' },
  { label: 'Incorporation & Recognition', value: 'DPIIT-recognised · Incorporated 28 Jan 2025' },
  { label: 'Grants Awarded', value: 'MeitY ₹5L · Pfizer ₹1.5L · APIS ₹15L · AP ₹10L' },
  { label: 'Institutional Traction', value: 'LOI: Aditya Birla Capital · NDA: MedUnited Hospitals' },
];

export const TEAM_MEMBERS = [
  {
    name: 'Chandramouli Samatham',
    role: 'Founder & CEO',
    photo: BIONN_ASSETS.chandramouliPhoto,
    bio: 'Leads company vision, clinical partnerships, and commercialization strategy, building on founding experience at Caare Healthtech.',
  },
  {
    name: 'Deepa Swamy Tota',
    role: 'Co-founder, Public Health',
    photo: BIONN_ASSETS.deepaPhoto,
    bio: 'Directs public health strategy, clinical study coordination, and community deployment planning across urban and rural India.',
  },
  {
    name: 'Harshith Shankar TR',
    role: 'Co-founder, Chief Data Scientist',
    photo: BIONN_ASSETS.harshithPhoto,
    bio: 'Architects multi-sensor signal processing pipelines, biomarker research models, and quantised TFLite Micro edge AI.',
  },
  {
    name: 'Engineering Team',
    role: 'Embedded, DSP & BLE App',
    photo: null,
    bio: 'Builds wrist-worn PPG/temperature/motion hardware, ESP32/nRF52840 firmware, on-device DSP, and BLE mobile synchronization.',
  },
];

export const SUPPORT_PILLARS = [
  {
    id: 'proactive',
    title: 'Research-Stage Vital & Risk Tracking',
    desc: 'Continuous cuffless wrist-worn PPG, temperature, and motion capture with AI research models for HbA1c and cholesterol risk estimation (not yet validated).',
  },
  {
    id: 'accessible',
    title: 'Low-Cost Wearable Architecture',
    desc: 'Engineered as a low-cost wrist-worn wearable with ESP32 MVP hardware, nRF52840 target platform, and ECG sensing planned.',
  },
  {
    id: 'privacy',
    title: 'On-Device DSP & BLE Sync',
    desc: 'On-device DSP with quantised TFLite Micro and BLE sync to the phone app; clinician and cloud dashboard planned.',
  },
];

export const SUPPORT_STATS = [
  { value: 'TRL 5', label: 'Technology Readiness' },
  { value: 'MVP Built', label: 'PPG, Temp & Motion' },
  { value: 'Test Licence', label: 'CDSCO Obtained' },
  { value: '2027', label: 'Clinical Validation Planned' },
];
