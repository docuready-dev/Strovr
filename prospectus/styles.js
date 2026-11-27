const CSS = `
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@page { size: 297mm 210mm; margin: 0; }
html, body {
  margin: 0; padding: 0; width: 297mm; height: 210mm; background: #0a0f1d;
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
  border-bottom: 1.5px solid #e2e8f0; padding-bottom: 5px; margin-bottom: 6px; flex-shrink: 0;
}
.header-left { display: flex; align-items: center; gap: 10px; }
.header-logo { height: 20px; width: auto; object-fit: contain; }
.header-sub { font-size: 9.5px; font-weight: 700; color: #64748b; letter-spacing: 0.8px; text-transform: uppercase; }
.header-right { display: flex; align-items: center; gap: 10px; }
.header-docuready { height: 16px; width: auto; object-fit: contain; opacity: 0.95; }
.header-badge {
  font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px;
  background: #f1f5f9; color: #334155; padding: 3px 9px; border-radius: 4px; border: 1px solid #cbd5e1;
}
.header-chapter { font-size: 10.5px; font-weight: 800; color: #c85a32; font-family: monospace; }

.footer {
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid #e2e8f0; padding-top: 5px; font-size: 9px; color: #64748b;
  font-weight: 500; letter-spacing: 0.3px; flex-shrink: 0; margin-top: auto;
}
.footer-left { display: flex; align-items: center; gap: 6px; }
.footer-icon { height: 11px; width: auto; object-fit: contain; display: inline-block; }
.footer-tag { font-family: monospace; color: #94a3b8; font-size: 9px; }
.footer-page { font-weight: 800; color: #0f172a; font-family: monospace; font-size: 9.5px; }

/* Content Area */
.page-content { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; gap: 6px; overflow: hidden; }

/* Titles */
.title-row { margin-bottom: 4px; flex-shrink: 0; display: flex; justify-content: space-between; align-items: flex-end; }
.title-left { flex: 1; }
.section-tag { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #c85a32; margin-bottom: 1px; display: block; }
.page-title { font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.4px; line-height: 1.18; margin: 0 0 2px 0; }
.page-desc { font-size: 11.5px; color: #475569; line-height: 1.4; margin: 0; }

/* VIEW 1: UI EXPERIENCE & OPERATIONAL SHOWCASE */
.view1-layout {
  display: grid; grid-template-columns: 1.34fr 1fr; gap: 14px; flex: 1; overflow: hidden; align-items: stretch;
}
.view1-main { display: flex; flex-direction: column; justify-content: flex-start; gap: 8px; overflow: hidden; }
.view1-sidebar { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; overflow: hidden; }

/* Browser Window Frame */
.browser-window {
  width: 100%; border: 1.5px solid #cbd5e1; border-radius: 6px; overflow: hidden;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08); background: #ffffff; flex-shrink: 0; display: flex; flex-direction: column;
}
.browser-bar {
  background: #0f172a; padding: 6px 12px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
}
.browser-dots { display: flex; gap: 5px; align-items: center; }
.browser-dots .dot { width: 7.5px; height: 7.5px; border-radius: 50%; display: inline-block; }
.browser-dots .dot.red { background: #ef4444; }
.browser-dots .dot.yellow { background: #f59e0b; }
.browser-dots .dot.green { background: #10b981; }
.browser-address {
  display: flex; align-items: center; gap: 5px; background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 4px; padding: 2.5px 12px;
  font-size: 8.5px; font-family: monospace; color: #cbd5e1; width: 52%; justify-content: center;
}
.browser-status { font-size: 8px; font-weight: 700; color: #10b981; letter-spacing: 0.6px; font-family: monospace; }
.browser-body { width: 100%; overflow: hidden; background: #f8fafc; height: 400px; }
.browser-body img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
.browser-caption {
  font-size: 8.5px; font-weight: 600; color: #475569; background: #f1f5f9;
  padding: 4px 12px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; flex-shrink: 0;
}

/* Metrics Ribbon */
.metrics-ribbon { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; flex-shrink: 0; }
.metric-box {
  background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 6px 10px; text-align: center;
}
.metric-val { font-size: 21px; font-weight: 800; color: #0f172a; letter-spacing: -0.3px; line-height: 1.1; }
.metric-val.highlight { color: #c85a32; }
.metric-lbl { font-size: 9px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px; }

/* Zoom Callout Stack & Cards */
.zoom-stack { display: flex; flex-direction: column; gap: 7px; }
.zoom-card {
  background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 5px; padding: 9px 12px;
  position: relative; border-left: 4px solid #c85a32;
}
.zoom-card.blue { border-left-color: #2563eb; }
.zoom-card.emerald { border-left-color: #059669; }
.zoom-card.purple { border-left-color: #7c3aed; }
.zoom-card.amber { border-left-color: #d97706; }
.zoom-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px; }
.zoom-pin {
  font-size: 9.5px; font-weight: 800; background: #c85a32; color: #ffffff;
  width: 17px; height: 17px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
}
.zoom-card.blue .zoom-pin { background: #2563eb; }
.zoom-card.emerald .zoom-pin { background: #059669; }
.zoom-card.purple .zoom-pin { background: #7c3aed; }
.zoom-card.amber .zoom-pin { background: #d97706; }
.zoom-label { font-size: 11.5px; font-weight: 700; color: #0f172a; flex: 1; margin-left: 6px; }
.zoom-spec { font-size: 9px; color: #64748b; font-family: monospace; font-weight: 600; }
.zoom-text { font-size: 10.8px; color: #334155; line-height: 1.42; margin: 0; }

/* Workflow Callout Box */
.workflow-box {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px; padding: 9px 13px;
  border-left: 4px solid #0f172a; flex-shrink: 0;
}
.workflow-title { font-size: 9.5px; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 2px; }
.workflow-text { font-size: 10.5px; color: #475569; line-height: 1.4; margin: 0; }

/* VIEW 2: TECHNICAL SPECIFICATIONS & STRATEGIC ROI */
.view2-layout {
  display: flex; flex-direction: column; gap: 14px; flex: 1; overflow: hidden; justify-content: space-between;
}
.view2-table {
  width: 100%; border-collapse: collapse; font-size: 11px; border: 1.5px solid #cbd5e1;
  border-radius: 5px; overflow: hidden; flex-shrink: 0;
}
.view2-table th {
  background: #0f172a; color: #ffffff; text-align: left; padding: 8.5px 14px; font-weight: 700;
  letter-spacing: 0.4px; font-size: 10.5px; text-transform: uppercase;
}
.view2-table td {
  padding: 8px 14px; border-bottom: 1px solid #e2e8f0; color: #334155; line-height: 1.45; font-size: 11px;
}
.view2-table tr:nth-child(even) td { background: #f8fafc; }
.view2-table tr:last-child td { border-bottom: none; }

.view2-bottom {
  display: grid; grid-template-columns: 1.28fr 1fr; gap: 14px; flex: 1; overflow: hidden; align-items: stretch;
}
.tech-card-stack { display: flex; flex-direction: column; gap: 10px; justify-content: flex-start; }
.tech-card {
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 5px; padding: 11px 15px;
  border-left: 4.5px solid #2563eb;
}
.tech-card-title { font-size: 12px; font-weight: 700; color: #0f172a; margin-bottom: 3px; }
.tech-card-text { font-size: 11px; color: #334155; line-height: 1.45; margin: 0; }

.view2-side { display: flex; flex-direction: column; gap: 10px; justify-content: flex-start; }
.roi-box {
  background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 12px 15px;
  border-left: 4.5px solid #c85a32; flex-shrink: 0;
}
.roi-box-title { font-size: 11px; font-weight: 800; color: #c85a32; text-transform: uppercase; letter-spacing: 0.7px; margin-bottom: 3px; }
.roi-box-text { font-size: 11px; color: #334155; line-height: 1.48; margin: 0; }

.compliance-badge-row { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; margin-top: 4px; }
.compliance-pill {
  font-size: 9.5px; font-weight: 700; color: #0f172a; background: #e2e8f0;
  padding: 4px 10px; border-radius: 4px; border: 1px solid #cbd5e1;
}

/* Cover Styling (Landscape) */
.page.cover {
  background: #0a0f1d; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
.cover-top { display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
.cover-logo { height: 38px; width: auto; object-fit: contain; }
.cover-crest { height: 32px; width: auto; object-fit: contain; }

.cover-split {
  display: grid; grid-template-columns: 1.35fr 1fr; gap: 24px; align-items: center; flex: 1; margin: auto 0;
}
.cover-dossier-pill {
  display: inline-block; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px;
  color: #f59e0b; background: rgba(245, 158, 11, 0.12); padding: 5px 12px; border-radius: 4px;
  border: 1px solid rgba(245, 158, 11, 0.35); margin-bottom: 12px;
}
.cover-title {
  font-size: 30px; font-weight: 900; color: #ffffff; letter-spacing: -0.8px; line-height: 1.15; margin: 4px 0 12px 0;
}
.cover-title span { color: #c85a32; }
.cover-sub {
  font-size: 13.5px; color: #cbd5e1; line-height: 1.52; font-weight: 400; margin: 0;
}
.cover-specs-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
}
.cover-spec-card {
  background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 6px; padding: 12px 14px;
}
.cover-spec-num { font-size: 20px; font-weight: 800; color: #38bdf8; font-family: monospace; }
.cover-spec-lbl { font-size: 9.5px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-top: 3px; }

.cover-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 10px;
  display: flex; justify-content: space-between; align-items: flex-end; font-size: 9px; color: #94a3b8; flex-shrink: 0;
}

/* Back Cover (Landscape) */
.page.back-cover {
  background: #0a0f1d; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
`;

module.exports = { CSS };