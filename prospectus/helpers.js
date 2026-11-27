const { IMGS } = require('./assets');

function renderStandardHeader(sectionName, chapterNum, logoImg) {
  let img = logoImg || IMGS.logo;
  let title = sectionName || '';
  title = title.replace(/Core Engine \d+\s*(Deep-Dive|Architecture)?/gi, '').trim();

  return `
    <div class="header">
      <div class="header-left">
        <img src="${img}" class="header-logo" alt="Strovr Logo" />
        <span class="header-sub">Enterprise Revenue Platform</span>
      </div>
      <div class="header-right">
        ${title ? `<span class="header-section-title">${title}</span>` : ''}
        <img src="${IMGS.docuready_black}" class="header-docuready" alt="DocuReady" />
      </div>
    </div>
  `;
}

function renderStandardFooter(pageNum, totalPages = 36) {
  return `
    <div class="footer">
      <div class="footer-left">
        <img src="${IMGS.docuready_icon}" class="footer-icon" alt="dr" />
        <span>CONFIDENTIAL AND PROPRIETARY | DOCUREADY ENTERPRISE 2026</span>
      </div>
      <div class="footer-tag">strovr.space | Commercial Prospectus</div>
      <div class="footer-page">Page ${pageNum} of ${totalPages}</div>
    </div>
  `;
}

function renderBrowserFrame(url, imgData, captionLeft, captionRight, height = '400px') {
  return `
    <div class="browser-window">
      <div class="browser-bar">
        <div class="browser-controls">
          <span class="control-dot"></span>
          <span class="control-dot"></span>
          <span class="control-dot"></span>
        </div>
        <div class="browser-address">
          <svg viewBox="0 0 24 24" width="8" height="8" stroke="currentColor" stroke-width="2.5" fill="none" style="margin-right: 4px; display: inline-block; vertical-align: middle;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          <span>https://strovr.space${url}</span>
        </div>
        <div class="browser-label">STROVR APPLICATION CONSOLE</div>
      </div>
      <div class="browser-body" style="height: ${height};">
        <img src="${imgData}" alt="Strovr Interface" />
      </div>
      <div class="browser-caption">
        <span>${captionLeft}</span>
        <span style="font-family: monospace; color: #64748b;">${captionRight}</span>
      </div>
    </div>
  `;
}

function renderFeatureItem(num, title, spec, text) {
  return `
    <div class="feature-item">
      <div class="feature-top">
        <div class="feature-title-wrap">
          <span class="feature-num">${num}.</span>
          <span class="feature-title">${title}</span>
        </div>
        ${spec ? `<span class="feature-tag">${spec}</span>` : ''}
      </div>
      <p class="feature-text">${text}</p>
    </div>
  `;
}

function renderMetricsRow(items) {
  let cards = items.map(it => `
    <div class="metric-card">
      <div class="metric-val ${it.highlight ? 'highlight' : ''}">${it.val}</div>
      <div class="metric-lbl">${it.lbl}</div>
    </div>
  `).join('');
  return `<div class="metrics-row">${cards}</div>`;
}

function renderSpecCard(title, text) {
  return `
    <div class="spec-card">
      <div class="spec-card-title">${title}</div>
      <p class="spec-card-text">${text}</p>
    </div>
  `;
}

function renderView1(url, imgData, captionLeft, captionRight, metrics, featureItems, calloutTitle, calloutText, height = '400px') {
  const browserFrame = renderBrowserFrame(url, imgData, captionLeft, captionRight, height);
  const metricsHtml = renderMetricsRow(metrics);
  const itemsHtml = featureItems.join('\n');
  const calloutHtml = calloutTitle ? `
    <div class="callout-block">
      <div class="callout-title">${calloutTitle}</div>
      <p class="callout-text">${calloutText}</p>
    </div>
  ` : '';

  return `
    <div class="view1-layout">
      <div class="view1-main">
        ${browserFrame}
      </div>
      <div class="view1-sidebar">
        ${metricsHtml}
        <div class="feature-stack">
          ${itemsHtml}
        </div>
        ${calloutHtml}
      </div>
    </div>
  `;
}

function renderView2(tableHeaders, tableRows, specCards, impactTitle, impactText, badges = []) {
  let ths = tableHeaders.map(h => `<th>${h}</th>`).join('');
  let trs = tableRows.map(r => {
    let tds = r.map(c => `<td>${c}</td>`).join('');
    return `<tr>${tds}</tr>`;
  }).join('');
  const tableHtml = `
    <table class="spec-table">
      <thead><tr>${ths}</tr></thead>
      <tbody>${trs}</tbody>
    </table>
  `;

  const cardsHtml = specCards.join('\n');
  const badgeHtml = badges.length > 0 ? `
    <div class="badge-row">
      ${badges.map(b => `<span class="badge-pill">${b}</span>`).join('')}
    </div>
  ` : '';

  const impactHtml = `
    <div class="impact-card">
      <div class="impact-title">${impactTitle}</div>
      <p class="impact-text">${impactText}</p>
    </div>
  `;

  return `
    <div class="view2-layout">
      ${tableHtml}
      <div class="view2-bottom">
        <div class="spec-cards-col">
          ${cardsHtml}
        </div>
        <div class="spec-summary-col">
          ${impactHtml}
          ${badgeHtml}
        </div>
      </div>
    </div>
  `;
}

module.exports = {
  renderStandardHeader,
  renderStandardFooter,
  renderBrowserFrame,
  renderFeatureItem,
  renderMetricsRow,
  renderSpecCard,
  renderView1,
  renderView2
};