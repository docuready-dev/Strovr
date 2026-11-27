const { renderStandardHeader, renderStandardFooter, renderZoomCard, renderView1, renderView2, renderTechCard } = require('./helpers');

function getPagesPart3(IMGS) {
  let pages = [];

  // PAGE 10: MODULE 02 - VIEW 1: CENTRAL AUDIENCE LEDGER & STAGING HUB
  pages.push(`
  <div class="page">
    ${renderStandardHeader('Core Engine 02', '07', IMGS.logo)}
    <div class="page-content">
      <div class="title-row">
        <div class="title-left">
          <span class="section-tag">Audience Intelligence — View 1: Interface &amp; Operations</span>
          <h2 class="page-title">Central Audience Ledger &amp; Prospect Qualification Interface</h2>
          <p class="page-desc">High-density unified audience directory with multi-channel contact flags, rating heuristics, and instant CRM staging.</p>
        </div>
      </div>

      ${renderView1(
        '/audience',
        IMGS.crm_contacts,
        'FIGURE 10.1: CENTRAL AUDIENCE DIRECTORY &amp; MULTI-CHANNEL QUALIFICATION LEDGER',
        'AUDIENCE LEDGER INTERFACE',
        [
          { val: '10,000+', lbl: 'Contact Vault Capacity', highlight: false },
          { val: '0%', lbl: 'Duplicate Overlaps', highlight: true }
        ],
        [
          renderZoomCard(1, 'Triple-Key Deduplication', 'Collision Guard', 'Checks Normalized Phone (E.164), Domain FQDN, and Business Title before adding. Eliminates duplicate outreach and protects client and prospect relationships.', 'blue'),
          renderZoomCard(2, 'Permanent Lead Stacking', 'Zero Data Loss Vault', 'Harvested leads stack permanently in the workspace; they are never wiped or reset at the end of a billing month, building an appreciating asset base.', 'emerald'),
          renderZoomCard(3, 'Multi-Channel Contact Tracking', 'Channel Telemetry', 'Instantly tracks outreach status across channels: Email Contacted, Telephonic Contacted, and In-Person Follow-up flags ensure clear pipeline attribution.', 'purple')
        ],
        'AUDIENCE QUALIFICATION WORKFLOW',
        'Sales reps can filter the entire audience by city, industry tag, review count, or contact status, staging targeted groups of 50–500 prospects into cold email sequences or CRM stages with a single click.'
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
          <span class="section-tag">Audience Intelligence — View 2: Specifications &amp; Data Governance</span>
          <h2 class="page-title">Audience Data Schema, Permanent Stacking &amp; Data Governance</h2>
          <p class="page-desc">Comprehensive data normalization schemas, collision rules, and compliance data governance models.</p>
        </div>
      </div>

      ${renderView2(
        ['Raw Ingested Attribute', 'Normalized Enterprise Format', 'Indexing & Collision Rule', 'Enrichment Status'],
        [
          ['Company / Business Name', 'Trimmed Title Case (e.g., "Apex Digital Systems")', 'Normalized string distance comparison', 'Verified Active Business'],
          ['Phone Number', 'E.164 International Format (+91 98234 56789)', 'Unique composite key with country code', 'Direct Mobile / Corporate Desk'],
          ['Corporate Email', 'RFC 5322 Lowercase (contact@apexdigital.in)', 'Domain MX validated & verified', 'Primary Outreach Inbox'],
          ['Website / Domain', 'Normalized FQDN (https://apexdigital.in)', 'Canonical root domain extraction', 'Live Corporate Portal'],
          ['Outreach Status Flags', 'Boolean Flags (Email / Telephonic)', 'State persisted across all CRM sheets', 'Active Campaign Telemetry']
        ],
        [
          renderTechCard('IndexedDB High-Speed Indexing', 'Contacts are indexed locally using browser IndexedDB v3 with composite multi-column indexes. Search queries across 10,000+ business records return results in under 12 milliseconds without server roundtrips.', '#2563eb'),
          renderTechCard('Permanent Token Asset Security', 'Every token spent converts directly into an owned, permanent database record. Unlike SaaS databases that revoke data access upon subscription cancellation, Strovr records remain your perpetual property.', '#059669')
        ],
        'DATA RETENTION &amp; ASSET ACCRETION',
        'Strovr turns outbound prospecting from an ephemeral monthly operational expense into an appreciating institutional data asset. An enterprise team harvesting 2,000 leads monthly builds a proprietary 24,000-contact verified database each year.',
        ['Right to Erasure', 'Zero Third-Party Trackers', 'Permanent Asset Stacking', 'CAN-SPAM Compliant']
      )}
    </div>
    ${renderStandardFooter(11, 36)}
  </div>
  `);

  return pages;
}

module.exports = { getPagesPart3 };