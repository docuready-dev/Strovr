const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderShowcaseSplit } = require('./helpers');

function getPagesPart2(IMGS) {
  let pages = [];

  // PAGE 6: CORE ENGINE 1 - LEAD FINDER (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01', '05', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Spatial Extraction</span>
          <h2 class="page-title">Lead Finder: High-Velocity Geo-Spatial Discovery</h2>
          <p class="page-desc">Extract active commercial business records directly from Google Maps and live public web registries.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/finder',
        IMGS.lead_finder_full,
        'FIGURE 6.1: FULL LEAD FINDER OPERATING CONSOLE &amp; LIVE RESULT GRID',
        'VERIFIED EXTRACTION',
        '270px',
        ['Data Attribute', 'Extraction Method', 'Verification Mechanism', 'Enterprise Value'],
        [
          ['Business Legal Identity', 'Google Places API + DOM parsing', 'Exact legal entity & DBA verification', 'Eliminates synthetic or dead company listings'],
          ['Geo Coordinates & Postal', 'High-precision Lat/Long bounding', 'Reverse geocoding & street address check', 'Exact territorial sales assignment and routing'],
          ['Direct Telephone Number', 'E.164 standardization', 'Regional telecom dialing code validation', 'Zero formatting errors in automated click-to-dial'],
          ['Direct Domain & Email', 'Live HTTP crawler + mailto: regex', 'DNS MX record resolution & bounce prevention', 'Prevents domain reputation damage and spam traps']
        ],
        [
          renderZoomCard(1, 'Real-Time Geo-Targeting', 'Spatial Geofencing', 'Search any city, neighborhood, or postal radius globally. Strovr coordinates real-time map spatial queries, fetching actual open commercial enterprises with verified corporate offices.', 'blue'),
          renderZoomCard(2, 'Zero-Synthetic Email Crawling', 'DOM Parser', 'Unlike legacy databases that guess first.last@company patterns, Strovr\'s headless worker visits the live corporate website, parsing HTML tags to extract actual published corporate contact emails.', 'emerald'),
          renderZoomCard(3, 'One-Click Multi-Record Stacking', 'Audience Sync', 'Harvested businesses are instantly converted into active CRM opportunities. Records stack into the Audience ledger with category, phone, rating, and address already populated.', 'purple'),
          renderZoomCard(4, 'Real-Time In-Flight Deduplication', 'Collision Guard', 'The extraction pipeline checks existing workspace records before presenting results, ensuring operators never waste time reviewing companies they have already engaged.', 'amber')
        ],
        'ENTERPRISE PIPELINE VELOCITY',
        'Eliminates the traditional 3-day research lag for outbound reps. An SDR targeting commercial solar contractors in Dallas or London can extract, verify, and stage 50 actionable prospects into the CRM pipeline in under 3 minutes.'
      )}
    </div>
    ${renderStandardFooter(6)}
  </div>
  `);

  // PAGE 7: LEAD FINDER SEARCH CONTROLS (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Deep-Dive', '06', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Component Deep-Dive</span>
          <h2 class="page-title">Lead Finder Search Controls &amp; Anti-Bot Protection</h2>
          <p class="page-desc">High-precision parameter tuning with headless browser fingerprinting and token safeguards.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/finder',
        IMGS.lead_finder_search,
        'FIGURE 7.1: ZOOMED VIEW — SEARCH PARAMETER PANEL &amp; HARVEST CONTROLLER',
        'MAGNIFIED CONTROLS',
        '270px',
        ['Scraper Control Parameter', 'Default Configuration', 'Configurable Range', 'Anti-Detection Mechanism'],
        [
          ['Request Jitter Interval', '2,400ms Poisson distribution', '800ms – 6,000ms randomized', 'Mimics genuine human browsing cadence'],
          ['User-Agent Fingerprint', 'Modern Desktop Chrome (Win/macOS)', 'Rotates across 150+ valid client strings', 'Prevents automated bot header blacklisting'],
          ['Headless Browser Sandbox', 'Chromium with WebGL flag spoofing', 'Configurable viewport resolutions', 'Bypasses sophisticated anti-scraping defenses'],
          ['Concurrent Thread Limit', '4 parallel extraction workers', '1 – 16 concurrent headless instances', 'Eliminates local CPU and memory starvation']
        ],
        [
          renderZoomCard(1, 'Niche Query Expander', 'Boolean Syntax', 'Supports multi-keyword Boolean syntax and industry taxonomy (e.g. "Orthodontists", "Solar EPC Contractors"). Automatically expands industry keywords with semantic synonyms.', ''),
          renderZoomCard(2, 'Location Bounding Box', 'Geographic Coordinates', 'Resolves latitude/longitude coordinates to target specific business districts, industrial hubs, or suburban commercial corridors with meter-level geographic precision.', 'blue'),
          renderZoomCard(3, 'Dynamic Proxy Jitter', 'Anti-Detection Fabric', 'Dynamic user-agent rotation and randomized human delays (1.2s to 3.8s) prevent IP rate limiting and CAPTCHA halts during high-volume enterprise harvesting.', 'emerald'),
          renderZoomCard(4, 'Batch Size & Quota Estimator', 'Token Safeguard', 'Enables quick test harvests of 10–20 contacts or large-scale batch extractions of 100+ leads, pre-calculating token requirements before search execution.', 'purple')
        ],
        'ANTI-BAN REPUTATION GUARANTEE',
        'By utilizing headless Chromium clusters with authentic WebGL fingerprinting and randomized request jitter, Strovr executes continuous harvesting without risking network IP blacklists or triggering CAPTCHA challenge walls.'
      )}
    </div>
    ${renderStandardFooter(7)}
  </div>
  `);

  // PAGE 8: LEAD FINDER RESULTS & STACKING (ZOOMED - LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Deep-Dive', '07', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Ledger Deep-Dive</span>
          <h2 class="page-title">Real-Time Lead Stacking &amp; Deduplication Ledger</h2>
          <p class="page-desc">High-density visual lead cards with automated rating, review counts, and instant CRM staging.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/finder',
        IMGS.lead_finder_full,
        'FIGURE 8.1: ENRICHED LEAD CARD LEDGER &amp; VERIFIED STATUS TAGS',
        'DATA REHYDRATION',
        '270px',
        ['Raw Attribute', 'Normalized Enterprise Storage Format', 'Indexing & Collision Rule', 'Enrichment Status'],
        [
          ['Company / Business Name', 'Trimmed Title Case (e.g., "Apex Digital Systems")', 'Normalized string distance comparison', 'Verified Active Business'],
          ['Phone Number', 'E.164 International Format (+91 98234 56789)', 'Unique composite key with country code', 'Direct Mobile / Corporate Desk'],
          ['Corporate Email', 'RFC 5322 Lowercase (contact@apexdigital.in)', 'Domain MX validated & verified', 'Primary Outreach Inbox'],
          ['Website / Domain', 'Normalized FQDN (https://apexdigital.in)', 'Canonical root domain extraction', 'Live Corporate Portal']
        ],
        [
          renderZoomCard(1, 'Triple-Key Deduplication', 'O(1) Collision Guard', 'Checks Normalized Phone (E.164), Domain FQDN, and Business Title before adding. Eliminates duplicate outreach and protects sales relationships.', 'blue'),
          renderZoomCard(2, 'Permanent Lead Stacking', 'Zero Data Loss Vault', 'Harvested leads stack permanently in the workspace; they are never wiped or reset. Builds an appreciating corporate database over time.', 'emerald'),
          renderZoomCard(3, 'Instant Batch Operations', 'Action Pipeline', 'Select all, bulk tag, export to formatted CSV, or push directly to a cold email sequence with a single click from the floating toolbar.', 'amber'),
          renderZoomCard(4, 'Data Quality Scorecard', 'Reputation Heuristics', 'Displays Google star rating (1.0-5.0), total review volume, operational opening status, and full street address for instant prospect qualification.', 'purple')
        ],
        'DATA INTEGRITY AUDIT',
        'Strovr creates a permanent audit record for each harvested contact with source attribution, extraction timestamp, and original Google Place ID, providing institutional proof of data provenance and legal compliance.'
      )}
    </div>
    ${renderStandardFooter(8)}
  </div>
  `);

  // PAGE 9: CSV INGESTION & EXPORT (LANDSCAPE)
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 01 Deep-Dive', '08', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Data Ingestion</span>
          <h2 class="page-title">Universal CSV Lead Ingestion &amp; Rehydration</h2>
          <p class="page-desc">Seamlessly import external lead lists, conference attendees, and purchased databases into Strovr.</p>
        </div>
      </div>

      ${renderShowcaseSplit(
        '/crm',
        IMGS.crm_contacts,
        'FIGURE 9.1: UNIFIED CONTACTS MANAGEMENT &amp; CSV IMPORT/EXPORT ENGINE',
        'SPREADSHEET WORKSPACE',
        '270px',
        ['Column Attribute', 'Required / Optional', 'Accepted Input Formats & Header Aliases', 'Auto-Enrichment Action'],
        [
          ['Company Name', 'Required', 'Company, Business, Organization, Account, Entity', 'Normalized to Title Case'],
          ['Email Address', 'Recommended', 'Email, E-mail, Mail, Contact Email, Work Email', 'RFC 5322 syntax validation'],
          ['Phone Number', 'Optional', 'Phone, Tel, Mobile, Contact Number, Telephone', 'Standardized to E.164 dialing format'],
          ['Website URL', 'Optional', 'Website, Web, URL, Domain, Link', 'Auto-prefixes https:// protocol'],
          ['Deal Stage', 'Optional', 'Stage, Status, Pipeline Stage, Column', 'Defaults to "Lead In" if unspecified']
        ],
        [
          renderZoomCard(1, 'Fuzzy Column Auto-Detection', 'CSV Parser', 'Strovr dynamically maps heterogeneous CSV headers into standard schema fields, auto-detecting variations like Company, Business Name, Tel, Phone, Email, and Website.', 'blue'),
          renderZoomCard(2, 'Safe Merge &amp; Rehydration', 'Conflict Resolver', 'When uploading CSV lists, Strovr matches existing records by normalized company name and phone, enriching missing fields without overwriting stage progress.', 'emerald'),
          renderZoomCard(3, 'Stage-Filtered Export Engine', 'CRM Sync', 'Export filtered subsets (e.g. only "Proposal Sent" or "Email Contacted") in clean, UTF-8 formatted CSV or Excel formats for immediate loading into external tools.', 'purple'),
          renderZoomCard(4, 'Audit Header Compatibility', 'Standard RFC 4180', 'Exports include full contact flags (Email Contacted, Phone Contacted), creation timestamps, deal stages, and operator assignments for compliance audit trails.', 'amber')
        ],
        'LEGACY LIST REHYDRATION',
        'Breathe new life into stale spreadsheet lists. Strovr\'s ingestion engine validates deliverability, formats telephone numbers for international dialing, and enriches missing website domains during batch upload.'
      )}
    </div>
    ${renderStandardFooter(9)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart2 };
