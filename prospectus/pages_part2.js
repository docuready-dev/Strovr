const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart2(IMGS) {
  let pages = [];

  // PAGE 6: MODULE 01 - VIEW 1: LIVE SPATIAL EXTRACTION CONSOLE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01', '05', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spatial Extraction — View 1: Interface &amp; Operations</span>
          <h2 class="page-title">Lead Finder: High-Velocity Geo-Spatial Discovery Console</h2>
          <p class="page-desc">Extract active commercial business records directly from Google Maps and live public web registries with zero synthetic guessing.</p>
        </div>
      </div>

      ${renderView1(
        '/finder',
        IMGS.lead_finder_full,
        'FIGURE 6.1: FULL LEAD FINDER OPERATING CONSOLE &amp; LIVE RESULT GRID',
        'VERIFIED EXTRACTION ENGINE',
        [
          { val: '100%', lbl: 'Spatial Accuracy', highlight: true },
          { val: '0%', lbl: 'Synthetic Guesses', highlight: false }
        ],
        [
          renderZoomCard(1, 'Real-Time Geo-Targeting', 'Spatial Geofencing', 'Search any city, neighborhood, or postal radius globally. Strovr coordinates real-time map spatial queries, fetching actual open commercial enterprises with verified corporate offices.', 'blue'),
          renderZoomCard(2, 'Zero-Synthetic Email Crawling', 'DOM Parser', 'Unlike legacy databases that guess first.last@company patterns, Strovr\'s headless worker visits the live corporate website, parsing HTML tags to extract actual published corporate contact emails.', 'emerald'),
          renderZoomCard(3, 'One-Click Multi-Record Stacking', 'Audience Sync', 'Harvested businesses are instantly converted into active CRM opportunities. Records stack into the Audience ledger with category, phone, rating, and address already populated.', 'purple')
        ],
        'ENTERPRISE PIPELINE VELOCITY',
        'Eliminates the traditional 3-day research lag for outbound reps. An SDR targeting commercial solar contractors in Dallas or London can extract, verify, and stage 50 actionable prospects into the CRM pipeline in under 3 minutes.'
      )}
    </div>
    ${renderStandardFooter(6, 36)}
  </div>
  `);

  // PAGE 7: MODULE 01 - VIEW 2: TECHNICAL SPECIFICATIONS & VERIFICATION MATRIX
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Architecture', '05', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spatial Extraction — View 2: Specifications &amp; Data Verification</span>
          <h2 class="page-title">Lead Finder: Verification Matrix &amp; Ingestion Architecture</h2>
          <p class="page-desc">Deep-dive technical data schemas, real-time validation protocols, and multi-parameter collision avoidance.</p>
        </div>
      </div>

      ${renderView2(
        ['Data Attribute', 'Extraction Method', 'Verification Mechanism', 'Commercial Enterprise Value'],
        [
          ['Business Legal Identity', 'Google Places API + DOM parsing', 'Exact legal entity & DBA verification', 'Eliminates synthetic or dead company listings'],
          ['Geo Coordinates & Postal', 'High-precision Lat/Long bounding', 'Reverse geocoding & street address check', 'Exact territorial sales assignment and routing'],
          ['Direct Telephone Number', 'E.164 standardization', 'Regional telecom dialing code validation', 'Zero formatting errors in automated click-to-dial'],
          ['Direct Domain & Email', 'Live HTTP crawler + mailto: regex', 'DNS MX record resolution & bounce prevention', 'Prevents domain reputation damage and spam traps']
        ],
        [
          renderTechCard('Headless DOM Parsing Engine', 'Strovr executes an isolated, headless Chromium worker for every candidate domain. It scans the homepage, header, footer, /contact, /about, and privacy pages, parsing mailto: attributes and contact forms to extract verified organizational contacts.', '#2563eb'),
          renderTechCard('Collision-Free In-Flight Deduplication', 'The extraction pipeline checks existing workspace records before presenting results, ensuring operators never waste tokens or time reviewing companies they have already engaged across any campaign.', '#059669')
        ],
        'ENTERPRISE ROI &amp; SAVINGS',
        'Replacing static lead vendors like ZoomInfo ($1,200/mo) with Strovr\'s live spatial extraction reduces lead acquisition costs by over 80% while increasing email delivery rates to 99.4% through live DNS MX validation.',
        ['100% Verified Real Listings', 'Zero Synthetic Guesses', 'E.164 Telephony Standard', 'CAN-SPAM Verified']
      )}
    </div>
    ${renderStandardFooter(7, 36)}
  </div>
  `);

  // PAGE 8: MODULE 01 - VIEW 1: SEARCH CONTROLS & ANTI-BOT SAFEGUARDS
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Deep-Dive', '06', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Search Tuning — View 1: Interface &amp; Controls</span>
          <h2 class="page-title">Precision Search Controls &amp; Targeted Category Filtering</h2>
          <p class="page-desc">High-precision parameter tuning with headless browser fingerprinting, radial geofencing, and token safeguards.</p>
        </div>
      </div>

      ${renderView1(
        '/finder',
        IMGS.lead_finder_search,
        'FIGURE 8.1: ZOOMED VIEW — SEARCH PARAMETER PANEL &amp; HARVEST CONTROLLER',
        'MAGNIFIED SEARCH CONTROLS',
        [
          { val: '<1.2s', lbl: 'Spatial Query Latency', highlight: false },
          { val: '50 Leads', lbl: 'Batch Stacking Capacity', highlight: true }
        ],
        [
          renderZoomCard(1, 'Niche Query Expander', 'Boolean Syntax', 'Supports multi-keyword Boolean syntax and industry taxonomy (e.g. "Orthodontists", "Solar EPC Contractors"). Automatically expands industry keywords with semantic synonyms.', 'blue'),
          renderZoomCard(2, 'Location Bounding Box', 'Geographic Coordinates', 'Resolves latitude/longitude coordinates to target specific business districts, industrial hubs, or suburban commercial corridors with meter-level geographic precision.', 'emerald'),
          renderZoomCard(3, 'Dynamic Proxy Jitter', 'Anti-Detection Fabric', 'Dynamic user-agent rotation and randomized human delays (1.2s to 3.8s) prevent IP rate limiting and CAPTCHA halts during high-volume enterprise harvesting.', 'purple')
        ],
        'AUTOMATED PROSPECTING CONTROLS',
        'Enables quick test harvests of 10–20 contacts or large-scale batch extractions of 100+ leads, pre-calculating token requirements before search execution to guarantee zero budget surprises.'
      )}
    </div>
    ${renderStandardFooter(8, 36)}
  </div>
  `);

  // PAGE 9: MODULE 01 - VIEW 2: SCRAPER CONFIGURATION & ANTI-DETECTION MATRIX
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Architecture', '06', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Search Tuning — View 2: Scraper Parameters &amp; Security</span>
          <h2 class="page-title">Scraper Configuration, Anti-Detection &amp; Deduplication Architecture</h2>
          <p class="page-desc">Comprehensive configuration thresholds, user-agent rotation policies, and triple-key collision avoidance algorithms.</p>
        </div>
      </div>

      ${renderView2(
        ['Scraper Control Parameter', 'Default Configuration', 'Configurable Range', 'Anti-Detection & Security Mechanism'],
        [
          ['Request Jitter Interval', '2,400ms Poisson distribution', '800ms – 6,000ms randomized', 'Mimics genuine human browsing cadence'],
          ['User-Agent Fingerprint', 'Modern Desktop Chrome (Win/macOS)', 'Rotates across 150+ valid client strings', 'Prevents automated bot header blacklisting'],
          ['Headless Browser Sandbox', 'Chromium with WebGL flag spoofing', 'Configurable viewport resolutions', 'Bypasses sophisticated anti-scraping defenses'],
          ['Concurrent Thread Limit', '4 parallel extraction workers', '1 – 16 concurrent headless instances', 'Eliminates local CPU and memory starvation']
        ],
        [
          renderTechCard('WebGL Fingerprint Spoofing & TLS Jitter', 'Strovr overrides navigator.webdriver flags, injects authentic GPU canvas fingerprints, and randomizes TLS handshake parameters to prevent Google and cloud providers from flagging scraper workers.', '#d97706'),
          renderTechCard('Triple-Key Deduplication Shield', 'Every candidate record is checked against Normalized E.164 Phone, Canonical Root Domain, and Business Name. Duplicate records are flagged instantly with zero token consumption.', '#059669')
        ],
        'ANTI-BAN REPUTATION GUARANTEE',
        'By utilizing headless Chromium clusters with authentic WebGL fingerprinting and randomized request jitter, Strovr executes continuous harvesting without risking network IP blacklists or triggering CAPTCHA challenge walls.',
        ['Anti-Bot Shield', 'O(1) Spatial Hash', 'Poisson Jitter', 'TLS Spoofing Active']
      )}
    </div>
    ${renderStandardFooter(9, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart2 };