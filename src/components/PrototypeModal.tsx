import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ProjectId } from '../data/portfolioData';

interface PrototypeModalProps {
  activeProjectId: ProjectId | null;
  onSelectProject: (id: ProjectId) => void;
  onClose: () => void;
}

interface SqlPreset {
  id: string;
  label: string;
  prompt: string;
  confidence: number;
  sql: string;
  chartTitle: string;
  rows: { label: string; value: number; display: string }[];
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'payouts-6m',
    label: 'Weekly UPI payout volume',
    prompt: 'Show total payouts by top merchants for the last 6 months',
    confidence: 0.94,
    sql: `SELECT merchant_name,\n       SUM(amount_usd) AS total_payout\nFROM analytics.v_merchant_payouts\nWHERE settled_at >= CURRENT_DATE - INTERVAL '180 days'\n  AND rail = 'UPI'\nGROUP BY merchant_name\nORDER BY total_payout DESC\nLIMIT 500;`,
    chartTitle: 'Merchant UPI Payouts — Last 6 Months (USD)',
    rows: [
      { label: 'Daily Grind', value: 215, display: '$215k' },
      { label: 'Sunrise Bakery', value: 185, display: '$185k' },
      { label: 'Artisan Goods', value: 160, display: '$160k' },
      { label: 'Eco Friendly', value: 145, display: '$145k' },
      { label: 'Tech Gadgets', value: 130, display: '$130k' },
      { label: 'Book Nook', value: 115, display: '$115k' },
    ],
  },
  {
    id: 'kyc-sla',
    label: 'KYC queue SLA breaches',
    prompt: 'Count KYC exceptions currently over 12h SLA by review team',
    confidence: 0.91,
    sql: `SELECT queue_owner,\n       COUNT(*) AS pending_cases\nFROM analytics.v_kyc_exception_queue\nWHERE status = 'UNDER_REVIEW'\n  AND hours_elapsed >= 12\nGROUP BY queue_owner\nORDER BY pending_cases DESC\nLIMIT 500;`,
    chartTitle: 'Active KYC Exceptions >= 12h Elapsed',
    rows: [
      { label: 'Risk', value: 18, display: '18' },
      { label: 'Legal', value: 11, display: '11' },
      { label: 'Ops', value: 7, display: '7' },
      { label: 'High-Risk Dual', value: 4, display: '4' },
    ],
  },
  {
    id: 'ambiguous',
    label: 'Low-confidence fallback (<0.80)',
    prompt: 'Compare revenue velocity across every raw table and forecast Q4',
    confidence: 0.62,
    sql: `-- Confidence 0.62 < 0.80 threshold\n-- AI route bypassed: select a verified SQL template below`,
    chartTitle: 'Fallback Template: Weekly Conversion by Checkout Step',
    rows: [
      { label: 'Step 1', value: 82, display: '82%' },
      { label: 'Step 2', value: 75, display: '75%' },
      { label: 'Step 3', value: 55, display: '55%' },
      { label: 'Step 4', value: 87, display: '87%' },
      { label: 'Complete', value: 93, display: '93%' },
    ],
  },
];

const INITIAL_LEDGER_ROWS = [
  {
    id: 'TXN001-UPI',
    rail: 'UPI',
    invoice: 'INV-101',
    utr: 'YES/UPI/23102600009',
    invoiceAmt: 425.0,
    bankAmt: 425.0,
    status: 'auto' as const,
  },
  {
    id: 'TXN004-ACH',
    rail: 'ACH',
    invoice: 'INV-104',
    utr: 'YES/ACH/23102600014',
    invoiceAmt: 341.0,
    bankAmt: 340.7,
    status: 'auto' as const,
  },
  {
    id: 'TXN007-UPI',
    rail: 'UPI',
    invoice: 'INV-107',
    utr: 'YES/UPI/23102600028',
    invoiceAmt: 341.0,
    bankAmt: 342.0,
    status: 'override_needed' as const,
  },
  {
    id: 'TXN010-ACH',
    rail: 'ACH',
    invoice: 'INV-110',
    utr: 'YES/ACH/23102600041',
    invoiceAmt: 331.0,
    bankAmt: 331.0,
    status: 'auto' as const,
  },
];

