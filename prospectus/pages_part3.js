const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart3(IMGS) {
  let pages = [];

  // PAGE 10: EXECUTIVE DASHBOARD (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 02', '09', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Executive Cockpit</span>
          <h2 class="page-title">Executive Command Dashboard &amp; Velocity Radar</h2>
          <p class="page-desc">The centralized morning command cockpit for sales development representatives and revenue leaders.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/dashboard',
        IMGS.dashboard_full,
        'FIGURE 10.1: EXECUTIVE COMMAND DASHBOARD COCKPIT (DESKTOP BENTO VIEW)',
        'LIVE REVENUE RADAR',
        '270px',
        ['Telemetry Metric', 'Calculation Algorithm', 'Refresh Interval', 'Strategic Revenue Impact'],
        [
          ['Verified Leads In Pool', 'Count of unique deduplicated records in Audience', 'Instantaneous on harvest', 'Total addressable pipeline volume'],
          ['Active Cadence Sequences', 'Prospects currently enrolled in active email drips', 'Real-time WebSocket sync', 'Immediate top-of-funnel outbound momentum'],
          ['Deals Won & Pipeline Value', 'Sum of (Deal Value × Stage Win Probability %)', 'Instantaneous on stage move', 'Predictable weighted quarterly revenue'],
          ['Available Token Balance', 'Purchased Bonus Tokens − Consumed Harvests', 'Atomic transaction lock', 'Zero budget overruns or hidden SaaS bills']
        ],
        [
          renderZoomCard(1, '4 Key Performance Pillars', 'Real-Time KPIs', 'Instant visual telemetry tracking total verified contacts harvested, weighted pipeline opportunity value ($/₹), sales velocity rate, and live token pool quota.', ''),
          renderZoomCard(2, '6 Prebuilt Layout Blueprints', 'Custom Cockpits', 'Switch between Executive Command, Time &amp; Schedule Focus, Sales Velocity, Compact Bento Grid, Outbound SDR Cockpit, or Minimalist Focus with one click.', 'blue'),
          renderZoomCard(3, 'Real-Time Quota Audit', 'Token Metering', 'Monitors daily lead harvesting consumption, email dispatch limits, and remaining credits with automated low-balance warning notifications.', 'emerald'),
          renderZoomCard(4, 'System Health Indicators', 'Infrastructure Telemetry', 'Live status indicators for SMTP gateway connectivity, Google Calendar sync heartbeat, and active outbox queue count ensure seamless operations.', 'purple')
        ],
        'REVENUE COMMAND RADAR',
        'Provides revenue executives and sales development managers with instantaneous morning visibility into quota consumption, in-flight follow-up cadences, and weighted pipeline value without generating complex custom BI reports.'
      )}
    </div>
    ${renderStandardFooter(10)}
  </div>
  `);

  // PAGE 11: DASHBOARD WIDGETS & TIMERS (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 02 Deep-Dive', '10', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Focus Widgets</span>
          <h2 class="page-title">Multi-Timezone World Clocks &amp; Outreach Sprints</h2>
          <p class="page-desc">Time-zone intelligence and high-focus Pomodoro sprint blocks engineered for maximum outbound velocity.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/dashboard',
        IMGS.dashboard_metrics,
        'FIGURE 11.1: WORLD CLOCK SYNCHRONIZER &amp; HIGH-FOCUS SPRINT CONTROLLER',
        'SDR PRODUCTIVITY',
        '270px',
        ['Cockpit Productivity Tool', 'Operational Purpose', 'Configuration Options', 'Measurable Productivity Uplift'],
        [
          ['Regional Dialing Radar', 'Prevents illegal out-of-hours cold calls', 'Custom start/end hours per region', '100% compliance with local telemarketing laws'],
          ['Focus Sprint Timer', 'Enforces batch prospecting discipline', '15m, 25m, 45m sprint presets', '+42% higher outreach volume per SDR session'],
          ['Agenda Quick-Look', 'Surfaces daily closing milestones', 'Filtered by assigned deal owner', 'Zero missed prospect callback commitments'],
          ['Drip Queue Controller', 'Monitors in-flight automated dispatches', 'Emergency pause & flush buttons', 'Total command over live outbound campaigns']
        ],
        [
          renderZoomCard(1, 'World Clocks & Dialing Windows', 'Global SDR Hub', 'Displays live time in key commercial centers (US Eastern, UK London, India IST, Singapore SGT). Automatically highlights green when territory is within calling hours.', 'blue'),
          renderZoomCard(2, 'High-Focus Sprint Timer', 'Pomodoro Method', 'Configurable 25-minute and 50-minute prospecting sprints with visual countdown dials and audio cues, helping SDRs eliminate multi-tasking during cold calling blocks.', 'amber'),
          renderZoomCard(3, 'Quick Follow-Up Calendar', 'Daily Agenda', 'Surface today\'s high-priority callbacks, demo meetings, and contract closing milestones directly within the dashboard without switching to a calendar tab.', 'emerald'),
          renderZoomCard(4, 'Live Drip Action Queue', 'Queue Telemetry', 'Monitors pending scheduled emails waiting for their randomized jitter interval, allowing operators to pause or instantly accelerate outbound sends.', 'purple')
        ],
        'SDR TIME OPTIMIZATION',
        'By aligning cold email and dialing windows with active target business hours across international territories, SDRs achieve 2.4x higher live connect rates and completely avoid embarrassing middle-of-the-night dispatches.'
      )}
    </div>
    ${renderStandardFooter(11)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart3 };
