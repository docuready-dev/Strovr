const { IMGS } = require('./assets');

function renderStandardHeader(sectionBadge, chapterNum, logoImg) {
  return `
    <div class="header">
      <div class="header-left">
        <img src="${logoImg}" class="header-logo" alt="Strovr Logo" />
        <span class="header-sub">Enterprise Revenue Operating System</span>
      </div>
      <div class="header-right">
        <img src="${IMGS.docuready_black}" class="header-docuready" alt="DocuReady" />
        <span class="header-badge">${sectionBadge}</span>
        <span class="header-chapter">CH. ${chapterNum}</span>
      </div>
    </div>
  `;
}

function renderStandardFooter(pageNum, totalPages = 36) {
  return `
    <div class="footer">
      <div class="footer-left">
        <img src="${IMGS.docuready_icon}" class="footer-icon" alt="dr" />
        <span>CONFIDENTIAL &amp; PROPRIETARY — DOCUREADY ENTERPRISE 2026</span>
      </div>
      <div class="footer-tag">strovr.space | B2B Acquisition Infrastructure</div>
      <div class="footer-page">Page ${pageNum} of ${totalPages}</div>
    </div>
  `;
}

function renderBrowserFrame(url, imgData, captionLeft, captionRight, height = '385px') {
  return `
    <div class="browser-window">
      <div class="browser-bar">
        <div class="browser-dots">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <div class="browser-address">
          <svg viewBox="0 0 24 24" width="8" height="8" stroke="currentColor" stroke-width="2.5" fill="none" style="margin-right: 4px; display: inline-block; vertical-align: middle;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          <span>https://strovr.space${url}</span>
        </div>
        <div class="browser-status">LIVE ENTERPRISE INSTANCE</div>
      </div>
      <div class="browser-body" style="height: ${height};">
        <img src="${imgData}" alt="Strovr UI Interface" />
      </div>
      <div class="browser-caption">
        <span>${captionLeft}</span>
        <span style="font-family: monospace; color: #64748b;">${captionRight}</span>
      </div>
    </div>
  `;
}

function renderZoomCard(pinNum, label, spec, text, color = '') {
  return `
    <div class="zoom-card ${color}">
      <div class="zoom-card-top">
        <span class="zoom-pin">${pinNum}</span>
        <span class="zoom-label">${label}</span>
        ${spec ? `<span class="zoom-spec">${spec}</span>` : ''}
      </div>
      <p class="zoom-text">${text}</p>
    </div>
  `;
}

function renderMetricsRibbon(items) {
  let boxes = items.map(it => `
    <div class="metric-box">
      <div class="metric-val ${it.highlight ? 'highlight' : ''}">${it.val}</div>
      <div class="metric-lbl">${it.lbl}</div>
    </div>
  `).join('');
  return `<div class="metrics-ribbon">${boxes}</div>`;
}

function renderTechCard(title, text, color = '') {
  return `
    <div class="tech-card" ${color ? `style="border-left-color: ${color};"` : ''}>
      <div class="tech-card-title">${title}</div>
      <p class="tech-card-text">${text}</p>
    </div>
  `;
}

function renderView1(url, imgData, captionLeft, captionRight, metrics, zoomCards, workflowTitle, workflowText, height = '385px') {
  const browserFrame = renderBrowserFrame(url, imgData, captionLeft, captionRight, height);
  const metricsHtml = renderMetricsRibbon(metrics);
  const cardsHtml = zoomCards.join('\n');
  const workflowHtml = workflowTitle ? `
    <div class="workflow-box">
      <div class="workflow-title">${workflowTitle}</div>
      <p class="workflow-text">${workflowText}</p>
    </div>
  ` : '';

  return `
    <div class="view1-layout">
      <div class="view1-main">
        ${browserFrame}
      </div>
      <div class="view1-sidebar">
        ${metricsHtml}
        <div class="zoom-stack">
          ${cardsHtml}
        </div>
        ${workflowHtml}
      </div>
    </div>
  `;
}

function renderView2(tableHeaders, tableRows, techCards, roiTitle, roiText, complianceBadges = []) {
  let ths = tableHeaders.map(h => `<th>${h}</th>`).join('');
  let trs = tableRows.map(r => {
    let tds = r.map(c => `<td>${c}</td>`).join('');
    return `<tr>${tds}</tr>`;
  }).join('');
  const tableHtml = `
    <table class="view2-table">
      <thead><tr>${ths}</tr></thead>
      <tbody>${trs}</tbody>
    </table>
  `;

  const techCardsHtml = techCards.join('\n');
  const badgesHtml = complianceBadges.length > 0 ? `
    <div class="compliance-badge-row">
      ${complianceBadges.map(b => `<span class="compliance-pill">${b}</span>`).join('')}
    </div>
  ` : '';

  const roiHtml = `
    <div class="roi-box">
      <div class="roi-box-title">${roiTitle}</div>
      <p class="roi-box-text">${roiText}</p>
    </div>
  `;

  return `
    <div class="view2-layout">
      ${tableHtml}
      <div class="view2-bottom">
        <div class="tech-card-stack">
          ${techCardsHtml}
        </div>
        <div class="view2-side">
          ${roiHtml}
          ${badgesHtml}
        </div>
      </div>
    </div>
  `;
}

module.exports = {
  renderStandardHeader,
  renderStandardFooter,
  renderBrowserFrame,
  renderZoomCard,
  renderMetricsRibbon,
  renderTechCard,
  renderView1,
  renderView2
};