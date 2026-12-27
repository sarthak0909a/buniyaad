import { describe, expect, it } from 'vitest';
import {
  isValidEmail,
  isValidHttpUrl,
  isValidIndianPhone,
  normalizeIndianPhone,
  validateCallbackForm,
  validateCareersForm,
  validateContactForm,
  validateEstimateLeadForm,
} from '@/lib/validation';

describe('lead form validation', () => {
  it('validates and normalizes Indian mobile numbers', () => {
    expect(isValidIndianPhone('9876543210')).toBe(true);
    expect(isValidIndianPhone('+91 98765 43210')).toBe(true);
    expect(isValidIndianPhone('09876543210')).toBe(true);
    expect(isValidIndianPhone('1234567890')).toBe(false);
    expect(isValidIndianPhone('98765')).toBe(false);
    expect(normalizeIndianPhone('+919876543210')).toBe('+91 98765 43210');
  });

  it('validates emails and http(s) URLs', () => {
    expect(isValidEmail('aarav@example.com')).toBe(true);
    expect(isValidEmail('bad-email')).toBe(false);
    expect(isValidHttpUrl('https://github.com/sarthak0909a')).toBe(true);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
  });

  it('blocks honeypot spam submissions', () => {
    expect(validateCallbackForm({ name: 'Bot', phone: '9876543210', website: 'spam.test' })._form).toBe('spam');
  });

  it('catches missing fields across callback, contact, careers, and estimate forms', () => {
    expect(validateCallbackForm({ name: 'A', phone: '123' })).toEqual({
      name: 'nameRequired',
      phone: 'phoneInvalid',
    });

    expect(
      validateContactForm({
        name: 'Aarav',
        phone: '9876543210',
        email: 'bad',
        city: '',
        message: 'short',
      })
    ).toEqual({
      email: 'emailInvalid',
      city: 'cityRequired',
      message: 'messageRequired',
    });

    expect(
      validateCareersForm({
        name: 'Aarav',
        phone: '9876543210',
        email: 'aarav@example.com',
        portfolio: 'not-a-url',
        note: 'hi',
      })
    ).toEqual({
      portfolio: 'urlInvalid',
      note: 'noteRequired',
    });

    // Estimate form email is optional
    expect(
      validateEstimateLeadForm({ name: 'Aarav', phone: '9876543210', email: '' })
    ).toEqual({});
  });
});
