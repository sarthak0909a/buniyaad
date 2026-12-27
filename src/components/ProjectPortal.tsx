import { useEffect, useState } from 'react';
import {
  DEMO_PROJECT_META,
  INITIAL_MILESTONES,
  type ProjectMilestone,
} from '@/data/milestones';
import {
  clearStoredLeads,
  loadStoredLeads,
  type LeadPayload,
} from '@/lib/validation';
import { getTranslations } from '@/i18n';
import type { Locale } from '@/lib/url';

interface ProjectPortalProps {
  locale: Locale;
}

const APPROVALS_KEY = 'buniyaad_milestone_approvals_v1';

export default function ProjectPortal({ locale }: ProjectPortalProps) {
  const t = getTranslations(locale);
  const [tab, setTab] = useState<'tracker' | 'leads'>('tracker');
  const [milestones, setMilestones] = useState<ProjectMilestone[]>(INITIAL_MILESTONES);
  const [selectedId, setSelectedId] = useState<string>('ms-structure');
  const [leads, setLeads] = useState<LeadPayload[]>([]);

  useEffect(() => {
    setLeads(loadStoredLeads());
    try {
      const saved = window.localStorage.getItem(APPROVALS_KEY);
      if (saved) {
        const map = JSON.parse(saved) as Record<string, boolean>;
        setMilestones((prev) =>
          prev.map((m) =>
            typeof map[m.id] === 'boolean'
              ? {
                  ...m,
                  ownerApproved: map[m.id],
                  status: map[m.id] ? 'approved' : m.stage === 3 ? 'active' : 'pending',
                }
              : m
          )
        );
      }
    } catch {
      // Ignore invalid localStorage payload
    }
  }, []);

  function toggleApproval(id: string) {
    setMilestones((prev) => {
      const next = prev.map((m) => {
        if (m.id !== id) return m;
        const ownerApproved = !m.ownerApproved;
        return {
          ...m,
          ownerApproved,
          status: ownerApproved ? ('approved' as const) : m.stage === 3 ? ('active' as const) : ('pending' as const),
        };
      });
      const map: Record<string, boolean> = {};
      next.forEach((m) => {
        map[m.id] = m.ownerApproved;
      });
      window.localStorage.setItem(APPROVALS_KEY, JSON.stringify(map));
      return next;
    });
  }

  function handleClearLeads() {
    clearStoredLeads();
    setLeads([]);
  }

  const approvedCount = milestones.filter((m) => m.ownerApproved).length;
  const percent = Math.round((approvedCount / milestones.length) * 100);
  const activeMilestone = milestones.find((m) => m.id === selectedId) ?? milestones[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="tab-list" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'tracker'}
          className="tab-btn"
          onClick={() => setTab('tracker')}
        >
          {t.projects.tabs.tracker}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'leads'}
          className="tab-btn"
          onClick={() => {
            setLeads(loadStoredLeads());
            setTab('leads');
          }}
        >
          {t.projects.tabs.leads} ({leads.length})
        </button>
      </div>

      {tab === 'tracker' ? (
        <div className="estimator-layout">
          <div className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <span className="badge">{DEMO_PROJECT_META.code}</span>
                <h2 style={{ fontSize: '1.3rem', margin: '0.4rem 0 0.15rem' }}>{DEMO_PROJECT_META.homeowner}</h2>
                <p className="muted" style={{ margin: 0 }}>{DEMO_PROJECT_META.location[locale]}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="muted" style={{ display: 'block', fontSize: '0.8rem' }}>
                  {t.projects.progressLabel}
                </span>
                <strong style={{ fontSize: '1.5rem', color: 'var(--success)' }}>{percent}%</strong>
              </div>
            </div>

            <div className="progress-track" style={{ marginBottom: '1.25rem' }}>
              <div className="progress-fill progress-fill-green" style={{ width: `${percent}%` }} />
            </div>

            <p className="muted" style={{ marginBottom: '1rem' }}>{t.projects.trackerNote}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {milestones.map((m) => {
                const isSelected = m.id === activeMilestone.id;
                const badgeClass =
                  m.status === 'approved'
                    ? 'badge badge-success'
                    : m.status === 'active'
                      ? 'badge badge-warning'
                      : 'badge';
                const statusLabel =
                  m.status === 'approved'
                    ? t.projects.statusDone
                    : m.status === 'active'
                      ? t.projects.statusActive
                      : t.projects.statusPending;

                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`option-card ${isSelected ? 'is-selected' : ''}`}
                    style={{ width: '100%' }}
                    onClick={() => setSelectedId(m.id)}
                    aria-pressed={isSelected}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '0.5rem' }}>
                      <span className="option-title">
                        0{m.stage}. {m.title[locale]}
                      </span>
                      <span className={badgeClass}>{statusLabel}</span>
                    </div>
                    <span className="option-sub">
                      {m.targetDate} · {m.budgetShare}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card sticky-panel">
            <span className="step-num">STAGE 0{activeMilestone.stage}</span>
            <h3 style={{ fontSize: '1.3rem' }}>{activeMilestone.title[locale]}</h3>
            <p>{activeMilestone.contractorNote[locale]}</p>

            <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginBottom: '1rem' }}>
              <div>{DEMO_PROJECT_META.engineer}</div>
              <div>{DEMO_PROJECT_META.contractor}</div>
            </div>

            <ul style={{ paddingLeft: '1.2rem', margin: '0 0 1.25rem' }}>
              {activeMilestone.checklist[locale].map((item) => (
                <li key={item} style={{ marginBottom: '0.45rem', color: 'var(--ink-soft)' }}>
                  {item}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`btn btn-block ${activeMilestone.ownerApproved ? 'btn-secondary' : 'btn-blueprint'}`}
              onClick={() => toggleApproval(activeMilestone.id)}
            >
              {activeMilestone.ownerApproved ? '✓ ' : ''}
              {t.projects.toggleApprove}
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{t.projects.leadsTitle}</h2>
              <p className="muted" style={{ margin: 0 }}>{t.projects.leadsDesc}</p>
            </div>
            {leads.length > 0 && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleClearLeads}>
                {t.projects.clearLeads}
              </button>
            )}
          </div>

          {leads.length === 0 ? (
            <div className="callout">{t.projects.leadsEmpty}</div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td><code>{lead.id}</code></td>
                      <td>
                        <span className="badge badge-accent">{lead.kind}</span>
                      </td>
                      <td><strong>{lead.name}</strong></td>
                      <td>
                        <div>{lead.phone ?? '—'}</div>
                        {lead.email && <div className="muted">{lead.email}</div>}
                      </td>
                      <td>
                        {Object.entries(lead.details).map(([k, v]) => (
                          <div key={k} style={{ fontSize: '0.82rem' }}>
                            <strong>{k}:</strong> {v}
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <div className="callout">
        <strong>{t.projects.architectureTitle}:</strong> {t.projects.architectureDesc}
      </div>
    </div>
  );
}
