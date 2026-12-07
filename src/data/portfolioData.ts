import projectAiSqlCopilotImg from '../assets/images/project_ai_sql_copilot_1796630317500.jpg';
import projectFunnelAnalyticsImg from '../assets/images/project_funnel_analytics_1796630316638.jpg';
import projectOnboardingSlaImg from '../assets/images/project_onboarding_sla_1796630317971.jpg';
import projectUpiReconcileImg from '../assets/images/project_upi_reconcile_1796630314859.jpg';

export type ProjectId = 'upi-reconcile' | 'funnel-analytics' | 'kyc-sla' | 'ai-sql-copilot';

export interface CaseStudyKpi {
  value: string;
  label: string;
  tone: 'primary' | 'secondary' | 'neutral';
}

export interface CaseStudyDecision {
  index: string;
  title: string;
  choseWhy: string;
  saidNoTo: string;
  counterArgument: string;
}

export interface CaseStudyStep {
  label: string;
  description: string;
}

export interface CaseStudyProductionPillar {
  title: string;
  description: string;
}

export interface LoomChapter {
  time: string;
  title: string;
  summary: string;
}

export interface PortfolioProject {
  id: ProjectId;
  featured?: boolean;
  cardTags: string[];
  mobileTag: string;
  metricBadge: string;
  cardTitle: string;
  mobileCardTitle: string;
  hypothesis: string;
  mobileHypothesis: string;
  ctaSecondaryLabel: 'Live Prototype' | 'Live Demo';
  imageSrc: string;
  imageAlt: string;
  caseStudy: {
    storyBankTags: string[];
    mobileTags: string[];
    blufKicker: string;
    title: string;
    summary: string;
    mobileSummary: string;
    pitch: string;
    mobilePitch: string;
    roleAndScope: string;
    roleShort: string;
    timelineAndTeam: string;
    scopeShort: string;
    scene1: {
      whyItMattered: string;
      whyItMatteredMobile: string;
      userSegment: string;
      userSegmentMobile: string;
      workaround: string;
      workaroundMobile: string;
    };
    decisions: [CaseStudyDecision, CaseStudyDecision];
    executionSteps: [CaseStudyStep, CaseStudyStep, CaseStudyStep];
    challengeTitle: string;
    challengeBody: string;
    challengeMobile: string;
    metricsGuardrails: {
      northStar: string;
      northStarMobile: string;
      tracking: string;
      guardrail: string;
      rollbackTrigger: string;
      rollbackMobile: string;
      rolloutMobile: string;
      productionBlockLabel: string;
      productionPillars: [
        CaseStudyProductionPillar,
        CaseStudyProductionPillar,
        CaseStudyProductionPillar,
      ];
    };
    kpis: [CaseStudyKpi, CaseStudyKpi, CaseStudyKpi];
    mobileKpiLabels: [string, string, string];
    insightTitle: string;
    insightBody: string;
    insightMobile: string;
    loomChapters: LoomChapter[];
  };
}

