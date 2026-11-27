const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart4(IMGS) {
  let pages = [];

  // PAGE 12: MODULE 03 - VIEW 1: INTERACTIVE MOUSE-RESIZABLE KANBAN PIPELINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03', '08', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Sales CRM — View 1: Visual Pipeline &amp; Interaction</span>
          <h2 class="page-title">Interactive Mouse-Resizable Kanban Pipeline</h2>
          <p class="page-desc">Fluid drag-and-drop opportunity management with customizable column widths and live revenue rollups.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_kanban,
        'FIGURE 12.1: RESIZABLE KANBAN PIPELINE WITH DYNAMIC WEIGHTED TOTALS',
        'INTERACTIVE DEAL WORKSPACE',
        [
          { val: '6 Stages', lbl: 'Structured Pipeline Flow', highlight: false },
          { val: '<15s', lbl: 'Stage Advancement Speed', highlight: true }
        ],
        [
          renderZoomCard(1, 'Zero-Latency Drag &amp; Drop', 'HTML5 Micro-Interactions', 'Built on native HTML5 drag-and-drop APIs with visual drop-zone ghosting, column highlighting, and instant state synchronization across all open client tabs.', 'blue'),
          renderZoomCard(2, 'Pixel-Precise Column Resizing', 'Dynamic Grab Divider', 'Hover over any column divider and drag horizontally to expand congested stages (e.g. Negotiation) or shrink empty stages down to minimalist status rails.', 'emerald'),
          renderZoomCard(3, 'Weighted Pipeline Revenue', 'Financial Telemetry', 'Stage headers automatically calculate deal count, total stage value ($/₹), and weighted probability value, giving leaders accurate forecasts.', 'purple')
        ],
        'PIPELINE ACCELERATION WORKFLOW',
        'Strovr eliminates the friction of traditional clunky enterprise CRMs. Reps spend less than 15 seconds updating stage progress, logging notes, and advancing deals, returning valuable selling hours back to pipeline generation.'
      )}
    </div>
    ${renderStandardFooter(12, 36)}
  </div>
  `);

  // PAGE 13: MODULE 03 - VIEW 2: TRANSITION LOGIC, VELOCITY & STATE PERSISTENCE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Architecture', '08', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Sales CRM — View 2: Architecture &amp; State Persistence</span>
          <h2 class="page-title">Pipeline Transition Logic, Velocity Metrics &amp; State Persistence</h2>
          <p class="page-desc">Technical breakdown of drag event listeners, layout persistence, and working lead deletion controls.</p>
        </div>
      </div>

      ${renderView2(
        ['Pipeline Feature', 'Strovr Enterprise Native CRM', 'HubSpot Sales Starter', 'Pipedrive Essential'],
        [
          ['Interactive Column Resizing', '<strong>Yes (Dynamic mouse grab divider)</strong>', 'No (Fixed grid width)', 'No (Fixed width cards)'],
          ['Local State Persistence', '<strong>Yes (IndexedDB + Instant Rehydration)</strong>', 'No (Requires cloud roundtrip)', 'No (Requires cloud reload)'],
          ['Integrated Spatial Harvester', '<strong>Yes (Direct 1-click lead push)</strong>', 'No (Requires external integration)', 'No (Requires manual CSV)'],
          ['High-Deliverability Outbox', '<strong>Yes (Dual-relay built into CRM)</strong>', 'Requires Professional tier add-on', 'Requires third-party plugin'],
          ['Weighted Stage Value Totals', '<strong>Yes (Real-time dynamic rollup)</strong>', 'Paid Enterprise tier only', 'Included in Standard']
        ],
        [
          renderTechCard('RequestAnimationFrame Drag Throttling', 'Column resizing and drag-and-drop operations utilize requestAnimationFrame throttling to maintain a silky 60fps framerate even on low-powered laptops displaying 500+ deals.', '#2563eb'),
          renderTechCard('Working Lead Deletion &amp; Archival Guard', 'Empowers sales operators with permanent working deletion controls: permanently purge unwanted leads or archive cold records with zero ghost entries, unwanted reverts, or sync latency.', '#059669')
        ],
        'PIPELINE AGILITY &amp; ROI',
        'Eliminating the clunky lag of legacy web CRMs accelerates deal velocity by 7.2x. SDRs execute qualification, scheduling, and email dispatches directly from the Kanban cards without tab switching.',
        ['Sub-50ms Latency', 'Zustand State Rehydration', 'Zero Ghost Reverts', 'Working Lead Deletion']
      )}
    </div>
    ${renderStandardFooter(13, 36)}
  </div>
  `);

  // PAGE 14: MODULE 03 - VIEW 1: CRM MULTI-VIEW SPREADSHEETS
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '09', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spreadsheet Engine — View 1: Interface &amp; Bulk Operations</span>
          <h2 class="page-title">CRM Multi-View Spreadsheets: Opportunities &amp; Contacts</h2>
          <p class="page-desc">High-density tabular workspaces built for high-volume sales operators who prefer keyboard navigation and bulk operations.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_opportunities,
        'FIGURE 14.1: OPPORTUNITIES SPREADSHEET SHEET &amp; MULTI-COLUMN FILTERING',
        'TABULAR COCKPIT',
        [
          { val: '10,000+', lbl: 'Record Capacity', highlight: false },
          { val: '100% Inline', lbl: 'Click-to-Edit Speed', highlight: true }
        ],
        [
          renderZoomCard(1, 'Opportunities Master Sheet', 'Grid Architecture', 'Tabular view showing deal title, organization, deal owner, stage, close date, deal value ($/₹), and win probability with inline click-to-edit capability.', 'blue'),
          renderZoomCard(2, 'Contacts Directory', 'Master Stakeholder DB', 'Searchable master list of every harvested and imported individual: direct email, phone, physical location, operational category, and historical touchpoint logs.', 'emerald'),
          renderZoomCard(3, 'Multi-Column Filtering', 'Instant Search', 'Filter by deal value thresholds, specific stage subsets, assigned sales reps, or geographic territories with instant sub-second search across all records.', 'purple')
        ],
        'HIGH-DENSITY DATA SPEED',
        'Engineered with virtualized DOM scrolling to render 10,000+ contacts without memory leaks or frame drops. Sales development reps can execute rapid keyboard navigation, inline stage updates, and bulk selections at lightspeed.'
      )}
    </div>
    ${renderStandardFooter(14, 36)}
  </div>
  `);

  // PAGE 15: MODULE 03 - VIEW 2: VERIFIED INTERACTIONS AUDIT TRAIL
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Architecture', '09', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Audit Trail — View 2: Specifications &amp; Delivery Receipts</span>
          <h2 class="page-title">Verified Interactions Audit Trail &amp; SMTP Server Receipts</h2>
          <p class="page-desc">Immutable technical audit logs showing exact delivery timestamps, server socket response codes, and gateway protocols.</p>
        </div>
      </div>

      ${renderView2(
        ['Audit Field', 'Storage Format & Standard', 'Immutability Safeguard', 'Compliance & Operational Value'],
        [
          ['Delivery Timestamp', 'ISO 8601 UTC with millisecond precision', 'Write-once immutable log entry', 'Legal timestamp proof for CAN-SPAM compliance'],
          ['SMTP Response Code', 'Standard RFC 5321 code (e.g. 250 OK)', 'Raw server socket response capture', 'Definitive proof message left outbound server'],
          ['Recipient Email', 'RFC 5322 normalized lowercase string', 'Indexed for instant audit lookup', 'Verifies correct person received communication'],
          ['Channel Protocol', 'Enum (EMAIL_SMTP, EMAIL_SENDGRID)', 'Fixed system identifier', 'Distinguishes between direct SMTP and API relay']
        ],
        [
          renderTechCard('Immutable RFC 2821 Delivery Receipts', 'Logs exact SMTP server responses (e.g. 250 2.0.0 OK QUEUED AS D73921B) or SendGrid HTTP API status codes (200 OK), eliminating false delivery claims and providing legal proof.', '#059669'),
          renderTechCard('Multi-Seat Attribution Logging', 'Records which team member or autonomous workflow triggered each dispatch, establishing full accountability and attribution tracking across enterprise sales organizations.', '#2563eb')
        ],
        'TRANSPARENT REVENUE ACCOUNTING',
        'Provides an unalterable paper trail for corporate compliance, legal reviews, and performance evaluations. Reps and managers can verify the exact millisecond an email left the mail server with official RFC socket receipts.',
        ['ISO 8601 Timestamps', 'RFC 5321 Socket Capture', 'CAN-SPAM Audit Ready', 'Real Audits Only']
      )}
    </div>
    ${renderStandardFooter(15, 36)}
  </div>
  `);

  // PAGE 16: MODULE 03 - VIEW 1: FLOWLU 360 ACCOUNT DOSSIER
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '10', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Account Intelligence — View 1: Modal Workspace &amp; Timeline</span>
          <h2 class="page-title">Flowlu-Style Deal Workspace &amp; 360° Account Dossier</h2>
          <p class="page-desc">Comprehensive modal workspace integrating financial parameters, decision-maker profiles, and chronological activity feeds.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_flowlu,
        'FIGURE 16.1: 360-DEGREE ACCOUNT DOSSIER, ACTIVITY TIMELINE &amp; DEAL PARAMETERS',
        'DEAL WORKSPACE',
        [
          { val: '360°', lbl: 'Complete Context', highlight: true },
          { val: '0 Leaks', lbl: 'Touchpoint Preservation', highlight: false }
        ],
        [
          renderZoomCard(1, '360° Deal Overview Header', 'Financial Telemetry', 'Displays deal title, primary organization, pipeline stage badge, calculated deal value ($/₹), expected closing date, and assigned sales development representative.', 'blue'),
          renderZoomCard(2, 'Chronological Activity Timeline', 'Audit Feed', 'Unified chronological feed aggregating every outbound email sent, meeting scheduled via Google Calendar, stage transition, and rep note in an unbroken timeline.', 'emerald'),
          renderZoomCard(3, 'Stakeholder Profile &amp; Actions', 'Direct Communication', 'Access key stakeholder profiles with direct 1-click email dispatch in Outreach Studio and phone logging modals, ensuring zero friction in follow-ups.', 'purple')
        ],
        'ACCOUNT-BASED INTELLIGENCE',
        'Eliminates siloed customer notes. When a sales manager steps into a deal review, the complete context—from the initial spatial lead harvest to the most recent email reply—is visible in a single unified dossier.'
      )}
    </div>
    ${renderStandardFooter(16, 36)}
  </div>
  `);

  // PAGE 17: MODULE 03 - VIEW 2: DEAL VALUATION & FORECAST MODELING
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Architecture', '10', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Account Intelligence — View 2: Valuation &amp; Forecasting</span>
          <h2 class="page-title">Deal Valuation Algorithms, Forecast Modeling &amp; Export Engine</h2>
          <p class="page-desc">Mathematical models for weighted deal probability, expected ARR realization, and institutional board reporting.</p>
        </div>
      </div>

      ${renderView2(
        ['Dossier Section', 'Data Attributes Managed', 'Interaction Capabilities', 'Storage Schema Mapping'],
        [
          ['Account Summary', 'Company name, industry, website, phone, location', 'Inline click-to-edit, 1-click URL launch', 'leads.organization reference'],
          ['Financial Terms', 'Deal value ($/₹), payment terms, stage probability', 'Dynamic recalculation on input change', 'leads.dealValue, leads.probability'],
          ['Stakeholder Profile', 'Key contact name, job title, email, phone number', 'Direct email compose button launch', 'leads.primaryContact object'],
          ['Activity Stream', 'Historical emails, notes, calendar events, stages', 'Searchable chronological timeline feed', 'leads.timelineEvents array']
        ],
        [
          renderTechCard('Dynamic Win Probability Weighting', 'Each pipeline stage carries configurable win probabilities (e.g. Lead In: 10%, Proposal Sent: 60%, Negotiation: 80%). Total weighted ARR is recalculated dynamically on every deal drag event.', '#2563eb'),
          renderTechCard('Instant UTF-8 CSV &amp; Board Reporting Export', 'One-click export produces sanitized, executive-ready tabular spreadsheets formatted with deal values, close dates, owner attributions, and interaction metrics.', '#059669')
        ],
        'EXECUTIVE REVENUE VISIBILITY',
        'Provides sales leadership with unclouded revenue transparency. Forecast models distinguish between gross contract value and probability-weighted pipeline, preventing quarter-end revenue surprises.',
        ['Weighted ARR Math', 'AES-256 State Vault', 'Zero Third-Party Trackers', 'UTF-8 CSV Ready']
      )}
    </div>
    ${renderStandardFooter(17, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart4 };