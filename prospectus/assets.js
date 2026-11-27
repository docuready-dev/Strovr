const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname, '..');

function getBase64Image(relPath) {
  const fullPath = path.join(baseDir, relPath);
  if (!fs.existsSync(fullPath)) {
    console.warn(`[Asset Warning] Image not found: ${fullPath}`);
    return '';
  }
  const ext = path.extname(fullPath).toLowerCase().replace('.', '');
  const mime = ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
  const data = fs.readFileSync(fullPath).toString('base64');
  return `data:${mime};base64,${data}`;
}

const IMGS = {
  logo: getBase64Image('client/src/assets/strovr-logo.png'),
  docuready_white: getBase64Image('prospectus/docuready_white_trimmed.png'),
  docuready_black: getBase64Image('prospectus/docuready_black_trimmed.png'),
  docuready_icon: getBase64Image('prospectus/docuready_icon_trimmed.png'),
  landing_hero: getBase64Image('screenshots/01-landing/02-landing-hero.png'),
  landing_full: getBase64Image('screenshots/Selected SS/01-landing-full.png'),
  dashboard_full: getBase64Image('screenshots/Selected SS/01-dashboard-full.png'),
  dashboard_metrics: getBase64Image('screenshots/02-dashboard/02-dashboard-metrics-cards.png'),
  lead_finder_full: getBase64Image('screenshots/Selected SS/01-lead-finder-full.png'),
  lead_finder_search: getBase64Image('screenshots/03-lead-finder/02-lead-finder-search-panel.png'),
  crm_kanban: getBase64Image('screenshots/Selected SS/06-crm-kanban-board.png'),
  crm_opportunities: getBase64Image('screenshots/Selected SS/01-crm-opportunities-sheet.png'),
  crm_contacts: getBase64Image('screenshots/04-crm-pipeline/02-crm-contacts-sheet.png'),
  crm_orgs: getBase64Image('screenshots/04-crm-pipeline/03-crm-organizations-sheet.png'),
  crm_interactions: getBase64Image('screenshots/04-crm-pipeline/04-crm-interactions-sheet.png'),
  crm_dashboard_sheet: getBase64Image('screenshots/04-crm-pipeline/05-crm-dashboard-sheet.png'),
  crm_flowlu: getBase64Image('screenshots/04-crm-pipeline/07-crm-flowlu-detail-modal.png'),
  crm_popout: getBase64Image('screenshots/04-crm-pipeline/08-crm-interaction-popout-card.png'),
  outreach_studio: getBase64Image('screenshots/Selected SS/01-outreach-email-studio.png'),
  outreach_layouts: getBase64Image('screenshots/outreach_email_layouts_modal.png'),
  outreach_sequence: getBase64Image('screenshots/05-outreach-center/02-outreach-sequence-studio.png'),
  appointments_full: getBase64Image('screenshots/Selected SS/01-appointments-hub-full.png'),
  appointments_widget: getBase64Image('screenshots/Selected SS/02-google-calendar-scheduler-widget.png'),
  appointments_modal: getBase64Image('screenshots/Selected SS/03-google-calendar-settings-modal.png'),
  automations_full: getBase64Image('screenshots/Selected SS/01-automations-workflows.png'),
  integrations_full: getBase64Image('screenshots/Selected SS/01-integrations-hub-full.png'),
  integrations_modal: getBase64Image('screenshots/07-integrations/02-integrations-config-modal.png'),
  team_full: getBase64Image('screenshots/Selected SS/01-team-management.png'),
  analytics_full: getBase64Image('screenshots/Selected SS/01-analytics-overview.png'),
  help_center_full: getBase64Image('screenshots/Selected SS/01-help-center-full.png'),
  settings_full: getBase64Image('screenshots/Selected SS/01-settings-profile.png')
};

module.exports = { IMGS };
