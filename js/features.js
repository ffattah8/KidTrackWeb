// Features page — renders the feature list, the "Why KidTrack" grid and the
// technology groups from the active locale. Where a feature is still a
// prototype or a future idea, its own description says so.
function ktRenderFeatures(dict) {
  const items = (dict.features && dict.features.items) || [];
  const listEl = document.getElementById('featureList');
  if (listEl) {
    listEl.innerHTML = items.map((item) => `
      <div class="feature-row reveal">
        <div class="feature-row-main"><h3>${item.title}</h3><p>${item.body}</p></div>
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
        <div class="tech-chip-list">${group.items.map((t) => `<span class="tech-chip" dir="auto">${t}</span>`).join('')}</div>
      </div>`).join('');
  }

  ktInitScrollReveal();
}
window.addEventListener('kt:langchange', (e) => ktRenderFeatures(e.detail.dict));
