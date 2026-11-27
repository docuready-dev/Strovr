const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart7(IMGS) {
  let pages = [];

  // PAGE 34: MODULE 08 - VIEW 1: TEAM GOVERNANCE & MULTI-SEAT RBAC
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Team Operations', '19', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Governance — View 1: Team &amp; Quotas</span>
          <h2 class="page-title">Team Governance, Multi-Seat RBAC &amp; Token Sharing</h2>
          <p class="page-desc">Centralized access controls, seat management, and dynamic token quota distribution across sales representatives.</p>
        </div>
      </div>

      ${renderView1(
        '/team',
        IMGS.team_full,
        'FIGURE 34.1: ENTERPRISE TEAM GOVERNANCE &amp; SEAT MANAGEMENT CONSOLE',
        'GOVERNANCE CONSOLE',
        [
          { val: 'RBAC', lbl: 'Role-Based Access', highlight: true },
          { val: '100%', lbl: 'Seat Quota Sharing', highlight: false }
        ],
        [
          renderZoomCard(1, 'Role-Based Access Control (RBAC)', 'Permission Matrix', 'Enforce granular access levels: SuperAdmin (full billing and system configuration), Sales Manager (team view and quota allocation), and SDR / Sales Rep (assigned leads only).', 'blue'),
          renderZoomCard(2, 'Centralized Token Pool Sharing', 'Quota Distribution', 'Allocate bonus tokens dynamically across sales development reps with custom daily harvest caps, ensuring high-performing reps never run out of prospecting credits.', 'emerald'),
          renderZoomCard(3, 'Rep Activity &amp; Output Auditing', 'Sales Telemetry', 'Monitor real-time rep productivity: total leads harvested, cold emails dispatched, replies generated, and opportunities advanced through the pipeline.', 'purple')
        ],
        'ORGANIZATIONAL CONTROL',
        'Maintains strict corporate governance as sales teams scale from 5 to 500+ representatives. Sales leaders control access permissions, pool token budgets, and audit rep outputs in a single dashboard.'
      )}
    </div>
    ${renderStandardFooter(34, 36)}
  </div>
  `);

  // PAGE 35: MODULE 08 - VIEW 2: REVENUE ANALYTICS & CONSOLIDATED TCO
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Revenue Intelligence', '19', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Financial Analysis — View 2: Analytics &amp; TCO Model</span>
          <h2 class="page-title">Advanced Revenue Analytics &amp; Enterprise TCO Model</h2>
          <p class="page-desc">End-to-end funnel telemetry paired with an undeniable 80%+ Total Cost of Ownership reduction model.</p>
        </div>
      </div>

      ${renderView2(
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
          renderTechCard('Full-Funnel Conversion Analytics', 'Track conversion velocity from raw lead harvest -> email delivered -> prospect reply -> demo booked -> contract won with precise attribution tracking and conversion timing analysis.', '#2563eb'),
          renderTechCard('Outreach Heatmaps &amp; Peak Times', 'Visual heatmaps displaying open and reply rates by hour of day and day of week, allowing SDRs to schedule dispatches during peak decision-maker response windows.', '#059669')
        ],
        'EXECUTIVE FINANCIAL ROI',
        'Replacing fragmented point solutions with Strovr’s unified ecosystem unlocks an immediate 82% to 91% reduction in annual software licensing costs while delivering 7.2x faster pipeline execution.',
        ['82%–91% TCO Savings', 'Consolidated Stack', 'Zero Sync Latency', 'SOC-2 Ready']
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

    <div class="cover-split" style="grid-template-columns: 1.15fr 1.25fr; gap: 16px;">
      <div class="cover-left">
        <div class="cover-dossier-pill" style="color: #38bdf8; background: rgba(56, 189, 248, 0.12); border-color: rgba(56, 189, 248, 0.35);">
          Enterprise Security &amp; Compliance Specification
        </div>
        <h2 class="cover-title" style="font-size: 26px;">
          Institutional Governance &amp; <span>Zero-Trust</span> Data Architecture
        </h2>
        <p class="cover-sub" style="font-size: 11.5px;">
          Strovr is built for high-growth enterprises that refuse to sacrifice speed, deliverability, or data ownership. Every component meets the most demanding global compliance and privacy standards.
        </p>
      </div>

      <div class="cover-specs-grid" style="grid-template-columns: repeat(2, 1fr); gap: 10px;">
        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #10b981; font-size: 15px;">CAN-SPAM Compliant</div>
          <div class="cover-spec-lbl">Automated Opt-Out &amp; Address Injection</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.35; margin: 4px 0 0 0;">
            Mandatory physical mailing address injection, one-click RFC 8058 List-Unsubscribe headers, and instant suppression list enforcement guarantee 100% compliance with United States CAN-SPAM regulations.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #38bdf8; font-size: 15px;">DPDP Act 2023 &amp; GDPR</div>
          <div class="cover-spec-lbl">Data Minimization &amp; Right to Erasure</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.35; margin: 4px 0 0 0;">
            Adheres strictly to the Digital Personal Data Protection Act 2023 and EU GDPR data minimization guidelines. Extracts only publicly published B2B commercial entities with instantaneous working record deletion.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #f59e0b; font-size: 15px;">AES-256 State Vault</div>
          <div class="cover-spec-lbl">Local-First Encrypted Persistence</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.35; margin: 4px 0 0 0;">
            Sensitive API keys, OAuth2 refresh tokens, and custom SMTP credentials are encrypted locally using AES-256 standards before persistence. Zero cleartext credential exposure on public networks.
          </p>
        </div>

        <div class="cover-spec-card">
          <div class="cover-spec-num" style="color: #c85a32; font-size: 15px;">Zero Third-Party Trackers</div>
          <div class="cover-spec-lbl">Sovereign Client-Side Execution</div>
          <p style="font-size: 9.5px; color: #cbd5e1; line-height: 1.35; margin: 4px 0 0 0;">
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