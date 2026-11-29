// About page — renders Objectives and Team from the active locale.
function ktRenderAbout(dict) {
  const objectives = (dict.about && dict.about.objectives) || [];
  const objEl = document.getElementById('aboutObjectives');
  if (objEl) {
    objEl.innerHTML = objectives.map((text) => `
      <li class="card reveal" style="display:flex;gap:12px;align-items:flex-start;">
        <span class="card-icon" style="margin:0;width:38px;height:38px;flex-shrink:0;">✓</span>
        <p style="margin:0;">${text}</p>
      </li>`).join('');
  }
  const team = (dict.about && dict.about.team) || [];
  const teamEl = document.getElementById('aboutTeam');
  if (teamEl) {
    teamEl.innerHTML = team.map((member) => `
      <div class="card reveal center">
        <div class="card-icon" style="margin-inline:auto;border-radius:50%;">🧑‍💻</div>
        <h3 style="font-size:16px;">${member.name}</h3>
        <p style="font-size:13px;">${member.role}</p>
      </div>`).join('');
  }
  ktInitScrollReveal();
}
window.addEventListener('kt:langchange', (e) => ktRenderAbout(e.detail.dict));