export const PORTFOLIO_EMAIL = 'maya.lin.pm@gmail.com';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'upi-reconcile',
    featured: true,
    cardTags: ['0-to-1 Launch', 'Trade-Offs'],
    mobileTag: '0-to-1 Launch',
    metricBadge: '-62% Close Time',
    cardTitle:
      'Cut daily UPI/ACH payout reconciliation from 45 min to 17 min for 1,200+ SMB merchants',
    mobileCardTitle:
      'Cut daily UPI/ACH reconciliation from 45 min to 17 min for 1,200+ SMBs',
    hypothesis:
      'Hypothesis: Auto-matching bank UTRs against invoice IDs eliminates manual spreadsheet VLOOKUPs, cutting close time by 62% while preserving a deterministic 1-click manual override.',
    mobileHypothesis:
      'Hypothesis: Auto-matching bank UTRs against invoice IDs eliminates manual VLOOKUPs, cutting close time by 62% with a 1-click override.',
    ctaSecondaryLabel: 'Live Prototype',
    imageSrc: projectUpiReconcileImg,
    imageAlt: 'UPI and ACH daily merchant payout reconciliation interface',
    caseStudy: {
      storyBankTags: ['0-to-1 Launch', 'Trade-Offs', 'Fintech Ops', 'Merchant Empathy'],
      mobileTags: ['0-to-1 Launch', 'Trade-Offs'],
      blufKicker: 'BLUF · 0-to-1 Fintech Launch',
      title:
        'Cut daily UPI/ACH payout reconciliation from 45 min to 17 min for 1,200+ SMB merchants.',
      summary:
        'Replaced brittle CSV VLOOKUP workflows with a deterministic UTR-to-invoice matching ledger and 1-click exception override—cutting daily close time by 62% with zero ledger drift.',
      mobileSummary:
        'Replaced manual CSV VLOOKUPs with a deterministic UTR-to-invoice ledger and 1-click override, cutting close time by 62%.',
      pitch:
        '“My hypothesis was that SMB finance operators spend 70% of daily close matching identical UTR strings across split bank rails, I shipped a deterministic rule engine with a 1-click manual override, it cut close time from 45m to 17m across 1,200+ merchants, and my guardrail was freezing auto-settlement whenever unmatched variance exceeded $50.”',
      mobilePitch:
        '“Auto-matching bank UTRs against invoice IDs cut daily close from 45m to 17m for 1,200+ merchants while capping unmatched variance at $50.”',
      roleAndScope: 'Associate PM · 0-to-1 Core Ledger Launch',
      roleShort: 'Associate PM',
      timelineAndTeam: '6-week ship · 2 Backend Eng, 1 Designer, Ops Lead',
      scopeShort: '6-week 0-to-1 launch',
      scene1: {
        whyItMattered:
          'SMB finance managers waited until 7:30 PM daily to close payout books because UPI instant settlements and T+1 ACH batches landed in separate bank statements, causing delayed vendor disbursements and 19% support ticket volume around missing payouts.',
        whyItMatteredMobile:
          'SMB finance leads spent 45+ minutes nightly reconciling split UPI and ACH bank statements, driving 19% of support tickets.',
        userSegment:
          'Solo finance controllers at 1,200+ SMB merchants processing 80–600 daily transactions across UPI and ACH.',
        userSegmentMobile:
          'Finance controllers at 1,200+ SMB merchants managing daily multi-rail payouts.',
        workaround:
          'Operators downloaded three bank CSVs every evening, wrote fragile Excel VLOOKUP formulas by hand, and manually flagged penny-rounding fee differences.',
        workaroundMobile:
          'Downloading three bank CSVs daily and running manual Excel VLOOKUP formulas.',
      },
      decisions: [
        {
          index: 'Decision 01',
          title: 'Deterministic fuzzy-tolerance rules over ML matching',
          choseWhy:
            'Matched exact Bank UTR + timestamp window + configurable $0.50 fee tolerance so every match was 100% explainable to auditors.',
          saidNoTo:
            'Black-box ML embedding matching—merchants refused to auto-close books without knowing why two line items paired.',
          counterArgument:
            'Requires explicit rule updates when banks change memo formats, handled via a 15-minute regex config table.',
        },
        {
          index: 'Decision 02',
          title: '1-click manual override inline on every row',
          choseWhy:
            'Kept operators in control for partial refunds and split invoices without leaving the daily ledger view.',
          saidNoTo:
            'Separate "Disputes" tab for mismatches—context switching added 11 seconds per exception in usability tests.',
          counterArgument:
            'Increases row density on narrow viewports, mitigated by collapsing UTR metadata until row expansion.',
        },
      ],
      executionSteps: [
        {
          label: '01 · Ingest',
          description: 'Normalize UPI NPCI & ACH NACHA settlement webhooks into one canonical ledger.',
        },
        {
          label: '02 · Match',
          description: 'Score UTR, invoice ID, and net fee variance deterministically in <120ms.',
        },
        {
          label: '03 · Override',
          description: 'Surface 2% edge-case mismatches inline with 1-click split or approve.',
        },
      ],
      challengeTitle: 'Greatest Challenge & Influence Without Authority',
      challengeBody:
        'Banking Ops resisted automated settlement marking out of fear of silent ledger drift during month-end audits. I shadowed 8 nightly close calls, logged every penny-difference edge case, and added an immutable audit trail + $50 variance circuit breaker—turning Ops into our loudest launch advocates.',
      challengeMobile:
        'Shadowed 8 nightly closes with Banking Ops and added an immutable audit log + $50 variance circuit breaker to earn sign-off.',
      metricsGuardrails: {
        northStar:
          'Daily close duration reduced from 45 min to 17 min (-62%) across 1,200+ active SMB accounts.',
        northStarMobile: 'Daily close reduced from 45m to 17m (-62%) across 1,200+ SMBs.',
        tracking:
          'Auto-match rate (`98.1%`), override rate (`1.9%`), and missing-payout tickets (`-41%`).',
        guardrail:
          'Zero unattributed ledger discrepancies > $0.01 and < 2% manual override rollback rate.',
        rollbackTrigger:
          'Pause auto-close batching for any rail if unmatched daily variance exceeds $50 or webhook lag > 15m.',
        rollbackMobile: 'Pause auto-close if unmatched variance > $50 or webhook lag > 15m.',
        rolloutMobile: '10 beta merchants (1 wk) → 25% cohort → 100% GA.',
        productionBlockLabel: 'Operational Rigor',
        productionPillars: [
          {
            title: 'Auditability First',
            description:
              'Every auto-matched row stores the exact rule ID, timestamp delta, and bank UTR hash for instant CPA export.',
          },
          {
            title: 'Idempotent Retries',
            description:
              'Duplicate bank webhooks deduplicate deterministically on `(rail, utr_id)` so payouts never double-count.',
          },
          {
            title: 'Staged Rollout',
            description:
              '10 high-volume beta merchants (1 week) → 25% cohort → 100% SMB rollout.',
          },
        ],
      },
      kpis: [
        { value: '-62%', label: 'Daily close time (45m → 17m)', tone: 'primary' },
        { value: '98.1%', label: 'Deterministic auto-match rate', tone: 'secondary' },
        { value: '-41%', label: 'Missing-payout support tickets', tone: 'neutral' },
      ],
      mobileKpiLabels: ['Close Time', 'Auto-Match', 'Tickets'],
      insightTitle: 'What Changed & What I’d Do Differently',
      insightBody:
        'Shadowing operators at 7:00 PM revealed that 60% of "unmatched" items were simply gateway fees deducted before net settlement. Next time, I would surface net-vs-gross fee breakdowns on Day 1 rather than adding them in sprint 3.',
      insightMobile:
        'Shadowing nightly closes showed 60% of mismatches were pre-deducted gateway fees—surfacing net vs. gross upfront solved trust immediately.',
      loomChapters: [
        {
          time: '0:00',
          title: 'The 45-Minute Nightly VLOOKUP Bottleneck',
          summary: 'Why split UPI and ACH bank statements broke SMB daily reconciliation.',
        },
        {
          time: '0:24',
          title: 'Deterministic UTR Matching Rules',
          summary: 'Walkthrough of exact UTR + $0.50 tolerance scoring without black-box ML.',
        },
        {
          time: '0:52',
          title: '1-Click Inline Override & Audit Log',
          summary: 'How finance controllers resolve split invoices in one click.',
        },
        {
          time: '1:18',
          title: '62% Close-Time Reduction & Guardrails',
          summary: 'Post-launch impact across 1,200+ SMB merchants and $50 variance circuit breaker.',
        },
      ],
    },
  },
  {
    id: 'funnel-analytics',
    cardTags: ['Data-Driven'],
    mobileTag: 'Data-Driven',
    metricBadge: '+14.2% Conversion',
    cardTitle: 'Recovered +14.2% checkout conversion by isolating hidden fee drop-off',
    mobileCardTitle: 'Recovered +14.2% checkout conversion by isolating hidden fee drop-off',
    hypothesis:
      'Hypothesis: Surfacing total landed cost at step 1 instead of step 3 reduces cart abandonment by 14% without hurting average order value.',
    mobileHypothesis:
      'Hypothesis: Surfacing total landed cost at step 1 instead of step 3 reduces cart abandonment by 14% without hurting AOV.',
    ctaSecondaryLabel: 'Live Demo',
    imageSrc: projectFunnelAnalyticsImg,
    imageAlt: 'Checkout funnel conversion and pricing tier drop-off analytics dashboard',
    caseStudy: {
      storyBankTags: ['Data-Driven', 'Pricing & Growth', 'Experimentation', 'SQL Analytics'],
      mobileTags: ['Data-Driven', 'Growth'],
      blufKicker: 'BLUF · Funnel & Pricing Experiment',
      title: 'Recovered +14.2% checkout conversion by isolating hidden fee drop-off.',
      summary:
        'Used cohort SQL funnel analysis to pinpoint a 45% abandonment cliff at Step 3 fee disclosure, then shipped upfront landed-cost transparency at Step 1—lifting net conversion +14.2% with flat AOV.',
      mobileSummary:
        'SQL funnel analysis isolated a 45% cliff at Step 3 fee disclosure; moving landed cost to Step 1 lifted conversion +14.2%.',
      pitch:
        '“My hypothesis was that late-stage service fee surprises—not shipping cost—drove our 45% Step 3 abandonment cliff, I ran a 50/50 split test moving total landed cost to Step 1, it lifted checkout completion by +14.2% with AOV holding steady at $75, and my guardrail was halting the rollout if Step 1 bounce rate rose above 22%.”',
      mobilePitch:
        '“Moving total landed cost from Step 3 to Step 1 lifted checkout completion by +14.2% while keeping AOV flat at $75.”',
      roleAndScope: 'PM Analyst · Conversion & Pricing Experiment',
      roleShort: 'PM Analyst',
      timelineAndTeam: '4-week A/B test · 1 Growth Eng, 1 Product Designer',
      scopeShort: '4-week A/B experiment',
      scene1: {
        whyItMattered:
          'Paid acquisition costs rose 28% QoQ while overall checkout completion stalled at 27.5%, leaving $420K in annualized GMV stuck in abandoned carts every quarter.',
        whyItMatteredMobile:
          'Checkout completion stalled at 27.5% despite rising CAC, stranding $420K in quarterly abandoned carts.',
        userSegment:
          'First-time SMB buyers comparing cross-border SaaS & hardware bundles at checkout.',
        userSegmentMobile: 'First-time SMB buyers evaluating total bundle pricing.',
        workaround:
          'Growth team ran blanket 10% exit-intent discount popups that eroded margin by 4.1 pts without fixing the underlying price shock.',
        workaroundMobile:
          'Blanket 10% exit-intent discount popups that eroded gross margin.',
      },
      decisions: [
        {
          index: 'Decision 01',
          title: 'Show all-in landed cost at Step 1 before email capture',
          choseWhy:
            'Eliminated trust shock at Step 3 payment review and attracted higher-intent buyers through to payment.',
          saidNoTo:
            'Hiding platform & compliance fees behind an info tooltip until Step 3—it inflated Step 1 clicks but crushed final conversion.',
          counterArgument:
            'Risked slightly higher Step 1 bounce rate (+2.4%), which was more than offset by +19.8% Step 3→5 completion.',
        },
        {
          index: 'Decision 02',
          title: 'GEO-IP tax estimation instead of forcing ZIP entry early',
          choseWhy:
            'Kept Step 1 frictionless with an instant regional estimate and single-line itemized breakdown.',
          saidNoTo:
            'Adding mandatory billing address fields to Step 1—would have added 24 seconds of form fill on mobile.',
          counterArgument:
            'Estimated tax can shift ±1.2% on final address entry, clearly labeled "Est. tax" prior to confirmation.',
        },
      ],
      executionSteps: [
        {
          label: '01 · Diagnose',
          description: 'Wrote window-function SQL across 180K sessions isolating the Step 3 cliff.',
        },
        {
          label: '02 · Prototype',
          description: 'Shipped responsive Step 1 landed-cost breakdown behind a 50/50 feature flag.',
        },
        {
          label: '03 · Validate',
          description: 'Monitored conversion, AOV, and Step 1 bounce daily over 28,000 sessions.',
        },
      ],
      challengeTitle: 'Greatest Challenge & Influence Without Authority',
      challengeBody:
        'Growth leadership worried upfront fee disclosure would tank top-of-funnel engagement and hurt weekly MQL targets. I pulled 90-day cohort retention data showing discount-acquired buyers churned 2.3x faster, then proposed a strict 22% Step 1 bounce circuit breaker so the test launched safely.',
      challengeMobile:
        'Used 90-day cohort retention data and a 22% Step 1 bounce guardrail to align Growth leadership on testing upfront pricing.',
      metricsGuardrails: {
        northStar:
          'End-to-end checkout conversion rose from 27.5% to 31.4% (+14.2% relative lift, p < 0.001).',
        northStarMobile: 'Checkout conversion lifted from 27.5% to 31.4% (+14.2% relative).',
        tracking:
          'Step 3 drop-off (`45% → 26%`), Average Order Value (`$75.10`), and margin per order (`+3.8%`).',
        guardrail:
          'Step 1 bounce rate < 22% and AOV delta within ±2% of control ($74.80 threshold).',
        rollbackTrigger:
          'Auto-revert feature flag to control if Step 1 bounce exceeds 22% for 2 consecutive days or AOV drops > 3%.',
        rollbackMobile: 'Auto-revert if Step 1 bounce > 22% or AOV drops > 3%.',
        rolloutMobile: '10% Canary → 50/50 A/B (4 wks) → 100% rollout.',
        productionBlockLabel: 'Experimentation Rigor',
        productionPillars: [
          {
            title: 'Sample Ratio Integrity',
            description:
              'Automated chi-square SRM check daily on user-hashed bucket assignment to prevent logged-out skew.',
          },
          {
            title: 'Margin Protection',
            description:
              'Retired blanket 10% exit popups simultaneously, capturing +3.8% net contribution margin.',
          },
          {
            title: 'Staged Rollout',
            description: '10% Canary (48h) → 50/50 A/B test (28K sessions) → 100% GA.',
          },
        ],
      },
      kpis: [
        { value: '+14.2%', label: 'Net checkout conversion lift', tone: 'primary' },
        { value: '-19pt', label: 'Step 3 fee abandonment drop', tone: 'secondary' },
        { value: '$75.10', label: 'AOV held steady vs. control', tone: 'neutral' },
      ],
      mobileKpiLabels: ['Conv. Lift', 'Step 3 Drop', 'Avg. Order'],
      insightTitle: 'What Changed & What I’d Do Differently',
      insightBody:
        'Session replays showed buyers did not abandon because the fee was too high—they abandoned because they felt tricked at Step 3. Next time, I would pair quantitative SQL funnel drops with 10 session recordings on Day 1 to cut diagnosis time in half.',
      insightMobile:
        'Session replays proved buyers abandoned due to Step 3 surprise, not price sensitivity—pairing SQL with replays on Day 1 is essential.',
      loomChapters: [
        {
          time: '0:00',
          title: 'Isolating the Step 3 Conversion Cliff in SQL',
          summary: '180K-session funnel query pinpointing where 45% of buyers dropped off.',
        },
        {
          time: '0:25',
          title: 'Control vs. Upfront Landed Cost UI',
          summary: 'Comparing late fee disclosure against transparent Step 1 itemization.',
        },
        {
          time: '0:50',
          title: 'Guardrails: Bounce Rate & AOV Parity',
          summary: 'How we protected top-of-funnel health during the 50/50 split test.',
        },
        {
          time: '1:14',
          title: '+14.2% Conversion Lift & Margin Impact',
          summary: 'Retiring exit-intent discounts while lifting completed checkouts.',
        },
      ],
    },
  },
  {
    id: 'kyc-sla',
    cardTags: ['Influence w/o Authority'],
    mobileTag: 'Cross-Functional',
    metricBadge: '4.2d → 18h SLA',
    cardTitle: 'Compressed merchant KYC onboarding SLA from 4.2 days to 18 hours',
    mobileCardTitle: 'Compressed merchant KYC onboarding SLA from 4.2 days to 18 hours',
    hypothesis:
      'Hypothesis: Unifying Risk, Legal, and Ops into one shared exception queue cuts activation time by 82% with zero compliance escalations.',
    mobileHypothesis:
      'Hypothesis: Unifying Risk, Legal, and Ops into one shared exception queue cuts activation time by 82% with zero compliance escalations.',
    ctaSecondaryLabel: 'Live Demo',
    imageSrc: projectOnboardingSlaImg,
    imageAlt: 'Merchant KYC verification pipeline and automated SLA timer interface',
    caseStudy: {
      storyBankTags: ['Influence w/o Authority', 'Cross-Functional', 'Operations SLA', 'Risk & Legal'],
      mobileTags: ['Cross-Functional', 'SLA Overhaul'],
      blufKicker: 'BLUF · Cross-Functional SLA Overhaul',
      title: 'Compressed merchant KYC onboarding SLA from 4.2 days to 18 hours.',
      summary:
        'Unified fragmented Risk, Legal, and Ops Slack handoffs into a single prioritized exception queue with automated SLA countdowns—cutting activation time by 82% with zero audit findings.',
      mobileSummary:
        'Unified Risk, Legal, and Ops into one shared exception queue with SLA timers, cutting onboarding from 4.2 days to 18 hours.',
      pitch:
        '“My hypothesis was that 78% of KYC delay came from serial cross-team handoffs rather than actual document review, I built a unified exception queue with parallel Risk/Legal routing and 18h SLA timers, it compressed onboarding from 4.2 days to 18 hours, and my guardrail was a mandatory dual-signoff lock on high-risk geos.”',
      mobilePitch:
        '“Replacing serial Slack handoffs with a parallel Risk/Legal/Ops exception queue cut KYC SLA from 4.2 days to 18 hours.”',
      roleAndScope: 'Ops Lead → PM · Cross-Functional Workflow Overhaul',
      roleShort: 'Ops & Product Lead',
      timelineAndTeam: '5-week rollout · Risk, Legal Counsel, Ops, 1 Full-Stack Eng',
      scopeShort: '5-week 3-team overhaul',
      scene1: {
        whyItMattered:
          'High-intent merchants signed contracts but waited 4.2 business days to process their first live payment—causing 23% pre-activation churn to faster competitors.',
        whyItMatteredMobile:
          'Merchants waited 4.2 days post-signing to go live, causing 23% pre-activation churn.',
        userSegment:
          'Risk analysts, compliance counsel, and onboarding ops specialists reviewing ~340 new merchant applications weekly.',
        userSegmentMobile: 'Risk, Legal, and Ops reviewers handling 340 weekly KYCs.',
        workaround:
          'Applications bounced serially across three separate Jira boards and Slack threads (#kyc-escalations), sitting idle 30+ hours between handoffs.',
        workaroundMobile:
          'Serial handoffs across 3 Jira boards and Slack channels with 30h+ idle gaps.',
      },
      decisions: [
        {
          index: 'Decision 01',
          title: 'Parallel Risk + Legal triggers over sequential gates',
          choseWhy:
            'Allowed Beneficial Ownership (Legal) and Source of Funds (Risk) checks to run concurrently once baseline docs passed OCR.',
          saidNoTo:
            'Waiting for Risk final sign-off before Legal even saw the file—serial gating added 38 hours of pure queue wait time.',
          counterArgument:
            'Legal occasionally reviews a merchant later rejected by Risk (~7% overlap), saved time across 93% of approvals far outweighed it.',
        },
        {
          index: 'Decision 02',
          title: 'SLA countdown breach alerts at 12h (amber) and 16h (red)',
          choseWhy:
            'Surfaced oldest-first priority automatically so analysts pulled near-breach tickets before easy clean files.',
          saidNoTo:
            'Manual Slack pings from Account Executives—rewarded loud AEs while quiet SMB accounts starved for days.',
          counterArgument:
            'Created initial alert fatigue until we routed only <6h-remaining exceptions to the team triage channel.',
        },
      ],
      executionSteps: [
        {
          label: '01 · Triage',
          description: 'Auto-classify incoming KYCs by geo risk and route Risk + Legal in parallel.',
        },
        {
          label: '02 · Timer',
          description: 'Attach live 18-hour SLA countdowns with oldest-first queue sorting.',
        },
        {
          label: '03 · Lock',
          description: 'Enforce deterministic dual-approval gates for high-risk jurisdictions.',
        },
      ],
      challengeTitle: 'Greatest Challenge & Influence Without Authority',
      challengeBody:
        'Legal Counsel and Risk had conflicting incentives—Legal wanted zero regulatory risk regardless of speed, while Sales pushed for instant activation. I mapped 100 historical applications showing 78% of elapsed time was idle handoff wait—not review time—aligning all 3 leads around parallel routing plus a strict high-risk dual-lock.',
      challengeMobile:
        'Proved 78% of 4.2d delay was idle handoff time, aligning Risk, Legal, and Ops around parallel review plus dual-signoff locks.',
      metricsGuardrails: {
        northStar:
          'Median merchant KYC activation time compressed from 4.2 days (100.8h) to 18.0 hours (-82%).',
        northStarMobile: 'Median KYC onboarding compressed from 4.2 days to 18 hours (-82%).',
        tracking:
          '18h SLA compliance (`95.4%`), pre-activation churn (`23% → 7%`), and reviewer touches/case (`4.6 → 2.1`).',
        guardrail:
          'Zero regulatory compliance findings and 100% dual-signoff enforcement on Tier-3 risk applications.',
        rollbackTrigger:
          'Revert to sequential Risk-first gating for any merchant vertical if false-approval audit error rate > 0.2%.',
        rollbackMobile: 'Revert to sequential gating if compliance audit error > 0.2%.',
        rolloutMobile: 'Low-risk US LLCs (2 wks) → All verticals (wk 5).',
        productionBlockLabel: 'Compliance & SLA Rigor',
        productionPillars: [
          {
            title: 'Immutable Audit Trail',
            description:
              'Every Risk, Legal, and Ops state transition logs reviewer ID, document hash, and decision rationale.',
          },
          {
            title: 'Policy-as-Code Locks',
            description:
              'High-risk geographies physically disable single-click approval in the UI until dual sign-off clears.',
          },
          {
            title: 'Staged Rollout',
            description: 'Low-risk domestic LLCs (2 weeks) → Mid-market → All merchant verticals.',
          },
        ],
      },
      kpis: [
        { value: '-82%', label: 'Onboarding SLA (4.2d → 18h)', tone: 'primary' },
        { value: '95.4%', label: '18-hour SLA compliance rate', tone: 'secondary' },
        { value: '0', label: 'Compliance audit escalations', tone: 'neutral' },
      ],
      mobileKpiLabels: ['SLA Cut', '18h Pass', 'Audit Issues'],
      insightTitle: 'What Changed & What I’d Do Differently',
      insightBody:
        'Measuring "active review minutes" vs. "queue wait hours" immediately ended the finger-pointing between Risk and Legal. Next time, I would automate merchant document re-upload reminders on Day 1—missing beneficial owner IDs remained our #1 residual bottleneck.',
      insightMobile:
        'Separating active review minutes from idle queue wait hours aligned all three teams immediately.',
      loomChapters: [
        {
          time: '0:00',
          title: 'Why 4.2-Day KYC Was 78% Idle Wait Time',
          summary: 'Time-motion breakdown across Risk, Legal, and Ops Jira boards.',
        },
        {
          time: '0:23',
          title: 'Unified Parallel Exception Queue',
          summary: 'How Risk and Legal review concurrently without stepping on each other.',
        },
        {
          time: '0:49',
          title: '18h SLA Timers & Dual-Signoff Locks',
          summary: 'Priority sorting and compliance guardrails for high-risk geos.',
        },
        {
          time: '1:16',
          title: '4.2d → 18h SLA & Pre-Activation Retention',
          summary: 'Cutting pre-live churn from 23% to 7% with zero audit escalations.',
        },
      ],
    },
  },
  {
    id: 'ai-sql-copilot',
    cardTags: ['Technical Depth'],
    mobileTag: 'AI Prototype',
    metricBadge: '94% Golden Eval',
    cardTitle: 'Shipped a weekend SQL-to-Chart AI copilot with 94% eval accuracy',
    mobileCardTitle: 'Shipped a weekend SQL-to-Chart AI copilot with 94% eval accuracy',
    hypothesis:
      'Hypothesis: Routing schema-bound prompts to a deterministic SQL validator lets non-technical ops leads self-serve charts under 1.8s p95 latency.',
    mobileHypothesis:
      'Hypothesis: Routing schema-bound prompts to a deterministic SQL validator lets ops leads self-serve charts under 1.8s p95 latency.',
    ctaSecondaryLabel: 'Live Prototype',
    imageSrc: projectAiSqlCopilotImg,
    imageAlt: 'AI SQL-to-Chart copilot showing query bar, generated SQL, and deterministic fallback',
    caseStudy: {
      storyBankTags: [
        'Technical Depth',
        '0-to-1 Prototype',
        'Trade-Offs',
        'Influence w/o Authority',
      ],
      mobileTags: ['Technical Depth', '0-to-1 AI'],
      blufKicker: 'BLUF · Flagship AI Case Study',
      title:
        'Cut ops data wait time from 3.2 days to 1.6s with a schema-bound SQL-to-Chart AI copilot.',
      summary:
        'Built a weekend prototype into an internal pilot with a 94% golden-set eval pass rate, cutting ad-hoc Data Engineering SQL tickets by 68% while blocking unsafe queries deterministically.',
      mobileSummary:
        'Built a weekend prototype into an internal pilot with a 94% golden-set eval pass rate, cutting ad-hoc Data Eng SQL tickets by 68%.',
      pitch:
        '“My hypothesis was that non-SQL ops leads only need single-turn cohort queries, I built a schema-bound SQL generator with an AST validator, it worked because it cut wait time by 99% at 1.6s p95 latency, and my guardrail was a deterministic fallback to saved SQL templates whenever confidence dropped below 0.80.”',
      mobilePitch:
        '“My hypothesis was that non-SQL ops leads only need single-turn cohort queries, I built a schema-bound SQL generator with an AST validator, it worked at 1.6s p95 latency, and my fallback was saved SQL templates below 0.80 confidence.”',
      roleAndScope: 'PM & Solo Prototyper · 0-to-1 Pilot',
      roleShort: 'PM & Solo Prototyper',
      timelineAndTeam: '48h build + 2-week pilot with 1 Staff Data Eng',
      scopeShort: '48h build + 2-week pilot',
      scene1: {
        whyItMattered:
          'Fintech Ops leads waited an average of 3.2 business days for Data Engineering to answer ad-hoc merchant payout questions—delaying SLA breach interventions and costing ~14 hours/week of senior engineering context-switching.',
        whyItMatteredMobile:
          'Ops leads waited 3.2 days for Data Eng to answer payout questions, costing ~14 eng hours/week.',
        userSegment:
          'Non-SQL Operations & Risk leads reconciling weekly merchant payout anomalies and KYC queue bottlenecks every Monday morning.',
        userSegmentMobile: 'Non-SQL Ops & Risk leads reconciling weekly merchant anomalies.',
        workaround:
          'Ops leads exported 50,000-row raw CSVs into Google Sheets (crashing browsers) or filed Jira tickets in #data-requests that sat in backlog behind core ETL pipelines.',
        workaroundMobile:
          'Exporting 50k-row CSVs into Google Sheets or filing #data-requests Jira tickets.',
      },
      decisions: [
        {
          index: 'Decision 01',
          title: 'Schema-bound single turn over open-ended chat agent',
          choseWhy:
            'Restricted prompts to 6 curated analytics views in a single-turn query bar so SQL stays deterministic and auditable.',
          saidNoTo:
            'Multi-turn autonomous SQL agent—it increased token cost 4x and hallucinated table joins across 40+ raw tables.',
          counterArgument:
            'Limits complex multi-step follow-ups, mitigated via one-click "Refine in SQL" editor.',
        },
        {
          index: 'Decision 02',
          title: 'AST read-only linter before execution',
          choseWhy:
            'Added a deterministic SQL parser rejecting any non-SELECT, unbounded `CROSS JOIN`, or missing `LIMIT 500`.',
          saidNoTo:
            'Relying purely on prompt instructions ("Only write SELECT queries")—prompting alone is not a security boundary.',
          counterArgument:
            'Adds ~35ms parsing overhead and occasionally rejects valid CTEs, which we whitelisted in v1.4.',
        },
      ],
      executionSteps: [
        {
          label: '01 · Prompt',
          description: 'Ops lead types plain English question scoped to 6 verified tables.',
        },
        {
          label: '02 · Validate',
          description: 'AST linter verifies read-only syntax and enforces a 5s query timeout.',
        },
        {
          label: '03 · Fallback',
          description: 'Confidence < 0.80 surfaces 3 deterministic saved SQL templates.',
        },
      ],
      challengeTitle: 'Greatest Challenge & Influence Without Authority',
      challengeBody:
        'Our Staff Data Engineer initially blocked read-replica access over fears of full-table scans during peak payout hours. Instead of escalating, I ran a 50-query shadow benchmark on a staging snapshot, proved the AST linter + `LIMIT 500` kept p95 CPU under 12%, and co-designed the 5-second timeout circuit breaker together—turning a blocker into our pilot sponsor.',
      challengeMobile:
        'Unblocked read-replica access with our Staff Data Engineer by running a 50-query shadow benchmark proving p95 CPU stayed under 12%.',
      metricsGuardrails: {
        northStar:
          'Weekly self-serve queries completed without Data Eng assist (42/wk in pilot).',
        northStarMobile: '42 weekly self-serve queries without Data Eng assist.',
        tracking:
          'p95 latency (`1.6s`), AST pass rate (`98.2%`), and chart export rate (`64%`).',
        guardrail:
          'Read-replica CPU < 65% and zero incorrect financial figures reported in Ops Slack.',
        rollbackTrigger:
          'Auto-disable AI route and revert to saved templates if golden-set accuracy drops below 90%.',
        rollbackMobile:
          'Auto-revert to saved SQL templates if golden-set accuracy < 90% or replica CPU > 65%.',
        rolloutMobile: '5% Ops pilot (2 wks) → 50% GTM → 100% internal.',
        productionBlockLabel: 'AI Production Thinking',
        productionPillars: [
          {
            title: 'Latency–Cost–Quality',
            description:
              'Pruned schema context to 1,400 tokens, hitting 1.6s p95 TTFT at $0.004/query with 94% accuracy.',
          },
          {
            title: 'Evals & Safety',
            description:
              '50-query offline golden set run on every prompt edit; low-confidence queries trigger human-verified templates.',
          },
          {
            title: 'Staged Rollout',
            description: '5% Ops pilot (5 leads, 2 weeks) → 50% Risk & GTM → 100% internal launch.',
          },
        ],
      },
      kpis: [
        { value: '-68%', label: 'Ad-hoc Data Eng SQL tickets', tone: 'primary' },
        { value: '94%', label: 'Golden-set eval pass rate', tone: 'secondary' },
        { value: '1.6s', label: 'p95 query-to-chart latency', tone: 'neutral' },
      ],
      mobileKpiLabels: ['Tickets', 'Eval Pass', 'p95 Latency'],
      insightTitle: 'What Changed & What I’d Do Differently',
      insightBody:
        'Pilot feedback showed Ops leads trusted charts 3x more when the generated SQL was visible beside the graph rather than hidden in a collapsed drawer. Next time, I would build the 50-query golden eval set on Day 1 before writing any prompt—it saved us from chasing edge cases that users never actually asked.',
      insightMobile:
        'Ops leads trusted charts 3x more when generated SQL stayed visible beside the graph, and building the 50-query golden set on Day 1 prevented chasing unused edge cases.',
      loomChapters: [
        {
          time: '0:00',
          title: '3.2-Day Wait for Ad-Hoc Payout Queries',
          summary: 'Why Ops leads crashed Sheets with 50k CSVs and overloaded #data-requests.',
        },
        {
          time: '0:22',
          title: 'Schema Pruning & Single-Turn Scoping',
          summary: 'How scoping to 6 curated views cut context to 1,400 tokens and stopped join hallucinations.',
        },
        {
          time: '0:48',
          title: 'AST Linter + 0.80 Confidence Fallback',
          summary: 'Live demo of deterministic SELECT-only validation and saved template fallback.',
        },
        {
          time: '1:14',
          title: '50-Query Golden Eval & 68% Ticket Drop',
          summary: 'How staging CPU benchmarks won Staff Data Eng sponsorship for the pilot.',
        },
      ],
    },
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: 'POV 01',
    title: 'Deterministic UX before AI',
    body: 'Ship a crisp button or state machine first. Only introduce probabilistic AI when it delivers a verified 5x workflow delta and has a clean fallback.',
    mobileBody:
      'Ship a crisp button or state machine first. Only introduce probabilistic AI when it delivers a verified 5x workflow delta.',
  },
  {
    index: 'POV 02',
    title: 'Prototypes over 10-page PRDs',
    body: 'Align engineering and design around a working 48-hour prototype instead of abstract prose. Edge cases surface twice as fast when you can click them.',
    mobileBody:
      'Align engineering and design around a working 48-hour build instead of abstract prose.',
  },
  {
    index: 'POV 03',
    title: 'Metrics paired with guardrails',
    body: 'A North Star metric without a counter-metric is a vanity target. Every launch spec I write pairs target lift with an explicit rollback threshold.',
    mobileBody:
      'Every North Star metric ships with a counter-metric and an explicit rollback threshold.',
  },
];
