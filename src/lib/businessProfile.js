import { DEFAULT_BUSINESS_TYPE } from './businessTypes';

export const defaultBusinessProfile = {
  businessType: 'generic',                 // use a generic template
  businessName: 'Proposal Generator',      // NOT a business name
  tagline: 'Create an estimate and download a PDF',

  // Black Label watermark (use your portal-safe hosted logo)
  logoUrl: '',                             // keep header clean (optional)
  watermarkUrl: 'PUT_BLACK_LABEL_LOGO_URL_HERE',

  contactLines: [],
  filenamePrefix: 'Proposal',

  // Upsell/footer
  footerTagline: 'Designed with Black Label Branding',
};

export function loadBusinessProfile() {
  return defaultBusinessProfile;
}

export function saveBusinessProfile() {
  // no-op for the free tool
}

export function sanitizeFilePart(value) {
  return String(value || '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-]/g, '')
    .slice(0, 60);
}
