import { useState, type SyntheticEvent } from 'react';
import {
  normalizeIndianPhone,
  submitLead,
  validateCallbackForm,
  validateCareersForm,
  validateContactForm,
  type ValidationErrors,
} from '@/lib/validation';
import { getTranslations } from '@/i18n';
import { localizePath, type Locale } from '@/lib/url';

type TabKey = 'callback' | 'contact' | 'careers';

interface LeadFormsProps {
  locale: Locale;
}

export default function LeadForms({ locale }: LeadFormsProps) {
  const t = getTranslations(locale);
  const [tab, setTab] = useState<TabKey>('callback');

  // Shared fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');

  // Tab-specific fields
  const [timeSlot, setTimeSlot] = useState<string>(t.contact.timeSlots[0]);
  const [city, setCity] = useState('');
  const [projectType, setProjectType] = useState<string>(t.contact.projectTypes[0]);
  const [budget, setBudget] = useState<string>(t.contact.budgetRanges[1]);
  const [message, setMessage] = useState('');
  const [role, setRole] = useState<string>(t.contact.roles[0]);
  const [experience, setExperience] = useState<string>(t.contact.experiences[0]);
  const [portfolio, setPortfolio] = useState('');
  const [note, setNote] = useState('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ mode: 'webhook' | 'local'; id: string } | null>(null);

  function switchTab(next: TabKey) {
    setTab(next);
    setErrors({});
    setResult(null);
  }

  function errText(code: string | undefined): string | null {
    if (!code) return null;
    const map = t.contact.errors as Record<string, string>;
    return map[code] ?? map.generic;
  }

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    let nextErrors: ValidationErrors = {};
    if (tab === 'callback') {
      nextErrors = validateCallbackForm({ name, phone, website });
    } else if (tab === 'contact') {
      nextErrors = validateContactForm({ name, phone, email, city, message, website });
    } else {
      nextErrors = validateCareersForm({ name, email, phone, portfolio, note, website });
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response =
        tab === 'callback'
          ? await submitLead({
              kind: 'callback',
              locale,
              name: name.trim(),
              phone: normalizeIndianPhone(phone),
              details: { timeSlot },
            })
          : tab === 'contact'
            ? await submitLead({
                kind: 'contact',
                locale,
                name: name.trim(),
                phone: normalizeIndianPhone(phone),
                email: email.trim(),
                city: city.trim(),
                details: { projectType, budget, message: message.trim() },
              })
            : await submitLead({
                kind: 'careers',
                locale,
                name: name.trim(),
                phone: normalizeIndianPhone(phone),
                email: email.trim(),
                details: { role, experience, portfolio: portfolio.trim(), note: note.trim() },
              });

      setResult({ mode: response.mode, id: response.lead.id });
      setName('');
      setPhone('');
      setEmail('');
      setCity('');
      setMessage('');
      setPortfolio('');
      setNote('');
    } catch {
      setErrors({ _form: 'generic' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card" style={{ maxWidth: '760px', margin: '0 auto' }}>
      <div className="tab-list" role="tablist" aria-label={t.contact.title}>
        {(['callback', 'contact', 'careers'] as TabKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`tab-${key}`}
            aria-selected={tab === key}
            aria-controls={`panel-${key}`}
            className="tab-btn"
            onClick={() => switchTab(key)}
          >
            {t.contact.tabs[key]}
          </button>
        ))}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <h2 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
          {tab === 'callback'
            ? t.contact.callbackHeading
            : tab === 'contact'
              ? t.contact.contactHeading
              : t.contact.careersHeading}
        </h2>
        <p className="muted" style={{ marginBottom: '1.25rem' }}>
          {tab === 'callback'
            ? t.contact.callbackDesc
            : tab === 'contact'
              ? t.contact.contactDesc
              : t.contact.careersDesc}
        </p>

        {result && (
          <div className="alert alert-success" role="status">
            <div>
              {t.contact.successTitle} ({result.id})
            </div>
            <div style={{ fontWeight: 400, marginTop: '0.25rem' }}>
              {result.mode === 'webhook' ? t.contact.successWebhook : t.contact.successLocal}{' '}
              <a href={localizePath('/projects', locale)} style={{ color: 'inherit', fontWeight: 700 }}>
                {t.contact.viewInbox}
              </a>
            </div>
          </div>
        )}

        {errors._form && (
          <div className="alert alert-error" role="alert">
            {errText(errors._form)}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="form-grid">
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="lead-website">Website</label>
            <input
              id="lead-website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="form-grid form-grid-2">
            <div className="field">
              <label htmlFor="lead-name">{t.contact.fields.name} *</label>
              <input
                id="lead-name"
                className="input"
                type="text"
                placeholder={t.contact.fields.namePh}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'lead-name-err' : undefined}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <span id="lead-name-err" className="field-error" role="alert">
                  {errText(errors.name)}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="lead-phone">{t.contact.fields.phone} *</label>
              <input
                id="lead-phone"
                className="input"
                type="tel"
                inputMode="tel"
                placeholder={t.contact.fields.phonePh}
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'lead-phone-err' : undefined}
                onChange={(e) => setPhone(e.target.value)}
              />
              {errors.phone && (
                <span id="lead-phone-err" className="field-error" role="alert">
                  {errText(errors.phone)}
                </span>
              )}
            </div>
          </div>

          {tab === 'callback' && (
            <div className="field">
              <label htmlFor="lead-slot">{t.contact.fields.timeSlot}</label>
              <select
                id="lead-slot"
                className="select"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
              >
                {t.contact.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          )}

          {tab === 'contact' && (
            <>
              <div className="form-grid form-grid-2">
                <div className="field">
                  <label htmlFor="lead-email">{t.contact.fields.email} *</label>
                  <input
                    id="lead-email"
                    className="input"
                    type="email"
                    placeholder={t.contact.fields.emailPh}
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'lead-email-err' : undefined}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <span id="lead-email-err" className="field-error" role="alert">
                      {errText(errors.email)}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="lead-city">{t.contact.fields.city} *</label>
                  <input
                    id="lead-city"
                    className="input"
                    type="text"
                    placeholder={t.contact.fields.cityPh}
                    value={city}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'lead-city-err' : undefined}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  {errors.city && (
                    <span id="lead-city-err" className="field-error" role="alert">
                      {errText(errors.city)}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-grid form-grid-2">
                <div className="field">
                  <label htmlFor="lead-project-type">{t.contact.fields.projectType}</label>
                  <select
                    id="lead-project-type"
                    className="select"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                  >
                    {t.contact.projectTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="lead-budget">{t.contact.fields.budget}</label>
                  <select
                    id="lead-budget"
                    className="select"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {t.contact.budgetRanges.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="lead-message">{t.contact.fields.message} *</label>
                <textarea
                  id="lead-message"
                  className="textarea"
                  placeholder={t.contact.fields.messagePh}
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'lead-msg-err' : undefined}
                  onChange={(e) => setMessage(e.target.value)}
                />
                {errors.message && (
                  <span id="lead-msg-err" className="field-error" role="alert">
                    {errText(errors.message)}
                  </span>
                )}
              </div>
            </>
          )}

          {tab === 'careers' && (
            <>
              <div className="form-grid form-grid-2">
                <div className="field">
                  <label htmlFor="career-email">{t.contact.fields.email} *</label>
                  <input
                    id="career-email"
                    className="input"
                    type="email"
                    placeholder={t.contact.fields.emailPh}
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'career-email-err' : undefined}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <span id="career-email-err" className="field-error" role="alert">
                      {errText(errors.email)}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="career-role">{t.contact.fields.role}</label>
                  <select
                    id="career-role"
                    className="select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    {t.contact.roles.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid form-grid-2">
                <div className="field">
                  <label htmlFor="career-exp">{t.contact.fields.experience}</label>
                  <select
                    id="career-exp"
                    className="select"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  >
                    {t.contact.experiences.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="career-url">{t.contact.fields.portfolio} *</label>
                  <input
                    id="career-url"
                    className="input"
                    type="url"
                    placeholder={t.contact.fields.portfolioPh}
                    value={portfolio}
                    aria-invalid={Boolean(errors.portfolio)}
                    aria-describedby={errors.portfolio ? 'career-url-err' : undefined}
                    onChange={(e) => setPortfolio(e.target.value)}
                  />
                  {errors.portfolio && (
                    <span id="career-url-err" className="field-error" role="alert">
                      {errText(errors.portfolio)}
                    </span>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="career-note">{t.contact.fields.note} *</label>
                <textarea
                  id="career-note"
                  className="textarea"
                  placeholder={t.contact.fields.notePh}
                  value={note}
                  aria-invalid={Boolean(errors.note)}
                  aria-describedby={errors.note ? 'career-note-err' : undefined}
                  onChange={(e) => setNote(e.target.value)}
                />
                {errors.note && (
                  <span id="career-note-err" className="field-error" role="alert">
                    {errText(errors.note)}
                  </span>
                )}
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? '...'
              : tab === 'callback'
                ? t.contact.submitCallback
                : tab === 'contact'
                  ? t.contact.submitContact
                  : t.contact.submitCareers}
          </button>
        </form>
      </div>
    </div>
  );
}
