function renderStandardHeader(sectionBadge, chapterNum, logoImg) {
  return `
    <div class="header">
      <div class="header-left">
        <img src="${logoImg}" class="header-logo" alt="Strovr Logo" />
        <span class="header-sub">Enterprise Revenue Operating System</span>
      </div>
      <div class="header-right">
        <span class="header-badge">${sectionBadge}</span>
        <span class="header-chapter">CH. ${chapterNum}</span>
      </div>
    </div>
  `;
}

function renderStandardFooter(pageNum) {
  return `
    <div class="footer">
      <div class="footer-left">CONFIDENTIAL &amp; PROPRIETARY — DOCUREADY ENTERPRISE 2026</div>
      <div class="footer-tag">strovr.space | B2B Acquisition Infrastructure</div>
      <div class="footer-page">Page ${pageNum} of 32</div>
    </div>
  `;
}

function renderBrowserFrame(url, imgData, captionLeft, captionRight, height = '240px') {
  return `
    <div class="browser-window">
      <div class="browser-bar">
        <div class="browser-dots">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <div class="browser-address">
          <svg viewBox="0 0 24 24" width="8" height="8" stroke="currentColor" stroke-width="2.5" fill="none" style="margin-right: 3px; display: inline-block; vertical-align: middle;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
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

function renderTable(headers, rows) {
  let ths = headers.map(h => `<th>${h}</th>`).join('');
  let trs = rows.map(r => {
    let tds = r.map(c => `<td>${c}</td>`).join('');
    return `<tr>${tds}</tr>`;
  }).join('');
  return `
    <table class="prospectus-table">
      <thead><tr>${ths}</tr></thead>
      <tbody>${trs}</tbody>
    </table>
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

module.exports = {
  renderStandardHeader,
  renderStandardFooter,
  renderBrowserFrame,
  renderZoomCard,
  renderTable,
  renderMetricsRibbon
};