const INITIAL_KYC_ITEMS = [
  {
    id: 'KYC-8841',
    merchant: 'Global Connect LLC',
    team: 'Risk' as const,
    issue: 'High-Risk Geo · Dual Lock Required',
    remainingHrs: 2.25,
    resolved: false,
  },
  {
    id: 'KYC-8849',
    merchant: 'BlueStar Trading',
    team: 'Legal' as const,
    issue: 'Beneficial Ownership Filing',
    remainingHrs: 15.5,
    resolved: false,
  },
  {
    id: 'KYC-8853',
    merchant: 'Nova Solutions',
    team: 'Ops' as const,
    issue: 'Bank Micro-Deposit Verification',
    remainingHrs: 17.0,
    resolved: false,
  },
  {
    id: 'KYC-8860',
    merchant: 'Echo Enterprises',
    team: 'Ops' as const,
    issue: 'Final Settlement Sign-off',
    remainingHrs: 6.8,
    resolved: false,
  },
];

export function PrototypeModal({
  activeProjectId,
  onSelectProject,
  onClose,
}: PrototypeModalProps) {
  // SQL Copilot State
  const [queryInput, setQueryInput] = useState(SQL_PRESETS[0].prompt);
  const [activePreset, setActivePreset] = useState<SqlPreset>(SQL_PRESETS[0]);
  const [customSqlMode, setCustomSqlMode] = useState(false);
  const [sqlText, setSqlText] = useState(SQL_PRESETS[0].sql);
  const [astError, setAstError] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(SQL_PRESETS[0].confidence);

  // UPI Reconciliation State
  const [ledgerRows, setLedgerRows] = useState(INITIAL_LEDGER_ROWS);

  // Funnel Experiment State
  const [funnelVariant, setFunnelVariant] = useState<'control' | 'treatment'>('treatment');

  // KYC Queue State
  const [kycFilter, setKycFilter] = useState<'All' | 'Risk' | 'Legal' | 'Ops'>('All');
  const [kycItems, setKycItems] = useState(INITIAL_KYC_ITEMS);

  useEffect(() => {
    if (!activeProjectId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProjectId, onClose]);

  if (!activeProjectId) return null;

  const validateSqlAst = (candidateSql: string): string | null => {
    const upper = candidateSql.toUpperCase();
    const forbidden = ['DROP ', 'DELETE ', 'UPDATE ', 'INSERT ', 'ALTER ', 'TRUNCATE '];
    const foundForbidden = forbidden.find((kw) => upper.includes(kw));
    if (foundForbidden) {
      return `AST Linter Blocked: Write/DDL keyword "${foundForbidden.trim()}" is forbidden on read-replica.`;
    }
    if (!upper.trim().startsWith('SELECT') && !upper.trim().startsWith('--')) {
      return 'AST Linter Blocked: Only read-only SELECT queries against analytics.v_* views are allowed.';
    }
    if (upper.includes('CROSS JOIN')) {
      return 'AST Linter Blocked: Unbounded CROSS JOIN rejected to protect replica CPU (<65%).';
    }
    if (!upper.trim().startsWith('--') && !upper.includes('LIMIT')) {
      return 'AST Linter Blocked: Missing mandatory LIMIT 500 clause.';
    }
    return null;
  };

  const handleRunSqlPrompt = (promptValue: string) => {
    setQueryInput(promptValue);
    const trimmed = promptValue.trim();
    const lower = trimmed.toLowerCase();

    if (
      lower.includes('drop') ||
      lower.includes('delete') ||
      lower.includes('update') ||
      lower.includes('insert')
    ) {
      const unsafeSql = `DELETE FROM analytics.v_merchant_payouts\nWHERE merchant_name = 'Book Nook';`;
      setSqlText(unsafeSql);
      setConfidence(0.95);
      setAstError(validateSqlAst(unsafeSql));
      return;
    }

    const matchedPreset =
      SQL_PRESETS.find((p) => p.prompt.toLowerCase() === lower) ||
      (lower.includes('kyc') || lower.includes('sla')
        ? SQL_PRESETS[1]
        : lower.includes('every') || lower.includes('forecast') || lower.length < 10
          ? SQL_PRESETS[2]
          : SQL_PRESETS[0]);

    setActivePreset(matchedPreset);
    setSqlText(matchedPreset.sql);
    setConfidence(matchedPreset.confidence);
    setAstError(validateSqlAst(matchedPreset.sql));
  };

  const handleApplySqlEdit = () => {
    setAstError(validateSqlAst(sqlText));
  };

  const handleOverrideRow = (id: string) => {
    setLedgerRows((rows) =>
      rows.map((r) => (r.id === id ? { ...r, status: 'auto' as const, bankAmt: r.invoiceAmt } : r)),
    );
  };

  const overrideNeededCount = ledgerRows.filter((r) => r.status === 'override_needed').length;
  const maxChartVal = Math.max(...activePreset.rows.map((r) => r.value), 1);

  const funnelSteps =
    funnelVariant === 'treatment'
      ? [
          { step: 'Step 1: Landed Cost Shown', pct: 82, drop: '-18%' },
          { step: 'Step 2: Add to Cart', pct: 75, drop: '-25%' },
          { step: 'Step 3: Review Fees', pct: 74, drop: '-26% (Fixed)' },
          { step: 'Step 4: Payment Info', pct: 87, drop: '-13%' },
          { step: 'Step 5: Complete', pct: 93.5, drop: '31.4% Net' },
        ]
      : [
          { step: 'Step 1: Base Price Only', pct: 86, drop: '-14%' },
          { step: 'Step 2: Add to Cart', pct: 75, drop: '-25%' },
          { step: 'Step 3: Surprise Fee Cliff', pct: 55, drop: '-45% Drop' },
          { step: 'Step 4: Payment Info', pct: 84, drop: '-16%' },
          { step: 'Step 5: Complete', pct: 90.2, drop: '27.5% Net' },
        ];

  const visibleKyc =
    kycFilter === 'All' ? kycItems : kycItems.filter((item) => item.team === kycFilter);

  const tabs: { id: ProjectId; label: string }[] = [
    { id: 'ai-sql-copilot', label: 'SQL-to-Chart AI' },
    { id: 'upi-reconcile', label: 'UPI/ACH Matcher' },
    { id: 'funnel-analytics', label: 'Checkout Funnel' },
    { id: 'kyc-sla', label: 'KYC SLA Queue' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="prototype-modal-title"
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-3 md:p-6 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-md w-full max-w-[980px] max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-light-outline-variant/60 bg-light-surface-container-low flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-label-sm text-light-primary">
              Interactive Product Sandbox
            </span>
            <h2
              id="prototype-modal-title"
              className="font-headline text-title-lg md:text-headline-md text-light-on-surface"
            >
              Live Prototypes &amp; Guardrail Simulators
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prototype modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Prototype Switcher Tabs */}
        <div className="px-5 py-3 border-b border-light-outline-variant/50 bg-light-surface flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const isActive = activeProjectId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectProject(tab.id)}
                className={`px-3 py-1.5 rounded font-body text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-5 md:p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          {/* 1. SQL-to-Chart AI Copilot Prototype */}
          {activeProjectId === 'ai-sql-copilot' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-label-sm text-light-on-surface-variant mr-1">
                  Try sample prompt:
                </span>
                {SQL_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleRunSqlPrompt(preset.prompt)}
                    className={`px-2.5 py-1 rounded border font-mono text-label-sm transition-colors cursor-pointer ${
                      activePreset.id === preset.id && !astError
                        ? 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container'
                        : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleRunSqlPrompt('DELETE all merchant payouts')}
                  className="px-2.5 py-1 rounded border border-light-error/40 bg-light-error-container/50 text-light-on-error-container font-mono text-label-sm hover:bg-light-error-container transition-colors cursor-pointer"
                >
                  Test Unsafe SQL
                </button>
              </div>

              {/* Query Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunSqlPrompt(queryInput);
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  aria-label="Ask an ops analytics question"
                  placeholder="Ask a question across 6 curated analytics views..."
                  className="flex-1 px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-label-lg whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Run Query</span>
                </button>
              </form>

              {/* Status & Guardrail Readout */}
              {astError ? (
                <div className="p-4 rounded bg-light-error-container border border-light-error/30 flex items-start gap-3">
                  <ShieldAlert
                    className="w-5 h-5 text-light-error shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-label-sm text-light-on-error-container">
                      AST Linter Rejection · Read-Replica Protected
                    </span>
                    <p className="font-body text-body-md text-light-on-error-container">
                      {astError}
                    </p>
                  </div>
                </div>
              ) : confidence < 0.8 ? (
                <div className="p-4 rounded bg-light-surface-variant border border-light-outline-variant flex items-start gap-3">
                  <AlertTriangle
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-label-sm text-light-primary">
                      Confidence {confidence.toFixed(2)} &lt; 0.80 · Deterministic Fallback Triggered
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Rather than hallucinating joins across raw tables, select a verified SQL
                      template below:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleRunSqlPrompt(SQL_PRESETS[0].prompt)}
                        className="px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                      >
                        Template: 6M UPI Payouts
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRunSqlPrompt(SQL_PRESETS[1].prompt)}
                        className="px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                      >
                        Template: KYC SLA Breaches
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Split SQL + Chart Output */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-light-surface-container-low rounded-md p-4 border border-light-outline-variant/50 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-label-sm text-light-on-surface">
                      Generated SQL (Visible for Trust)
                    </span>
                    <div className="flex items-center gap-2">
                      {!astError && confidence >= 0.8 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>AST Pass · {confidence.toFixed(2)}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setCustomSqlMode((prev) => !prev)}
                        className="inline-flex items-center gap-1 font-mono text-label-sm text-light-primary hover:underline cursor-pointer"
                      >
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{customSqlMode ? 'Lock SQL' : 'Refine in SQL'}</span>
                      </button>
                    </div>
                  </div>

                  {customSqlMode ? (
                    <div className="flex flex-col gap-2">
                      <textarea
                        value={sqlText}
                        onChange={(e) => setSqlText(e.target.value)}
                        rows={7}
                        className="w-full p-3 rounded bg-light-inverse-surface text-light-inverse-on-surface font-mono text-xs leading-relaxed border border-light-outline"
                      />
                      <button
                        type="button"
                        onClick={handleApplySqlEdit}
                        className="self-end px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
                      >
                        Re-run AST Check
                      </button>
                    </div>
                  ) : (
                    <pre className="p-3.5 rounded bg-light-inverse-surface text-light-inverse-on-surface font-mono text-xs leading-relaxed overflow-x-auto">
                      <code>{sqlText}</code>
                    </pre>
                  )}

                  <div className="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant">
                    <span>Schema: 6 curated views</span>
                    <span className="tabular-nums">p95 Latency: 1.6s</span>
                  </div>
                </div>

                {/* Live Chart */}
                <div className="bg-light-surface-container-lowest rounded-md p-4 border border-light-outline-variant/60 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-body text-title-md text-light-on-surface">
                      {activePreset.chartTitle}
                    </h3>
                    <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                      LIMIT 500
                    </span>
                  </div>

                  {astError ? (
                    <div className="flex-1 flex items-center justify-center py-10 text-center text-light-on-surface-variant font-body text-body-md">
                      Execution halted by AST linter. No database query was sent.
                    </div>
                  ) : (
                    <div className="flex items-end justify-between gap-2 h-44 pt-4 border-b border-light-outline-variant/50">
                      {activePreset.rows.map((row, idx) => {
                        const heightPct = Math.max(Math.round((row.value / maxChartVal) * 100), 12);
                        return (
                          <div
                            key={row.label}
                            className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
                          >
                            <span className="font-mono text-label-sm text-light-on-surface tabular-nums">
                              {row.display}
                            </span>
                            <div
                              style={{ height: `${heightPct}%` }}
                              className={`w-full max-w-[44px] rounded-t transition-all duration-200 ${
                                idx % 2 === 0 ? 'bg-light-secondary' : 'bg-light-primary'
                              }`}
                            />
                            <span className="font-mono text-[11px] text-light-on-surface-variant text-center leading-tight truncate w-full pb-1">
                              {row.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. UPI/ACH Reconciliation Matcher Prototype */}
          {activeProjectId === 'upi-reconcile' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-light-surface-container-low p-4 rounded-md">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      Estimated Close Time
                    </span>
                    <p className="font-headline text-headline-md text-light-primary tabular-nums">
                      {overrideNeededCount === 0 ? '17 min (-62%)' : '21 min (1 exception)'}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      Auto-Match Status
                    </span>
                    <p className="font-headline text-headline-md text-light-secondary tabular-nums">
                      {overrideNeededCount === 0 ? '100% Reconciled' : '75% Auto-Matched'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLedgerRows(INITIAL_LEDGER_ROWS)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-label-lg text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Batch</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-light-outline-variant/60 rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low font-mono text-label-sm text-light-on-surface-variant">
                    <tr>
                      <th className="p-3">Txn ID</th>
                      <th className="p-3">Invoice</th>
                      <th className="p-3">Bank UTR</th>
                      <th className="p-3 text-right">Invoice</th>
                      <th className="p-3 text-right">Bank Net</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/40 font-body text-body-md">
                    {ledgerRows.map((row) => (
                      <tr key={row.id} className="bg-light-surface-container-lowest">
                        <td className="p-3 font-mono text-label-sm text-light-on-surface whitespace-nowrap">
                          {row.id}
                        </td>
                        <td className="p-3 font-mono text-label-sm whitespace-nowrap">
                          {row.invoice}
                        </td>
                        <td className="p-3 font-mono text-label-sm text-light-on-surface-variant whitespace-nowrap">
                          {row.utr}
                        </td>
                        <td className="p-3 font-mono text-label-sm text-right tabular-nums">
                          ${row.invoiceAmt.toFixed(2)}
                        </td>
                        <td className="p-3 font-mono text-label-sm text-right tabular-nums">
                          ${row.bankAmt.toFixed(2)}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          {row.status === 'auto' ? (
                            <span className="inline-flex items-center gap-1 font-mono text-label-sm text-light-secondary">
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>Matched</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOverrideRow(row.id)}
                              className="px-3 py-1 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
                            >
                              1-Click Override
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. Checkout Funnel Experiment Explorer */}
          {activeProjectId === 'funnel-analytics' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-light-surface-container-low p-4 rounded-md">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFunnelVariant('control')}
                    className={`px-3.5 py-2 rounded font-body text-label-lg cursor-pointer ${
                      funnelVariant === 'control'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    }`}
                  >
                    Control: Fee at Step 3
                  </button>
                  <button
                    type="button"
                    onClick={() => setFunnelVariant('treatment')}
                    className={`px-3.5 py-2 rounded font-body text-label-lg cursor-pointer ${
                      funnelVariant === 'treatment'
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    }`}
                  >
                    Treatment: Landed Cost at Step 1
                  </button>
                </div>

                <div className="flex items-center gap-5 font-mono text-label-sm tabular-nums">
                  <span>
                    Net Conv:{' '}
                    <strong className="text-light-primary">
                      {funnelVariant === 'treatment' ? '31.4% (+14.2%)' : '27.5% (Baseline)'}
                    </strong>
                  </span>
                  <span>
                    AOV: <strong>{funnelVariant === 'treatment' ? '$75.10' : '$74.80'}</strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {funnelSteps.map((s) => (
                  <div key={s.step} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between font-body text-body-md">
                      <span className="text-light-on-surface font-bold">{s.step}</span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        {s.pct}% ({s.drop})
                      </span>
                    </div>
                    <div className="w-full h-6 rounded bg-light-surface-container overflow-hidden">
                      <div
                        style={{ width: `${s.pct}%` }}
                        className={`h-full transition-all duration-200 ${
                          s.step.includes('Surprise')
                            ? 'bg-light-primary'
                            : funnelVariant === 'treatment'
                              ? 'bg-light-secondary'
                              : 'bg-light-outline'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. KYC Shared Exception Queue Prototype */}
          {activeProjectId === 'kyc-sla' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(['All', 'Risk', 'Legal', 'Ops'] as const).map((team) => (
                    <button
                      key={team}
                      type="button"
                      onClick={() => setKycFilter(team)}
                      className={`px-3 py-1.5 rounded font-mono text-label-sm cursor-pointer ${
                        kycFilter === team
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                      }`}
                    >
                      {team}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setKycItems(INITIAL_KYC_ITEMS)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm text-light-on-surface cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Queue</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {visibleKyc.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant/50 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-label-sm text-light-secondary">
                          {item.team} · {item.id}
                        </span>
                        <h3 className="font-body text-title-md text-light-on-surface">
                          {item.merchant}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.issue}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-label-sm tabular-nums whitespace-nowrap ${
                          item.resolved
                            ? 'text-light-secondary'
                            : item.remainingHrs < 8
                              ? 'text-light-primary'
                              : 'text-light-on-surface-variant'
                        }`}
                      >
                        {item.resolved ? 'Cleared' : `${item.remainingHrs.toFixed(1)}h left`}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-light-outline-variant/40">
                      {item.resolved ? (
                        <span className="inline-flex items-center gap-1 font-mono text-label-sm text-light-secondary">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Verified within 18h SLA</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setKycItems((items) =>
                              items.map((x) => (x.id === item.id ? { ...x, resolved: true } : x)),
                            )
                          }
                          className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
                        >
                          Approve &amp; Clear
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
