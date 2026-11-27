const { renderStandardHeader, renderStandardFooter, renderFeatureItem, renderView1, renderView2, renderSpecCard } = require('./helpers');

function getPagesPart3(IMGS) {
  let pages = [];

  // PAGE 10: MODULE 02 - VIEW 1: CENTRAL AUDIENCE LEDGER & STAGING HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 02', '07', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Audience Management: Interface and Operations</span>
          <h2 class="page-title">Central Audience Directory and Prospect Qualification Interface</h2>
          <p class="page-desc">High-density contact ledger featuring multi-channel outreach tracking, quality indicators, and direct CRM staging.</p>
        </div>
      </div>

      ${renderView1(
        '/audience',
        IMGS.crm_contacts,
        'FIGURE 10.1: CENTRAL AUDIENCE DIRECTORY AND CONTACT QUALIFICATION VIEW',
        'AUDIENCE LEDGER INTERFACE',
        [
          { val: '10,000+', lbl: 'Contact Storage Capacity', highlight: false },
          { val: '0%', lbl: 'Duplicate Overlaps', highlight: true }
        ],
        [
          renderFeatureItem(1, 'Triple-Key Deduplication', 'Collision Guard', 'Validates Normalized Phone (E.164), Domain Root, and Company Name before storing new leads, preventing duplicate outreach across concurrent campaigns.'),
          renderFeatureItem(2, 'Persistent Contact Storage', 'Data Retention', 'Harvested contacts remain permanently stored within the workspace database without end-of-month expirations or mandatory credit consumption deadlines.'),
          renderFeatureItem(3, 'Multi-Channel Contact Status', 'Outreach Telemetry', 'Tracks outreach history directly within the directory: Email Contacted, Phone Contacted, and Follow-up Needed flags maintain clear team visibility.')
        ],
        'AUDIENCE QUALIFICATION WORKFLOW',
        'Sales reps can filter stored contacts by city, industry tag, review count, or contact status, staging targeted batches of 50 to 500 prospects into active outreach cadences or pipeline stages with a single click.'
      )}
    </div>
    ${renderStandardFooter(10, 36)}
  </div>
  `);

  // PAGE 11: MODULE 02 - VIEW 2: DATA SCHEMA, MULTI-TOKEN STACKING & GOVERNANCE
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 02 Architecture', '07', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Audience Management: Specifications and Data Governance</span>
          <h2 class="page-title">Audience Data Schemas, Token Balance Retention and Privacy Rules</h2>
          <p class="page-desc">Comprehensive data normalization specifications, search indexing mechanics, and data privacy policies.</p>
        </div>
      </div>

      ${renderView2(
        ['Ingested Attribute', 'Normalized Enterprise Format', 'Indexing and Collision Rule', 'Enrichment Status'],
        [
          ['Company Name', 'Trimmed Title Case (e.g. "Apex Digital Systems")', 'Normalized string distance comparison', 'Verified Active Business'],
          ['Phone Number', 'E.164 International Format (+91 98234 56789)', 'Unique composite key with country code', 'Direct Business Desk'],
          ['Corporate Email', 'RFC 5322 Lowercase (contact@apexdigital.in)', 'Domain MX validated and checked', 'Primary Outreach Inbox'],
          ['Website Domain', 'Normalized FQDN (https://apexdigital.in)', 'Canonical root domain extraction', 'Live Corporate Portal'],
          ['Outreach Status Flags', 'Boolean Flags (Email / Phone Contacted)', 'State synchronized across all CRM views', 'Active Campaign History']
        ],
        [
          renderSpecCard('High-Speed Client Search Indexing', 'Contacts are indexed within IndexedDB v3 using composite keys. Full-text search and filtering across 10,000+ local records completes in under 15 milliseconds without external server lag.'),
          renderSpecCard('Permanent Token Balance Security', 'Tokens spent convert directly into permanent database entries. Data remains accessible in your workspace regardless of future subscription status changes.')
        ],
        'DATA VALUE AND RETENTION',
        'Strovr shifts outbound prospecting from a temporary recurring expense to an owned, cumulative data asset. An enterprise team extracting 2,000 leads per month builds a permanent verified database of 24,000 corporate accounts annually.',
        ['Right to Erasure', 'Zero Third-Party Trackers', 'Permanent Record Stacking', 'CAN-SPAM Compliant']
      )}
    </div>
    ${renderStandardFooter(11, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart3 };