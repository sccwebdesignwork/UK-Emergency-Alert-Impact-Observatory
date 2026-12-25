'use strict';
// Status-only evidence; no public scientific estimates are rendered.
(async function status() {
  const target = document.querySelector('[data-updated]');
  if (!target) return;
  try {
    const response = await fetch('data/evidence.json', {cache: 'no-store'});
    if (!response.ok) throw new Error('status unavailable');
    const record = await response.json();
    if (record.study_status !== 'methodology_under_independent_review' ||
        record.publication_approved !== false ||
        record.causal_claim_allowed !== false ||
        !Array.isArray(record.historical_results) ||
        record.historical_results.length !== 0 ||
        record.scientific_results_status !== 'withheld_pending_independent_review') {
      throw new Error('scientific publication not authorised');
    }
    if (typeof record.status_reviewed_at === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(record.status_reviewed_at)) {
      const [y, m, d] = record.status_reviewed_at.split('-').map(Number);
      if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        target.textContent = d + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1] + ' ' + y;
      }
    }
  } catch (_) {
    target.textContent = 'Status readback unavailable';
  }
})();
function installCompanyDisclosure(){const footer=document.querySelector('footer');if(!footer||footer.querySelector('[data-scc-legal]'))return;const legal=document.createElement('div');legal.dataset.sccLegal='';legal.style.cssText='max-width:1180px;margin:0 auto;padding:12px 20px 18px;font-size:.78rem;line-height:1.55;opacity:.8';legal.innerHTML='Operated and published by <a href="https://sccnexus.co.uk/">SCC Nexus Limited</a> · Registered in England and Wales · Company No. <a href="https://find-and-update.company-information.service.gov.uk/company/17458303" rel="noopener">17458303</a> · Registered office: 49 Station Road, Polegate, East Sussex, BN26 6EA. Research interpretation remains governed by the project methodology, limitations and source provenance.';footer.appendChild(legal)}
installCompanyDisclosure();
