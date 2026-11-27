const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart4(IMGS) {
  let pages = [];

  // PAGE 12: MODULE 03 - VIEW 1: INTERACTIVE MOUSE-RESIZABLE KANBAN PIPELINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03', '08', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Sales CRM: Visual Pipeline and Interaction</span>
          <h2 class="page-title">Interactive Mouse-Resizable Kanban Pipeline</h2>
          <p class="page-desc">Fluid drag-and-drop opportunity management with customizable column widths and live stage value rollups.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_kanban,
        'FIGURE 12.1: RESIZABLE KANBAN PIPELINE WITH DYNAMIC STAGE TOTALS',
        'INTERACTIVE DEAL WORKSPACE',
        [
          { val: '6 Stages', lbl: 'Structured Pipeline Flow', highlight: false },
          { val: '<15s', lbl: 'Stage Advancement Speed', highlight: true }
        ],
        [
          renderFeatureItem(1, 'Responsive Drag and Drop', 'HTML5 Micro-Interactions', 'Built on native browser drag-and-drop events with clear drop-zone indicators, column highlighting, and instant state synchronization across all open tabs.'),
          renderFeatureItem(2, 'Adjustable Column Widths', 'Mouse Divider Handle', 'Hover over any column divider and drag horizontally to widen busy stages (such as Negotiation) or narrow completed stages down to compact status bars.'),
          renderFeatureItem(3, 'Pipeline Revenue Aggregation', 'Financial Telemetry', 'Stage headers continuously tally deal count, gross stage valuation ($/Rs), and probability-adjusted revenue to provide straightforward forecasting.')
        ],
        'PIPELINE ACCELERATION WORKFLOW',
        'Designed to minimize routine CRM administration. Sales reps spend under 15 seconds updating deal statuses, recording notes, and progressing opportunities, keeping focus on core selling activities.'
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
          <span class="section-tag">Sales CRM: Architecture and State Persistence</span>
          <h2 class="page-title">Pipeline Transition Logic, Velocity Metrics and State Persistence</h2>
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
          renderSpecCard('Throttled Layout Event Handlers', 'Column resizing and drag-and-drop interactions use requestAnimationFrame throttling to maintain smooth 60fps performance without sluggishness, even with hundreds of deals on screen.'),
          renderSpecCard('Reliable Record Deletion and Archival', 'Provides permanent record deletion and archival controls. Operators can permanently remove test leads or archive inactive accounts without encountering ghost entries or sync reverts.')
        ],
        'PIPELINE VELOCITY VALUE',
        'Removing navigation friction and multi-step page loads significantly accelerates daily sales operations. SDRs perform qualification, scheduling, and email dispatches directly from Kanban cards without switching views.',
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
          <span class="section-tag">Spreadsheet Engine: Interface and Bulk Actions</span>
          <h2 class="page-title">CRM Multi-View Spreadsheets: Opportunities and Contacts</h2>
          <p class="page-desc">High-density tabular workspaces built for high-volume sales operators who prefer keyboard navigation and bulk operations.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_opportunities,
        'FIGURE 14.1: OPPORTUNITIES SPREADSHEET SHEET AND MULTI-COLUMN FILTERING',
        'TABULAR COCKPIT',
        [
          { val: '10,000+', lbl: 'Record Capacity', highlight: false },
          { val: '100% Inline', lbl: 'Click-to-Edit Speed', highlight: true }
        ],
        [
          renderFeatureItem(1, 'Opportunities Master Sheet', 'Grid Architecture', 'Tabular view displaying deal title, organization, assigned rep, pipeline stage, close date, valuation, and win probability with inline click-to-edit capability.'),
          renderFeatureItem(2, 'Contacts Directory', 'Master Stakeholder DB', 'Searchable master list of every harvested and imported business contact: email, phone, address, operational category, and previous interaction logs.'),
          renderFeatureItem(3, 'Multi-Column Filtering', 'Instant Search', 'Filter records by deal value thresholds, specific stage subsets, assigned sales reps, or geographic territories with immediate sub-second response times.')
        ],
        'HIGH-DENSITY DATA SPEED',
        'Engineered with virtualized DOM scrolling to display thousands of contacts without browser slowdowns or memory bloat. Sales reps execute fast keyboard navigation, inline stage edits, and bulk actions with ease.'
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
          <span class="section-tag">Audit Trail: Specifications and Delivery Receipts</span>
          <h2 class="page-title">Verified Interactions Audit Trail and Server Receipts</h2>
          <p class="page-desc">Technical audit logging recording delivery timestamps, mail server socket response codes, and gateway protocols.</p>
        </div>
      </div>

      ${renderView2(
        ['Audit Field', 'Storage Format and Standard', 'Integrity Mechanism', 'Compliance and Operational Value'],
        [
          ['Delivery Timestamp', 'ISO 8601 UTC with millisecond precision', 'Write-once immutable audit entry', 'Authoritative timestamp for regulatory verification'],
          ['SMTP Response Code', 'Standard RFC 5321 code (e.g. 250 OK)', 'Direct socket response capture', 'Verifies message was accepted by the recipient server'],
          ['Recipient Email', 'RFC 5322 normalized lowercase string', 'Indexed for instant audit lookup', 'Verifies exact recipient address'],
          ['Channel Protocol', 'System Enum (EMAIL_SMTP, EMAIL_SENDGRID)', 'Fixed system identifier', 'Distinguishes between custom SMTP and API relay']
        ],
        [
          renderSpecCard('RFC 2821 Mail Delivery Receipts', 'Logs exact SMTP server responses (e.g. 250 2.0.0 OK QUEUED) or SendGrid HTTP API status codes (200 OK), providing clear proof that the message left the outbound server.'),
          renderSpecCard('Multi-Seat Attribution Logging', 'Records the specific team member or automated cadence that initiated each dispatch, establishing clear accountability and activity tracking across the entire sales organization.')
        ],
        'TRANSPARENT REVENUE AUDIT',
        'Maintains a clear operational paper trail for compliance reviews and performance audits. Sales reps and leaders can confirm the exact time an email was accepted by the receiving mail server.',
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
          <span class="section-tag">Account Management: Modal Workspace and Timeline</span>
          <h2 class="page-title">Flowlu-Style Deal Workspace and 360-Degree Account Dossier</h2>
          <p class="page-desc">Comprehensive modal workspace integrating financial parameters, decision-maker profiles, and chronological activity feeds.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.crm_flowlu,
        'FIGURE 16.1: 360-DEGREE ACCOUNT DOSSIER, ACTIVITY TIMELINE AND DEAL PARAMETERS',
        'DEAL WORKSPACE',
        [
          { val: '360 deg', lbl: 'Complete Context', highlight: true },
          { val: '0 Leaks', lbl: 'Touchpoint Preservation', highlight: false }
        ],
        [
          renderFeatureItem(1, '360-Degree Deal Overview Header', 'Financial Telemetry', 'Displays deal title, primary company, pipeline stage badge, calculated deal value, expected close date, and assigned sales representative.'),
          renderFeatureItem(2, 'Chronological Activity Timeline', 'Audit Feed', 'Unified chronological feed aggregating every outbound email sent, meeting scheduled via Google Calendar, stage change, and rep note in a single timeline.'),
          renderFeatureItem(3, 'Stakeholder Profiles and Actions', 'Direct Communication', 'Access key stakeholder details with 1-click email composing in Outreach Studio and phone logging modals, ensuring zero friction in follow-ups.')
        ],
        'ACCOUNT-BASED INTELLIGENCE',
        'Consolidates customer notes into one view. When a sales manager reviews an opportunity, the complete context from initial lead extraction to the most recent email reply is immediately accessible.'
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
          <span class="section-tag">Account Management: Valuation and Forecasting</span>
          <h2 class="page-title">Deal Valuation Logic, Forecast Modeling and Reporting Export</h2>
          <p class="page-desc">Mathematical calculation of weighted deal probabilities, expected pipeline revenue, and executive reporting exports.</p>
        </div>
      </div>

      ${renderView2(
        ['Dossier Section', 'Data Attributes Managed', 'Interaction Capabilities', 'Storage Schema Mapping'],
        [
          ['Account Summary', 'Company name, industry, website, phone, location', 'Inline click-to-edit, 1-click URL launch', 'leads.organization reference'],
          ['Financial Terms', 'Deal value ($/Rs), payment terms, stage probability', 'Dynamic recalculation on input change', 'leads.dealValue, leads.probability'],
          ['Stakeholder Profile', 'Key contact name, job title, email, phone number', 'Direct email compose button launch', 'leads.primaryContact object'],
          ['Activity Stream', 'Historical emails, notes, calendar events, stages', 'Searchable chronological timeline feed', 'leads.timelineEvents array']
        ],
        [
          renderSpecCard('Dynamic Win Probability Weighting', 'Each pipeline stage carries configurable win probabilities (e.g. Lead In: 10%, Proposal Sent: 60%, Negotiation: 80%). Total weighted revenue is recalculated dynamically as deals move across stages.'),
          renderSpecCard('Direct UTF-8 CSV and Report Export', 'One-click export creates clean, structured spreadsheets containing deal valuations, target close dates, owner attributions, and interaction metrics ready for executive review.')
        ],
        'EXECUTIVE REVENUE VISIBILITY',
        'Provides sales leadership with clear pipeline metrics. Forecast models clearly differentiate gross pipeline from probability-adjusted revenue, ensuring accurate quarter-end projections.',
        ['Weighted ARR Math', 'AES-256 State Vault', 'Zero Third-Party Trackers', 'UTF-8 CSV Ready']
      )}
    </div>
    ${renderStandardFooter(17, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart4 };