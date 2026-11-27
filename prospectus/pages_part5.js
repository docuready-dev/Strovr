const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart5(IMGS) {
  let pages = [];

  // PAGE 17: CORE ENGINE 4 - EMAIL OUTREACH STUDIO (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04', '16', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Cold Email Infrastructure</span>
          <h2 class="page-title">High-Deliverability Email Outreach Studio</h2>
          <p class="page-desc">Production-grade B2B email studio with live interactive recipient previewing and zero UI wrapping or clustering.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 17.1: EMAIL OUTREACH STUDIO — DUAL-PANE CONFIGURATION &amp; LIVE RECIPIENT PREVIEW',
        'PRODUCTION STUDIO',
        '270px',
        ['Protocol / Standard', 'Strovr Implementation Standard', 'Deliverability & Security Impact', 'Enterprise Operational Benefit'],
        [
          ['MIME / RFC 2822', 'Multi-part alternative (text/plain + text/html)', 'Zero encoding corruption across Outlook and Gmail', 'Flawless cross-client rendering'],
          ['Dynamic Variable AST', 'Token replacement parser with fallback defaults', 'Eliminates embarrassing empty bracket errors', '100% personalized prospect engagement'],
          ['Domain Identity (DKIM)', 'Custom envelope alignment & CNAME signing', 'Guarantees sender legitimacy on recipient mail servers', 'Maximizes primary inbox placement (>99.4%)'],
          ['Throttle & Jitter Guard', 'Poisson-distribution delays (45s–180s)', 'Prevents aggressive bulk sending spikes', 'Protects sending IP and domain from spam traps']
        ],
        [
          renderZoomCard(1, 'Balanced Header Navigation', 'Zero Text Wrap', 'Clean horizontal pill layout: Email Studio, Layout Gallery, Setup Outbox, and live quota badge (0/5000 Quota). Eliminates awkward wrapping across all screen resolutions.', 'emerald'),
          renderZoomCard(2, 'Two-Way Synchronized Workspace', 'Live Rendering', 'Left pane handles copy composition, merge variables, follow-up sequencing, and deliverability toggles; right pane renders pixel-exact live email previews for any selected prospect.', 'blue'),
          renderZoomCard(3, 'Dynamic AST Personalization Tags', 'Merge Engine', 'One-click insertion of personalized merge tags: {{business_name}}, {{location}}, {{field_of_work}}, {{first_name}}, {{phone}}, and {{booking_link}} with automatic fallback syntax.', 'amber'),
          renderZoomCard(4, 'Rapid Test Email Dispatch', 'Pre-Flight Test', 'Send an instant single test email to your personal inbox with all active template variables resolved, verifying real rendering on mobile and desktop email clients before launch.', 'purple')
        ],
        'ENTERPRISE INBOX PLACEMENT',
        'Strovr eliminates the #1 cause of burned corporate sending domains: poorly formatted HTML templates. By enforcing clean multi-part MIME standards and randomized Poisson jitter, emails land in the primary inbox, not the promotions or spam tab.'
      )}
    </div>
    ${renderStandardFooter(17)}
  </div>
  `);

  // PAGE 18: 10 EMAIL LAYOUT BLUEPRINTS (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '17', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Layout Engineering</span>
          <h2 class="page-title">10 Conversion-Engineered Email Layout Blueprints</h2>
          <p class="page-desc">Pre-designed, battle-tested layout architectures optimized for maximum reply rates across diverse outreach angles.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_layouts,
        'FIGURE 18.1: INTERACTIVE LAYOUT SELECTOR — 10 ARCHETYPES FROM PLAIN TEXT TO EXECUTIVE BRIEFS',
        'LAYOUT GALLERY',
        '270px',
        ['Blueprint Name', 'Target Audience Persona', 'Typical Open Rate', 'Recommended Call-to-Action (CTA)'],
        [
          ['Plain-Text Minimalist', 'Founders, C-Suite, Technical Buyers', '<strong>68% – 76%</strong>', 'Low-friction question ("Worth a 5-min chat?")'],
          ['Executive Two-Column', 'VP Sales, Chief Revenue Officers', '<strong>54% – 62%</strong>', 'Direct calendar booking link pill'],
          ['Social Proof Case Study', 'Mid-Market Marketing & Ops Directors', '<strong>48% – 58%</strong>', 'Reply to receive PDF case study'],
          ['Product Feature Hero', 'Product Managers, Growth Operators', '<strong>42% – 52%</strong>', 'Interactive demo launch button'],
          ['Consultative Audit', 'Consulting & Agency Prospects', '<strong>59% – 67%</strong>', 'Free 15-min custom audit booking']
        ],
        [
          renderZoomCard(1, 'Plain-Text Minimalist Archetype', 'High-Deliverability', 'Mimics genuine 1-on-1 human correspondence. Stripped of heavy HTML tables, achieving the absolute highest inbox placement rate (>99.6%) on corporate Microsoft 365 and Google Workspace inboxes.', 'blue'),
          renderZoomCard(2, 'Executive Two-Column Brief', 'C-Suite Value Prop', 'Combines a clean top logo banner, a sharp problem statement, bulleted performance metrics in two columns, and a prominent calendar booking pill.', 'emerald'),
          renderZoomCard(3, 'Story &amp; Case Study Framework', 'Social Proof', 'Features structured customer proof blocks, quantified revenue statistics, quote styling, and a low-friction "Reply with YES to see the breakdown" CTA.', 'amber'),
          renderZoomCard(4, 'Product Hero &amp; Feature Grid', 'Visual Impact', 'A modern SaaS archetype with full-width header image, 3 feature summary cards, and primary/secondary button routing for event invitations or feature announcements.', 'purple')
        ],
        'COPYWRITING AGILITY',
        'Sales teams no longer waste hours debugging HTML rendering issues. Operators select from 10 proven conversion archetypes, insert their offer details, and launch high-performing campaigns in seconds.'
      )}
    </div>
    ${renderStandardFooter(18)}
  </div>
  `);

  // PAGE 19: A/B SPLIT TESTING (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '18', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Optimization Engine</span>
          <h2 class="page-title">50/50 Subject Line Split Testing &amp; Open Rate Analytics</h2>
          <p class="page-desc">Mathematically balanced multi-variant subject testing to scientifically discover peak open and response rates.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 19.1: A/B TESTING TOGGLE, DUAL VARIANT INPUTS &amp; LIVE RECIPIENT INJECTION',
        'SPLIT TESTING RADAR',
        '270px',
        ['Evaluation Parameter', 'Variant A Configuration', 'Variant B Configuration', 'Decision Logic & Action'],
        [
          ['Subject Line Syntax', 'Direct value with {{business_name}}', 'Intrigue query with {{location}}', 'Tests benefit vs curiosity response curve'],
          ['Preheader Preview Text', 'Quantified ROI summary statement', 'Brief peer-level introductory query', 'Optimizes mobile notification preview hook'],
          ['Audience Hash Algorithm', 'CRC32(email) % 2 === 0', 'CRC32(email) % 2 === 1', '100% deterministic, zero assignment drift'],
          ['Auto-Winner Declaration', 'Evaluated at N = 100 sends', 'Evaluated at N = 100 sends', 'Auto-routes 100% of remaining traffic to winner']
        ],
        [
          renderZoomCard(1, 'Deterministic 50/50 Hash Split', 'Mathematical Balance', 'Uses an odd/even recipient index hash to ensure exactly 50% of prospects receive Variant A and 50% receive Variant B, eliminating sample skew during live campaigns.', 'blue'),
          renderZoomCard(2, 'Variant A: Direct &amp; Benefit-Driven', 'Hypothesis 1', 'Tests clear, value-focused propositions (e.g. "Accelerating {{business_name}}\'s pipeline velocity"). Appeals to analytical buyers focused on quantifiable business outcomes.', 'emerald'),
          renderZoomCard(3, 'Variant B: Curiosity &amp; Peer Inquiry', 'Hypothesis 2', 'Tests pattern-interrupt hooks (e.g. "Quick question regarding {{location}} expansion"). Triggers higher initial open curiosity from executive decision-makers.', 'amber'),
          renderZoomCard(4, 'Independent Telemetry Tracking', 'Statistical Significance', 'Strovr logs delivery receipts, open events, and reply clicks separately for each variant, automatically surfacing the winner once statistical significance is achieved.', 'purple')
        ],
        'STATISTICAL RIGOR',
        'Eliminates guesswork from sales outreach. By rigorously testing direct value versus curiosity angles on real prospect batches, growth teams unlock predictable 25% to 40% improvements in outbound meeting bookings.'
      )}
    </div>
    ${renderStandardFooter(19)}
  </div>
  `);

  // PAGE 20: 3-STEP FOLLOW-UP SEQUENCE (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '19', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Cadence Automation</span>
          <h2 class="page-title">Smart 3-Step Automated Follow-Up Cadence Sequencing</h2>
          <p class="page-desc">Multi-day automated drip progression with smart reply-detection stops and threaded message headers.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_sequence,
        'FIGURE 20.1: 3-STEP FOLLOW-UP SEQUENCE CANVAS WITH DELAY INTERVAL TIMERS',
        'CADENCE SEQUENCING',
        '270px',
        ['Sequence Step', 'Recommended Timing Delay', 'Psychological Outreach Angle', 'Deliverability & Threading Rule'],
        [
          ['Step 1: The Opener', 'Immediate dispatch upon enrollment', 'Relevance, personalization, and core value prop', 'Fresh Message-ID generated by SMTP gateway'],
          ['Step 2: The Gentle Bump', '+48 Hours (skipping weekends)', 'Low-friction reminder referencing Step 1', 'Threaded with In-Reply-To and References headers'],
          ['Step 3: The Asset Breakup', '+120 Hours (skipping weekends)', 'Polite closure, sharing industry data report', 'Preserves corporate brand dignity and goodwill']
        ],
        [
          renderZoomCard(1, 'Step 1: Initial Value Icebreaker', 'Day 0 Launch', 'The foundational outreach email establishing relevance, addressing the prospect\'s unique industry niche, and delivering an immediate low-friction value proposition.', 'blue'),
          renderZoomCard(2, 'Step 2: 48-Hour Gentle Bump', 'Threaded Reply', 'Automatically sent 2 business days later if no reply is detected. Uses identical Subject with "Re:" prefix and RFC 2822 In-Reply-To headers to stay inside the same email thread.', 'emerald'),
          renderZoomCard(3, 'Step 3: 5-Day Value Breakup', 'Final Exit Angle', 'Dispatched 5 days later. Shares an executive benchmark asset, politely closes the outreach loop, and leaves the door open for future collaboration.', 'amber'),
          renderZoomCard(4, 'Smart Auto-Stop on Prospect Reply', 'Reputation Guard', 'Strovr\'s inbound webhook instantly pauses future sequence steps the moment a prospect replies or books a meeting, preventing embarrassing follow-ups.', 'purple')
        ],
        'CONVERSION MULTIPLIER',
        'Over 70% of enterprise sales responses occur on the second or third touchpoint. Strovr\'s automated 3-step cadence guarantees that no qualified prospect falls through the cracks while strictly honoring business-hour sending guards.'
      )}
    </div>
    ${renderStandardFooter(20)}
  </div>
  `);

  // PAGE 21: EXECUTIVE SIGNATURE BUILDER (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '20', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Brand Standardization</span>
          <h2 class="page-title">Executive HTML Signature Builder &amp; vCard Generator</h2>
          <p class="page-desc">Pixel-perfect, table-based HTML signatures engineered to render identically across Microsoft Outlook, Apple Mail, and Gmail.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 21.1: EXECUTIVE SIGNATURE BUILDER WITH DIRECT PROFILE SYNCHRONIZATION',
        'SIGNATURE WORKSPACE',
        '270px',
        ['Email Client Runtime', 'Rendering Engine', 'CSS Support Standard', 'Visual Fidelity SLA'],
        [
          ['Microsoft Outlook (2013 – 365)', 'Microsoft Word HTML engine', 'Inline CSS with MSO conditional table blocks', '100% pixel-perfect layout preservation'],
          ['Apple Mail (iOS & macOS)', 'WebKit rendering engine', 'Full modern CSS support with retina image handling', 'Crisp high-resolution display on retina screens'],
          ['Gmail (Desktop & Mobile App)', 'Google Web Engine', 'Inline style enforcement with automatic dark-mode handling', 'Clean, high-contrast readability without inversion'],
          ['Webmail (Yahoo, Proton, Fastmail)', 'Standards-compliant HTML', 'Standard table structure with sanitized style blocks', 'Zero broken layout artifacts or missing fonts']
        ],
        [
          renderZoomCard(1, 'Bulletproof Table Architecture', 'Zero Layout Shift', 'Crafted exclusively using inline-CSS table layouts with explicit pixel widths, ensuring signatures never break or wrap unexpectedly in legacy Outlook versions.', 'blue'),
          renderZoomCard(2, 'Instant Booking Pill Integration', 'Meeting Accelerator', 'Embeds a high-contrast calendar booking button (e.g. "Schedule 15m Strategy Call") linked directly to your integrated Google Calendar schedule.', 'emerald'),
          renderZoomCard(3, 'Dynamic Profile Synchronization', 'Auto-Rehydration', 'Pulls rep name, job title, verified phone, company website, and avatar directly from Settings, ensuring corporate brand consistency across the entire team.', 'purple'),
          renderZoomCard(4, 'CAN-SPAM Physical Address Stamp', 'Legal Compliance', 'Automatically appends registered corporate physical address and 1-click opt-out instructions, guaranteeing 100% legal compliance with global email standards.', 'amber')
        ],
        'BRAND UNIFORMITY & TRUST',
        'Standardizes institutional credibility across every sales representative. Prospects receive elegant, high-trust corporate communications with clear contact details, verifiable addresses, and direct meeting booking links.'
      )}
    </div>
    ${renderStandardFooter(21)}
  </div>
  `);

  // PAGE 22: DELIVERABILITY & INBOX PLACEMENT ENGINE (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '21', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Deliverability Shield</span>
          <h2 class="page-title">Inbox Deliverability, Warming &amp; Anti-Burn Technology</h2>
          <p class="page-desc">Advanced domain warming curves, DNS record verification, and spam-trap evasion heuristics.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 22.1: DELIVERABILITY MONITORING &amp; DOMAIN REPUTATION CONTROLLER',
        'DELIVERABILITY RADAR',
        '270px',
        ['Authentication Protocol', 'Required DNS Record Format', 'Verification Frequency', 'Deliverability Protection Impact'],
        [
          ['SPF (Sender Policy Framework)', 'TXT @ "v=spf1 include:_spf.google.com ~all"', 'Automated pre-flight check', 'Prevents domain spoofing and forged envelope senders'],
          ['DKIM (DomainKeys Identified Mail)', 'CNAME k1._domainkey.domain.com', 'Every message signed at socket level', 'Guarantees message contents were not altered in transit'],
          ['DMARC (Domain-based Reporting)', 'TXT _dmarc "v=DMARC1; p=reject; rua=..."', 'Periodic DNS polling audit', 'Mandatory 2024 requirement for Gmail & Yahoo inboxing'],
          ['BIMI (Brand Indicators)', 'TXT default._bimi "v=BIMI1; l=https://..."', 'Verified during brand sync', 'Displays official company logo in supported webmail clients']
        ],
        [
          renderZoomCard(1, 'Automated Ramp-Up Warming Curve', 'IP Protection', 'Gradually escalates daily dispatches from 20 to 100+ over a 14-day cycle. Warms domain IP addresses smoothly to build pristine reputation with Google and Yahoo.', 'emerald'),
          renderZoomCard(2, 'Live SPF, DKIM &amp; DMARC Checker', 'DNS Authentication', 'Continuously verifies that sending domains have valid SPF records (v=spf1), 2048-bit DKIM keys, and strict DMARC alignment (p=reject or p=quarantine).', 'blue'),
          renderZoomCard(3, 'Multi-Domain Sending Rotation', 'Domain Shield', 'Distributes high-volume campaigns across multiple secondary outreach domains (e.g. strovrgrowth.com, strovrhq.space), completely isolating the primary domain.', 'purple'),
          renderZoomCard(4, 'Real-Time MX Health Ping', 'Hard Bounce Defense', 'Before transmitting any email, Strovr queries the recipient\'s MX records via DNS. If the mail server is unresponsive or dead, the dispatch is safely skipped.', 'amber')
        ],
        'DOMAIN REPUTATION SECURITY',
        'Protects your primary enterprise domain from receiving permanent blacklisting or deliverability penalties. Strovr\'s multi-domain rotation ensures campaigns run continuously while primary executive email accounts remain untouched.'
      )}
    </div>
    ${renderStandardFooter(22)}
  </div>
  `);

  // PAGE 23: PRE-FLIGHT SPAM SCORE INSPECTOR (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '22', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spam Detection Heuristics</span>
          <h2 class="page-title">Pre-Flight Spam Score Inspector &amp; Heuristics Radar</h2>
          <p class="page-desc">Algorithmic inspection of email copy, headers, and links prior to transmission to guarantee inbox placement.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 23.1: PRE-FLIGHT SPAM RADAR — HEURISTIC WORD ANALYSIS &amp; CONTENT RATIO AUDIT',
        'HEURISTIC INSPECTOR',
        '270px',
        ['Spam Trigger Pattern', 'Penalty Weight', 'Suggested Executive Replacement', 'Target SpamAssassin Score'],
        [
          ['"100% Risk Free / Guarantee"', 'High (+2.4 pts)', '"Proven track record / Validated results"', 'Keep total composite score &lt; 1.5'],
          ['"Act Now / Limited Time Offer"', 'High (+2.1 pts)', '"Relevant for your Q3 planning"', 'Passes enterprise SpamAssassin filters'],
          ['Multiple Exclamation Points (!!)', 'Medium (+1.5 pts)', 'Standard declarative sentence period (.)', 'Maintains professional C-suite tone'],
          ['Excessive External URLs (&gt;3 links)', 'Medium (+1.8 pts)', 'Consolidate into single clean booking link', 'Prevents Barracuda & Mimecast quarantine']
        ],
        [
          renderZoomCard(1, 'Real-Time Trigger Word Scanner', 'NLP Analysis', 'Scans subject lines and body copy against 400+ known spam triggers (e.g. "100% free", "guaranteed returns", "act immediately"). Flags risky words with replacement suggestions.', 'amber'),
          renderZoomCard(2, 'Text-to-HTML Ratio Optimizer', 'Structure Audit', 'Ensures email body retains at least 60% text content relative to HTML markup. Prevents emails from triggering heuristic penalties levied on code-heavy designs.', 'blue'),
          renderZoomCard(3, 'Link-to-Word Density Audit', 'Firewall Guard', 'Monitors the ratio of external hyperlinks to total word count. Prevents aggressive corporate spam filters from quarantining emails with excessive URL counts.', 'emerald'),
          renderZoomCard(4, 'Capitalization &amp; Punctuation Rules', 'Heuristic Defense', 'Detects excessive ALL CAPS words and multi-exclamation punctuation ("!!!", "$$$") in subject lines, guiding operators toward executive-level communication standards.', 'purple')
        ],
        'PRE-FLIGHT PEACE OF MIND',
        'SDRs receive immediate, actionable feedback before hitting send. By correcting risky spam words and balance ratios prior to dispatch, campaigns maintain composite SpamAssassin scores under 1.2 across all major enterprise firewalls.'
      )}
    </div>
    ${renderStandardFooter(23)}
  </div>
  `);

  // PAGE 24: UNIVERSAL ATTACHMENTS ENGINE (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '23', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Document Dispatch</span>
          <h2 class="page-title">Universal Attachments Engine &amp; File Routing</h2>
          <p class="page-desc">Seamlessly deliver executive pitch decks, one-pagers, proposals, and case studies with real attachment delivery.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 24.1: UNIVERSAL ATTACHMENTS MANAGER &amp; DOCUMENT DELIVERY ENGINE',
        'ATTACHMENT HUB',
        '270px',
        ['Document Format', 'MIME Content-Type', 'Maximum Direct Size', 'Enterprise Use Case'],
        [
          ['PDF Pitch Decks & Proposals', 'application/pdf', '25 MB per dispatch', 'Executive summaries, pricing quotes, technical specs'],
          ['Case Study Screenshots', 'image/png, image/jpeg', '15 MB per dispatch', 'Visual product proof, architecture diagrams, ROI charts'],
          ['Spreadsheet Models', 'application/vnd.ms-excel', '10 MB per dispatch', 'Custom financial ROI calculators and cost models'],
          ['Word / Executive Briefs', 'application/vnd.openxmlformats', '15 MB per dispatch', 'Formal Master Service Agreements (MSAs) and SOWs']
        ],
        [
          renderZoomCard(1, 'Native Multipart MIME Attachments', 'RFC 2046 Standard', 'Delivers real files (PDF, PNG, JPG, DOCX, XLSX) directly through configured SMTP relays up to 25MB, ensuring attachments appear natively in the recipient\'s inbox.', 'blue'),
          renderZoomCard(2, 'Smart Size Optimization', 'Delivery Safeguard', 'Monitors total payload size before transmission. For files exceeding ESP thresholds, offers instant high-speed cloud link substitution with secure access tokens.', 'emerald'),
          renderZoomCard(3, 'Pre-Flight Virus &amp; Hash Validation', 'Security Scanner', 'Computes SHA-256 hashes for all outbound collateral, confirming clean file integrity and preventing malicious payloads from harming domain reputation.', 'purple'),
          renderZoomCard(4, 'Document Engagement Tracking', 'Sales Telemetry', 'When cloud delivery is selected, tracks when prospects open and view attached proposals, alerting the deal owner in real-time for timely follow-up.', 'amber')
        ],
        'FRICTIONLESS PROPOSAL DELIVERY',
        'Delivers enterprise pitch decks and commercial proposals directly as native PDF attachments without confusing external redirect links, dramatically increasing prospect review rates and shortening sales cycles.'
      )}
    </div>
    ${renderStandardFooter(24)}
  </div>
  `);

  // PAGE 25: EXECUTIVE AI CO-PILOT (GEMINI API - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '24', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">AI Copy Engineering</span>
          <h2 class="page-title">Executive AI Co-Pilot Powered by Gemini API</h2>
          <p class="page-desc">Context-aware cold email generation and copy refinement trained specifically on high-performing B2B sales frameworks.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 25.1: EXECUTIVE AI PROMPT STUDIO WITH REAL-TIME TONE MODULATION',
        'AI GENERATION COCKPIT',
        '270px',
        ['AI Capability Tool', 'Input Context Parameters', 'Generation Latency', 'High-Converting Sales Framework Applied'],
        [
          ['Cold Pitch Generator', 'Industry + ICP Pain Point + Core Offer', '&lt; 1,200ms streaming', 'Problem-Agitate-Solve (PAS) structure'],
          ['Value Proposition Sharpener', 'Draft copy + Target Persona (e.g. CRO)', '&lt; 800ms streaming', 'Attention-Interest-Desire-Action (AIDA)'],
          ['Follow-Up Angle Creator', 'Prior message context + Delay interval', '&lt; 900ms streaming', 'Value-First Soft Bump with zero pressure'],
          ['Subject Line Multiplier', 'Email body content + Tone selector', '&lt; 600ms streaming', 'Generates 5 distinct A/B test variations']
        ],
        [
          renderZoomCard(1, 'Niche-Aware Copy Generation', 'Deep Context Injection', 'Ingests prospect industry, company size, and your value proposition to craft bespoke cold emails that speak directly to decision-maker pain points.', 'blue'),
          renderZoomCard(2, 'Dynamic Tone Modulation', '4 Voice Archetypes', 'Switch between C-Suite Formal, Consultative Peer, High-Urgency Growth, or Casual Founder tones with a single click to match your target audience.', 'emerald'),
          renderZoomCard(3, '1-Click Polish &amp; Shorten', 'Refinement Tools', 'Instantly rewrite copy: "Make Shorter" (under 100 words), "Increase Urgency", "Strengthen Call to Action", or "Improve Readability Score" without starting over.', 'purple'),
          renderZoomCard(4, 'Enterprise Privacy &amp; Zero Training', 'Data Security', 'Strict enterprise privacy guarantees: client contact lists and custom email copy are never used to train public foundation models.', 'amber')
        ],
        'AUGMENTED SALES INTELLIGENCE',
        'Supercharges SDR writing speed by 5x while preserving authentic human tone. Reps can draft tailored, industry-specific pitch angles for new verticals in seconds without sounding like generic automated spam.'
      )}
    </div>
    ${renderStandardFooter(25)}
  </div>
  `);

  // PAGE 26: OUTBOX ARCHITECTURE & DUAL RELAY (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 04 Deep-Dive', '25', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Gateway Infrastructure</span>
          <h2 class="page-title">Dual-Relay Outbox Gateway: Custom SMTP + SendGrid</h2>
          <p class="page-desc">Resilient outbound architecture combining enterprise custom SMTP servers with cloud API failover relays.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/outreach',
        IMGS.outreach_studio,
        'FIGURE 26.1: OUTBOX GATEWAY CONFIGURATION &amp; REAL-TIME SOCKET CONNECTION STATUS',
        'OUTBOX ARCHITECTURE',
        '270px',
        ['Relay Gateway Mode', 'Supported Authentication Protocols', 'Throughput Speed', 'Optimal Enterprise Use Case'],
        [
          ['Direct Custom SMTP', 'TLS / STARTTLS with App Password / OAuth2', '30 – 60 emails / hour per account', 'High-touch 1:1 executive outreach with primary domain'],
          ['SendGrid Cloud API', 'API Key with Bearer Token auth', '1,000+ emails / minute burst', 'High-volume marketing campaigns and scale dispatches'],
          ['Amazon SES Relay', 'SMTP Interface or AWS SDK v3 credentials', 'Up to 50,000 emails / day', 'Cost-effective high-volume transactional outreach'],
          ['Dual Failover Mode', 'Automated health probe heartbeat check', 'Sub-second automatic reroute', 'Mission-critical enterprise outbound with 99.99% uptime']
        ],
        [
          renderZoomCard(1, 'Direct Custom SMTP Relay', 'Full Control', 'Connect corporate Google Workspace, Microsoft 365, Amazon SES, or private SMTP servers. Outbound messages route natively through your existing corporate email infrastructure.', 'blue'),
          renderZoomCard(2, 'SendGrid Cloud API Relay', 'High-Throughput', 'High-velocity cloud API relay optimized for high-volume enterprise dispatches with automatic webhook delivery status and bounce handling.', 'emerald'),
          renderZoomCard(3, 'Automatic Failover Routing', 'Zero Downtime', 'If primary custom SMTP encounters a connection timeout or authentication error, Strovr instantly routes queued dispatches to the secondary relay.', 'amber'),
          renderZoomCard(4, 'Outbox Queue Ledger', 'Queue Transparency', 'Full operational visibility into pending, processing, and dispatched emails with manual pause, cancel, and immediate flush controls.', 'purple')
        ],
        'MISSION-CRITICAL RELIABILITY',
        'Guarantees that your sales outbound engine never halts due to third-party outages. The dual-relay architecture provides seamless enterprise failover with sub-second rerouting, keeping campaigns on schedule 24/7.'
      )}
    </div>
    ${renderStandardFooter(26)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart5 };
