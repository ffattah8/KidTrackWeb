// Features page — renders the legend and the status-labeled feature list
// from the active locale. Every item's `status` key (implemented / partial
// / prototype / planned) maps 1:1 to the CSS classes in base.css and the
// legend labels in locales/*.json — see features.hero in the report for
// why this honesty matters more than a longer feature list.
function ktRenderFeatures(dict) {
  const legend = (dict.features && dict.features.legend) || {};
  const legendEl = document.getElementById('featureLegend');
  if (legendEl) {
    legendEl.innerHTML = Object.entries(legend).map(([key, label]) => `
      <span class="status-badge status-${key}">${label}</span>`).join('');
  }
  const items = (dict.features && dict.features.items) || [];
  const listEl = document.getElementById('featureList');
  if (listEl) {
    listEl.innerHTML = items.map((item) => `
      <div class="feature-row reveal">
        <div class="feature-row-main"><h3>${item.title}</h3><p>${item.body}</p></div>
        <span class="status-badge status-${item.status}">${legend[item.status] || item.status}</span>
      </div>`).join('');
  }

  const whyIcons = ['🧩', '📊', '🔐', '✅'];
  const whyItems = (dict.features && dict.features.why && dict.features.why.items) || [];
  const whyEl = document.getElementById('whyGrid');
  if (whyEl) {
    whyEl.innerHTML = whyItems.map((item, i) => `
      <div class="card reveal">
        <div class="card-icon">${whyIcons[i] || '•'}</div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </div>`).join('');
  }

  const techGroups = (dict.features && dict.features.tech && dict.features.tech.groups) || [];
  const techEl = document.getElementById('techGroups');
  if (techEl) {
    techEl.innerHTML = techGroups.map((group) => `
      <div class="tech-group reveal">
        <h3>${group.title}</h3>
        <div class="tech-chip-list">${group.items.map((t) => `<span class="tech-chip">${t}</span>`).join('')}</div>
      </div>`).join('');
  }

  ktInitScrollReveal();
}
window.addEventListener('kt:langchange', (e) => ktRenderFeatures(e.detail.dict));
