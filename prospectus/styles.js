const CSS = `
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@page { size: 297mm 210mm; margin: 0; }
html, body {
  margin: 0; padding: 0; width: 297mm; height: 210mm; background: #0f172a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #1e293b; -webkit-font-smoothing: antialiased;
}
.page {
  width: 297mm; height: 210mm; max-height: 210mm; overflow: hidden;
  page-break-after: always; page-break-inside: avoid;
  position: relative; background: #ffffff;
  padding: 7mm 12mm 6mm 12mm; display: flex; flex-direction: column; justify-content: flex-start;
}

/* Header & Footer */
.header {
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; margin-bottom: 6px; flex-shrink: 0;
}
.header-left { display: flex; align-items: center; gap: 10px; }
.header-logo { height: 20px; width: auto; object-fit: contain; }
.header-sub { font-size: 9px; font-weight: 600; color: #64748b; letter-spacing: 0.5px; text-transform: uppercase; }
.header-right { display: flex; align-items: center; gap: 10px; }
.header-docuready { height: 16px; width: auto; object-fit: contain; opacity: 0.95; }
.header-badge {
  font-size: 9px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
  background: #f8fafc; color: #475569; padding: 3px 8px; border-radius: 3px; border: 1px solid #e2e8f0;
}
.header-chapter { font-size: 10px; font-weight: 700; color: #0f172a; }

.footer {
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid #e2e8f0; padding-top: 5px; font-size: 9px; color: #64748b;
  font-weight: 500; flex-shrink: 0; margin-top: auto;
}
.footer-left { display: flex; align-items: center; gap: 6px; }
.footer-icon { height: 11px; width: auto; object-fit: contain; display: inline-block; }
.footer-tag { color: #64748b; font-size: 9px; }
.footer-page { font-weight: 700; color: #0f172a; font-size: 9px; }

/* Content Area */
.page-content { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; gap: 6px; overflow: hidden; }

/* Titles */
.title-row { margin-bottom: 4px; flex-shrink: 0; display: flex; justify-content: space-between; align-items: flex-end; }
.title-left { flex: 1; }
.section-tag { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #c85a32; margin-bottom: 1px; display: block; }
.page-title { font-size: 20px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.2; margin: 0 0 2px 0; }
.page-desc { font-size: 11px; color: #475569; line-height: 1.45; margin: 0; }

/* VIEW 1: UI EXPERIENCE & OPERATIONAL SHOWCASE */
.view1-layout {
  display: grid; grid-template-columns: 1.34fr 1fr; gap: 14px; flex: 1; overflow: hidden; align-items: stretch;
}
.view1-main { display: flex; flex-direction: column; justify-content: flex-start; gap: 8px; overflow: hidden; }
.view1-sidebar { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; overflow: hidden; }

/* Browser Window Frame (Clean Neutral Corporate Style) */
.browser-window {
  width: 100%; border: 1px solid #cbd5e1; border-radius: 4px; overflow: hidden;
  background: #ffffff; flex-shrink: 0; display: flex; flex-direction: column;
}
.browser-bar {
  background: #1e293b; padding: 6px 12px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
}
.browser-controls { display: flex; gap: 5px; align-items: center; }
.browser-controls .control-dot { width: 6px; height: 6px; border-radius: 50%; background: #475569; display: inline-block; }
.browser-address {
  display: flex; align-items: center; gap: 5px; background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 3px; padding: 2.5px 12px;
  font-size: 8.5px; font-family: monospace; color: #cbd5e1; width: 60%; justify-content: center;
}
.browser-label { font-size: 8px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; }
.browser-body { width: 100%; overflow: hidden; background: #f8fafc; height: 400px; }
.browser-body img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
.browser-caption {
  font-size: 8.5px; font-weight: 500; color: #64748b; background: #f8fafc;
  padding: 4px 12px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; flex-shrink: 0;
}

/* Metrics Summary Bar */
.metrics-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; flex-shrink: 0; }
.metric-card {
  background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 8px 12px; text-align: left;
}
.metric-val { font-size: 20px; font-weight: 700; color: #0f172a; line-height: 1.1; }
.metric-val.highlight { color: #c85a32; }
.metric-lbl { font-size: 9px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.4px; margin-top: 2px; }

/* Clean Editorial Feature Items (No colored borders, no circular pins) */
.feature-stack { display: flex; flex-direction: column; gap: 7px; }
.feature-item {
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 4px; padding: 8px 12px;
}
.feature-top { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 2px; }
.feature-title-wrap { display: flex; align-items: baseline; gap: 6px; }
.feature-num { font-size: 11px; font-weight: 700; color: #c85a32; }
.feature-title { font-size: 11.5px; font-weight: 700; color: #0f172a; }
.feature-tag { font-size: 8.5px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.4px; }
.feature-text { font-size: 10.5px; color: #334155; line-height: 1.45; margin: 0; }

/* Operational Callout (Clean Editorial Box) */
.callout-block {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 9px 12px; flex-shrink: 0;
}
.callout-title { font-size: 9.5px; font-weight: 700; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
.callout-text { font-size: 10.5px; color: #475569; line-height: 1.4; margin: 0; }

/* VIEW 2: TECHNICAL SPECIFICATIONS & ECONOMIC ANALYSIS */
.view2-layout {
  display: flex; flex-direction: column; gap: 12px; flex: 1; overflow: hidden; justify-content: space-between;
}
.spec-table {
  width: 100%; border-collapse: collapse; font-size: 10.5px; border: 1px solid #cbd5e1;
  border-radius: 4px; overflow: hidden; flex-shrink: 0;
}
.spec-table th {
  background: #0f172a; color: #ffffff; text-align: left; padding: 8px 14px; font-weight: 600;
  letter-spacing: 0.3px; font-size: 10px; text-transform: uppercase;
}
.spec-table td {
  padding: 8px 14px; border-bottom: 1px solid #e2e8f0; color: #334155; line-height: 1.42; font-size: 10.5px;
}
.spec-table tr:nth-child(even) td { background: #f8fafc; }
.spec-table tr:last-child td { border-bottom: none; }

.view2-bottom {
  display: grid; grid-template-columns: 1.28fr 1fr; gap: 14px; flex: 1; overflow: hidden; align-items: stretch;
}
.spec-cards-col { display: flex; flex-direction: column; gap: 10px; justify-content: flex-start; }
.spec-card {
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 4px; padding: 11px 14px;
}
.spec-card-title { font-size: 11.5px; font-weight: 700; color: #0f172a; margin-bottom: 3px; }
.spec-card-text { font-size: 10.5px; color: #334155; line-height: 1.45; margin: 0; }

.spec-summary-col { display: flex; flex-direction: column; gap: 10px; justify-content: flex-start; }
.impact-card {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 11px 14px; flex-shrink: 0;
}
.impact-title { font-size: 10.5px; font-weight: 700; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 3px; }
.impact-text { font-size: 10.5px; color: #334155; line-height: 1.48; margin: 0; }

.badge-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 4px; }
.badge-pill {
  font-size: 9px; font-weight: 600; color: #334155; background: #e2e8f0;
  padding: 3.5px 8px; border-radius: 3px; border: 1px solid #cbd5e1;
}

/* Cover Styling (Landscape - S-1 / Annual Report Style) */
.page.cover {
  background: #0f172a; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
.cover-top { display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
.cover-logo { height: 38px; width: auto; object-fit: contain; }
.cover-crest { height: 32px; width: auto; object-fit: contain; }

.cover-split {
  display: grid; grid-template-columns: 1.35fr 1fr; gap: 28px; align-items: center; flex: 1; margin: auto 0;
}
.cover-tag {
  display: inline-block; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.2px;
  color: #f59e0b; margin-bottom: 10px;
}
.cover-title {
  font-size: 28px; font-weight: 800; color: #ffffff; letter-spacing: -0.6px; line-height: 1.18; margin: 4px 0 12px 0;
}
.cover-title span { color: #c85a32; }
.cover-sub {
  font-size: 12.5px; color: #94a3b8; line-height: 1.55; font-weight: 400; margin: 0;
}
.cover-stats-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;
}
.cover-stat-box {
  border-top: 2px solid #334155; padding-top: 10px;
}
.cover-stat-num { font-size: 22px; font-weight: 700; color: #ffffff; }
.cover-stat-lbl { font-size: 9.5px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 3px; }

.cover-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 10px;
  display: flex; justify-content: space-between; align-items: flex-end; font-size: 9px; color: #94a3b8; flex-shrink: 0;
}

/* Back Cover (Landscape) */
.page.back-cover {
  background: #0f172a; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
`;

module.exports = { CSS };