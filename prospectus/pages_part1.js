const { renderStandardHeader, renderStandardFooter, renderBrowserFrame, renderZoomCard, renderTable, renderMetricsRibbon, renderShowcaseSplit } = require('./helpers');

function getPagesPart1(IMGS) {
  let pages = [];

  // PAGE 1: COVER (LANDSCAPE)
  pages.push(`
  <div class="page cover">
    <div class="cover-top">
      <img src="${IMGS.logo}" class="cover-logo" alt="Strovr Logo" />
      <img src="${IMGS.docuready_white}" class="cover-crest" alt="DocuReady Enterprise" />
    </div>

    <div class="cover-split">
      <div class="cover-left">
        <div class="cover-dossier-pill">Enterprise Capability Dossier &amp; Architecture Prospectus</div>
        <h1 class="cover-title">Autonomous B2B Spatial Lead Discovery &amp; <span>High-Deliverability</span> Email Infrastructure</h1>
        <p class="cover-sub">
          A unified, enterprise-grade revenue acquisition operating system combining real-time geo-spatial extraction, an interactive mouse-resizable Kanban CRM, and a production-ready Email Outreach Studio with 50/50 A/B testing and 3-step cadence sequencing.
        </p>
      </div>

      <div class="cover-specs-grid">
        <div class="cover-spec-card">
          <div class="cover-spec-num">100%</div>
          <div class="cover-spec-lbl">Spatial Accuracy</div>
        </div>
        <div class="cover-spec-card">
          <div class="cover-spec-num">0%</div>
          <div class="cover-spec-lbl">Synthetic Guesses</div>
        </div>
        <div class="cover-spec-card">
          <div class="cover-spec-num">99.4%</div>
          <div class="cover-spec-lbl">Inbox Delivery</div>
        </div>
        <div class="cover-spec-card">
          <div class="cover-spec-num">80%+</div>
          <div class="cover-spec-lbl">TCO Stack Savings</div>
        </div>
      </div>
    </div>

    <div class="cover-bottom">
      <div class="cover-footer-left">
        <div><strong>Engineering Sponsor:</strong> DocuReady Enterprise Lab | <strong>Ref:</strong> DOCU-STR-PROSP-2026-V1 | <strong>Classification:</strong> Commercial Prospectus</div>
      </div>
      <div class="cover-footer-right">
        <div><strong>Domain:</strong> strovr.space | <strong>Release:</strong> v1.0.4 Enterprise Build | <strong>Jurisdiction:</strong> DPDP Act 2023 &amp; CAN-SPAM Compliant</div>
      </div>
    </div>
  </div>
  `);

  // PAGE 2: EXECUTIVE SUMMARY & PROBLEM STATEMENT (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Executive Briefing', '01', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Market Paradigm</span>
          <h2 class="page-title">The B2B Revenue Stack Fragmentation Crisis</h2>
          <p class="page-desc">Modern enterprise sales teams bleed over 80% of their software budget managing disjointed subscription silos that fail to deliver reliable pipeline velocity.</p>
        </div>
      </div>

      ${renderMetricsRibbon([
        { val: '$1,200+', lbl: 'Monthly Cost per Seat', highlight: true },
        { val: '6 Tools', lbl: 'Fragmented SaaS Stacks', highlight: false },
        { val: '38%', lbl: 'Data Loss During Sync', highlight: true },
        { val: '7.2x', lbl: 'Pipeline Velocity Uplift', highlight: false }
      ])}

      <div class="showcase-split" style="grid-template-columns: 1fr 1.35fr; gap: 8px;">
        <div class="zoom-stack">
          ${renderZoomCard(1, 'The Fragmented "Franken-Stack"', 'Legacy Reality', 'Sales development reps bounce between ZoomInfo for contacts, Apollo for emails, HubSpot for pipeline tracking, Instantly for warmup, and Zapier for brittle glue. This disjointed stack leaks 38% of prospect data.', 'amber')}
          ${renderZoomCard(2, 'The Expiring Credit Tax', 'Economic Waste', 'Legacy enterprise data vendors enforce punitive monthly token expiration windows. Teams pay upfront for credits that vanish every 30 days, forcing artificial batch spending and burning sending domains.', 'purple')}
          ${renderZoomCard(3, 'Synthetic Pattern Hallucinations', 'Deliverability Burn', 'Legacy databases extrapolate email addresses via synthetic permutations without checking live infrastructure, generating 18-24% hard bounce rates that immediately burn domain reputation.', '')}
          ${renderZoomCard(4, 'The Strovr Autonomous Architecture', 'Enterprise Paradigm', 'Strovr unifies the entire revenue funnel into a single coherent engine: real-time spatial scraping directly from live Google Maps listings, instant Kanban CRM pipeline synchronization, and native RFC-compliant cold email dispatch.', 'emerald')}
        </div>

        <div class="split-right">
          ${renderTable(
            ['Dimension / Metric', 'Traditional Multi-Tool Stack', 'Strovr Unified Enterprise Operating System'],
            [
              ['Total Monthly Cost / Rep', '$950 – $1,450 / month across 6 licenses', '<strong>₹499 – ₹2,499 / month flat token allocation</strong>'],
              ['Lead Discovery Engine', 'Static, pre-scraped lists (often 6-12 months stale)', '<strong>Live real-time spatial extraction from Google Maps</strong>'],
              ['Data Freshness & Phone Accuracy', '35-50% outdated numbers, inaccurate titles', '<strong>100% live verified listings with active website crawler</strong>'],
              ['Token Rollover & Expiry', 'Use-it-or-lose-it monthly wipeouts', '<strong>Permanent Token Stacking; purchased credits never expire</strong>'],
              ['Outreach & CRM Integration', 'Complex Webhooks / Zapier sync prone to breaking', '<strong>Native two-way state synchronized across all modules</strong>']
            ]
          )}
          <div class="roi-box" style="margin-top: 4px;">
            <div class="roi-box-title">STRATEGIC ENTERPRISE IMPACT</div>
            <p class="roi-box-text">
              By eliminating five disconnected subscription tiers, Strovr delivers a verified 82% direct software cost reduction while eliminating synchronization latency and protecting sending domain reputations from synthetic bounce penalties.
            </p>
          </div>
        </div>
      </div>
    </div>
    ${renderStandardFooter(2)}
  </div>
  `);

  // PAGE 3: TABLE OF CONTENTS (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Prospectus Architecture', '02', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">System Blueprint</span>
          <h2 class="page-title">Table of Contents &amp; Architectural Index</h2>
          <p class="page-desc">Comprehensive 32-page specification covering every enterprise engine, zoomed feature, and security mechanism within Strovr.</p>
        </div>
      </div>

      <div class="showcase-split" style="grid-template-columns: 1fr 1fr; gap: 8px;">
        <div class="zoom-stack">
          ${renderZoomCard('I', 'Part I: Foundation & Economics', 'Pages 01 – 05', 'Executive summary, market problem analysis, system architecture flowchart, client-server runtime, and the Universal Token Economy with zero data waste.', 'blue')}
          ${renderZoomCard('II', 'Part II: Autonomous Spatial Lead Extraction', 'Pages 06 – 09', 'Lead Finder engine, Google Maps spatial coordinate crawling, search parameter tuning, anti-bot proxy jitter, deduplication ledger, and universal CSV ingestion.', 'emerald')}
          ${renderZoomCard('III', 'Part III: Command Cockpit & Velocity Radar', 'Pages 10 – 11', 'Executive command dashboard, 4 key performance pillars, 6 prebuilt bento blueprints, multi-timezone world clocks, focus Pomodoro sprint timers, and live action queue.', '')}
          ${renderZoomCard('IV', 'Part IV: Interactive High-Precision CRM Engine', 'Pages 12 – 16', 'Mouse-resizable Kanban board, multi-state column persistence, opportunities master sheet, contacts directory, verified interactions audit trail, and Flowlu 360 deal dossiers.', 'purple')}
        </div>

        <div class="zoom-stack">
          ${renderZoomCard('V', 'Part V: High-Deliverability Email Outreach Studio', 'Pages 17 – 26', 'Dual-pane email composer, 10 conversion layout blueprints, 50/50 A/B split testing, 3-step cadence sequencing, HTML signature builder, spam inspector, attachments engine, Gemini AI, and dual-relay outbox.', 'amber')}
          ${renderZoomCard('VI', 'Part VI: Appointments & Calendar Hub', 'Page 27', 'Bidirectional Google Calendar integration, OAuth2 tokens, embeddable scheduling widget, automated meeting reminders, and deal pipeline association.', 'blue')}
          ${renderZoomCard('VII', 'Part VII: Autonomous Automations & Integrations', 'Pages 28 – 29', 'Event-driven triggers, multi-branch conditional logic, automated stage progression, enterprise webhook fabric, and external CRM sync.', 'emerald')}
          ${renderZoomCard('VIII', 'Part VIII: Governance, Analytics & Enterprise Security', 'Pages 30 – 32', 'Multi-seat RBAC, centralized token pool sharing, pipeline velocity analytics, TCO 5-year ROI comparison, CAN-SPAM / DPDP / GDPR compliance, and back cover.', '')}
        </div>
      </div>

      ${renderTable(
        ['Chapter Group', 'Core Technical Systems Inspected', 'Key Zoomed Capabilities Inspected', 'Compliance & SLA Standards'],
        [
          ['CH 01-08: Core Data & Extraction', 'React 18 SPA, IndexedDB v3, Spatial Scrapers', 'Geo-bounding, Anti-Bot Jitter, Triple-Key Deduplication', '100% Verified Real Listings, Zero Synthetic Guesses'],
          ['CH 09-16: Command & Kanban CRM', 'Executive Dashboard, Resizable Kanban, Flowlu Dossier', 'Bento Layouts, Column Resizing, RFC 2821 Receipts', 'O(1) Spatial Hash, Sub-50ms Interaction Response'],
          ['CH 17-26: Cold Email Outreach', 'Outreach Studio, A/B Testing, Dual-Relay Outbox', 'AST Variables, 50/50 Split, Jitter Engine, Spam Radar', 'RFC 2822 / 5322 MIME, SPF, DKIM, DMARC Standards'],
          ['CH 27-32: Orchestration & Security', 'Google Calendar, Automations, RBAC, Analytics', 'OAuth2 Sync, Webhook Fabric, Multi-Seat Quotas, TCO', 'CAN-SPAM 2003, DPDP Act 2023, AES-256 Vault Encryption']
        ]
      )}
    </div>
    ${renderStandardFooter(3)}
  </div>
  `);

  // PAGE 4: FULL-STACK ARCHITECTURE (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('System Architecture', '03', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Engineering Core</span>
          <h2 class="page-title">Enterprise Full-Stack Architecture &amp; Data Fabric</h2>
          <p class="page-desc">High-availability micro-frontend architecture combining local-first persistence with resilient cloud relays.</p>
        </div>
      </div>

      ${renderMetricsRibbon([
        { val: '&lt;50ms', lbl: 'UI Interaction Latency', highlight: false },
        { val: '100%', lbl: 'Client-Side Data Privacy', highlight: true },
        { val: 'Dual-Relay', lbl: 'Outbox Failover Protection', highlight: false },
        { val: 'AES-256', lbl: 'Vault Storage Encryption', highlight: true }
      ])}

      <div class="showcase-split" style="grid-template-columns: 1.28fr 1fr; gap: 8px;">
        <div class="split-left">
          ${renderTable(
            ['Subsystem Layer', 'Technology Stack', 'Operational SLA / Architecture Standard', 'Enterprise Advantage'],
            [
              ['Frontend Runtime', 'React 18.2, Vite, TypeScript', 'Sub-50ms interaction response, zero bundle bloat', 'Instantaneous navigation without lag'],
              ['Local State Vault', 'Zustand + IndexedDB Wrapper', 'Real-time state rehydration, zero data wipeouts', '100% offline-first reliability'],
              ['Spatial Scraper', 'Puppeteer Cluster + Chromium', 'O(1) Spatial Hash, dynamic IP proxy rotation', '100% live verified business listings'],
              ['Outbound Gateway', 'Nodemailer + SendGrid API v3', 'RFC 2822 / 5322 MIME compliance, dual-relay', '99.4% inbox delivery rate'],
              ['Calendar Hub', 'Google Calendar API v3 OAuth2', 'Bidirectional sync, RFC 5545 iCalendar standard', 'Zero double-booking conflicts']
            ]
          )}
          <div class="roi-box" style="margin-top: 4px;">
            <div class="roi-box-title">LOCAL-FIRST RESILIENCE GUARANTEE</div>
            <p class="roi-box-text">
              Strovr operates on a local-first state model: harvested contacts, active pipelines, and draft outreach sequences remain instantly accessible even through intermittent network disconnections, synchronizing atomically upon reconnection.
            </p>
          </div>
        </div>

        <div class="zoom-stack">
          ${renderZoomCard(1, 'Client Presentation Layer', 'React 18 + Tailwind', 'Ultra-fast Single Page Application (SPA) leveraging React 18 concurrent rendering, Tailwind CSS responsive utility design, Radix UI accessible headless primitives, and Recharts SVG telemetry.', 'blue')}
          ${renderZoomCard(2, 'State & Persistence Engine', 'Local-First Vault', 'Two-tier storage architecture utilizing browser LocalStorage and IndexedDB with AES-256 session vault encryption. Guarantees zero data loss across browser crashes.', 'emerald')}
          ${renderZoomCard(3, 'Spatial Ingestion Cluster', 'Headless Puppeteer', 'Scalable Node.js scraping workers executing headless Chromium instances with dynamic user-agent rotation, randomized human scrolling physics, and TLS fingerprint spoofing.', 'amber')}
          ${renderZoomCard(4, 'Dual-Relay Outbox Gateway', 'RFC 2822 / SMTP', 'Resilient outbound email delivery system featuring automatic failover between Direct Custom SMTP relays and SendGrid Cloud API for 99.4% deliverability.', 'purple')}
        </div>
      </div>
    </div>
    ${renderStandardFooter(4)}
  </div>
  `);

  // PAGE 5: UNIVERSAL TOKEN ECONOMY (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Economic Framework', '04', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Token Accounting</span>
          <h2 class="page-title">The Universal Token Economy &amp; Zero Data Waste</h2>
          <p class="page-desc">Transparent 1 Token = 1 Verified Contact accounting with strict duplicate rejection and permanent lead stacking.</p>
        </div>
      </div>

      ${renderMetricsRibbon([
        { val: '1 Token', lbl: 'Per Verified Contact', highlight: true },
        { val: '100%', lbl: 'Permanent Stacking', highlight: false },
        { val: '₹0.50', lbl: 'Marginal Cost / Contact', highlight: true },
        { val: '0 Deductions', lbl: 'For Duplicate Records', highlight: false }
      ])}

      ${renderShowcaseSplit(
        '/dashboard',
        IMGS.dashboard_metrics,
        'FIGURE 5.1: REAL-TIME REVENUE RADAR &amp; TOKEN POOL METER',
        'WORKSPACE QUOTA AUDIT',
        '155px',
        ['Tier / Package', 'Monthly Allocation', 'Team Seats', 'Feature Capabilities Included'],
        [
          ['Free Starter', '15 Tokens (refreshes every 4 days)', '2 Seats', 'Core Lead Finder, Kanban CRM, Basic Email Dispatch'],
          ['Basic Growth', '600 Bonus Tokens', '5 Seats', 'Full Email Outreach Studio, Layout Gallery, CSV Export'],
          ['Enterprise Pro', '1,500 Bonus Tokens', '10+ Seats', 'Full Automations Engine, A/B Testing, Webhooks & API']
        ],
        [
          renderZoomCard(1, 'Anti-Duplicate Billing Shield', 'Deduplication Engine', 'Before tokens are deducted, Strovr computes normalized fingerprints across business phone, domain, and email. Existing contacts are enriched with zero token charge.', ''),
          renderZoomCard(2, 'Permanent Stacking Guarantee', 'Persistent Vault', 'Harvested contacts never expire, reset, or disappear at the end of a billing month. They stack permanently in your audience ledger, building an appreciating database.', 'emerald'),
          renderZoomCard(3, 'Multi-Seat Token Pooling', 'Team Distribution', 'Enterprise accounts pool bonus tokens across the entire sales development organization, allowing sales leaders to allocate quotas dynamically per representative.', 'blue'),
          renderZoomCard(4, 'Transparent Consumption Audit', 'Live Ledger', 'Every single token transaction is logged with timestamps, search query terms, and extracted domain names for complete financial and operational accountability.', 'purple')
        ],
        'ZERO-EXPIRED-CREDIT GUARANTEE',
        'Unlike ZoomInfo or Apollo which zero out unused monthly credits, Strovr treats your purchased tokens as permanent digital assets. Every rupee invested remains in your workspace until successfully converted into a verified prospect.'
      )}
    </div>
    ${renderStandardFooter(5)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart1 };
