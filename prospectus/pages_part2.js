const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart2(IMGS) {
  let pages = [];

  // PAGE 6: MODULE 01 - VIEW 1: LIVE SPATIAL EXTRACTION CONSOLE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01', '05', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spatial Extraction: Interface and Operations</span>
          <h2 class="page-title">Lead Finder: Real-Time Geo-Spatial Discovery Console</h2>
          <p class="page-desc">Extract active commercial business records directly from Google Maps and public business directories with verified web contact details.</p>
        </div>
      </div>

      ${renderView1(
        '/finder',
        IMGS.lead_finder_full,
        'FIGURE 6.1: FULL LEAD FINDER OPERATING CONSOLE AND RESULT LEDGER',
        'VERIFIED EXTRACTION ENGINE',
        [
          { val: '100%', lbl: 'Spatial Accuracy', highlight: true },
          { val: '0%', lbl: 'Synthetic Guesses', highlight: false }
        ],
        [
          renderFeatureItem(1, 'Targeted Geographic Search', 'Spatial Geofencing', 'Search any city, commercial neighborhood, or postal radius globally. Strovr coordinates real-time map spatial queries, retrieving verified open commercial offices.'),
          renderFeatureItem(2, 'Direct Website Contact Crawling', 'DOM Parser', 'Rather than generating estimated email patterns, Strovr visits the company website directly, parsing published contact information from public pages.'),
          renderFeatureItem(3, 'Direct CRM Pipeline Stacking', 'Audience Sync', 'Extracted businesses convert directly into actionable CRM opportunities. Records populate into the audience directory with industry, phone, rating, and address.')
        ],
        'OPERATIONAL PIPELINE EFFICIENCY',
        'Eliminates manual research delay for outbound sales representatives. An SDR researching regional contractors in Dallas or London can identify, verify, and stage 50 prospective accounts in under 3 minutes.'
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
          <span class="section-tag">Spatial Extraction: Data Schemas and Verification Matrix</span>
          <h2 class="page-title">Lead Finder: Verification Matrix and Data Ingestion Architecture</h2>
          <p class="page-desc">Technical breakdown of data attributes, extraction methods, verification checks, and collision avoidance protocols.</p>
        </div>
      </div>

      ${renderView2(
        ['Data Attribute', 'Extraction Method', 'Verification Mechanism', 'Commercial Value'],
        [
          ['Business Legal Identity', 'Google Places API and DOM parsing', 'Cross-referenced entity and trading name check', 'Prevents dead or inactive business records'],
          ['Geo Coordinates and Postal', 'High-precision coordinate bounding', 'Reverse geocoding and physical address validation', 'Accurate territory assignment for sales teams'],
          ['Direct Telephone Number', 'E.164 standardization', 'Regional telecom dialing code checks', 'Eliminates formatting errors during dialing'],
          ['Corporate Domain and Email', 'Direct HTTP crawler and regex parser', 'Live DNS MX record resolution', 'Protects sender reputation from bounce traps']
        ],
        [
          renderSpecCard('Headless DOM Parsing Engine', 'Strovr executes an isolated, headless Chromium worker for every candidate domain. It checks the homepage, contact page, and privacy sections to retrieve published corporate emails and active phone numbers.'),
          renderSpecCard('Collision-Free In-Flight Deduplication', 'The extraction pipeline compares incoming records against the existing workspace database before staging results, preventing duplicate contact entries across concurrent campaigns.')
        ],
        'ECONOMIC IMPACT',
        'Replacing traditional static databases with live spatial extraction significantly lowers outbound data acquisition costs while maintaining higher delivery rates through direct domain MX validation.',
        ['Verified Real Listings', 'Zero Synthetic Guesses', 'E.164 Telephony Standard', 'CAN-SPAM Compliant']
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
          <span class="section-tag">Search Parameters: Controls and Geofencing</span>
          <h2 class="page-title">Precision Search Controls and Targeted Category Filtering</h2>
          <p class="page-desc">Search configuration with radial geofencing, industry taxonomy mapping, and pre-calculated token limits.</p>
        </div>
      </div>

      ${renderView1(
        '/finder',
        IMGS.lead_finder_search,
        'FIGURE 8.1: SEARCH PARAMETER CONTROLLER AND HARVEST CONFIGURATION',
        'SEARCH CONTROLLER',
        [
          { val: '<1.2s', lbl: 'Spatial Query Latency', highlight: false },
          { val: '50 Leads', lbl: 'Batch Stacking Capacity', highlight: true }
        ],
        [
          renderFeatureItem(1, 'Targeted Industry Taxonomy', 'Boolean Querying', 'Supports multi-keyword search terms and industry-specific phrasing (for example, "Orthodontists" or "Commercial Solar Contractors") with automatic keyword expansion.'),
          renderFeatureItem(2, 'Geographic Coordinate Bounding', 'Radial Geofencing', 'Resolves geographic coordinates to focus prospecting within distinct commercial districts, business parks, or metropolitan corridors with precise bounds.'),
          renderFeatureItem(3, 'Request Cadence Jitter', 'Anti-Detection Policy', 'Randomized request intervals between 1.2 and 3.8 seconds prevent IP rate limiting and CAPTCHA halts during sustained extraction operations.')
        ],
        'SEARCH BATCH MANAGEMENT',
        'Enables controlled pilot extractions of 10 to 20 contacts or large-scale batch harvests of 100+ leads, estimating token requirements before executing queries.'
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
          <span class="section-tag">Search Parameters: Technical Specifications and Proxy Policies</span>
          <h2 class="page-title">Scraper Configuration, Anti-Detection and Deduplication Architecture</h2>
          <p class="page-desc">Comprehensive configuration thresholds, user-agent rotation policies, and triple-key collision avoidance algorithms.</p>
        </div>
      </div>

      ${renderView2(
        ['Scraper Control Parameter', 'Default Configuration', 'Configurable Range', 'Security and Integrity Mechanism'],
        [
          ['Request Jitter Interval', '2,400ms Poisson distribution', '800ms to 6,000ms randomized', 'Replicates natural human browsing intervals'],
          ['User-Agent Rotation', 'Modern desktop Chrome client pool', 'Rotates across 150+ valid user strings', 'Prevents repetitive bot fingerprinting'],
          ['Browser Sandbox Environment', 'Headless Chromium with WebGL spoofing', 'Configurable viewport settings', 'Bypasses basic anti-scraping blocks'],
          ['Concurrent Worker Limit', '4 parallel extraction instances', '1 to 16 concurrent workers', 'Prevents memory and CPU bottlenecks']
        ],
        [
          renderSpecCard('Fingerprint Spoofing and Jitter Logic', 'Strovr sets appropriate navigator flags, provides typical canvas rendering properties, and adjusts request delays to ensure continuous extraction without triggering automated challenge blocks.'),
          renderSpecCard('Triple-Key Collision Shield', 'Every candidate record is checked against Normalized E.164 Phone, Canonical Domain, and Business Name. Matching entries are identified without deducting additional tokens.')
        ],
        'REPUTATION AND UPTIME GUARANTEE',
        'By combining headless Chromium workers with randomized request timing and standard header pools, Strovr runs regular prospecting tasks without risking network blacklists or data interruptions.',
        ['Anti-Detection Rules', 'O(1) Spatial Hash', 'Poisson Delays', 'TLS Handshake Alignment']
      )}
    </div>
    ${renderStandardFooter(9, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart2 };