// Home page — renders the Solutions and Roles grids from the active
// locale's arrays (home.solutions.items / home.roles.items), re-rendering
// whenever the language changes.
const KT_HOME_ICONS = ['🚌', '✅', '🔔', '🤖'];
const KT_ROLE_ICONS = ['👪', '🧑‍✈️', '🏫', '🗂️'];

function ktRenderHomeGrids(dict) {
  const solutions = (dict.home && dict.home.solutions && dict.home.solutions.items) || [];
  const solutionsEl = document.getElementById('homeSolutions');
  if (solutionsEl) {
    solutionsEl.innerHTML = solutions.map((item, i) => `
      <div class="card reveal">
        <div class="card-icon">${KT_HOME_ICONS[i] || '•'}</div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </div>`).join('');
  }
  const roles = (dict.home && dict.home.roles && dict.home.roles.items) || [];
  const rolesEl = document.getElementById('homeRoles');
  if (rolesEl) {
    rolesEl.innerHTML = roles.map((item, i) => `
      <div class="card reveal">
        <div class="card-icon">${KT_ROLE_ICONS[i] || '•'}</div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </div>`).join('');
  }
  ktInitScrollReveal();
}

window.addEventListener('kt:langchange', (e) => ktRenderHomeGrids(e.detail.dict));
