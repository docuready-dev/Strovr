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
  padding: 7mm 11mm 6mm 11mm; display: flex; flex-direction: column; justify-content: flex-start;
}

/* Header & Footer */
.header {
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 5px; flex-shrink: 0;
}
.header-left { display: flex; align-items: center; gap: 8px; }
.header-logo { height: 17px; width: auto; object-fit: contain; }
.header-sub { font-size: 8px; font-weight: 700; color: #64748b; letter-spacing: 0.8px; text-transform: uppercase; }
.header-right { display: flex; align-items: center; gap: 8px; }
.header-docuready { height: 14px; width: auto; object-fit: contain; opacity: 0.95; }
.header-badge {
  font-size: 7.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
  background: #f1f5f9; color: #334155; padding: 2.5px 8px; border-radius: 4px; border: 1px solid #cbd5e1;
}
.header-chapter { font-size: 9px; font-weight: 800; color: #c85a32; font-family: monospace; }

.footer {
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid #e2e8f0; padding-top: 4px; font-size: 7.5px; color: #64748b;
  font-weight: 500; letter-spacing: 0.3px; flex-shrink: 0; margin-top: auto;
}
.footer-left { display: flex; align-items: center; gap: 5px; }
.footer-icon { height: 9.5px; width: auto; object-fit: contain; display: inline-block; }
.footer-tag { font-family: monospace; color: #94a3b8; }
.footer-page { font-weight: 700; color: #0f172a; font-family: monospace; }

/* Content Area */
.page-content { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; gap: 5px; overflow: hidden; }

/* Titles */
.title-row { margin-bottom: 4px; flex-shrink: 0; display: flex; justify-content: space-between; align-items: flex-end; }
.title-left { flex: 1; }
.section-tag { font-size: 8px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #c85a32; margin-bottom: 1px; display: block; }
.page-title { font-size: 15px; font-weight: 800; color: #0f172a; letter-spacing: -0.4px; line-height: 1.15; margin: 0 0 2px 0; }
.page-desc { font-size: 8.5px; color: #475569; line-height: 1.3; margin: 0; }

/* 2-Column Split for Showcase Pages */
.showcase-split {
  display: grid; grid-template-columns: 1.28fr 1fr; gap: 10px; flex: 1; overflow: hidden; align-items: start;
}
.split-left { display: flex; flex-direction: column; justify-content: flex-start; gap: 6px; overflow: hidden; }
.split-right { display: flex; flex-direction: column; justify-content: flex-start; gap: 6px; overflow: hidden; }

/* Browser Window Frame */
.browser-window {
  width: 100%; border: 1px solid #cbd5e1; border-radius: 5px; overflow: hidden;
  box-shadow: 0 3px 8px rgba(15, 23, 42, 0.06); background: #ffffff; flex-shrink: 0;
}
.browser-bar {
  background: #0f172a; padding: 4px 8px; display: flex; align-items: center; justify-content: space-between;
}
.browser-dots { display: flex; gap: 4px; align-items: center; }
.browser-dots .dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.browser-dots .dot.red { background: #ef4444; }
.browser-dots .dot.yellow { background: #f59e0b; }
.browser-dots .dot.green { background: #10b981; }
.browser-address {
  display: flex; align-items: center; gap: 4px; background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 3px; padding: 1.5px 8px;
  font-size: 7px; font-family: monospace; color: #cbd5e1; width: 48%; justify-content: center;
}
.browser-status { font-size: 6.5px; font-weight: 700; color: #10b981; letter-spacing: 0.5px; font-family: monospace; }
.browser-body { width: 100%; overflow: hidden; background: #f8fafc; }
.browser-body img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
.browser-caption {
  font-size: 7px; font-weight: 600; color: #475569; background: #f1f5f9;
  padding: 2.5px 8px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between;
}

/* Zoom Callout Stack & Cards */
.zoom-stack { display: flex; flex-direction: column; gap: 5px; }
.zoom-card {
  background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 5px 8px;
  position: relative; border-left: 3.5px solid #c85a32;
}
.zoom-card.blue { border-left-color: #2563eb; }
.zoom-card.emerald { border-left-color: #059669; }
.zoom-card.purple { border-left-color: #7c3aed; }
.zoom-card.amber { border-left-color: #d97706; }
.zoom-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px; }
.zoom-pin {
  font-size: 7.5px; font-weight: 800; background: #c85a32; color: #ffffff;
  width: 13px; height: 13px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
}
.zoom-card.blue .zoom-pin { background: #2563eb; }
.zoom-card.emerald .zoom-pin { background: #059669; }
.zoom-card.purple .zoom-pin { background: #7c3aed; }
.zoom-card.amber .zoom-pin { background: #d97706; }
.zoom-label { font-size: 8.5px; font-weight: 700; color: #0f172a; flex: 1; margin-left: 5px; }
.zoom-spec { font-size: 6.8px; color: #64748b; font-family: monospace; font-weight: 600; }
.zoom-text { font-size: 7.5px; color: #334155; line-height: 1.35; margin: 0; }

/* Strategic ROI Callout Box */
.roi-box {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 6px 9px;
  border-left: 3.5px solid #0f172a; flex-shrink: 0;
}
.roi-box-title { font-size: 7.5px; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 2px; }
.roi-box-text { font-size: 7.3px; color: #475569; line-height: 1.35; margin: 0; }

/* High-Density Tables */
.prospectus-table {
  width: 100%; border-collapse: collapse; font-size: 7.2px; border: 1px solid #e2e8f0;
  border-radius: 4px; overflow: hidden; flex-shrink: 0;
}
.prospectus-table th {
  background: #0f172a; color: #ffffff; text-align: left; padding: 4px 7px; font-weight: 700;
  letter-spacing: 0.3px; font-size: 6.8px; text-transform: uppercase;
}
.prospectus-table td {
  padding: 3.5px 7px; border-bottom: 1px solid #e2e8f0; color: #334155; line-height: 1.25;
}
.prospectus-table tr:nth-child(even) td { background: #f8fafc; }
.prospectus-table tr:last-child td { border-bottom: none; }

/* Metrics Ribbon */
.metrics-ribbon { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; flex-shrink: 0; }
.metric-box {
  background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 5px 8px; text-align: center;
}
.metric-val { font-size: 13px; font-weight: 800; color: #0f172a; letter-spacing: -0.3px; }
.metric-val.highlight { color: #c85a32; }
.metric-lbl { font-size: 7px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.4px; }

/* Cover Styling (Landscape) */
.page.cover {
  background: #0a0f1d; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
.cover-top { display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
.cover-logo { height: 34px; width: auto; object-fit: contain; }
.cover-crest { height: 28px; width: auto; object-fit: contain; }

.cover-split {
  display: grid; grid-template-columns: 1.35fr 1fr; gap: 20px; align-items: center; flex: 1; margin: auto 0;
}
.cover-dossier-pill {
  display: inline-block; font-size: 8.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px;
  color: #f59e0b; background: rgba(245, 158, 11, 0.12); padding: 4px 10px; border-radius: 4px;
  border: 1px solid rgba(245, 158, 11, 0.35); margin-bottom: 10px;
}
.cover-title {
  font-size: 28px; font-weight: 900; color: #ffffff; letter-spacing: -0.8px; line-height: 1.12; margin: 4px 0 10px 0;
}
.cover-title span { color: #c85a32; }
.cover-sub {
  font-size: 10.5px; color: #cbd5e1; line-height: 1.5; font-weight: 400; margin: 0;
}
.cover-specs-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
}
.cover-spec-card {
  background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px; padding: 10px 12px;
}
.cover-spec-num { font-size: 16px; font-weight: 800; color: #38bdf8; font-family: monospace; }
.cover-spec-lbl { font-size: 8px; font-weight: 600; color: #94a3b8; text-transform: uppercase; margin-top: 3px; }

.cover-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 10px;
  display: flex; justify-content: space-between; align-items: flex-end; font-size: 8px; color: #94a3b8; flex-shrink: 0;
}

/* Back Cover (Landscape) */
.page.back-cover {
  background: #0a0f1d; color: #ffffff; padding: 14mm 16mm 12mm 16mm;
  justify-content: space-between; border: 1px solid #1e293b;
}
`;

module.exports = { CSS };
