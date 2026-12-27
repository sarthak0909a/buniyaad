import { useMemo, useState, type SyntheticEvent } from 'react';
import {
  ADDON_COSTS,
  calculateEstimate,
  formatCompactINR,
  formatINR,
  formatNumberIN,
  type AddonKey,
  type CityTier,
  type PackageTier,
} from '@/lib/estimator';
import {
  normalizeIndianPhone,
  submitLead,
  validateEstimateLeadForm,
  type ValidationErrors,
} from '@/lib/validation';
import { getTranslations } from '@/i18n';
import { localizePath, type Locale } from '@/lib/url';

interface CostEstimatorProps {
  locale: Locale;
}

const CITY_KEYS: CityTier[] = ['delhi_ncr', 'metro', 'tier2'];
const PACKAGE_KEYS: PackageTier[] = ['standard', 'premium', 'luxury'];
const ADDON_KEYS: AddonKey[] = ['modularKitchen', 'solar', 'rainwater', 'interiorDesign'];

export default function CostEstimator({ locale }: CostEstimatorProps) {
  const t = getTranslations(locale);

  const [city, setCity] = useState<CityTier>('delhi_ncr');
  const [areaPerFloor, setAreaPerFloor] = useState<number>(1200);
  const [floors, setFloors] = useState<number>(2);
  const [packageTier, setPackageTier] = useState<PackageTier>('premium');
  const [addons, setAddons] = useState<AddonKey[]>(['modularKitchen']);

  // Lead form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ mode: 'webhook' | 'local'; id: string } | null>(null);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        city,
        areaPerFloor,
        floors,
        packageTier,
        addons,
      }),
    [city, areaPerFloor, floors, packageTier, addons]
  );

  function toggleAddon(key: AddonKey) {
    setAddons((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
  }

  function getErrorText(code: string | undefined): string | null {
    if (!code) return null;
    const map = t.contact.errors as Record<string, string>;
    return map[code] ?? map.generic;
  }

  async function handleLeadSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);
    const nextErrors = validateEstimateLeadForm({ name, phone, email, website });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await submitLead({
        kind: 'estimate',
        locale,
        name: name.trim(),
        phone: normalizeIndianPhone(phone),
        email: email.trim() || undefined,
        city: t.estimator.cityOptions[city].label,
        details: {
          areaPerFloor: `${areaPerFloor} sq. ft.`,
          floors: String(floors),
          totalBuiltUp: `${estimate.totalBuiltUpArea} sq. ft.`,
          package: t.estimator.packages[packageTier].label,
          addons: addons.length > 0 ? addons.map((k) => t.estimator.addons[k].label).join(', ') : 'None',
          estimatedTotal: formatINR(estimate.totalCost),
        },
      });
      setResult({ mode: response.mode, id: response.lead.id });
      setName('');
      setPhone('');
      setEmail('');
    } catch {
      setErrors({ _form: 'generic' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="estimator-layout">
      {/* Controls */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* City tier */}
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="field-legend" style={{ marginBottom: '0.6rem' }}>
            {t.estimator.cityLabel}
          </legend>
          <div className="option-grid option-grid-3">
            {CITY_KEYS.map((key) => {
              const selected = city === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`option-card ${selected ? 'is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setCity(key)}
                >
                  <span className="option-title">{t.estimator.cityOptions[key].label}</span>
                  <span className="option-sub">{t.estimator.cityOptions[key].sub}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Area per floor */}
        <div className="field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
            <label htmlFor="area-input">{t.estimator.areaLabel}</label>
            <strong style={{ color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>
              {formatNumberIN(areaPerFloor)} sq. ft.
            </strong>
          </div>
          <input
            id="area-range"
            type="range"
            className="range-input"
            min={400}
            max={5000}
            step={50}
            value={areaPerFloor}
            aria-label={t.estimator.areaLabel}
            onChange={(e) => setAreaPerFloor(Number(e.target.value))}
          />
          <input
            id="area-input"
            type="number"
            className="input"
            min={400}
            max={5000}
            step={50}
            value={areaPerFloor}
            onChange={(e) => setAreaPerFloor(Number(e.target.value) || 400)}
          />
          <span className="field-help">{t.estimator.areaHelp}</span>
        </div>

        {/* Floors */}
        <div className="field">
          <label htmlFor="floors-select">{t.estimator.floorsLabel}</label>
          <select
            id="floors-select"
            className="select"
            value={floors}
            onChange={(e) => setFloors(Number(e.target.value))}
          >
            <option value={1}>{t.estimator.floorOptions['1']}</option>
            <option value={2}>{t.estimator.floorOptions['2']}</option>
            <option value={3}>{t.estimator.floorOptions['3']}</option>
            <option value={4}>{t.estimator.floorOptions['4']}</option>
          </select>
        </div>

        {/* Package tier */}
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="field-legend" style={{ marginBottom: '0.6rem' }}>
            {t.estimator.packageLabel}
          </legend>
          <div className="option-grid option-grid-3">
            {PACKAGE_KEYS.map((key) => {
              const selected = packageTier === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`option-card ${selected ? 'is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setPackageTier(key)}
                >
                  <span className="option-title">{t.estimator.packages[key].label}</span>
                  <span className="option-sub" style={{ color: 'var(--blueprint)', fontWeight: 600 }}>
                    {t.estimator.packages[key].rate}
                  </span>
                  <span className="option-sub" style={{ marginTop: '0.2rem' }}>
                    {t.estimator.packages[key].desc}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Add-ons */}
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="field-legend" style={{ marginBottom: '0.6rem' }}>
            {t.estimator.addonsLabel}
          </legend>
          <div className="option-grid option-grid-2">
            {ADDON_KEYS.map((key) => {
              const checked = addons.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  className={`option-card ${checked ? 'is-selected' : ''}`}
                  aria-pressed={checked}
                  onClick={() => toggleAddon(key)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span className="option-title">{t.estimator.addons[key].label}</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--blueprint)' }}>
                      +{formatCompactINR(ADDON_COSTS[key], locale)}
                    </span>
                  </div>
                  <span className="option-sub">{t.estimator.addons[key].sub}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Live Summary & Lead Form */}
      <div className="sticky-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div className="card">
          <div className="estimate-total" aria-live="polite">
            <span className="muted" style={{ fontSize: '0.85rem', display: 'block' }}>
              {t.estimator.summaryTotal}
            </span>
            <div className="estimate-amount">{formatINR(estimate.totalCost)}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <span>
                {formatCompactINR(estimate.totalCost, locale)}
              </span>
              <span className="muted">•</span>
              <span>
                {t.estimator.summaryBuiltUp}: <strong>{formatNumberIN(estimate.totalBuiltUpArea)} sq. ft.</strong>
              </span>
              <span className="muted">•</span>
              <span>
                {t.estimator.summaryPerSqFt}: <strong>{formatINR(estimate.effectiveRatePerSqFt)}</strong>
              </span>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{t.estimator.breakdownTitle}</h3>
          <div>
            <div className="breakdown-row">
              <span>{t.estimator.breakdownStructure}</span>
              <strong>{formatINR(estimate.structureCost)}</strong>
            </div>
            <div className="breakdown-row">
              <span>{t.estimator.breakdownFinishing}</span>
              <strong>{formatINR(estimate.finishingCost)}</strong>
            </div>
            <div className="breakdown-row">
              <span>{t.estimator.breakdownMep}</span>
              <strong>{formatINR(estimate.mepCost)}</strong>
            </div>
            <div className="breakdown-row">
              <span>{t.estimator.breakdownAddons}</span>
              <strong>{formatINR(estimate.addonsCost)}</strong>
            </div>
            <div className="breakdown-row">
              <span>{t.estimator.breakdownContingency}</span>
              <strong>{formatINR(estimate.contingencyCost)}</strong>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', margin: '1.25rem 0 0.6rem' }}>{t.estimator.milestonesTitle}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {estimate.milestones.map((m) => (
              <div key={m.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                  <span>
                    {locale === 'hi' ? m.labelHi : m.labelEn} ({m.percent}%)
                  </span>
                  <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{formatINR(m.amount)}</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${m.percent * 2.5}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inline BOQ Lead Capture */}
        <div className="card">
          <h3 style={{ marginBottom: '0.35rem' }}>{t.estimator.leadTitle}</h3>
          <p className="muted" style={{ marginBottom: '1rem' }}>
            {t.estimator.leadDesc}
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
              {getErrorText(errors._form)}
            </div>
          )}

          <form onSubmit={handleLeadSubmit} noValidate className="form-grid">
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="est-website">Website</label>
              <input
                id="est-website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="est-name">{t.contact.fields.name} *</label>
              <input
                id="est-name"
                className="input"
                type="text"
                placeholder={t.contact.fields.namePh}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'est-name-err' : undefined}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <span id="est-name-err" className="field-error" role="alert">
                  {getErrorText(errors.name)}
                </span>
              )}
            </div>

            <div className="form-grid form-grid-2">
              <div className="field">
                <label htmlFor="est-phone">{t.contact.fields.phone} *</label>
                <input
                  id="est-phone"
                  className="input"
                  type="tel"
                  inputMode="tel"
                  placeholder={t.contact.fields.phonePh}
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'est-phone-err' : undefined}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (
                  <span id="est-phone-err" className="field-error" role="alert">
                    {getErrorText(errors.phone)}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="est-email">{t.contact.fields.email}</label>
                <input
                  id="est-email"
                  className="input"
                  type="email"
                  placeholder={t.contact.fields.emailPh}
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'est-email-err' : undefined}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <span id="est-email-err" className="field-error" role="alert">
                    {getErrorText(errors.email)}
                  </span>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? '...' : t.estimator.leadCta}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
