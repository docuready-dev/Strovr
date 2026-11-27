const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart7(IMGS) {
  let pages = [];

  // PAGE 34: MODULE 08 - VIEW 1: TEAM GOVERNANCE & MULTI-SEAT RBAC
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Team Administration', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Team Governance: Seats and Quotas</span>
          <h2 class="page-title">Team Governance, Multi-Seat RBAC and Token Allocation</h2>
          <p class="page-desc">Centralized access permissions, user administration, and dynamic token quota distribution across sales representatives.</p>
        </div>
      </div>

      ${renderView1(
        '/team',
        IMGS.team_full,
        'FIGURE 34.1: TEAM ADMINISTRATION AND SEAT MANAGEMENT INTERFACE',
        'TEAM GOVERNANCE CONSOLE',
        [
          { val: 'RBAC', lbl: 'Role-Based Access', highlight: true },
          { val: '100%', lbl: 'Seat Quota Sharing', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Role-Based Access Control (RBAC)', 'Permission Matrix', 'Manage distinct permission tiers: Administrator (billing and configuration), Sales Manager (team reporting and token allocation), and Representative (assigned accounts only).'),
          renderFeatureItem(2, 'Shared Workspace Token Pooling', 'Quota Distribution', 'Distribute bonus prospecting tokens across team members with configurable daily caps, ensuring active reps maintain adequate prospecting volume.'),
          renderFeatureItem(3, 'Representative Activity Auditing', 'Sales Telemetry', 'Monitor daily team performance: leads harvested, emails dispatched, replies received, and opportunities progressed through each pipeline stage.')
        ],
        'ORGANIZATIONAL CONTROL',
        'Maintains clear governance as sales teams grow. Team leaders manage user permissions, oversee token allocations, and review outbound metrics within a single administrative console.'
      )}
    </div>
    ${renderStandardFooter(34, 36)}
  </div>
  `);

  // PAGE 35: MODULE 08 - VIEW 2: REVENUE ANALYTICS & CONSOLIDATED TCO
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Revenue Analytics and TCO', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Financial Analysis: Analytics and TCO Model</span>
          <h2 class="page-title">Advanced Revenue Analytics and Stack Cost Comparison</h2>
          <p class="page-desc">Full-funnel pipeline analytics combined with a direct Total Cost of Ownership comparison against fragmented point solutions.</p>
        </div>
      </div>

      ${renderView2(
        ['Software Category / Tool', 'Legacy Disjointed Stack ($/mo)', 'Strovr Unified System ($/mo)', 'Annual Enterprise Cost Savings'],
        [
          ['B2B Lead Database (ZoomInfo / Apollo)', '$650 to $1,200 / month', '<strong>Included (Live Spatial Scraping)</strong>', 'Save $7,800 to $14,400 / yr'],
          ['Sales CRM Pipeline (HubSpot / Pipedrive)', '$150 to $400 / month', '<strong>Included (Interactive Kanban CRM)</strong>', 'Save $1,800 to $4,800 / yr'],
          ['Cold Outreach & Sequencing (Lemlist / Instantly)', '$120 to $350 / month', '<strong>Included (Email Outreach Studio)</strong>', 'Save $1,440 to $4,200 / yr'],
          ['Calendar Scheduling (Calendly Pro)', '$40 to $80 / month', '<strong>Included (Google Calendar Hub)</strong>', 'Save $480 to $960 / yr'],
          ['Workflow Automation (Zapier Enterprise)', '$100 to $250 / month', '<strong>Included (Native Event Engine)</strong>', 'Save $1,200 to $3,000 / yr'],
          ['<strong>Total Annual Software Expenditure</strong>', '<strong>$12,720 to $27,360 / seat</strong>', '<strong>Rs 15,000 to Rs 30,000 ($180-$360) / seat</strong>', '<strong>82% to 91% Net Cost Reduction</strong>']
        ],
        [
          renderSpecCard('Full-Funnel Conversion Tracking', 'Analyze conversion rates from lead extraction to email delivery, prospect response, scheduled demonstration, and won contract with clear attribution metrics.'),
          renderSpecCard('Outreach Response Heatmaps', 'Visual heatmaps displaying open and reply frequency by hour of day and weekday, enabling sales reps to schedule outreach during optimal decision-maker response windows.')
        ],
        'EXECUTIVE FINANCIAL SUMMARY',
        'Consolidating disconnected sales subscriptions into Strovr provides an immediate 82% to 91% reduction in annual software licensing expenses while unifying lead discovery, pipeline management, and outreach.',
        ['82% to 91% TCO Savings', 'Consolidated Stack', 'Zero Sync Latency', 'SOC-2 Ready']
      )}
    </div>
    ${renderStandardFooter(35, 36)}
  </div>
  `);

  // PAGE 36: COMPLIANCE, SECURITY & BACK COVER (LANDSCAPE)
  pages.push(`
  <div class="page back-cover">
    <div class="cover-top">
      <img src="${IMGS.logo}" class="cover-logo" alt="Strovr Logo" />
      <img src="${IMGS.docuready_white}" class="cover-crest" alt="DocuReady Enterprise" />
    </div>

    <div class="cover-split" style="grid-template-columns: 1.15fr 1.25fr; gap: 20px;">
      <div class="cover-left">
        <div class="cover-tag" style="color: #38bdf8;">
          Enterprise Security and Compliance Overview
        </div>
        <h2 class="cover-title" style="font-size: 26px;">
          Institutional Governance and <span>Zero-Trust</span> Data Architecture
        </h2>
        <p class="cover-sub" style="font-size: 11.5px;">
          Strovr is designed for enterprise sales teams requiring reliable deliverability, strict data privacy, and verifiable compliance with global standards.
        </p>
      </div>

      <div class="cover-stats-grid" style="grid-template-columns: repeat(2, 1fr); gap: 14px;">
        <div class="cover-stat-box">
          <div class="cover-stat-num" style="color: #10b981; font-size: 15px;">CAN-SPAM Compliant</div>
          <div class="cover-stat-lbl">Automated Opt-Out and Address Insertion</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.4; margin: 4px 0 0 0;">
            Mandatory physical mailing address injection, one-click RFC 8058 List-Unsubscribe headers, and instant suppression list enforcement ensure strict compliance with CAN-SPAM standards.
          </p>
        </div>

        <div class="cover-stat-box">
          <div class="cover-stat-num" style="color: #38bdf8; font-size: 15px;">DPDP Act 2023 &amp; GDPR</div>
          <div class="cover-stat-lbl">Data Minimization and Right to Erasure</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.4; margin: 4px 0 0 0;">
            Adheres to data minimization standards by collecting only publicly published commercial business information, with full operator controls for record erasure and export.
          </p>
        </div>

        <div class="cover-stat-box">
          <div class="cover-stat-num" style="color: #f59e0b; font-size: 15px;">AES-256 State Vault</div>
          <div class="cover-stat-lbl">Client-Side Encrypted Storage</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.4; margin: 4px 0 0 0;">
            API credentials, OAuth2 refresh tokens, and custom SMTP account details are encrypted locally using AES-256 before storage in IndexedDB, preventing cleartext exposure.
          </p>
        </div>

        <div class="cover-stat-box">
          <div class="cover-stat-num" style="color: #c85a32; font-size: 15px;">Zero Third-Party Trackers</div>
          <div class="cover-stat-lbl">Sovereign Client Execution</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.4; margin: 4px 0 0 0;">
            Free from external behavioral tracking scripts or third-party pixels. Harvested prospect lists, pipeline values, and outreach communications remain private property.
          </p>
        </div>
      </div>
    </div>

    <div class="cover-bottom">
      <div class="cover-footer-left">
        <div><strong>Strovr Enterprise Architecture Prospectus</strong> | Version 1.0.4 | <strong>Engineering Sponsor:</strong> DocuReady Enterprise Lab</div>
        <div><strong>Primary Domain:</strong> strovr.space | <strong>Enterprise Inquiries:</strong> enterprise@strovr.space | <strong>Platform Status:</strong> Operational</div>
      </div>
      <div class="cover-footer-right">
        <div><strong>Document Reference:</strong> DOCU-STR-PROSP-2026-V2 | <strong>Standards:</strong> RFC 2822 / 5322 MIME</div>
        <div><strong>Copyright &copy; 2026 DocuReady Enterprise.</strong> All Rights Reserved.</div>
      </div>
    </div>
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart7 };