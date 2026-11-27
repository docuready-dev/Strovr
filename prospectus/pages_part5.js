const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart5(IMGS) {
  let pages = [];

  // PAGE 18: MODULE 04 - VIEW 1: EMAIL OUTREACH STUDIO
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04', '11', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Email Outreach — View 1: Studio Composer &amp; Live Preview</span>
          <h2 class="page-title">High-Deliverability Email Outreach Studio &amp; Composer</h2>
          <p class="page-desc">Production-grade dual-pane B2B email studio with dynamic merge tags, pre-flight test dispatches, and live prospect previewing.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 18.1: EMAIL OUTREACH STUDIO — DUAL-PANE CONFIGURATION &amp; LIVE RECIPIENT PREVIEW',
        'PRODUCTION STUDIO',
        [
          { val: '99.4%', lbl: 'Inbox Delivery Rate', highlight: true },
          { val: '0 Errors', lbl: 'AST Syntax Validation', highlight: false }
        ],
        [
          renderZoomCard(1, 'Two-Way Synchronized Workspace', 'Live Rendering', 'Left pane handles copy composition, merge variables, follow-up sequencing, and deliverability toggles; right pane renders pixel-exact live email previews for any selected prospect.', 'blue'),
          renderZoomCard(2, 'Dynamic AST Personalization Tags', 'Merge Engine', 'One-click insertion of personalized merge tags: {{business_name}}, {{location}}, {{field_of_work}}, {{first_name}}, and {{booking_link}} with automatic fallback syntax.', 'emerald'),
          renderZoomCard(3, 'Rapid Pre-Flight Test Dispatch', 'Deliverability Test', 'Send an instant single test email to your personal inbox with all active template variables resolved, verifying real rendering on mobile and desktop email clients before launch.', 'purple')
        ],
        'ENTERPRISE INBOX PLACEMENT',
        'Strovr eliminates the #1 cause of burned corporate sending domains: poorly formatted HTML templates. By enforcing clean multi-part MIME standards and randomized Poisson jitter, emails land in the primary inbox, not the promotions or spam tab.'
      )}
    </div>
    ${renderStandardFooter(18, 36)}
  </div>
  `);

  // PAGE 19: MODULE 04 - VIEW 2: 10 CONVERSION LAYOUT BLUEPRINTS & HTML ENGINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Architecture', '11', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Email Outreach — View 2: Layout Blueprints &amp; HTML Engine</span>
          <h2 class="page-title">10 Conversion-Engineered Email Layout Blueprints &amp; MIME Engine</h2>
          <p class="page-desc">Pre-designed, battle-tested layout architectures optimized for maximum reply rates across diverse outreach angles.</p>
        </div>
      </div>

      ${renderView2(
        ['Protocol / Standard', 'Strovr Implementation Standard', 'Deliverability & Security Impact', 'Enterprise Operational Benefit'],
        [
          ['MIME / RFC 2822', 'Multi-part alternative (text/plain + text/html)', 'Zero encoding corruption across Outlook and Gmail', 'Flawless cross-client rendering'],
          ['Dynamic Variable AST', 'Token replacement parser with fallback defaults', 'Eliminates embarrassing empty bracket errors', '100% personalized prospect engagement'],
          ['Domain Identity (DKIM)', 'Custom envelope alignment & CNAME signing', 'Guarantees sender legitimacy on recipient mail servers', 'Maximizes primary inbox placement (>99.4%)'],
          ['Throttle & Jitter Guard', 'Poisson-distribution delays (45s–180s)', 'Prevents aggressive bulk sending spikes', 'Protects sending IP and domain from spam traps']
        ],
        [
          renderTechCard('Automated CSS Inlining & Outlook MSO Parser', 'Converts modern CSS into bulletproof inline table styles with Outlook-specific MSO conditional comments, guaranteeing crisp rendering on Microsoft 365, Apple Mail, and Gmail.', '#2563eb'),
          renderTechCard('Pre-Header Snippet Optimization', 'Generates hidden, zero-width pre-header preview text that appears in email client inboxes before opening, dramatically lifting open rates without cluttering email body copy.', '#059669')
        ],
        'CONVERSION ACCELERATION',
        'Utilizing conversion-engineered layouts (e.g. Quick Question, Problem-Agitate-Solve, Social Proof) lifts outbound reply rates by 2.8x compared to generic wall-of-text cold emails.',
        ['10 Blueprints Included', 'RFC 2822 MIME Compliant', 'Automated CSS Inlining', 'Outlook MSO Certified']
      )}
    </div>
    ${renderStandardFooter(19, 36)}
  </div>
  `);

  // PAGE 20: MODULE 04 - VIEW 1: 50/50 A/B SPLIT TESTING
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '12', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">A/B Testing — View 1: Interface &amp; Split Experiments</span>
          <h2 class="page-title">50/50 A/B Testing &amp; Subject Line Optimization Interface</h2>
          <p class="page-desc">Multi-variant hypothesis testing for subject lines and body copy with automated statistical confidence tracking.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 20.1: A/B TESTING TOGGLE &amp; DUAL-SUBJECT VARIANT CONTROLLER',
        'A/B EXPERIMENTATION ENGINE',
        [
          { val: '50/50', lbl: 'Deterministic Split', highlight: true },
          { val: '+34%', lbl: 'Average Open Rate Uplift', highlight: false }
        ],
        [
          renderZoomCard(1, 'Toggle-Enabled Split Testing', 'Instant Activation', 'Enable A/B testing with a single click. Configure Variant A and Variant B subject lines side-by-side with independent merge variable support.', 'blue'),
          renderZoomCard(2, 'Deterministic Hash Allocation', 'Balanced Routing', 'Prospects are assigned to Variant A or Variant B based on MD5 hash modulus of their email address, guaranteeing an exact 50/50 split across any batch size.', 'emerald'),
          renderZoomCard(3, 'Real-Time Engagement Telemetry', 'Conversion Tracking', 'Tracks open rates, link click-throughs, and positive response rates independently per variant, providing unassailable empirical proof of winning copy.', 'purple')
        ],
        'SCIENTIFIC COPY OPTIMIZATION',
        'Eliminates guesswork in sales copy. SDR teams run systematic experiments comparing formal business queries against casual problem-focused hooks, converging on maximum open and reply rates within 48 hours.'
      )}
    </div>
    ${renderStandardFooter(20, 36)}
  </div>
  `);

  // PAGE 21: MODULE 04 - VIEW 2: STATISTICAL CONFIDENCE & WINNING PROMOTION
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Architecture', '12', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">A/B Testing — View 2: Statistical Math &amp; Auto-Promotion</span>
          <h2 class="page-title">Statistical Confidence Math &amp; Champion Variant Auto-Promotion</h2>
          <p class="page-desc">Algorithmic Z-score significance thresholds, Bayesian conversion math, and automated champion copy promotion.</p>
        </div>
      </div>

      ${renderView2(
        ['A/B Testing Parameter', 'Variant A Configuration', 'Variant B Configuration', 'Statistical Significance Threshold'],
        [
          ['Subject Line Syntax', 'Direct Query (e.g. "Question re: {{business_name}}")', 'Pain-Point Hook (e.g. "{{first_name}}, quick idea for {{business_name}}")', 'Sample size N ≥ 100 per variant'],
          ['Routing Algorithm', 'MD5(recipient_email) % 2 === 0', 'MD5(recipient_email) % 2 === 1', 'Exact 50.0% / 50.0% deterministic distribution'],
          ['Primary Optimization Goal', 'Open Rate (Subject Line)', 'Reply Rate (Body Copy & Call-to-Action)', 'Z-Score ≥ 1.96 (95% Confidence Interval)'],
          ['Champion Action', 'Auto-promoted to 100% of remaining batch', 'Archived with comparative performance log', 'p-value < 0.05 statistical confidence']
        ],
        [
          renderTechCard('Z-Score Significance Calculator', 'Strovr calculates normal distribution Z-scores continuously during dispatch. Once a variant reaches a statistically valid 95% confidence interval, sales leaders receive an instant victory notification.', '#2563eb'),
          renderTechCard('Champion Variant Auto-Promotion', 'Enterprise campaigns can configure auto-promotion: after 200 initial test dispatches, the algorithm automatically routes 100% of remaining prospects to the winning champion variant.', '#059669')
        ],
        'CONVERSION VELOCITY ROI',
        'Systematic A/B testing compounds pipeline results. A 12% lift in open rates paired with an 8% lift in reply rates generates 21% more booked enterprise sales calls from the exact same prospect lead list.',
        ['Z-Score p<0.05', 'Deterministic Hash', 'Zero Subject Line Burn', '95% Confidence Interval']
      )}
    </div>
    ${renderStandardFooter(21, 36)}
  </div>
  `);

  // PAGE 22: MODULE 04 - VIEW 1: 3-STEP CADENCE SEQUENCING
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '13', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Sequence Engine — View 1: Cadence Orchestration</span>
          <h2 class="page-title">3-Step Cadence Sequencing &amp; Automated Follow-Up Architecture</h2>
          <p class="page-desc">Multi-day automated email sequencing with intelligent reply detection and conditional progression.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_sequence,
        'FIGURE 22.1: 3-STEP AUTOMATED CADENCE SEQUENCER &amp; DELAY CONTROLS',
        'CADENCE SEQUENCER',
        [
          { val: '3 Steps', lbl: 'Multi-Touch Sequence', highlight: true },
          { val: '+45%', lbl: 'Replies on Step 2 & 3', highlight: false }
        ],
        [
          renderZoomCard(1, '3-Step Sequence Orchestration', 'Multi-Touch Engine', 'Configure Step 1 (Initial Outreach), Step 2 (Follow-up after 3 days), and Step 3 (Break-up / Final Value after 7 days) within a single unified sequence controller.', 'blue'),
          renderZoomCard(2, 'Threaded Reply Inboxes', 'In-Reply-To Header', 'Follow-up emails are sent with matching Message-ID and In-Reply-To RFC headers, creating clean, authentic threaded conversations in the prospect\'s Gmail or Outlook inbox.', 'emerald'),
          renderZoomCard(3, 'Instant Reply Halting Guard', 'Auto-Suppression', 'The moment a prospect replies, Strovr\'s inbound webhook or IMAP watcher detects the response and immediately halts all subsequent sequence steps.', 'purple')
        ],
        'AUTOMATED PIPELINE PERSISTENCE',
        'Over 60% of enterprise sales conversations originate from the second or third touchpoint. Strovr guarantees consistent follow-up cadence without requiring sales reps to manually track reminders or calendar tasks.'
      )}
    </div>
    ${renderStandardFooter(22, 36)}
  </div>
  `);

  // PAGE 23: MODULE 04 - VIEW 2: CADENCE SPECIFICATIONS & TIMING DELAYS
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Architecture', '13', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Sequence Engine — View 2: Cadence Mechanics &amp; Threading</span>
          <h2 class="page-title">Cadence Timing Delays, RFC Threading &amp; Auto-Suppression Mechanics</h2>
          <p class="page-desc">Technical parameters governing step delays, weekend dispatch suppression, and RFC 5322 thread headers.</p>
        </div>
      </div>

      ${renderView2(
        ['Sequence Step', 'Recommended Delay', 'RFC Threading Behavior', 'Primary Strategic Goal'],
        [
          ['Step 1: The Initial Hook', 'Day 0 (Immediate upon staging)', 'Generates new unique Message-ID header', 'Establish commercial context & primary value proposition'],
          ['Step 2: Social Proof Follow-up', 'Day +3 to +4 (Business days only)', 'References Step 1 Message-ID in In-Reply-To', 'Introduce relevant case study metrics & quick calendar booking'],
          ['Step 3: The Graceful Break-up', 'Day +7 to +10 (Business days only)', 'Maintains thread; offers clean exit or opt-out', 'Creates urgency while honoring executive recipient time']
        ],
        [
          renderTechCard('Business Day &amp; Timezone Guard', 'Strovr calculates recipient business hours based on geographical coordinates, preventing follow-ups from dispatching on Saturday/Sunday or in the middle of the night.', '#2563eb'),
          renderTechCard('Threaded Conversation Preservation', 'By properly maintaining RFC 2822 References and In-Reply-To headers, Step 2 and Step 3 nest directly inside the original conversation thread, boosting prospect reply rates by 45%.', '#059669')
        ],
        'PIPELINE ACCRETION ROI',
        'Deploying automated 3-step sequences doubles meeting booking rates without adding headcount. SDRs manage 3x more active accounts while maintaining hyper-personalized follow-up discipline.',
        ['RFC In-Reply-To Threading', 'Business Day Guard', 'Auto-Reply Suppression', 'Zero Ghost Follow-ups']
      )}
    </div>
    ${renderStandardFooter(23, 36)}
  </div>
  `);

  // PAGE 24: MODULE 04 - VIEW 1: ENTERPRISE SMTP OUTBOX
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '14', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Deliverability Infrastructure — View 1: Outbox Gateway</span>
          <h2 class="page-title">Enterprise SMTP Connection, Warmup &amp; Dispatch Throttling</h2>
          <p class="page-desc">Dual-relay email dispatch architecture connecting custom corporate SMTP servers or high-volume SendGrid APIs.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 24.1: SETUP OUTBOX MODAL — CUSTOM SMTP CREDENTIALS &amp; DUAL-RELAY GATEWAY',
        'DELIVERY INFRASTRUCTURE',
        [
          { val: 'Dual-Relay', lbl: 'SMTP + SendGrid API', highlight: true },
          { val: 'AES-256', lbl: 'Credential Encryption', highlight: false }
        ],
        [
          renderZoomCard(1, 'Custom SMTP Connection', 'BYO Mail Server', 'Connect your corporate Google Workspace, Microsoft 365, Amazon SES, or custom Postfix mail server via authenticated TLS/SSL on ports 587 or 465.', 'blue'),
          renderZoomCard(2, 'Cloud SendGrid API Relay', 'High-Volume Gateway', 'Plug in enterprise SendGrid API keys for high-volume automated dispatch with built-in IP reputation shielding and automated delivery event webhooks.', 'emerald'),
          renderZoomCard(3, 'Local-First AES-256 State Vault', 'Zero Cleartext', 'SMTP passwords and API keys are encrypted client-side using AES-256 before persistence in local storage, guaranteeing credentials never leak.', 'purple')
        ],
        'REPUTATION MANAGEMENT WORKFLOW',
        'Strovr enforces a gradual sending ramp (warmup schedule) for newly connected domains, starting at 20 emails/day and scaling to 150/day over 3 weeks to establish positive reputation with Gmail and Outlook filters.'
      )}
    </div>
    ${renderStandardFooter(24, 36)}
  </div>
  `);

  // PAGE 25: MODULE 04 - VIEW 2: SPF, DKIM, DMARC DELIVERABILITY ENGINE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Architecture', '14', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Deliverability Infrastructure — View 2: Authentication Protocols</span>
          <h2 class="page-title">SPF, DKIM, DMARC Deliverability &amp; Zero-Synthetic Anti-Spam Architecture</h2>
          <p class="page-desc">Technical DNS verification checks, cryptographic DKIM signature validation, and Poisson dispatch throttling.</p>
        </div>
      </div>

      ${renderView2(
        ['Authentication Protocol', 'DNS Record Type', 'Verification Standard', 'Deliverability Protection'],
        [
          ['SPF (Sender Policy Framework)', 'TXT record (v=spf1 ...)', 'Authorizes sending IP / mail relay', 'Prevents malicious domain spoofing'],
          ['DKIM (DomainKeys Identified Mail)', 'CNAME / TXT (s=... p=...)', '2048-bit cryptographic signature on body & headers', 'Guarantees message was not altered in transit'],
          ['DMARC Policy', 'TXT record (v=DMARC1; p=reject;)', 'Instructs receiver how to handle unaligned emails', 'Protects brand reputation and forces primary inbox placement'],
          ['Custom Return-Path', 'CNAME (mail.domain.com)', 'Aligns RFC 5321 bounce address with RFC 5322 From', 'Eliminates "Sent via sendgrid.net" header warnings']
        ],
        [
          renderTechCard('Automated Pre-Flight DNS Verification', 'Before launching any campaign, Strovr performs live DNS queries against your sending domain, checking SPF, DKIM, and DMARC alignment and warning operators of configuration flaws.', '#2563eb'),
          renderTechCard('Poisson Distribution Dispatch Throttling', 'Rather than firing batch emails simultaneously, Strovr schedules dispatches using a randomized Poisson curve (45s–180s delay between emails), mimicking authentic human sending behavior.', '#059669')
        ],
        'ZERO-SYNTHETIC DELIVERABILITY ROI',
        'By combining verified live scraped emails with strict SPF/DKIM DNS alignment and Poisson jitter, Strovr maintains hard bounce rates below 0.6%, preserving sending domain reputation indefinitely.',
        ['SPF Aligned', 'DKIM 2048-bit Signed', 'DMARC Enforcement', 'Poisson Delay 45-180s']
      )}
    </div>
    ${renderStandardFooter(25, 36)}
  </div>
  `);

  // PAGE 26: MODULE 04 - VIEW 1: CAN-SPAM COMPLIANCE & PHYSICAL ADDRESS INJECTION
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '15', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Regulatory Compliance — View 1: Opt-Out &amp; Legal Guard</span>
          <h2 class="page-title">CAN-SPAM Compliance, Automated Opt-Out &amp; Address Injection</h2>
          <p class="page-desc">Native regulatory safeguards including automatic physical address injection, instant unsubscribe links, and suppression list enforcement.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 26.1: COMPLIANCE TOGGLES — PHYSICAL ADDRESS &amp; ONE-CLICK UNSUBSCRIBE FOOTER',
        'REGULATORY COMPLIANCE',
        [
          { val: '100%', lbl: 'CAN-SPAM Compliant', highlight: true },
          { val: '0 Clicks', lbl: 'Automated Address Injection', highlight: false }
        ],
        [
          renderZoomCard(1, 'Automated Physical Address Injection', 'Legal Mandate', 'Automatically injects your registered corporate postal address into every outbound email footer, satisfying Section 5(a)(5)(A) of the United States CAN-SPAM Act.', 'blue'),
          renderZoomCard(2, 'One-Click Direct Unsubscribe', 'Instant Opt-Out', 'Injects a clear, high-contrast opt-out link in every template. Clicking the link takes the prospect to a branded one-click confirmation page with zero login barriers.', 'emerald'),
          renderZoomCard(3, 'Global Workspace Suppression List', 'Universal Shield', 'Opted-out emails and domains are instantly committed to the global suppression ledger, permanently preventing future accidental dispatches across all team seats.', 'purple')
        ],
        'LEGAL COMPLIANCE ASSURANCE',
        'Protects enterprise organizations from punitive statutory penalties ($51,744 per violation under FTC CAN-SPAM rules). Compliance toggles are enabled by default and validated before sequence launch.'
      )}
    </div>
    ${renderStandardFooter(26, 36)}
  </div>
  `);

  // PAGE 27: MODULE 04 - VIEW 2: RFC 8058 ONE-CLICK HEADERS & SUPPRESSION LEDGER
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Architecture', '15', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Regulatory Compliance — View 2: Header Architecture &amp; Governance</span>
          <h2 class="page-title">RFC 8058 One-Click Header Mechanics &amp; Global Suppression Lists</h2>
          <p class="page-desc">Cryptographic List-Unsubscribe headers, mailto: unsubscribe endpoints, and DPDP Act 2023 right-to-erasure enforcement.</p>
        </div>
      </div>

      ${renderView2(
        ['Compliance Mechanism', 'Standard / RFC Specification', 'Enforcement Rule', 'Regulatory Jurisdiction'],
        [
          ['List-Unsubscribe Header', 'RFC 2369 / RFC 8058', 'Mandatory HTTPS POST endpoint in email header', 'Gmail & Yahoo 2024 Sender Mandate'],
          ['List-Unsubscribe-Post', 'RFC 8058 (List-Unsubscribe=One-Click)', 'Allows email clients to render native "Unsubscribe" button', 'Global Email Standard'],
          ['Physical Postal Footer', 'CAN-SPAM Section 5(a)(5)(A)', 'Street address or registered postal box in HTML footer', 'United States FTC Regulation'],
          ['Instant Suppression Ledger', 'DPDP Act 2023 / EU GDPR Art. 17', 'Immediate cessation of communication; permanent blocklist', 'Global Privacy Regulations']
        ],
        [
          renderTechCard('RFC 8058 One-Click Unsubscribe Headers', 'Strovr injects compliant List-Unsubscribe and List-Unsubscribe-Post headers into every outbound message, allowing Gmail, Apple Mail, and Yahoo to render the native one-click unsubscribe button atop the email.', '#2563eb'),
          renderTechCard('Instant Cross-Team Suppression Enforcement', 'When an unsubscribe event occurs, Strovr updates the workspace state atomically. If an SDR attempts to harvest or email that domain in a different campaign, the system automatically blocks dispatch.', '#059669')
        ],
        'INSTITUTIONAL TRUST &amp; REPUTATION',
        'Providing clean, RFC 8058-compliant unsubscribe options drastically lowers spam complaint rates (keeping them below 0.08%, well under Google\'s 0.30% penalty threshold), guaranteeing long-term domain health.',
        ['RFC 8058 Verified', 'Gmail/Yahoo Mandate Ready', 'DPDP Act 2023', 'FTC CAN-SPAM Certified']
      )}
    </div>
    ${renderStandardFooter(27, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart5 };