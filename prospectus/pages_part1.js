const { renderStandardHeader, renderStandardFooter, renderBrowserFrame, renderZoomCard, renderMetricsRibbon, renderTechCard } = require('./helpers');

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
        <div><strong>Engineering Sponsor:</strong> DocuReady Enterprise Lab | <strong>Ref:</strong> DOCU-STR-PROSP-2026-V2 | <strong>Classification:</strong> Commercial Prospectus</div>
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

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="view2-table">
          <thead>
            <tr>
              <th>Dimension / Metric</th>
              <th>Traditional Multi-Tool Stack</th>
              <th>Strovr Unified Enterprise Operating System</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Total Monthly Cost / Rep</strong></td>
              <td>$950 – $1,450 / month across 6 licenses</td>
              <td><strong>₹499 – ₹2,499 / month flat token allocation</strong></td>
            </tr>
            <tr>
              <td><strong>Lead Discovery Engine</strong></td>
              <td>Static, pre-scraped lists (often 6-12 months stale)</td>
              <td><strong>Live real-time spatial extraction from Google Maps</strong></td>
            </tr>
            <tr>
              <td><strong>Data Freshness &amp; Phone Accuracy</strong></td>
              <td>35-50% outdated numbers, inaccurate titles</td>
              <td><strong>100% live verified listings with active website crawler</strong></td>
            </tr>
            <tr>
              <td><strong>Token Rollover &amp; Expiry</strong></td>
              <td>Use-it-or-lose-it monthly wipeouts</td>
              <td><strong>Permanent Token Stacking; purchased credits never expire</strong></td>
            </tr>
            <tr>
              <td><strong>Outreach &amp; CRM Integration</strong></td>
              <td>Complex Webhooks / Zapier sync prone to breaking</td>
              <td><strong>Native two-way state synchronized across all modules</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="tech-card-stack">
            ${renderTechCard('The Fragmented "Franken-Stack"', 'Sales development reps bounce between ZoomInfo for contacts, Apollo for emails, HubSpot for pipeline tracking, Instantly for warmup, and Zapier for brittle glue. This disjointed stack leaks 38% of prospect data.', '#d97706')}
            ${renderTechCard('Synthetic Pattern Hallucinations', 'Legacy databases extrapolate email addresses via synthetic permutations without checking live infrastructure, generating 18-24% hard bounce rates that immediately burn domain reputation.', '#ef4444')}
          </div>
          <div class="view2-side">
            <div class="roi-box">
              <div class="roi-box-title">STRATEGIC ENTERPRISE IMPACT</div>
              <p class="roi-box-text">
                By eliminating five disconnected subscription tiers, Strovr delivers a verified 82% direct software cost reduction while eliminating synchronization latency and protecting sending domain reputations from synthetic bounce penalties.
              </p>
            </div>
            <div class="compliance-badge-row">
              <span class="compliance-pill">82% Net TCO Savings</span>
              <span class="compliance-pill">Zero Data Leakage</span>
              <span class="compliance-pill">Sub-50ms Sync</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderStandardFooter(2, 36)}
  </div>
  `);

  // PAGE 3: TABLE OF CONTENTS & ARCHITECTURAL ROADMAP (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Prospectus Architecture', '02', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">System Blueprint</span>
          <h2 class="page-title">Table of Contents &amp; Architectural Index (36-Page Edition)</h2>
          <p class="page-desc">Comprehensive two-view specification covering every enterprise engine, zoomed feature, and security mechanism within Strovr.</p>
        </div>
      </div>

      <div class="view2-layout" style="margin-top: 4px;">
        <table class="view2-table">
          <thead>
            <tr>
              <th>Chapter Group</th>
              <th>Core Technical Systems Inspected</th>
              <th>Two-View Architectural Breakdown</th>
              <th>Compliance &amp; SLA Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>CH 01-05: Executive &amp; Architecture</strong></td>
              <td>Market Analysis, System Architecture, Token Economy</td>
              <td>Executive Briefing, Full-Stack Data Fabric, Permanent Token Stacking</td>
              <td>Sub-50ms React 18 SPA, IndexedDB v3</td>
            </tr>
            <tr>
              <td><strong>CH 06-09: Spatial Discovery</strong></td>
              <td>Lead Finder Console, Anti-Bot Controls, Deduplication</td>
              <td>View 1: UI Console &amp; Search | View 2: Scraper Specs &amp; Anti-Bot Matrix</td>
              <td>100% Real-Time Scraped, E.164 Telephony</td>
            </tr>
            <tr>
              <td><strong>CH 10-11: Audience Intelligence</strong></td>
              <td>Central Audience Ledger, Contact Qualification</td>
              <td>View 1: Audience Grid | View 2: Data Schema &amp; Token Asset Vault</td>
              <td>Triple-Key Deduplication, Zero Leaks</td>
            </tr>
            <tr>
              <td><strong>CH 12-17: Kanban Sales CRM</strong></td>
              <td>Interactive Kanban Board, Contact Graph, Flowlu 360</td>
              <td>View 1: Resizable Kanban &amp; Sheets | View 2: Transition Logic &amp; Forecasting</td>
              <td>O(1) Spatial Hash, Sub-50ms Response</td>
            </tr>
            <tr>
              <td><strong>CH 18-27: Cold Email Outreach</strong></td>
              <td>Outreach Studio, A/B Testing, 3-Step Sequences, SMTP</td>
              <td>View 1: Composer &amp; Sequence UI | View 2: Deliverability Engine &amp; CAN-SPAM</td>
              <td>RFC 2822/5322 MIME, SPF, DKIM, DMARC</td>
            </tr>
            <tr>
              <td><strong>CH 28-36: Orchestration &amp; Security</strong></td>
              <td>Google Calendar, Automations, Integrations, Analytics</td>
              <td>View 1: Calendar &amp; Flowlu UI | View 2: API Gateway, TCO &amp; Back Cover</td>
              <td>CAN-SPAM 2003, DPDP Act 2023, AES-256</td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="tech-card-stack">
            ${renderTechCard('Two-View Structuring Paradigm', 'Every core capability is split across two dedicated views: View 1 showcases the visual interface experience and live operator controls; View 2 provides full technical specifications, data schemas, and financial ROI models.', '#2563eb')}
            ${renderTechCard('High-Resolution Legibility Standard', 'Engineered to guarantee immediate legibility in normal 100% viewing mode across any device or display resolution with generous typographic scale and comfortable line-heights.', '#059669')}
          </div>
          <div class="view2-side">
            <div class="roi-box">
              <div class="roi-box-title">ENTERPRISE AUDITABILITY</div>
              <p class="roi-box-text">
                This prospectus serves as a legally binding technical architecture specification, detailing data retention policies, cryptographic security bounds, and deliverability guarantees across all commercial tiers.
              </p>
            </div>
            <div class="compliance-badge-row">
              <span class="compliance-pill">36 Landscape Pages</span>
              <span class="compliance-pill">Two-View Architecture</span>
              <span class="compliance-pill">100% Legible Normal Mode</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderStandardFooter(3, 36)}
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
        { val: '<50ms', lbl: 'UI Interaction Latency', highlight: false },
        { val: '100%', lbl: 'Client-Side Data Privacy', highlight: true },
        { val: 'Dual-Relay', lbl: 'Outbox Failover Protection', highlight: false },
        { val: 'AES-256', lbl: 'Vault Storage Encryption', highlight: true }
      ])}

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="view2-table">
          <thead>
            <tr>
              <th>Subsystem Layer</th>
              <th>Technology Stack</th>
              <th>Operational SLA / Architecture Standard</th>
              <th>Enterprise Advantage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Frontend Runtime</strong></td>
              <td>React 18.2, Vite, TypeScript</td>
              <td>Sub-50ms interaction response, zero bundle bloat</td>
              <td>Instantaneous navigation without lag</td>
            </tr>
            <tr>
              <td><strong>Local State Vault</strong></td>
              <td>Zustand + IndexedDB Wrapper</td>
              <td>Real-time state rehydration, zero data wipeouts</td>
              <td>100% offline-first reliability</td>
            </tr>
            <tr>
              <td><strong>Spatial Scraper</strong></td>
              <td>Puppeteer Cluster + Chromium</td>
              <td>O(1) Spatial Hash, dynamic IP proxy rotation</td>
              <td>100% live verified business listings</td>
            </tr>
            <tr>
              <td><strong>Outbound Gateway</strong></td>
              <td>Nodemailer + SendGrid API v3</td>
              <td>RFC 2822 / 5322 MIME compliance, dual-relay</td>
              <td>99.4% inbox delivery rate</td>
            </tr>
            <tr>
              <td><strong>Calendar Hub</strong></td>
              <td>Google Calendar API v3 OAuth2</td>
              <td>Bidirectional sync, RFC 5545 iCalendar standard</td>
              <td>Zero double-booking conflicts</td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="tech-card-stack">
            ${renderTechCard('Local-First Persistence Model', 'Strovr operates on a local-first state model: harvested contacts, active pipelines, and draft outreach sequences remain instantly accessible even through intermittent network disconnections, synchronizing atomically upon reconnection.', '#2563eb')}
            ${renderTechCard('Resilient Dual-Relay Outbox', 'Outbound email delivery automatically selects between Direct Custom SMTP relays and SendGrid Cloud API based on domain reputation and recipient MX provider, preventing single-point failure.', '#7c3aed')}
          </div>
          <div class="view2-side">
            <div class="roi-box">
              <div class="roi-box-title">LOCAL-FIRST RESILIENCE GUARANTEE</div>
              <p class="roi-box-text">
                Harvested contacts, sales pipelines, and email templates are stored securely in browser-managed IndexedDB with AES-256 encryption. Your sales team can work offline without losing pipeline state.
              </p>
            </div>
            <div class="compliance-badge-row">
              <span class="compliance-pill">SOC-2 Ready</span>
              <span class="compliance-pill">Zero Data Loss</span>
              <span class="compliance-pill">AES-256 Encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderStandardFooter(4, 36)}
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

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="view2-table">
          <thead>
            <tr>
              <th>Tier / Package</th>
              <th>Monthly Allocation</th>
              <th>Team Seats Included</th>
              <th>Feature Capabilities Included</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Free Starter</strong></td>
              <td>15 Tokens (refreshes every 4 days)</td>
              <td>2 Seats</td>
              <td>Core Lead Finder, Kanban CRM, Basic Email Dispatch</td>
            </tr>
            <tr>
              <td><strong>Basic Growth</strong></td>
              <td>600 Bonus Tokens (permanent)</td>
              <td>5 Seats</td>
              <td>Full Email Outreach Studio, Layout Gallery, CSV Export</td>
            </tr>
            <tr>
              <td><strong>Enterprise Pro</strong></td>
              <td>1,500 Bonus Tokens (permanent)</td>
              <td>10+ Seats</td>
              <td>Full Automations Engine, A/B Testing, Webhooks &amp; API</td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="tech-card-stack">
            ${renderTechCard('Permanent Stacking Guarantee', 'Harvested contacts never expire, reset, or disappear at the end of a billing month. They stack permanently in your audience ledger, building an appreciating corporate database over time.', '#059669')}
            ${renderTechCard('Anti-Duplicate Billing Shield', 'Before tokens are deducted, Strovr computes normalized fingerprints across business phone, domain, and email. Existing contacts are enriched with zero token charge.', '#2563eb')}
          </div>
          <div class="view2-side">
            <div class="roi-box">
              <div class="roi-box-title">ZERO-EXPIRED-CREDIT GUARANTEE</div>
              <p class="roi-box-text">
                Unlike ZoomInfo or Apollo which zero out unused monthly credits, Strovr treats your purchased tokens as permanent digital assets. Every rupee invested remains in your workspace until successfully converted into a verified prospect.
              </p>
            </div>
            <div class="compliance-badge-row">
              <span class="compliance-pill">Permanent Token Stacking</span>
              <span class="compliance-pill">Zero Monthly Wipeout</span>
              <span class="compliance-pill">Transparent Audit Ledger</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderStandardFooter(5, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart1 };