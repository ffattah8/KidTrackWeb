// Services page — renders the solutions grid from the active locale.
const KT_SERVICE_ICONS = ['🚌', '✅', '🔔', '📝', '🤖', '👀', '🗂️'];
function ktRenderServices(dict) {
  const items = (dict.services && dict.services.items) || [];
  const el = document.getElementById('servicesGrid');
  if (el) {
    el.innerHTML = items.map((item, i) => `
      <div class="card reveal">
        <div class="card-icon">${KT_SERVICE_ICONS[i] || '•'}</div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </div>`).join('');
  }
  ktInitScrollReveal();
}
window.addEventListener('kt:langchange', (e) => ktRenderServices(e.detail.dict));
