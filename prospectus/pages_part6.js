const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart6(IMGS) {
  let pages = [];

  // PAGE 28: MODULE 05 - VIEW 1: GOOGLE CALENDAR HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 05', '16', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Calendar Hub — View 1: Scheduling Interface &amp; Sync</span>
          <h2 class="page-title">Bidirectional Google Calendar Scheduling Hub</h2>
          <p class="page-desc">Seamless appointment booking synchronized directly with Google Calendar and your CRM deal pipeline.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.appointments_full,
        'FIGURE 28.1: INTEGRATED APPOINTMENTS CALENDAR HUB &amp; SCHEDULER WIDGET',
        'CALENDAR SYNC INTERFACE',
        [
          { val: 'OAuth2', lbl: 'Two-Way Live Sync', highlight: true },
          { val: '0 Conflicts', lbl: 'Double-Booking Shield', highlight: false }
        ],
        [
          renderZoomCard(1, 'OAuth2 Calendar Integration', 'Two-Way Sync', 'Connect Google Calendar in one click with secure OAuth2 tokens. Strovr reads your real-time busy blocks to prevent double-booking while pushing booked demos back to Google instantly.', 'blue'),
          renderZoomCard(2, 'Shareable Booking Links', 'Timezone Aware', 'Generate clean booking links (e.g. strovr.space/book/ashley) that detect the prospect\'s local timezone, display open slots, and collect qualifying intake responses.', 'emerald'),
          renderZoomCard(3, 'Native CRM Deal Association', 'Pipeline Progression', 'When a prospect books, their CRM deal card automatically advances to "Demo Scheduled" and the meeting event attaches to their Flowlu activity timeline.', 'purple')
        ],
        'FRICTIONLESS MEETING CONVERSION',
        'Removes the back-and-forth email hassle of scheduling enterprise demos. Prospects pick a confirmed open slot directly from your emails, instantly booking the meeting and advancing the deal in your pipeline.'
      )}
    </div>
    ${renderStandardFooter(28, 36)}
  </div>
  `);

  // PAGE 29: MODULE 05 - VIEW 2: CALENDAR SPECIFICATIONS & TOKEN VAULT
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 05 Architecture', '16', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Calendar Hub — View 2: Specifications &amp; Token Security</span>
          <h2 class="page-title">OAuth2 Token Security, Timezone Telemetry &amp; Calendar Architecture</h2>
          <p class="page-desc">Technical synchronization standards, buffer padding algorithms, and automated pipeline advancement rules.</p>
        </div>
      </div>

      ${renderView2(
        ['Calendar Component', 'Integration Standard', 'Sync Direction', 'Commercial Enterprise Value'],
        [
          ['Google Calendar OAuth2', 'REST API v3 with refresh token storage', 'Bidirectional real-time sync', 'Zero double-booking conflicts across work calendars'],
          ['Public Scheduler Widget', 'Embeddable responsive iframe or modal', 'Client to server booking payload', 'Frictionless meeting conversion directly from email CTAs'],
          ['Automated Buffer Padding', 'Configurable pre/post meeting buffers', 'Local booking logic enforcement', 'Gives reps 15 minutes between calls to record CRM notes'],
          ['Automated Deal Advancement', 'Webhook trigger to leadStore pipeline', 'Instantaneous CRM stage progression', 'Zero manual data entry after completing demo calls']
        ],
        [
          renderTechCard('RFC 5545 iCalendar Payload Compliance', 'Generates standard iCalendar (.ics) event attachments sent with meeting confirmations, ensuring 100% calendar acceptance across Google, Outlook, and Apple Calendar.', '#2563eb'),
          renderTechCard('Encrypted OAuth2 Refresh Token Vault', 'OAuth2 access and refresh tokens are encrypted client-side using AES-256 before storage in the local state vault, ensuring third parties cannot hijack calendar credentials.', '#059669')
        ],
        'SCHEDULING VELOCITY ROI',
        'Eliminating scheduling ping-pong increases cold outreach meeting conversion by 3.4x. Automated 24-hour and 1-hour email reminders reduce demo no-show rates from 28% down to under 8%.',
        ['RFC 5545 iCalendar', 'AES-256 Token Vault', 'Google Calendar API v3', '65% Lower No-Shows']
      )}
    </div>
    ${renderStandardFooter(29, 36)}
  </div>
  `);

  // PAGE 30: MODULE 06 - VIEW 1: AUTONOMOUS AUTOMATIONS
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 06', '17', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Event Automation — View 1: Workflow Studio</span>
          <h2 class="page-title">Autonomous Workflow Orchestration Engine</h2>
          <p class="page-desc">Visual event-driven automation builder connecting lead discovery, email cadences, and pipeline actions.</p>
        </div>
      </div>

      ${renderView1(
        '/automations',
        IMGS.automations_full,
        'FIGURE 30.1: VISUAL AUTOMATION WORKFLOW BUILDER WITH MULTI-STEP LOGIC BRANCHES',
        'AUTOMATION WORKFLOW BUILDER',
        [
          { val: '24/7', lbl: 'Autonomous Engine', highlight: true },
          { val: '<60s', lbl: 'First Contact Response', highlight: false }
        ],
        [
          renderZoomCard(1, 'Event-Driven Trigger Library', 'Automation Triggers', 'Trigger workflows on Lead Harvested, Email Opened, Link Clicked, Reply Received, Meeting Booked, or Deal Stage Changed without writing code.', 'blue'),
          renderZoomCard(2, 'Multi-Branch Conditional Logic', 'Decision Filters', 'Filter execution paths based on deal value thresholds, geographic territory, industry category, or contact engagement score for personalized journeys.', 'emerald'),
          renderZoomCard(3, 'Automated Stage Progression', 'Pipeline Velocity', 'Automatically advance deals in the Kanban pipeline when high-intent actions occur (e.g. advance to "Negotiation" when proposal is opened).', 'purple')
        ],
        'AUTONOMOUS REVENUE OPERATIONS',
        'Turns manual sales tasks into automated background workflows. Reps focus entirely on closing high-value conversations while Strovr autonomously nurtures new leads, re-engages stale contacts, and updates stages.'
      )}
    </div>
    ${renderStandardFooter(30, 36)}
  </div>
  `);

  // PAGE 31: MODULE 06 - VIEW 2: AUTOMATION ARCHITECTURE & EVENT ENGINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 06 Architecture', '17', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Event Automation — View 2: Architecture &amp; Blueprints</span>
          <h2 class="page-title">Event Dispatch Architecture, Webhook Fallbacks &amp; State Machine</h2>
          <p class="page-desc">Technical blueprints for trigger conditions, state transition guarantees, and exponential backoff event streaming.</p>
        </div>
      </div>

      ${renderView2(
        ['Automation Blueprint', 'Event Trigger Condition', 'Automated Action Executed', 'Strategic Business Impact'],
        [
          ['Instant Lead Nurture', 'New lead harvested with verified email', 'Auto-enroll in 3-step Outreach sequence', 'First contact within 60 seconds of discovery'],
          ['Hot Prospect Escalation', 'Prospect clicks proposal link > 2 times', 'Move deal to "Negotiation" + Slack alert', 'Alerts rep at peak prospect consideration'],
          ['Meeting Auto-Progress', 'Prospect selects slot in Scheduler', 'Advance stage to "Demo Scheduled"', 'Zero manual admin overhead for sales reps'],
          ['Stale Lead Re-Engagement', 'No activity detected for 30 days', 'Move deal to "Nurture" + check-in email', 'Revives dormant pipeline opportunities']
        ],
        [
          renderTechCard('Sub-100ms In-Memory Event Dispatcher', 'Strovr uses an internal pub/sub event bus that processes action triggers in sub-100ms. Actions fire atomically without waiting for background batch cron jobs.', '#2563eb'),
          renderTechCard('Resilient Exponential Backoff Webhooks', 'External webhook notifications feature automatic exponential backoff retry schedules (up to 5 attempts) on HTTP 5xx failures, ensuring critical alerts never get dropped.', '#059669')
        ],
        'HEADCOUNT LEVERAGE ROI',
        'Autonomous event triggers allow a lean 2-person sales team to maintain the outreach volume and follow-up discipline of an 8-person outbound department, generating 4x higher revenue per sales representative.',
        ['Sub-100ms Bus', 'HMAC Webhooks', 'Exponential Backoff', 'Zero Dropped Events']
      )}
    </div>
    ${renderStandardFooter(31, 36)}
  </div>
  `);

  // PAGE 32: MODULE 07 - VIEW 1: ENTERPRISE INTEGRATIONS HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 07', '18', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Ecosystem — View 1: Connectors &amp; Hub</span>
          <h2 class="page-title">Enterprise Integrations Hub &amp; Webhook Fabric</h2>
          <p class="page-desc">Connect Strovr with your corporate tech stack: external CRMs, messaging platforms, cloud storage, and BI tools.</p>
        </div>
      </div>

      ${renderView1(
        '/integrations',
        IMGS.integrations_full,
        'FIGURE 32.1: ENTERPRISE INTEGRATIONS HUB — CRM CONNECTORS, WEBHOOKS &amp; CLOUD STORAGE',
        'ENTERPRISE INTEGRATION HUB',
        [
          { val: 'REST API', lbl: 'Open Interoperability', highlight: true },
          { val: '100%', lbl: 'Bi-Directional Sync', highlight: false }
        ],
        [
          renderZoomCard(1, 'Native External CRM Sync', 'Two-Way Bridge', 'Sync leads and opportunities directly with Salesforce, HubSpot, or Pipedrive via secure OAuth2 or API keys, ensuring executive reporting stays up to date.', 'blue'),
          renderZoomCard(2, 'Real-Time Outbound Webhooks', 'Event Streaming', 'POST event payloads with HMAC-SHA256 signature verification for every lead harvest, email dispatch, and deal win for enterprise auditability.', 'emerald'),
          renderZoomCard(3, 'Team Messaging Alerts', 'Slack &amp; MS Teams', 'Instant channel notifications when high-priority deals enter negotiation, large contracts close, or critical system events occur.', 'purple')
        ],
        'SEAMLESS STACK HARMONY',
        'Strovr acts as the autonomous front-of-funnel engine that feeds verified leads and deals into your existing enterprise Salesforce or HubSpot deployment with zero disruption to corporate reporting infrastructure.'
      )}
    </div>
    ${renderStandardFooter(32, 36)}
  </div>
  `);

  // PAGE 33: MODULE 07 - VIEW 2: API GATEWAY & SECRETS VAULT
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 07 Architecture', '18', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Ecosystem — View 2: API Gateway &amp; Secrets</span>
          <h2 class="page-title">REST API Gateway, Encrypted Secrets Vault &amp; Webhook Security</h2>
          <p class="page-desc">Cryptographic HMAC-SHA256 payload signing, TLS 1.3 encryption, and enterprise OAuth2 token exchange architecture.</p>
        </div>
      </div>

      ${renderView2(
        ['Platform / Service', 'Integration Type', 'Sync Protocol & Direction', 'Enterprise Security Standard'],
        [
          ['Salesforce / HubSpot CRM', 'Native 2-Way Sync', 'REST API v2 via OAuth2 (Bidirectional)', 'SOC 2 Type II compliant token exchange'],
          ['Google Workspace / M365', 'Direct Mail Relay & Calendar', 'OAuth2 + SMTP STARTTLS (Encrypted)', 'Zero third-party password exposure'],
          ['Slack / Microsoft Teams', 'Webhook Notifications', 'HMAC-signed JSON webhook (Outbound)', 'Filtered channels by deal value threshold'],
          ['Custom Enterprise Endpoints', 'Configurable Webhooks', 'POST JSON with custom authorization headers', 'Automatic exponential backoff on 5xx errors']
        ],
        [
          renderTechCard('Client-Side Encrypted Secrets Storage', 'All external API tokens, Webhook secrets, and OAuth2 credentials are encrypted using AES-256 before local persistence, preventing credential harvesting by malicious extensions.', '#2563eb'),
          renderTechCard('HMAC-SHA256 Outbound Payload Signing', 'Every outbound webhook includes an X-Strovr-Signature header generated using HMAC-SHA256, allowing receiving enterprise firewalls to cryptographically verify payload authenticity.', '#059669')
        ],
        'ENTERPRISE ECOSYSTEM ROI',
        'Integrates cleanly into existing corporate infrastructure. Eliminates expensive middleware like Zapier ($250+/month) while delivering sub-second data synchronization to central enterprise data lakes.',
        ['SOC-2 Ready', 'AES-256 State Vault', 'HMAC-SHA256 Signatures', 'TLS 1.3 STARTTLS']
      )}
    </div>
    ${renderStandardFooter(33, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart6 };