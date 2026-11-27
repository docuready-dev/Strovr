const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart5(IMGS) {
  let pages = [];

  // PAGE 18: MODULE 04 - VIEW 1: EMAIL OUTREACH STUDIO
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04', '11', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Email Outreach: Studio Composer and Live Preview</span>
          <h2 class="page-title">High-Deliverability Email Outreach Studio and Composer</h2>
          <p class="page-desc">Production-ready dual-pane B2B email composer with dynamic variable replacement, pre-flight test dispatches, and real-time prospect previewing.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 18.1: EMAIL OUTREACH STUDIO: DUAL-PANE COMPOSITION AND LIVE RECIPIENT PREVIEW',
        'OUTREACH STUDIO INTERFACE',
        [
          { val: '99.4%', lbl: 'Inbox Delivery Rate', highlight: true },
          { val: '0 Errors', lbl: 'AST Syntax Validation', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Synchronized Composition Workspace', 'Live Rendering', 'Left pane manages template composition, merge variables, follow-up steps, and deliverability options; right pane displays an exact preview of the email as received by the prospect.'),
          renderFeatureItem(2, 'Dynamic Personalization Tags', 'Merge Engine', 'Insert dynamic merge tags including {{business_name}}, {{location}}, {{field_of_work}}, {{first_name}}, and {{booking_link}} with automated fallback syntax to prevent empty fields.'),
          renderFeatureItem(3, 'Single-Click Pre-Flight Test Dispatch', 'Deliverability Test', 'Send an instant test message to your personal inbox with all active template variables populated, confirming mobile and desktop formatting before launching sequences.')
        ],
        'ENTERPRISE INBOX PLACEMENT',
        'Strovr reduces the primary cause of domain reputation degradation: improperly formatted email bodies. By enforcing clean multi-part MIME standards and realistic dispatch pacing, messages reliably reach primary corporate inboxes.'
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
          <span class="section-tag">Email Outreach: Layout Blueprints and HTML Engine</span>
          <h2 class="page-title">10 Conversion-Engineered Email Layout Blueprints and MIME Engine</h2>
          <p class="page-desc">Standardized, responsive layout architectures optimized for readability and reply rates across various communication scenarios.</p>
        </div>
      </div>

      ${renderView2(
        ['Protocol or Standard', 'Strovr Implementation Standard', 'Deliverability Impact', 'Operational Value'],
        [
          ['MIME / RFC 2822', 'Multi-part alternative (text/plain + text/html)', 'Prevents encoding corruption in Outlook and Gmail', 'Consistent cross-client rendering'],
          ['Dynamic Variable AST', 'Token replacement parser with fallback defaults', 'Eliminates blank or broken template brackets', 'Accurate personalized prospect outreach'],
          ['Domain Identity (DKIM)', 'Custom envelope alignment and CNAME signing', 'Confirms sender authenticity on recipient mail servers', 'Maximizes primary inbox placement (>99.4%)'],
          ['Pacing and Jitter Guard', 'Poisson-distribution delays (45s to 180s)', 'Avoids unnatural sending spikes', 'Protects sending IP and domain from spam filters']
        ],
        [
          renderSpecCard('Automated CSS Inlining and Outlook Parsing', 'Converts CSS into robust inline table styles with Outlook-specific MSO conditional comments, ensuring clean presentation across Microsoft 365, Apple Mail, and Gmail.'),
          renderSpecCard('Pre-Header Text Optimization', 'Generates clean pre-header preview text that appears alongside the subject line in email inboxes, improving initial open rates without cluttering the main email body.')
        ],
        'REPLY RATE IMPROVEMENT',
        'Structured layouts (such as Quick Question, Value-Add Summary, or Problem Overview) improve response rates significantly compared to dense, unformatted blocks of text.',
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
          <span class="section-tag">A/B Testing: Interface and Split Experiments</span>
          <h2 class="page-title">50/50 A/B Testing and Subject Line Optimization Interface</h2>
          <p class="page-desc">Multi-variant testing for subject lines and body copy with clear performance tracking across outreach batches.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 20.1: A/B TESTING CONTROLS AND DUAL-SUBJECT LINE CONFIGURATION',
        'A/B EXPERIMENTATION ENGINE',
        [
          { val: '50/50', lbl: 'Deterministic Split', highlight: true },
          { val: '+34%', lbl: 'Average Open Rate Uplift', highlight: false }
        ],
        [
          renderFeatureItem(1, 'One-Click Split Testing', 'Instant Activation', 'Activate A/B testing with a single toggle. Configure Variant A and Variant B subject lines side-by-side with full merge variable support in both options.'),
          renderFeatureItem(2, 'Deterministic Hash Allocation', 'Balanced Routing', 'Prospects are routed to Variant A or Variant B using an MD5 hash of their email address, ensuring an exact 50/50 split across any list size.'),
          renderFeatureItem(3, 'Real-Time Engagement Metrics', 'Conversion Tracking', 'Tracks open rates, link clicks, and reply rates independently for each variant, providing clear empirical data on which messaging resonates best.')
        ],
        'STRUCTURED COPY OPTIMIZATION',
        'Takes the guesswork out of outreach messaging. Sales teams compare direct question formats against problem-focused subject lines, quickly identifying the most effective phrasing.'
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
          <span class="section-tag">A/B Testing: Statistical Confidence and Auto-Promotion</span>
          <h2 class="page-title">Statistical Confidence Math and Variant Promotion Logic</h2>
          <p class="page-desc">Mathematical evaluation of open rate significance, sample size requirements, and automated winning copy selection.</p>
        </div>
      </div>

      ${renderView2(
        ['A/B Testing Parameter', 'Variant A Configuration', 'Variant B Configuration', 'Evaluation Threshold'],
        [
          ['Subject Line Syntax', 'Direct Query (e.g. "Question regarding {{business_name}}")', 'Specific Value Hook (e.g. "{{first_name}}, quick idea for {{business_name}}")', 'Sample size N >= 100 per variant'],
          ['Routing Algorithm', 'MD5(recipient_email) % 2 === 0', 'MD5(recipient_email) % 2 === 1', 'Exact 50.0% / 50.0% deterministic distribution'],
          ['Primary Optimization Goal', 'Open Rate (Subject Line)', 'Reply Rate (Body Copy and Call-to-Action)', 'Z-Score >= 1.96 (95% Confidence Interval)'],
          ['Winning Action', 'Promoted to 100% of remaining contacts', 'Archived with historical performance metrics', 'p-value < 0.05 confidence level']
        ],
        [
          renderSpecCard('Statistical Significance Calculation', 'Strovr computes standard Z-scores during campaign execution. Once a variant reaches an established 95% confidence interval, the system highlights the winning option.'),
          renderSpecCard('Automated Winning Copy Promotion', 'Campaigns can optionally auto-promote: after an initial sample of 200 emails, the system automatically sends the higher-performing variant to all remaining recipients.')
        ],
        'CONVERSION IMPACT',
        'Structured A/B testing delivers compounded outbound returns. A 12% improvement in open rates combined with an 8% increase in reply rates leads to significantly more qualified discovery calls from the same contact list.',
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
          <span class="section-tag">Sequence Engine: Cadence Orchestration</span>
          <h2 class="page-title">3-Step Cadence Sequencing and Automated Follow-Up Architecture</h2>
          <p class="page-desc">Multi-day automated email sequences with automated reply detection and conditional execution rules.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_sequence,
        'FIGURE 22.1: 3-STEP AUTOMATED CADENCE SEQUENCER AND DELAY CONTROLLER',
        'CADENCE SEQUENCER',
        [
          { val: '3 Steps', lbl: 'Multi-Touch Sequence', highlight: true },
          { val: '+45%', lbl: 'Replies on Steps 2 and 3', highlight: false }
        ],
        [
          renderFeatureItem(1, '3-Step Sequence Builder', 'Multi-Touch Engine', 'Set up Step 1 (Initial Introduction), Step 2 (Follow-up after 3 days), and Step 3 (Final Note after 7 days) within a single unified sequence controller.'),
          renderFeatureItem(2, 'Proper Email Threading', 'In-Reply-To Header', 'Follow-up emails are sent with matching Message-ID and In-Reply-To headers, maintaining natural conversation threads in Gmail and Outlook.'),
          renderFeatureItem(3, 'Automatic Reply Halting', 'Auto-Suppression', 'The moment a recipient replies, the system detects the response and immediately stops all scheduled subsequent sequence steps for that contact.')
        ],
        'CONSISTENT OUTREACH DISCIPLINE',
        'Most outbound sales replies arrive on the second or third touchpoint. Strovr maintains consistent follow-up cadence automatically, removing the need for reps to track follow-up dates manually.'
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
          <span class="section-tag">Sequence Engine: Cadence Rules and Threading</span>
          <h2 class="page-title">Cadence Timing Delays, RFC Threading and Auto-Suppression Logic</h2>
          <p class="page-desc">Technical parameters governing step delays, weekend dispatch suppression, and RFC 5322 conversation headers.</p>
        </div>
      </div>

      ${renderView2(
        ['Sequence Step', 'Recommended Delay', 'RFC Threading Behavior', 'Primary Objective'],
        [
          ['Step 1: Introduction', 'Day 0 (Immediate upon staging)', 'Generates new unique Message-ID header', 'State primary business purpose clearly'],
          ['Step 2: Relevant Case Follow-up', 'Day +3 to +4 (Business days only)', 'References Step 1 Message-ID in In-Reply-To', 'Provide additional proof points and quick booking link'],
          ['Step 3: Closing Check-in', 'Day +7 to +10 (Business days only)', 'Maintains existing thread; offers clean exit', 'Confirms timing and respects recipient priorities']
        ],
        [
          renderSpecCard('Business Hours and Weekend Protection', 'Strovr calculates recipient business hours based on geographical location, preventing automated follow-up messages from sending over weekends or outside normal working hours.'),
          renderSpecCard('Threaded Email Conversation Maintenance', 'By maintaining RFC 2822 References and In-Reply-To headers, follow-up messages remain nested within the initial conversation thread, which significantly improves reply rates.')
        ],
        'REPRESENTATIVE EFFICIENCY',
        'Automated 3-step sequences allow individual reps to manage a larger volume of prospective accounts effectively without missing scheduled follow-up commitments.',
        ['RFC In-Reply-To Threading', 'Business Day Protection', 'Auto-Reply Suppression', 'Zero Ghost Follow-ups']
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
          <span class="section-tag">Deliverability Infrastructure: Outbox Gateway</span>
          <h2 class="page-title">Enterprise SMTP Connection, Warmup and Dispatch Pacing</h2>
          <p class="page-desc">Dual-relay email dispatch architecture connecting custom corporate SMTP servers or high-volume SendGrid APIs.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 24.1: OUTBOX CONFIGURATION: CUSTOM SMTP CREDENTIALS AND DUAL-RELAY GATEWAY',
        'DELIVERY INFRASTRUCTURE',
        [
          { val: 'Dual-Relay', lbl: 'SMTP and SendGrid API', highlight: true },
          { val: 'AES-256', lbl: 'Credential Encryption', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Custom Corporate SMTP', 'Direct Mail Server', 'Connect Google Workspace, Microsoft 365, Amazon SES, or custom corporate mail servers via authenticated TLS/SSL on standard ports 587 or 465.'),
          renderFeatureItem(2, 'Cloud SendGrid API Gateway', 'High-Volume Relay', 'Integrate enterprise SendGrid API keys for high-volume automated dispatch with dedicated sending IPs and automated delivery webhooks.'),
          renderFeatureItem(3, 'Client-Side Credential Storage', 'AES-256 Vault', 'SMTP passwords and API keys are encrypted locally using AES-256 standards before storage, ensuring credentials are never exposed in cleartext.')
        ],
        'REPUTATION MANAGEMENT',
        'Strovr enforces a gradual sending volume warmup for newly connected domains, beginning at 20 emails daily and scaling up over three weeks to maintain good standing with email filters.'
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
          <span class="section-tag">Deliverability Infrastructure: Authentication Protocols</span>
          <h2 class="page-title">SPF, DKIM, DMARC Deliverability and Anti-Spam Architecture</h2>
          <p class="page-desc">Technical DNS verification checks, cryptographic DKIM signature validation, and Poisson dispatch throttling.</p>
        </div>
      </div>

      ${renderView2(
        ['Authentication Protocol', 'DNS Record Type', 'Verification Standard', 'Deliverability Protection'],
        [
          ['SPF (Sender Policy Framework)', 'TXT record (v=spf1 ...)', 'Authorizes sending IP or mail relay', 'Prevents unauthorized domain spoofing'],
          ['DKIM (DomainKeys Identified Mail)', 'CNAME or TXT (s=... p=...)', '2048-bit cryptographic signature on body and headers', 'Confirms message was not altered in transit'],
          ['DMARC Policy', 'TXT record (v=DMARC1; p=reject;)', 'Instructs receiver how to treat unaligned emails', 'Protects domain reputation and improves inbox placement'],
          ['Custom Return-Path', 'CNAME (mail.domain.com)', 'Aligns RFC 5321 bounce address with RFC 5322 From', 'Removes third-party relay indicator warnings']
        ],
        [
          renderSpecCard('Pre-Flight DNS Record Verification', 'Before starting campaigns, Strovr checks your sending domain DNS configuration for SPF, DKIM, and DMARC alignment, alerting operators to potential deliverability issues.'),
          renderSpecCard('Paced Dispatch Scheduling', 'Instead of sending batch emails all at once, Strovr spaces dispatches using randomized delays between 45 and 180 seconds, reflecting natural human sending patterns.')
        ],
        'DELIVERABILITY PERFORMANCE',
        'By combining verified corporate email addresses with proper SPF/DKIM DNS records and paced dispatch intervals, Strovr maintains hard bounce rates below 0.6%, protecting long-term domain health.',
        ['SPF Aligned', 'DKIM 2048-bit Signed', 'DMARC Enforcement', 'Poisson Delay 45 to 180s']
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
          <span class="section-tag">Regulatory Compliance: Opt-Out and Address Insertion</span>
          <h2 class="page-title">CAN-SPAM Compliance, Automated Opt-Out and Address Injection</h2>
          <p class="page-desc">Native compliance mechanisms including automatic physical address injection, clear unsubscribe links, and universal suppression list enforcement.</p>
        </div>
      </div>

      ${renderView1(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 26.1: COMPLIANCE CONTROLS: POSTAL ADDRESS AND UNSUBSCRIBE FOOTER',
        'REGULATORY COMPLIANCE',
        [
          { val: '100%', lbl: 'CAN-SPAM Compliant', highlight: true },
          { val: 'Automatic', lbl: 'Postal Address Insertion', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Automatic Physical Address Insertion', 'Regulatory Mandate', 'Automatically appends your registered corporate mailing address to every outbound email footer, satisfying CAN-SPAM legal requirements.'),
          renderFeatureItem(2, 'Direct One-Click Unsubscribe', 'Clear Opt-Out', 'Places a clear opt-out link in every template. Clicking the link takes the recipient to a simple confirmation page without requiring logins or surveys.'),
          renderFeatureItem(3, 'Workspace-Wide Suppression List', 'Universal Protection', 'Unsubscribed email addresses and domains are immediately added to a shared workspace suppression list, preventing future outreach across all team seats.')
        ],
        'LEGAL COMPLIANCE ASSURANCE',
        'Protects organizations from statutory non-compliance penalties under international email regulations. Compliance footers are enabled by default and validated before launching sequences.'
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
          <span class="section-tag">Regulatory Compliance: Header Standards and Suppression</span>
          <h2 class="page-title">RFC 8058 One-Click Header Standards and Suppression Management</h2>
          <p class="page-desc">Standard List-Unsubscribe header parameters, mailto opt-out options, and DPDP Act 2023 right-to-erasure enforcement.</p>
        </div>
      </div>

      ${renderView2(
        ['Compliance Mechanism', 'Standard Specification', 'Enforcement Rule', 'Regulatory Context'],
        [
          ['List-Unsubscribe Header', 'RFC 2369 and RFC 8058', 'HTTPS POST endpoint in email header', 'Gmail and Yahoo Sender Requirements'],
          ['List-Unsubscribe-Post', 'RFC 8058 (List-Unsubscribe=One-Click)', 'Enables email clients to show native unsubscribe button', 'Standard Internet Email Practice'],
          ['Physical Postal Footer', 'CAN-SPAM Section 5(a)(5)(A)', 'Street address or postal box in HTML footer', 'United States FTC Regulation'],
          ['Immediate Suppression Ledger', 'DPDP Act 2023 and GDPR Art. 17', 'Immediate cessation of contact; permanent exclusion', 'International Privacy Frameworks']
        ],
        [
          renderSpecCard('RFC 8058 One-Click Header Support', 'Strovr includes compliant List-Unsubscribe and List-Unsubscribe-Post headers in outbound messages, allowing Gmail, Apple Mail, and Yahoo to display their standard one-click unsubscribe action at the top of the message.'),
          renderSpecCard('Workspace-Wide Suppression Enforcement', 'When an unsubscribe occurs, the workspace database updates immediately. If any team member attempts to import or message that contact in the future, the system blocks dispatch automatically.')
        ],
        'SENDER REPUTATION HEALTH',
        'Providing straightforward, standards-compliant unsubscribe options keeps user spam complaints low (typically below 0.08%, well under provider penalty thresholds), preserving long-term domain health.',
        ['RFC 8058 Verified', 'Gmail/Yahoo Standards Ready', 'DPDP Act 2023', 'FTC CAN-SPAM Certified']
      )}
    </div>
    ${renderStandardFooter(27, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart5 };