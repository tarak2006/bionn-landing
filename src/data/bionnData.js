export const BIONN_ASSETS = {
  logoDark: '/assets/bionn-logo-dark.png',
  logoWhite: '/assets/bionn-logo-white.png',
  favicon: '/assets/favicon.png',
  heroGraphic: '/assets/bionn-graphic.png',
  aboutPhoto: '/assets/about-photo.jpg',
  meityLogo: '/assets/partner-badge.png',
  patentLogo: '/assets/patent-logo.png',
  cdscoLogo: '/assets/cdsco-logo.jpg',
  analogDevicesLogo: '/assets/analog-devices-logo.png',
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

export const HERO_KPIS = [
  { value: 'ECG, BP, SpO₂', label: 'Multi-Sensor Fusion & Temp' },
  { value: 'HbA1c & Cholesterol', label: 'AI Biomarker Prediction' },
  { value: 'On-Device AI', label: 'No Raw Data Transmission' },
];

export const TRUST_PILLS = [
  'Provisional Patent',
  'MD-13 License',
  'NDA with Analog Devices',
  'MeitY',
  'ABDM Compliance',
];

export const ABOUT_HERITAGE = [
  {
    title: 'Contactless Vital Monitoring',
    desc: 'Developed India’s first rPPG-based (Remote Photoplethysmography) technology to measure heart rate, SpO₂, and stress levels via smartphone cameras.',
  },
  {
    title: 'National Digital Health Integration',
    desc: 'Successfully implemented Ayushman Bharat Digital Mission (ABDM) compliance, enabling seamless EHR interoperability.',
  },
];

export const FEATURE_PANELS = [
  {
    badge: 'Multi-Sensor Fusion',
    title: 'Continuous Wearable Monitoring',
    accentClass: '',
    summary:
      'Bionn combines multi-sensor fusion (ECG, BP, SpO₂, temperature) in a single, affordable wearable, something no existing consumer or clinical device offers. Unlike episodic tests or unreliable wearables, it delivers continuous, non-invasive, medical-grade monitoring at a fraction of the cost.',
    bullets: [
      'Sensor data captured continuously (ECG, BP, SpO₂, temperature)',
      'Edge processing on device',
      'Smartphone App: AI analysis and visualization',
      'Smartphone App: Cloud dashboard and doctor interface',
    ],
  },
  {
    badge: 'AI Biomarker Prediction',
    title: 'Clinical Accuracy & Accessibility',
    accentClass: 'navy-accent',
    summary:
      'Backed by a provisional patent, MD-13 license, and NDA with Analog Devices, Bionn’s uniqueness lies in bridging the gap between clinical accuracy and everyday accessibility, enabling preventive healthcare at scale.',
    bullets: [
      'AI-driven biomarker prediction for HbA1c risk and cholesterol trends',
      'Continuous, non-invasive, medical-grade monitoring at a fraction of the cost',
      'Bridging the gap between clinical accuracy and everyday accessibility',
      'Enabling preventive healthcare at scale',
    ],
  },
];

export const CREDENTIALS = [
  {
    name: 'MeitY',
    org: 'Government of India',
    image: BIONN_ASSETS.meityLogo,
    desc: 'Ministry of Electronics and Information Technology, Government of India.',
  },
  {
    name: 'Provisional Patent',
    org: 'Intellectual Property India',
    image: BIONN_ASSETS.patentLogo,
    desc: 'Backed by a provisional patent for multi-sensor fusion and AI-driven biomarker prediction.',
  },
  {
    name: 'MD-13 License',
    org: 'CDSCO, Ministry of Health',
    image: BIONN_ASSETS.cdscoLogo,
    desc: 'Backed by an MD-13 license from the Central Drugs Standard Control Organisation (CDSCO).',
  },
  {
    name: 'NDA with Analog Devices',
    org: 'Analog Devices',
    image: BIONN_ASSETS.analogDevicesLogo,
    desc: 'Backed by a Non-Disclosure Agreement (NDA) with Analog Devices.',
  },
];

export const SUPPORT_PILLARS = [
  {
    id: 'proactive',
    title: 'Proactive Care',
    desc: 'Detects early signs of cardiovascular and metabolic risks.',
  },
  {
    id: 'accessible',
    title: 'Accessible',
    desc: 'Works on low-cost devices, offline-capable for rural use.',
  },
  {
    id: 'privacy',
    title: 'Privacy-First',
    desc: 'On-device AI processing (no raw data transmission).',
  },
];

export const SUPPORT_STATS = [
  { value: '4-in-1', label: 'ECG, BP, SpO₂ & Temp' },
  { value: 'AI', label: 'HbA1c & Cholesterol' },
  { value: 'MD-13', label: 'CDSCO License' },
  { value: 'ABDM', label: 'EHR Interoperability' },
];
