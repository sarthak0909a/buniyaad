export type LeadKind = 'callback' | 'contact' | 'careers' | 'estimate';

export interface LeadPayload {
  id: string;
  kind: LeadKind;
  submittedAt: string;
  locale: 'en' | 'hi';
  name: string;
  phone?: string;
  email?: string;
  city?: string;
  details: Record<string, string>;
}

export interface ValidationErrors {
  [field: string]: string;
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '').replace(/^\+91/, '').replace(/^0/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[\s\-()]/g, '').replace(/^\+91/, '').replace(/^0/, '');
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSpamHoneypot(value: string | undefined): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function validateCallbackForm(values: {
  name: string;
  phone: string;
  website?: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (isSpamHoneypot(values.website)) {
    errors._form = 'spam';
    return errors;
  }
  if (values.name.trim().length < 2) errors.name = 'nameRequired';
  if (!isValidIndianPhone(values.phone)) errors.phone = 'phoneInvalid';
  return errors;
}

export function validateContactForm(values: {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  website?: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (isSpamHoneypot(values.website)) {
    errors._form = 'spam';
    return errors;
  }
  if (values.name.trim().length < 2) errors.name = 'nameRequired';
  if (!isValidIndianPhone(values.phone)) errors.phone = 'phoneInvalid';
  if (!isValidEmail(values.email)) errors.email = 'emailInvalid';
  if (values.city.trim().length < 2) errors.city = 'cityRequired';
  if (values.message.trim().length < 10) errors.message = 'messageRequired';
  return errors;
}

export function validateCareersForm(values: {
  name: string;
  email: string;
  phone: string;
  portfolio: string;
  note: string;
  website?: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (isSpamHoneypot(values.website)) {
    errors._form = 'spam';
    return errors;
  }
  if (values.name.trim().length < 2) errors.name = 'nameRequired';
  if (!isValidEmail(values.email)) errors.email = 'emailInvalid';
  if (!isValidIndianPhone(values.phone)) errors.phone = 'phoneInvalid';
  if (!isValidHttpUrl(values.portfolio)) errors.portfolio = 'urlInvalid';
  if (values.note.trim().length < 10) errors.note = 'noteRequired';
  return errors;
}

export function validateEstimateLeadForm(values: {
  name: string;
  phone: string;
  email: string;
  website?: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (isSpamHoneypot(values.website)) {
    errors._form = 'spam';
    return errors;
  }
  if (values.name.trim().length < 2) errors.name = 'nameRequired';
  if (!isValidIndianPhone(values.phone)) errors.phone = 'phoneInvalid';
  if (values.email.trim().length > 0 && !isValidEmail(values.email)) {
    errors.email = 'emailInvalid';
  }
  return errors;
}

export const LEADS_STORAGE_KEY = 'buniyaad_demo_leads_v1';

export function loadStoredLeads(): LeadPayload[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLeadLocally(lead: LeadPayload): void {
  if (typeof window === 'undefined') return;
  const existing = loadStoredLeads();
  const next = [lead, ...existing].slice(0, 50);
  window.localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(next));
}

export function clearStoredLeads(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(LEADS_STORAGE_KEY);
}

export async function submitLead(
  payload: Omit<LeadPayload, 'id' | 'submittedAt'>
): Promise<{ mode: 'webhook' | 'local'; lead: LeadPayload }> {
  const lead: LeadPayload = {
    ...payload,
    id: `LD-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
  };

  const endpoint = import.meta.env.PUBLIC_LEAD_ENDPOINT as string | undefined;
  if (endpoint && endpoint.trim().length > 0) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
    if (!res.ok) {
      throw new Error(`Lead endpoint returned HTTP ${res.status}`);
    }
    saveLeadLocally(lead);
    return { mode: 'webhook', lead };
  }

  saveLeadLocally(lead);
  return { mode: 'local', lead };
}
