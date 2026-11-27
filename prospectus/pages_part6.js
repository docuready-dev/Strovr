const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart6(IMGS) {
  let pages = [];

  // PAGE 28: MODULE 05 - VIEW 1: GOOGLE CALENDAR HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Google Calendar Integration', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Calendar Integration: Scheduling Interface</span>
          <h2 class="page-title">Bidirectional Google Calendar Scheduling Hub</h2>
          <p class="page-desc">Appointment scheduling synchronized directly with Google Calendar and your CRM sales pipeline.</p>
        </div>
      </div>

      ${renderView1(
        '/crm',
        IMGS.appointments_full,
        'FIGURE 28.1: APPOINTMENTS CALENDAR HUB AND SCHEDULER WIDGET',
        'CALENDAR SCHEDULING VIEW',
        [
          { val: 'OAuth2', lbl: 'Two-Way Live Sync', highlight: true },
          { val: '0 Conflicts', lbl: 'Double-Booking Shield', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Google Calendar Integration', 'Two-Way Sync', 'Connect Google Calendar using OAuth2. Strovr checks real-time availability to avoid scheduling conflicts while pushing booked meetings back to Google immediately.'),
          renderFeatureItem(2, 'Dedicated Booking Links', 'Timezone Aware', 'Create custom booking links that automatically detect the prospect\'s timezone, display available open windows, and collect required intake details.'),
          renderFeatureItem(3, 'Direct CRM Deal Association', 'Pipeline Progression', 'When a meeting is confirmed, the associated CRM opportunity moves automatically to "Demo Scheduled" and the event attaches to the account activity log.')
        ],
        'SCHEDULING WORKFLOW VALUE',
        'Eliminates back-and-forth email exchanges when booking discovery calls. Prospects select an available slot directly, confirming the meeting and advancing the deal stage without manual administrative steps.'
      )}
    </div>
    ${renderStandardFooter(28, 36)}
  </div>
  `);

  // PAGE 29: MODULE 05 - VIEW 2: CALENDAR SPECIFICATIONS & TOKEN VAULT
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Calendar Synchronization Security', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Calendar Integration: Technical Standards and Security</span>
          <h2 class="page-title">OAuth2 Token Security, Timezone Telemetry and Calendar Architecture</h2>
          <p class="page-desc">Technical synchronization standards, buffer padding algorithms, and automated pipeline advancement rules.</p>
        </div>
      </div>

      ${renderView2(
        ['Calendar Component', 'Integration Standard', 'Sync Direction', 'Commercial Value'],
        [
          ['Google Calendar OAuth2', 'REST API v3 with refresh token storage', 'Bidirectional real-time sync', 'Eliminates scheduling conflicts across work calendars'],
          ['Public Scheduler Widget', 'Embeddable responsive iframe or modal', 'Client to server booking payload', 'Frictionless meeting conversion from email calls-to-action'],
          ['Configurable Buffer Padding', 'Configurable pre and post meeting buffers', 'Local booking logic enforcement', 'Provides reps 15 minutes between calls to record notes'],
          ['Automated Deal Advancement', 'Webhook trigger to CRM pipeline', 'Immediate CRM stage progression', 'Removes manual data entry after completing demos']
        ],
        [
          renderSpecCard('RFC 5545 iCalendar File Standards', 'Generates standard iCalendar (.ics) event files with meeting invitations, ensuring seamless calendar acceptance across Google Calendar, Microsoft Outlook, and Apple Calendar.'),
          renderSpecCard('Secure OAuth2 Refresh Token Vault', 'OAuth2 access and refresh tokens are encrypted on the client side using AES-256 before storage, keeping third-party credentials secure.')
        ],
        'MEETING CONVERSION IMPACT',
        'Direct booking links improve meeting scheduling rates compared to back-and-forth emails. Automated email reminders sent 24 hours and 1 hour prior significantly decrease demo no-show rates.',
        ['RFC 5545 iCalendar', 'AES-256 Token Vault', 'Google Calendar API v3', 'Lower No-Show Rates']
      )}
    </div>
    ${renderStandardFooter(29, 36)}
  </div>
  `);

  // PAGE 30: MODULE 06 - VIEW 1: AUTONOMOUS AUTOMATIONS
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Workflow Automations', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Workflow Automation: Builder and Triggers</span>
          <h2 class="page-title">Autonomous Workflow Orchestration Engine</h2>
          <p class="page-desc">Event-driven automation builder connecting lead extraction, email sequences, and CRM pipeline actions.</p>
        </div>
      </div>

      ${renderView1(
        '/automations',
        IMGS.automations_full,
        'FIGURE 30.1: WORKFLOW AUTOMATION BUILDER WITH MULTI-STEP LOGIC BRANCHES',
        'AUTOMATION BUILDER INTERFACE',
        [
          { val: '24/7', lbl: 'Autonomous Engine', highlight: true },
          { val: '<60s', lbl: 'Initial Response Speed', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Event-Driven Trigger Library', 'Automation Triggers', 'Trigger actions based on Lead Extracted, Email Opened, Link Clicked, Reply Received, Meeting Booked, or Pipeline Stage Changed without custom code.'),
          renderFeatureItem(2, 'Conditional Branching Logic', 'Decision Filters', 'Direct execution paths based on deal size thresholds, geographic location, industry category, or engagement metrics for relevant follow-up.'),
          renderFeatureItem(3, 'Automated Stage Progression', 'Pipeline Velocity', 'Advance opportunities in the Kanban pipeline when specific actions take place (for example, moving a deal to "Negotiation" when a proposal is accessed).')
        ],
        'AUTOMATED SALES WORKFLOWS',
        'Automates routine administrative tasks. Sales reps focus on conversations with interested prospects while the system manages initial nurture steps, follow-up scheduling, and stage updates in the background.'
      )}
    </div>
    ${renderStandardFooter(30, 36)}
  </div>
  `);

  // PAGE 31: MODULE 06 - VIEW 2: AUTOMATION ARCHITECTURE & EVENT ENGINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Automation Event Engine', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Workflow Automation: Architecture and Event Blueprints</span>
          <h2 class="page-title">Event Dispatch Architecture, Webhook Fallbacks and State Engine</h2>
          <p class="page-desc">Technical parameters for event triggers, state management guarantees, and retry-enabled webhook notifications.</p>
        </div>
      </div>

      ${renderView2(
        ['Automation Blueprint', 'Event Trigger Condition', 'Automated Action Executed', 'Operational Impact'],
        [
          ['Immediate Lead Nurture', 'New lead staged with verified email', 'Auto-enroll in 3-step outreach cadence', 'First contact sent shortly after lead discovery'],
          ['High-Intent Notification', 'Prospect opens proposal link 2+ times', 'Advance stage to "Negotiation" and alert rep', 'Alerts rep during active evaluation window'],
          ['Meeting Auto-Progress', 'Prospect selects open calendar slot', 'Advance stage to "Demo Scheduled"', 'Eliminates manual pipeline update steps'],
          ['Inactive Lead Check-in', 'No touchpoints recorded for 30 days', 'Move deal to "Nurture" and send check-in', 'Re-engages dormant pipeline opportunities']
        ],
        [
          renderSpecCard('In-Memory Event Bus Architecture', 'Strovr uses an internal pub/sub event bus that routes action triggers quickly. System events execute promptly without waiting on slow external batch schedules.'),
          renderSpecCard('Exponential Backoff Webhook Delivery', 'External webhook notifications include automated retry schedules (up to 5 attempts) on remote server errors, ensuring critical pipeline events are received reliably.')
        ],
        'SALES CAPACITY MULTIPLIER',
        'Automated workflows allow smaller sales teams to maintain consistent outreach volume and timely follow-ups across hundreds of prospective accounts without requiring additional administrative staff.',
        ['Low-Latency Bus', 'HMAC Webhooks', 'Exponential Backoff', 'Reliable Event Delivery']
      )}
    </div>
    ${renderStandardFooter(31, 36)}
  </div>
  `);

  // PAGE 32: MODULE 07 - VIEW 1: ENTERPRISE INTEGRATIONS HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Platform Integrations', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Ecosystem: Integrations and Connectors</span>
          <h2 class="page-title">Enterprise Integrations Hub and Webhook Fabric</h2>
          <p class="page-desc">Connect Strovr with existing corporate software: CRM platforms, team communication channels, cloud storage, and reporting tools.</p>
        </div>
      </div>

      ${renderView1(
        '/integrations',
        IMGS.integrations_full,
        'FIGURE 32.1: ENTERPRISE INTEGRATIONS HUB: CRM CONNECTORS AND WEBHOOKS',
        'INTEGRATIONS HUB INTERFACE',
        [
          { val: 'REST API', lbl: 'Open Interoperability', highlight: true },
          { val: '100%', lbl: 'Bi-Directional Sync', highlight: false }
        ],
        [
          renderFeatureItem(1, 'External CRM Synchronization', 'Two-Way Sync', 'Synchronize qualified leads and opportunities with Salesforce, HubSpot, or Pipedrive via secure OAuth2 or API connections, keeping central systems aligned.'),
          renderFeatureItem(2, 'Outbound Webhook Streaming', 'Event Delivery', 'Stream JSON event payloads with HMAC-SHA256 signature verification for lead harvests, email dispatches, and closed opportunities.'),
          renderFeatureItem(3, 'Team Messaging Notifications', 'Slack and Teams', 'Receive immediate channel alerts when key opportunities advance, deals are won, or critical system events require attention.')
        ],
        'COMPATIBILITY WITH EXISTING STACKS',
        'Strovr operates as an effective front-of-funnel discovery and engagement engine, feeding verified leads and active opportunities into existing corporate Salesforce or HubSpot deployments smoothly.'
      )}
    </div>
    ${renderStandardFooter(32, 36)}
  </div>
  `);

  // PAGE 33: MODULE 07 - VIEW 2: API GATEWAY & SECRETS VAULT
  pages.push(`
  <div class="page">
    ${renderStandardHeader('REST API Gateway and Webhooks', '', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Ecosystem: API Architecture and Security</span>
          <h2 class="page-title">REST API Gateway, Encrypted Secrets Vault and Webhook Security</h2>
          <p class="page-desc">Technical standards for HMAC-SHA256 payload signing, TLS 1.3 encryption, and enterprise OAuth2 credential management.</p>
        </div>
      </div>

      ${renderView2(
        ['Platform or Service', 'Integration Type', 'Sync Protocol and Direction', 'Security Standard'],
        [
          ['Salesforce / HubSpot CRM', 'Two-Way Sync', 'REST API v2 via OAuth2 (Bidirectional)', 'SOC 2 Type II compliant token exchange'],
          ['Google Workspace / M365', 'Direct Mail Relay and Calendar', 'OAuth2 and SMTP STARTTLS (Encrypted)', 'Direct token-based authentication'],
          ['Slack / Microsoft Teams', 'Webhook Notifications', 'HMAC-signed JSON webhook (Outbound)', 'Filtered alerts by deal value thresholds'],
          ['Custom Webhook Endpoints', 'Configurable Webhooks', 'POST JSON with authorization headers', 'Automated exponential backoff retries']
        ],
        [
          renderSpecCard('Encrypted Local Credential Storage', 'External API tokens, webhook signing keys, and OAuth2 tokens are encrypted using AES-256 before storage, preventing cleartext credential exposure on local storage.'),
          renderSpecCard('HMAC-SHA256 Payload Signing', 'Every outbound webhook notification includes an X-Strovr-Signature header computed using HMAC-SHA256, allowing receiving endpoints to verify message integrity cryptographically.')
        ],
        'INFRASTRUCTURE COMPATIBILITY',
        'Integrates cleanly into existing company infrastructure, feeding verified data directly to internal tools without requiring complex third-party connector subscriptions.',
        ['SOC-2 Ready', 'AES-256 Vault', 'HMAC-SHA256 Signatures', 'TLS 1.3 STARTTLS']
      )}
    </div>
    ${renderStandardFooter(33, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart6 };