const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart7(IMGS) {
  let pages = [];

  // PAGE 30: TEAM GOVERNANCE & TOKEN SHARING (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Team Operations', '29', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Governance</span>
          <h2 class="page-title">Team Governance, Multi-Seat RBAC &amp; Token Sharing</h2>
          <p class="page-desc">Centralized access controls, seat management, and dynamic token quota distribution across sales representatives.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/team',
        IMGS.team_full,
        'FIGURE 30.1: ENTERPRISE TEAM GOVERNANCE &amp; SEAT MANAGEMENT CONSOLE',
        'GOVERNANCE CONSOLE',
        '270px',
        ['Platform Capability / Action', 'Administrator / Owner', 'Sales Team Manager', 'SDR / Sales Representative'],
        [
          ['Workspace Billing & Token Purchase', 'Full Access (Read / Write)', 'View Only (Balance check)', 'Restricted (Hidden)'],
          ['Lead Discovery & Spatial Harvesting', 'Full Access (Unlimited)', 'Full Access (Within team quota)', 'Full Access (Assigned daily cap)'],
          ['CRM Pipeline & Deal Management', 'Full Access (All deals)', 'Full Access (Team deals)', 'Assigned Deals Only'],
          ['Email Outreach Studio & Templates', 'Full Access (Global templates)', 'Full Access (Team templates)', 'Full Access (Personalized sends)'],
          ['Team Member Management & Roles', 'Full Access (Invite / Remove)', 'View Only (Roster inspection)', 'Restricted (Hidden)']
        ],
        [
          renderZoomCard(1, 'Role-Based Access Control (RBAC)', 'Permission Matrix', 'Enforce granular access levels: SuperAdmin (full billing and system configuration), Sales Manager (team view and quota allocation), and SDR / Sales Rep (assigned leads only).', 'blue'),
          renderZoomCard(2, 'Centralized Token Pool Sharing', 'Quota Distribution', 'Allocate bonus tokens dynamically across sales development reps with custom daily harvest caps, ensuring high-performing reps never run out of prospecting credits.', 'emerald'),
          renderZoomCard(3, 'Rep Activity &amp; Output Auditing', 'Sales Telemetry', 'Monitor real-time rep productivity: total leads harvested, cold emails dispatched, replies generated, and opportunities advanced through the pipeline.', 'purple'),
          renderZoomCard(4, 'Unified Billing &amp; SSO Security', 'Identity Governance', 'Single corporate billing invoice for all seats with SAML 2.0 / Okta single sign-on support and centralized credential management for enterprise security.', 'amber')
        ],
        'ORGANIZATIONAL CONTROL',
        'Maintains strict corporate governance as sales teams scale from 5 to 500+ representatives. Sales leaders control access permissions, pool token budgets, and audit rep outputs in a single dashboard.'
      )}
    </div>
    ${renderStandardFooter(30)}
  </div>
  `);

  // PAGE 31: ANALYTICS INTELLIGENCE & TCO COMPARISON (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Revenue Intelligence', '30', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Financial Analysis</span>
          <h2 class="page-title">Advanced Revenue Analytics &amp; Enterprise TCO Model</h2>
          <p class="page-desc">End-to-end funnel telemetry paired with an undeniable 80%+ Total Cost of Ownership reduction model.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/analytics',
        IMGS.analytics_full,
        'FIGURE 31.1: REVENUE VELOCITY TELEMETRY &amp; OUTREACH CONVERSION HEATMAPS',
        'ANALYTICS RADAR',
        '270px',
        ['Software Category / Tool', 'Legacy Disjointed Stack ($/mo)', 'Strovr Unified System ($/mo)', 'Annual Enterprise Cost Savings'],
        [
          ['B2B Lead Database (ZoomInfo / Apollo)', '$650 – $1,200 / month', '<strong>Included (Live Spatial Scraping)</strong>', 'Save $7,800 – $14,400 / yr'],
          ['Sales CRM Pipeline (HubSpot / Pipedrive)', '$150 – $400 / month', '<strong>Included (Interactive Kanban CRM)</strong>', 'Save $1,800 – $4,800 / yr'],
          ['Cold Outreach & Sequencing (Lemlist / Instantly)', '$120 – $350 / month', '<strong>Included (Email Outreach Studio)</strong>', 'Save $1,440 – $4,200 / yr'],
          ['Calendar Scheduling (Calendly Pro)', '$40 – $80 / month', '<strong>Included (Google Calendar Hub)</strong>', 'Save $480 – $960 / yr'],
          ['Workflow Automation (Zapier Enterprise)', '$100 – $250 / month', '<strong>Included (Native Event Engine)</strong>', 'Save $1,200 – $3,000 / yr'],
          ['<strong>Total Annual Software Expenditure</strong>', '<strong>$12,720 – $27,360 / seat</strong>', '<strong>₹15,000 – ₹30,000 ($180–$360) / seat</strong>', '<strong>82% – 91% Net Cost Reduction</strong>']
        ],
        [
          renderZoomCard(1, 'Full-Funnel Conversion Analytics', 'Conversion Telemetry', 'Track conversion velocity from raw lead harvest -> email delivered -> prospect reply -> demo booked -> contract won with precise attribution tracking.', 'blue'),
          renderZoomCard(2, 'Outreach Heatmaps &amp; Peak Times', 'Timing Optimization', 'Visual heatmaps displaying open and reply rates by hour of day and day of week, allowing SDRs to schedule dispatches during peak decision-maker response windows.', 'emerald'),
          renderZoomCard(3, 'Sales Cycle Velocity Metrics', 'Pipeline Acceleration', 'Analyze average days-to-close across deal categories and sales reps, identifying pipeline bottlenecks before they impact quarterly targets.', 'purple'),
          renderZoomCard(4, 'Consolidated TCO Stack Savings', 'Financial ROI', 'Eliminating 5 separate point-solution subscriptions saves high-growth sales teams over $12,000 to $60,000 annually while dramatically increasing data reliability.', 'amber')
        ],
        'EXECUTIVE FINANCIAL ROI',
        'Replacing fragmented point solutions with Strovr’s unified ecosystem unlocks an immediate 82% to 91% reduction in annual software licensing costs while delivering 7.2x faster pipeline execution.'
      )}
    </div>
    ${renderStandardFooter(31)}
  </div>
  `);

  // PAGE 32: COMPLIANCE, SECURITY & BACK COVER (LANDSCAPE)
  pages.push(`
  <div class="page back-cover">
    <div class="cover-top">
      <img src="${IMGS.logo}" class="cover-logo" alt="Strovr Logo" />
      <img src="${IMGS.docuready_white}" class="cover-crest" alt="DocuReady Enterprise" />
    </div>

    <div class="cover-split" style="grid-template-columns: 1.15fr 1.25fr; gap: 14px;">
      <div class="cover-left">
        <div class="cover-dossier-pill" style="color: #38bdf8; background: rgba(56, 189, 248, 0.12); border-color: rgba(56, 189, 248, 0.35);">
          Enterprise Security &amp; Compliance Specification
        </div>
        <h2 class="cover-title" style="font-size: 24px;">
          Institutional Governance &amp; <span>Zero-Trust</span> Data Architecture
        </h2>
        <p class="cover-sub" style="font-size: 9.5px;">
          Strovr is built for high-growth enterprises that refuse to sacrifice speed, deliverability, or data ownership. Every component meets the most demanding global compliance and privacy standards.
        </p>
      </div>

      <div class="cover-specs-grid" style="grid-template-columns: repeat(2, 1fr); gap: 7px;">
        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #10b981; font-size: 13px;">CAN-SPAM Compliant</div>
          <div class="cover-spec-lbl">Automated Opt-Out &amp; Address Injection</div>
          <p style="font-size: 6.8px; color: #94a3b8; line-height: 1.25; margin: 3px 0 0 0;">
            Mandatory physical mailing address injection, one-click RFC 8058 List-Unsubscribe headers, and instant suppression list enforcement guarantee 100% compliance with United States CAN-SPAM regulations.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #38bdf8; font-size: 13px;">DPDP Act 2023 &amp; GDPR</div>
          <div class="cover-spec-lbl">Data Minimization &amp; Right to Erasure</div>
          <p style="font-size: 6.8px; color: #94a3b8; line-height: 1.25; margin: 3px 0 0 0;">
            Adheres strictly to the Digital Personal Data Protection Act 2023 and EU GDPR data minimization guidelines. Extracts only publicly published B2B commercial entities with instantaneous working record deletion.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #f59e0b; font-size: 13px;">AES-256 State Vault</div>
          <div class="cover-spec-lbl">Local-First Encrypted Persistence</div>
          <p style="font-size: 6.8px; color: #94a3b8; line-height: 1.25; margin: 3px 0 0 0;">
            Sensitive API keys, OAuth2 refresh tokens, and custom SMTP credentials are encrypted locally using AES-256 standards before persistence. Zero cleartext credential exposure on public networks.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #c85a32; font-size: 13px;">Zero Third-Party Trackers</div>
          <div class="cover-spec-lbl">Sovereign Client-Side Execution</div>
          <p style="font-size: 6.8px; color: #94a3b8; line-height: 1.25; margin: 3px 0 0 0;">
            Completely free from invasive third-party analytics pixels or behavioral tracking scripts. Your harvested prospect records, sales pipelines, and email templates remain 100% sovereign property.
          </p>
        </div>
      </div>
    </div>

    <div class="cover-bottom">
      <div class="cover-footer-left">
        <div><strong>Strovr Enterprise Architecture Dossier</strong> | Version 1.0.4 Release Build | <strong>Engineering Sponsor:</strong> DocuReady Enterprise Lab</div>
        <div><strong>Primary Domain:</strong> strovr.space | <strong>Enterprise Inquiries:</strong> enterprise@strovr.space | <strong>Platform Status:</strong> Operational</div>
      </div>
      <div class="cover-footer-right">
        <div><strong>Cryptographic Build Stamp:</strong> SHA256: 7f8a9e2d...01c4 | <strong>Jurisdiction:</strong> Global B2B Standards (RFC 2822 / 5322)</div>
        <div><strong>Copyright &copy; 2026 DocuReady Enterprise.</strong> All Rights Reserved.</div>
      </div>
    </div>
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart7 };
