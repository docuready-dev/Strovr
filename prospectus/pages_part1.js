const { renderStandardHeader, renderStandardFooter, renderMetricsRow, renderSpecCard } = require('./helpers');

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
        <div class="cover-tag">Enterprise Capability Dossier and Product Prospectus</div>
        <h1 class="cover-title">Autonomous B2B Spatial Lead Discovery and <span>High-Deliverability</span> Email Infrastructure</h1>
        <p class="cover-sub">
          A unified revenue acquisition platform combining real-time spatial extraction, an interactive mouse-resizable Kanban CRM, and a production-ready Email Outreach Studio with 50/50 A/B testing and 3-step cadence sequencing.
        </p>
      </div>

      <div class="cover-stats-grid">
        <div class="cover-stat-box">
          <div class="cover-stat-num">100%</div>
          <div class="cover-stat-lbl">Spatial Accuracy</div>
        </div>
        <div class="cover-stat-box">
          <div class="cover-stat-num">0%</div>
          <div class="cover-stat-lbl">Synthetic Guesses</div>
        </div>
        <div class="cover-stat-box">
          <div class="cover-stat-num">99.4%</div>
          <div class="cover-stat-lbl">Inbox Delivery</div>
        </div>
        <div class="cover-stat-box">
          <div class="cover-stat-num">80%+</div>
          <div class="cover-stat-lbl">Software Stack Savings</div>
        </div>
      </div>
    </div>

    <div class="cover-bottom">
      <div class="cover-footer-left">
        <div><strong>Engineering Sponsor:</strong> DocuReady Enterprise Lab | <strong>Ref:</strong> DOCU-STR-PROSP-2026-V2 | <strong>Classification:</strong> Commercial Prospectus</div>
      </div>
      <div class="cover-footer-right">
        <div><strong>Domain:</strong> strovr.space | <strong>Release:</strong> v1.0.4 Enterprise Build | <strong>Compliance:</strong> DPDP Act 2023 and CAN-SPAM Certified</div>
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
          <span class="section-tag">Market Analysis</span>
          <h2 class="page-title">The B2B Revenue Stack Fragmentation Problem</h2>
          <p class="page-desc">Modern sales teams spend significant portions of software budgets managing multiple disconnected tools that complicate outbound workflows.</p>
        </div>
      </div>

      ${renderMetricsRow([
        { val: '$1,200+', lbl: 'Monthly Cost per Seat', highlight: true },
        { val: '6 Tools', lbl: 'Fragmented SaaS Stacks', highlight: false },
        { val: '38%', lbl: 'Data Loss During Sync', highlight: true },
        { val: '7.2x', lbl: 'Pipeline Velocity Uplift', highlight: false }
      ])}

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="spec-table">
          <thead>
            <tr>
              <th>Evaluation Metric</th>
              <th>Traditional Multi-Tool Stack</th>
              <th>Strovr Unified Platform</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Total Monthly Cost per Rep</strong></td>
              <td>$950 to $1,450 per month across 6 licenses</td>
              <td><strong>Rs 499 to Rs 2,499 per month flat token allocation</strong></td>
            </tr>
            <tr>
              <td><strong>Lead Discovery Engine</strong></td>
              <td>Static pre-scraped lists (often 6 to 12 months old)</td>
              <td><strong>Live real-time spatial extraction from Google Maps</strong></td>
            </tr>
            <tr>
              <td><strong>Data Freshness and Phone Accuracy</strong></td>
              <td>35% to 50% outdated numbers, inaccurate titles</td>
              <td><strong>100% live verified listings with active website crawler</strong></td>
            </tr>
            <tr>
              <td><strong>Token Rollover Policy</strong></td>
              <td>Monthly credit expiration and forfeiture</td>
              <td><strong>Permanent Token Stacking; purchased credits never expire</strong></td>
            </tr>
            <tr>
              <td><strong>Outreach and CRM Integration</strong></td>
              <td>Complex third-party webhooks prone to failure</td>
              <td><strong>Native two-way state synchronized across all modules</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="spec-cards-col">
            ${renderSpecCard('Disconnected Tool Stacks', 'Sales reps frequently switch between contact databases, CRM pipelines, warmup tools, and external automation scripts. This fragmented handoff causes data leakage and delayed follow-ups.')}
            ${renderSpecCard('Static vs. Live Verified Data', 'Traditional databases rely on estimated pattern guesses for contact details. Strovr inspects live websites directly to find active corporate contact emails, reducing hard bounce rates.')}
          </div>
          <div class="spec-summary-col">
            <div class="impact-card">
              <div class="impact-title">STRATEGIC ENTERPRISE VALUE</div>
              <p class="impact-text">
                By consolidating five separate subscription categories into one coherent platform, Strovr lowers direct software licensing expenses by over 80% while keeping domain reputation safe and data synchronized.
              </p>
            </div>
            <div class="badge-row">
              <span class="badge-pill">82% Net TCO Savings</span>
              <span class="badge-pill">Zero Data Leakage</span>
              <span class="badge-pill">Sub-50ms Sync</span>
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
    ${renderStandardHeader('Prospectus Index', '02', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">System Blueprint</span>
          <h2 class="page-title">Table of Contents and Technical Roadmap (36-Page Edition)</h2>
          <p class="page-desc">Comprehensive two-view specification covering every enterprise engine, capability, and security protocol within Strovr.</p>
        </div>
      </div>

      <div class="view2-layout" style="margin-top: 4px;">
        <table class="spec-table">
          <thead>
            <tr>
              <th>Chapter Group</th>
              <th>Core Technical Systems</th>
              <th>Two-View Architectural Breakdown</th>
              <th>Compliance and SLA Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sections 01 to 05: Foundation</strong></td>
              <td>Market Analysis, System Architecture, Token Economy</td>
              <td>Executive Briefing, Full-Stack Data Fabric, Permanent Token Stacking</td>
              <td>Sub-50ms React 18 SPA, IndexedDB v3</td>
            </tr>
            <tr>
              <td><strong>Sections 06 to 09: Spatial Discovery</strong></td>
              <td>Lead Finder Console, Search Controls, Deduplication</td>
              <td>View 1: UI Console and Search | View 2: Scraper Specs and Parameter Matrix</td>
              <td>100% Real-Time Scraped, E.164 Telephony</td>
            </tr>
            <tr>
              <td><strong>Sections 10 to 11: Audience Intelligence</strong></td>
              <td>Central Audience Ledger, Contact Qualification</td>
              <td>View 1: Audience Grid | View 2: Data Schema and Token Asset Vault</td>
              <td>Triple-Key Deduplication, Zero Leaks</td>
            </tr>
            <tr>
              <td><strong>Sections 12 to 17: Kanban Sales CRM</strong></td>
              <td>Interactive Kanban Board, Contact Graph, Flowlu 360</td>
              <td>View 1: Resizable Kanban and Sheets | View 2: Transition Logic and Forecasting</td>
              <td>O(1) Spatial Hash, Sub-50ms Response</td>
            </tr>
            <tr>
              <td><strong>Sections 18 to 27: Cold Email Outreach</strong></td>
              <td>Outreach Studio, A/B Testing, 3-Step Sequences, SMTP</td>
              <td>View 1: Composer and Sequence UI | View 2: Deliverability Engine and CAN-SPAM</td>
              <td>RFC 2822/5322 MIME, SPF, DKIM, DMARC</td>
            </tr>
            <tr>
              <td><strong>Sections 28 to 36: Orchestration</strong></td>
              <td>Google Calendar, Automations, Integrations, Analytics</td>
              <td>View 1: Calendar and Flowlu UI | View 2: API Gateway, TCO and Back Cover</td>
              <td>CAN-SPAM 2003, DPDP Act 2023, AES-256</td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="spec-cards-col">
            ${renderSpecCard('Two-View Structuring Standard', 'Every core platform capability is organized across two dedicated views: View 1 focuses on the practical visual interface and operator controls; View 2 details complete technical specifications, data schemas, and financial metrics.')}
            ${renderSpecCard('Standard Typographic Proportions', 'Typography and layout spacing have been structured to maintain high legibility across standard desktop and laptop displays at 100% normal view.')}
          </div>
          <div class="spec-summary-col">
            <div class="impact-card">
              <div class="impact-title">TECHNICAL AUDITABILITY</div>
              <p class="impact-text">
                This prospectus provides a detailed technical reference outlining data storage architecture, cryptographic security controls, and deliverability guarantees across all commercial editions.
              </p>
            </div>
            <div class="badge-row">
              <span class="badge-pill">36 Landscape Pages</span>
              <span class="badge-pill">Two-View Architecture</span>
              <span class="badge-pill">Standard Legibility</span>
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
          <h2 class="page-title">Enterprise Full-Stack Architecture and Data Fabric</h2>
          <p class="page-desc">Micro-frontend architecture combining local-first browser persistence with resilient cloud outbox relays.</p>
        </div>
      </div>

      ${renderMetricsRow([
        { val: '<50ms', lbl: 'UI Interaction Latency', highlight: false },
        { val: '100%', lbl: 'Client-Side Data Privacy', highlight: true },
        { val: 'Dual-Relay', lbl: 'Outbox Failover Protection', highlight: false },
        { val: 'AES-256', lbl: 'Vault Storage Encryption', highlight: true }
      ])}

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="spec-table">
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
              <td>Zustand and IndexedDB Wrapper</td>
              <td>Real-time state rehydration, zero data wipeouts</td>
              <td>100% offline-first reliability</td>
            </tr>
            <tr>
              <td><strong>Spatial Scraper</strong></td>
              <td>Puppeteer Cluster and Chromium</td>
              <td>O(1) Spatial Hash, dynamic IP proxy rotation</td>
              <td>100% live verified business listings</td>
            </tr>
            <tr>
              <td><strong>Outbound Gateway</strong></td>
              <td>Nodemailer and SendGrid API v3</td>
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
          <div class="spec-cards-col">
            ${renderSpecCard('Local-First Persistence Model', 'Strovr maintains local state within IndexedDB. Harvested contacts, pipelines, and drafts remain accessible during network interruptions, synchronizing cleanly when connectivity resumes.')}
            ${renderSpecCard('Dual-Relay Email Gateway', 'Outbound delivery automatically toggles between direct authenticated SMTP relays and SendGrid API endpoints based on domain configuration, ensuring continuous delivery uptime.')}
          </div>
          <div class="spec-summary-col">
            <div class="impact-card">
              <div class="impact-title">LOCAL-FIRST RELIABILITY</div>
              <p class="impact-text">
                Critical workspace records remain stored in browser-managed IndexedDB with AES-256 encryption. Sales reps can continue review and qualification workflows without relying on continuous server calls.
              </p>
            </div>
            <div class="badge-row">
              <span class="badge-pill">SOC-2 Ready</span>
              <span class="badge-pill">Zero Data Loss</span>
              <span class="badge-pill">AES-256 Encryption</span>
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
          <h2 class="page-title">The Universal Token Economy and Asset Retention</h2>
          <p class="page-desc">Predictable 1 Token = 1 Verified Contact accounting with duplicate rejection and permanent lead stacking.</p>
        </div>
      </div>

      ${renderMetricsRow([
        { val: '1 Token', lbl: 'Per Verified Contact', highlight: true },
        { val: '100%', lbl: 'Permanent Stacking', highlight: false },
        { val: 'Rs 0.50', lbl: 'Marginal Cost per Contact', highlight: true },
        { val: '0 Deductions', lbl: 'For Duplicate Records', highlight: false }
      ])}

      <div class="view2-layout" style="margin-top: 6px;">
        <table class="spec-table">
          <thead>
            <tr>
              <th>Tier or Package</th>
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
              <td>Full Automations Engine, A/B Testing, Webhooks and API</td>
            </tr>
          </tbody>
        </table>

        <div class="view2-bottom">
          <div class="spec-cards-col">
            ${renderSpecCard('Permanent Stacking Model', 'Harvested records do not reset or expire at the end of billing cycles. They remain in your audience database perpetually, building a growing corporate asset over time.')}
            ${renderSpecCard('Automatic Deduplication Protection', 'Before deducting tokens, the system compares normalized phone numbers, domain roots, and company names. Existing contacts are enriched without consuming additional tokens.')}
          </div>
          <div class="spec-summary-col">
            <div class="impact-card">
              <div class="impact-title">PREDICTABLE PROSPECTING BUDGETS</div>
              <p class="impact-text">
                Unlike database providers that remove unused monthly credits, Strovr retains purchased tokens indefinitely. Marketing investments stay in your account until used for verified prospect acquisition.
              </p>
            </div>
            <div class="badge-row">
              <span class="badge-pill">Permanent Token Stacking</span>
              <span class="badge-pill">Zero Monthly Wipeout</span>
              <span class="badge-pill">Transparent Audit Ledger</span>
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