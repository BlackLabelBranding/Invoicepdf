import { DEFAULT_BUSINESS_TYPE } from './businessTypes';

export const defaultBusinessProfile = {
  businessType: DEFAULT_BUSINESS_TYPE,

  // Free tool should be generic
  businessName: 'Proposal Generator',
  tagline: 'Create a quote, estimate, proposal, or invoice in minutes.',

  // Keep logo optional for free tool (clean UI)
  logoUrl: '',

  // ✅ Black Label watermark
  watermarkUrl: 'https://xopcttkrmjvwdddawdaa.supabase.co/storage/v1/object/public/Logos/black%20label%20black.png',

  contactLines: [],
  filenamePrefix: 'Document',

  // Used in the PDF footer
  footerTagline: 'Designed with Black Label Branding',
};

export function loadBusinessProfile() {
  // Free tool: return a constant profile
  return defaultBusinessProfile;
}

export function saveBusinessProfile() {
  // no-op for free tool
}

export function sanitizeFilePart(value) {
  return String(value || '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-]/g, '')
    .slice(0, 60);
}
