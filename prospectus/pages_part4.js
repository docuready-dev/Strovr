const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart4(IMGS) {
  let pages = [];

  // PAGE 12: CORE ENGINE 2 - KANBAN CRM (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03', '11', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Visual Pipeline</span>
          <h2 class="page-title">Interactive Mouse-Resizable Kanban Pipeline</h2>
          <p class="page-desc">Fluid drag-and-drop opportunity management engineered specifically for high-velocity outbound teams.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_kanban,
        'FIGURE 12.1: RESIZABLE KANBAN PIPELINE WITH DYNAMIC WEIGHTED TOTALS',
        'PIPELINE AGILITY',
        '270px',
        ['Pipeline Feature', 'Strovr Enterprise Native CRM', 'HubSpot Sales Starter', 'Pipedrive Essential'],
        [
          ['Interactive Column Resizing', '<strong>Yes (Dynamic mouse grab divider)</strong>', 'No (Fixed grid width)', 'No (Fixed width cards)'],
          ['Local State Persistence', '<strong>Yes (IndexedDB + Instant Rehydration)</strong>', 'No (Requires cloud roundtrip)', 'No (Requires cloud reload)'],
          ['Integrated Spatial Harvester', '<strong>Yes (Direct 1-click lead push)</strong>', 'No (Requires external integration)', 'No (Requires manual CSV)'],
          ['High-Deliverability Outbox', '<strong>Yes (Dual-relay built into CRM)</strong>', 'Requires Professional tier add-on', 'Requires third-party plugin'],
          ['Weighted Stage Value Totals', '<strong>Yes (Real-time dynamic rollup)</strong>', 'Paid Enterprise tier only', 'Included in Standard']
        ],
        [
          renderZoomCard(1, 'Multi-Stage Sales Progression', 'Standardized Stages', 'Features six structured stages: Lead In, Qualified, Proposal Sent, Negotiation, Closed Won, and Closed Lost. Deals progress fluidly as outreach interactions occur.', 'blue'),
          renderZoomCard(2, 'Zero-Latency Drag &amp; Drop', 'HTML5 Micro-Interactions', 'Built on native HTML5 drag-and-drop APIs with visual drop-zone ghosting, column highlighting, and instant state synchronization across all open client tabs.', 'emerald'),
          renderZoomCard(3, 'Weighted Pipeline Revenue', 'Financial Telemetry', 'Stage headers automatically calculate deal count, total stage value ($/₹), and weighted probability value, giving leaders accurate forecasts.', 'amber'),
          renderZoomCard(4, 'Complete Deletion &amp; Archival Guard', 'Full Data Control', 'Empowers operators with working deletion controls: permanently purge unwanted leads or archive cold records with zero ghost entries or unwanted reverts.', 'purple')
        ],
        'PIPELINE ACCELERATION',
        'Strovr eliminates the friction of traditional clunky enterprise CRMs. Reps spend less than 15 seconds updating stage progress, logging notes, and advancing deals, returning valuable selling hours back to pipeline generation.'
      )}
    </div>
    ${renderStandardFooter(12)}
  </div>
  `);

  // PAGE 13: KANBAN COLUMN RESIZING (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '12', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">UI Architecture</span>
          <h2 class="page-title">Dynamic Column Resizing &amp; Multi-State Persistence</h2>
          <p class="page-desc">Micro-interaction polish enabling customized visual density without compromising database integrity.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_kanban,
        'FIGURE 13.1: ZOOMED VIEW — DRAGGABLE COLUMN DIVIDERS &amp; COMPACT CARDS',
        'ERGONOMIC FLEXIBILITY',
        '270px',
        ['UI Architecture Element', 'DOM Implementation', 'State Persistence Target', 'Fallback Default'],
        [
          ['Column Resize Handle', '3px invisible hover target with cursor: col-resize', 'Zustand columnWidths hash map', '280px standard column width'],
          ['Drag State Throttle', 'requestAnimationFrame throttled mousemove', 'LocalStorage + IndexedDB v3', 'Smoothed 60fps rendering'],
          ['Stage Reorder Sync', 'HTML5 onDragOver / onDrop with array splice', 'Atomic state patch to leadStore', 'Reverts to original index on cancel'],
          ['Deal Value Rollup', 'useMemo aggregate sum across deals array', 'Instantaneous in-memory calculation', '₹0.00 / $0.00 fallback']
        ],
        [
          renderZoomCard(1, 'Pixel-Precise Mouse Resizing', 'Drag Event Handler', 'SDRs can hover over any column divider and drag horizontally to expand congested stages (e.g. Negotiation) or shrink empty stages down to minimalist status rails.', 'blue'),
          renderZoomCard(2, 'Persistent Workspace Layout', 'State Vault Storage', 'Custom column width coordinates are saved to the persistent workspace state immediately. When you reload or switch devices, your customized layout is perfectly restored.', 'emerald'),
          renderZoomCard(3, 'Quick-Action Deal Cards', '1-Click Launchpad', 'Each deal card exposes 1-click action triggers: direct email launch in Outreach Studio, phone dialer modal, and full Flowlu 360 inspection popup.', 'amber'),
          renderZoomCard(4, 'Visual Health Telemetry', 'Stale Deal Warning', 'Visual indicators display days-since-last-touchpoint, deal owner avatar, deal value pill, and contact status flags for immediate prioritization.', 'purple')
        ],
        'ERGONOMIC EFFICIENCY',
        'Adapts effortlessly to 13-inch laptop displays or ultra-wide 34-inch multi-monitor trading desks. Sales reps can expand critical stages to see full prospect notes without losing high-level pipeline visibility.'
      )}
    </div>
    ${renderStandardFooter(13)}
  </div>
  `);

  // PAGE 14: CRM MULTI-VIEW SPREADSHEETS (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '13', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">High-Density Tables</span>
          <h2 class="page-title">CRM Multi-View Spreadsheets: Opportunities &amp; Contacts</h2>
          <p class="page-desc">High-density tabular workspaces built for high-volume sales operators who prefer keyboard navigation and bulk operations.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_opportunities,
        'FIGURE 14.1: OPPORTUNITIES SPREADSHEET SHEET &amp; MULTI-COLUMN FILTERING',
        'TABULAR COCKPIT',
        '270px',
        ['Spreadsheet View Mode', 'Primary Use Case', 'Key Columns Displayed', 'Supported Batch Actions'],
        [
          ['Opportunities Sheet', 'Pipeline forecasting & deal reviews', 'Deal Name, Org, Value, Stage, Probability, Owner', 'Bulk stage update, reassign owner, export CSV'],
          ['Contacts Sheet', 'High-volume outbound prospecting', 'Contact Name, Org, Email, Phone, Email Contacted', 'Bulk email enrollment, CSV export, delete'],
          ['Organizations Sheet', 'Account-based marketing (ABM)', 'Company Name, Industry, Headcount, Total Deals', 'Merge duplicate accounts, link new deals'],
          ['Interactions Sheet', 'Compliance audit & delivery review', 'Timestamp, Recipient, Channel, Status, Operator', 'View full payload, inspect SMTP receipts']
        ],
        [
          renderZoomCard(1, 'Opportunities Master Sheet', 'Grid Architecture', 'Tabular view showing deal title, organization, deal owner, stage, close date, deal value ($/₹), and win probability with inline click-to-edit capability.', 'blue'),
          renderZoomCard(2, 'Contacts Directory', 'Master Stakeholder DB', 'Searchable master list of every harvested and imported individual: direct email, phone, physical location, operational category, and historical touchpoint logs.', 'emerald'),
          renderZoomCard(3, 'Multi-Column Filtering', 'Instant Search', 'Filter by deal value thresholds, specific stage subsets, assigned sales reps, or geographic territories. Instant sub-second search across 10,000+ records.', 'purple'),
          renderZoomCard(4, 'Instant CSV / Excel Export', 'Data Portability', 'One-click data export preserving all active filters and sort orders. Delivers clean UTF-8 CSVs ready for executive board decks and external BI dashboards.', 'amber')
        ],
        'HIGH-DENSITY DATA SPEED',
        'Engineered with virtualized DOM scrolling to render 10,000+ contacts without memory leaks or frame drops. Sales development reps can execute rapid keyboard navigation, inline stage updates, and bulk selections at lightspeed.'
      )}
    </div>
    ${renderStandardFooter(14)}
  </div>
  `);

  // PAGE 15: ORGANIZATIONS & VERIFIED INTERACTIONS AUDIT (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '14', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Audit Trail</span>
          <h2 class="page-title">Verified Interactions Audit &amp; Delivery Receipts</h2>
          <p class="page-desc">Immutable technical audit logs showing exact delivery timestamps, server response codes, and gateway protocols.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_interactions,
        'FIGURE 15.1: VERIFIED INTERACTIONS AUDIT SHEET — PROTOCOLS, TIMESTAMPS &amp; RESPONSE CODES',
        'DELIVERY AUDIT',
        '270px',
        ['Audit Field', 'Storage Format & Standard', 'Immutability Safeguard', 'Compliance & Operational Value'],
        [
          ['Delivery Timestamp', 'ISO 8601 UTC with millisecond precision', 'Write-once immutable log entry', 'Legal timestamp proof for CAN-SPAM compliance'],
          ['SMTP Response Code', 'Standard RFC 5321 code (e.g. 250 OK)', 'Raw server socket response capture', 'Definitive proof message left outbound server'],
          ['Recipient Email', 'RFC 5322 normalized lowercase string', 'Indexed for instant audit lookup', 'Verifies correct person received communication'],
          ['Channel Protocol', 'Enum (EMAIL_SMTP, EMAIL_SENDGRID)', 'Fixed system identifier', 'Distinguishes between direct SMTP and API relay']
        ],
        [
          renderZoomCard(1, 'Immutable Server Response Receipts', 'RFC 2821 Proof', 'Logs exact SMTP server responses (e.g. 250 2.0.0 OK QUEUED AS D73921B) or SendGrid HTTP API status codes (200 OK), eliminating false delivery claims.', 'emerald'),
          renderZoomCard(2, 'Interaction Popout Card Modal', 'Detailed Payload', 'Clicking any delivery log opens the technical inspection card displaying outbound message IDs, recipient verification, delivery gateway, and subject line.', 'blue'),
          renderZoomCard(3, 'Zero Dummy Rows Policy', 'Real Audits Only', 'The interaction ledger displays only genuine dispatches executed through configured SMTP or SendGrid relays. If zero dispatches have occurred, it displays a clean empty state.', 'purple'),
          renderZoomCard(4, 'Multi-Seat Attribution', 'Operator ID', 'Records which team member or autonomous workflow triggered each dispatch, establishing full accountability across enterprise sales organizations.', 'amber')
        ],
        'TRANSPARENT REVENUE ACCOUNTING',
        'Provides an unalterable paper trail for corporate compliance, legal reviews, and performance evaluations. Reps and managers can verify the exact millisecond an email left the mail server with official RFC socket receipts.'
      )}
    </div>
    ${renderStandardFooter(15)}
  </div>
  `);

  // PAGE 16: FLOWLU DETAIL MODAL WORKSPACE (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 03 Deep-Dive', '15', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Account Intelligence</span>
          <h2 class="page-title">Flowlu-Style Deal Workspace &amp; 360° Account Dossier</h2>
          <p class="page-desc">Comprehensive modal workspace integrating financial parameters, decision-maker profiles, and chronological activity feeds.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_flowlu,
        'FIGURE 16.1: 360-DEGREE ACCOUNT DOSSIER, ACTIVITY TIMELINE &amp; DEAL PARAMETERS',
        'DEAL WORKSPACE',
        '270px',
        ['Dossier Section', 'Data Attributes Managed', 'Interaction Capabilities', 'Storage Schema Mapping'],
        [
          ['Account Summary', 'Company name, industry, website, phone, location', 'Inline click-to-edit, 1-click URL launch', 'leads.organization reference'],
          ['Financial Terms', 'Deal value ($/₹), payment terms, stage probability', 'Dynamic recalculation on input change', 'leads.dealValue, leads.probability'],
          ['Stakeholder Profile', 'Key contact name, job title, email, phone number', 'Direct email compose button launch', 'leads.primaryContact object'],
          ['Activity Stream', 'Historical emails, notes, calendar events, stages', 'Searchable chronological timeline feed', 'leads.timelineEvents array']
        ],
        [
          renderZoomCard(1, '360° Deal Overview Header', 'Financial Telemetry', 'Displays deal title, primary organization, pipeline stage badge, calculated deal value ($/₹), expected closing date, and assigned sales development representative.', 'blue'),
          renderZoomCard(2, 'Chronological Activity Timeline', 'Audit Feed', 'Unified chronological feed aggregating every outbound email sent, meeting scheduled via Google Calendar, stage transition, and rep note in an unbroken timeline.', 'emerald'),
          renderZoomCard(3, 'Task &amp; Milestone Manager', 'Action Items', 'Create deal-specific follow-up tasks with assigned team members and due-date alerts, ensuring zero slippage on high-value enterprise accounts.', 'amber'),
          renderZoomCard(4, 'Proposal &amp; Document Vault', 'Collateral Attachment', 'Link Google Drive documents, enterprise proposals, Master Service Agreements (MSAs), and SOW PDFs directly to the deal dossier for instant access.', 'purple')
        ],
        'ACCOUNT-BASED INTELLIGENCE',
        'Eliminates siloed customer notes. When a sales manager steps into a deal review, the complete context—from the initial spatial lead harvest to the most recent email reply—is visible in a single unified dossier.'
      )}
    </div>
    ${renderStandardFooter(16)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart4 };
