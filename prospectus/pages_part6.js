const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart6(IMGS) {
  let pages = [];

  // PAGE 27: CORE ENGINE 6 - APPOINTMENTS HUB (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 05', '26', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Calendar Infrastructure</span>
          <h2 class="page-title">Bidirectional Google Calendar Scheduling Hub</h2>
          <p class="page-desc">Seamless appointment booking synchronized directly with Google Calendar and your CRM deal pipeline.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.appointments_full,
        'FIGURE 27.1: INTEGRATED APPOINTMENTS CALENDAR HUB &amp; SCHEDULER WIDGET',
        'CALENDAR SYNC',
        '270px',
        ['Calendar Component', 'Integration Standard', 'Sync Direction', 'Business Operational Value'],
        [
          ['Google Calendar OAuth2', 'REST API v3 with refresh token storage', 'Bidirectional real-time sync', 'Zero double-booking conflicts across work calendars'],
          ['Public Scheduler Widget', 'Embeddable responsive iframe or modal', 'Client to server booking payload', 'Frictionless meeting conversion directly from email CTAs'],
          ['Automated Buffer Padding', 'Configurable pre/post meeting buffers', 'Local booking logic enforcement', 'Gives reps 15 minutes between calls to record CRM notes'],
          ['Automated Deal Advancement', 'Webhook trigger to leadStore pipeline', 'Instantaneous CRM stage progression', 'Zero manual data entry after completing demo calls']
        ],
        [
          renderZoomCard(1, 'OAuth2 Calendar Integration', 'Two-Way Sync', 'Connect Google Calendar in one click with secure OAuth2 tokens. Strovr reads your real-time busy blocks to prevent double-booking while pushing booked demos back to Google instantly.', 'blue'),
          renderZoomCard(2, 'Shareable Booking Links', 'Timezone Aware', 'Generate clean booking links (e.g. strovr.space/book/ashley) that detect the prospect\'s local timezone, display open slots, and collect qualifying intake responses.', 'emerald'),
          renderZoomCard(3, 'Automated Meeting Reminders', 'No-Show Defense', 'Automated email reminders sent 24 hours and 1 hour before scheduled consultations, slashing meeting no-show rates by over 65%.', 'purple'),
          renderZoomCard(4, 'Native CRM Deal Association', 'Pipeline Progression', 'When a prospect books, their CRM deal card automatically advances to "Demo Scheduled" and the meeting event attaches to their Flowlu activity timeline.', 'amber')
        ],
        'FRICTIONLESS MEETING CONVERSION',
        'Removes the back-and-forth email hassle of scheduling enterprise demos. Prospects pick a confirmed open slot directly from your emails, instantly booking the meeting and advancing the deal in your pipeline.'
      )}
    </div>
    ${renderStandardFooter(27)}
  </div>
  `);

  // PAGE 28: CORE ENGINE 7 - AUTONOMOUS AUTOMATIONS (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 06', '27', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Workflow Automation</span>
          <h2 class="page-title">Autonomous Workflow Orchestration Engine</h2>
          <p class="page-desc">Visual event-driven automation builder connecting lead discovery, email cadences, and pipeline actions.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/automations',
        IMGS.automations_full,
        'FIGURE 28.1: VISUAL AUTOMATION WORKFLOW BUILDER WITH MULTI-STEP LOGIC BRANCHES',
        'WORKFLOW ENGINE',
        '270px',
        ['Automation Blueprint', 'Event Trigger Condition', 'Automated Action Executed', 'Strategic Business Impact'],
        [
          ['Instant Lead Nurture', 'New lead harvested with verified email', 'Auto-enroll in 3-step Outreach sequence', 'First contact within 60 seconds of discovery'],
          ['Hot Prospect Escalation', 'Prospect clicks proposal link &gt; 2 times', 'Move deal to "Negotiation" + Slack alert', 'Alerts rep at peak prospect consideration'],
          ['Meeting Auto-Progress', 'Prospect selects slot in Scheduler', 'Advance stage to "Demo Scheduled"', 'Zero manual admin overhead for sales reps'],
          ['Stale Lead Re-Engagement', 'No activity detected for 30 days', 'Move deal to "Nurture" + send check-in email', 'Revives dormant pipeline opportunities']
        ],
        [
          renderZoomCard(1, 'Event-Driven Trigger Library', 'Automation Triggers', 'Trigger workflows on Lead Harvested, Email Opened, Link Clicked, Reply Received, Meeting Booked, or Deal Stage Changed without writing code.', 'blue'),
          renderZoomCard(2, 'Multi-Branch Conditional Logic', 'Decision Filters', 'Filter execution paths based on deal value thresholds, geographic territory, industry category, or contact engagement score for personalized journeys.', 'emerald'),
          renderZoomCard(3, 'Automated Stage Progression', 'Pipeline Velocity', 'Automatically advance deals in the Kanban pipeline when high-intent actions occur (e.g. advance to "Negotiation" when proposal is opened).', 'purple'),
          renderZoomCard(4, 'Outbound Webhook Dispatch', 'Enterprise Ecosystem', 'Stream real-time JSON payloads to external endpoints, Slack channels, or Zapier webhooks the moment critical revenue events take place.', 'amber')
        ],
        'AUTONOMOUS REVENUE OPERATIONS',
        'Turns manual sales tasks into automated background workflows. Reps focus entirely on closing high-value conversations while Strovr autonomously nurtures new leads, re-engages stale contacts, and updates stages.'
      )}
    </div>
    ${renderStandardFooter(28)}
  </div>
  `);

  // PAGE 29: CORE ENGINE 8 - INTEGRATIONS HUB (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 07', '28', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Enterprise Ecosystem</span>
          <h2 class="page-title">Enterprise Integrations Hub &amp; Webhook Fabric</h2>
          <p class="page-desc">Connect Strovr with your corporate tech stack: external CRMs, messaging platforms, cloud storage, and BI tools.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/integrations',
        IMGS.integrations_full,
        'FIGURE 29.1: ENTERPRISE INTEGRATIONS HUB — CRM CONNECTORS, WEBHOOKS &amp; CLOUD STORAGE',
        'INTEGRATIONS HUB',
        '270px',
        ['Platform / Service', 'Integration Type', 'Sync Protocol & Direction', 'Enterprise Security Standard'],
        [
          ['Salesforce / HubSpot CRM', 'Native 2-Way Sync', 'REST API v2 via OAuth2 (Bidirectional)', 'SOC 2 Type II compliant token exchange'],
          ['Google Workspace / M365', 'Direct Mail Relay & Calendar', 'OAuth2 + SMTP STARTTLS (Encrypted)', 'Zero third-party password exposure'],
          ['Slack / Microsoft Teams', 'Webhook Notifications', 'HMAC-signed JSON webhook (Outbound)', 'Filtered channels by deal value threshold'],
          ['Custom Enterprise Endpoints', 'Configurable Webhooks', 'POST JSON with custom authorization headers', 'Automatic exponential backoff on 5xx errors']
        ],
        [
          renderZoomCard(1, 'Native External CRM Sync', 'Two-Way Bridge', 'Sync leads and opportunities directly with Salesforce, HubSpot, or Pipedrive via secure OAuth2 or API keys, ensuring executive reporting stays up to date.', 'blue'),
          renderZoomCard(2, 'Real-Time Outbound Webhooks', 'Event Streaming', 'POST event payloads with HMAC-SHA256 signature verification for every lead harvest, email dispatch, and deal win for enterprise auditability.', 'emerald'),
          renderZoomCard(3, 'Team Messaging Alerts', 'Slack &amp; MS Teams', 'Instant channel notifications when high-priority deals enter negotiation, large contracts close, or critical system events occur.', 'amber'),
          renderZoomCard(4, 'Cloud Storage Archival', 'Drive &amp; S3', 'Automatically archive proposal PDFs, signed contracts, and verified lead exports directly to corporate Google Drive or AWS S3 buckets.', 'purple')
        ],
        'SEAMLESS STACK HARMONY',
        'Strovr acts as the autonomous front-of-funnel engine that feeds verified leads and deals into your existing enterprise Salesforce or HubSpot deployment with zero disruption to corporate reporting infrastructure.'
      )}
    </div>
    ${renderStandardFooter(29)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart6 };
