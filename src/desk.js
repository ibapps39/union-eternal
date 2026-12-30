const desk = document.getElementById('stage');
const state = Object.create(BootScene.prototype);
const audio = window.AudioContext || window.webkitAudioContext;
let context;
try { if (audio) context = new audio(); } catch {}
const radio = score({ sound: { context } });
setInterval(() => radio.tick(), 75);
const shortNames = { stability: 'STAB', unity: 'UNION', industry: 'IND', science: 'SCI', reserve: 'RES' };
const drift = { stability: -1, unity: -1, industry: 0, science: 0, reserve: -2 };

const republics = {
  ru: 'Russia', ua: 'Ukraine', by: 'Belarus', uz: 'Uzbekistan', kz: 'Kazakhstan',
  ge: 'Georgia', az: 'Azerbaijan', lt: 'Lithuania', md: 'Moldova', lv: 'Latvia',
  kg: 'Kyrgyzstan', tj: 'Tajikistan', am: 'Armenia', tm: 'Turkmenistan', ee: 'Estonia'
};

function registerMarkup() {
  return `<aside class="register">
    <h2><i class="icon folder"></i>Republic register</h2>
    <ol>${Object.entries(republics).map(([code, name], i) =>
      `<li><small>${String(i + 1).padStart(2, '0')}</small>
        <img width="28" height="21" src="assets/flags/${code}.svg" alt="">${name}</li>`).join('')}</ol>
    <small>15 REPUBLICS / MODERN FLAGS</small>
  </aside>`;
}

function statMarkup(stats) {
  const metrics = [
    ['reserve', 'Treasury', 'Reserve'], ['stability', 'Stability', ''],
    ['industry', 'Military readiness', 'Industry proxy'], ['unity', 'Party loyalty', 'Union proxy'],
    ['science', 'Science', '']
  ];
  return metrics.map(([key, name, source]) =>
    `<div><span>${name}</span><strong>${Math.round(stats[key])}</strong><small>${source}</small></div>`).join('');
}

function pressureMarkup(episode) {
  return Object.entries(episode.pressure).map(([key, value]) => `
    <span class="impact impact-loss"><b>${shortNames[key]}</b> ${value}</span>`).join('');
}

function policyMarkup(policy, index, campaign) {
  const impacts = STAT_META.map(({ key }) => {
    const before = campaign.stats[key];
    const next = Math.min(100, Math.max(0, before + (policy.effects[key] || 0) + (campaign.episode.pressure[key] || 0) + (drift[key] || 0)));
    const delta = next - before;
    if (!delta) return '';
    return `<span class="impact ${delta < 0 ? 'impact-loss' : 'impact-gain'}"><b>${shortNames[key]}</b> ${delta > 0 ? '+' : '−'}${Math.abs(delta)}</span>`;
  }).join('');
  return `<button class="policy-card vote" type="button" data-do="${index}" aria-label="Directive ${index + 1}: ${policy.name}">
    <span class="policy-number">0${index + 1}</span>
    <span class="policy-main">
      <span class="policy-tag">${policy.tag}</span>
      <strong class="policy-name">${policy.name}</strong>
      <span class="policy-description">${policy.body}</span>
      <span class="policy-effects">${impacts}</span>
    </span>
    <span class="policy-approve">AUTHORIZE <i class="icon arrow"></i></span>
  </button>`;
}

function headerMarkup(screen, episode, state) {
  const title = screen === 'title';
  const year = title ? '1991 — 2040' : `${episode.year}  /  MANDATE ${String(Math.min(state.turn + 1, 12)).padStart(2, '0')} OF 12`;
  return `<header class="masthead">
    <div class="wordmark">
      <span class="wordmark-copy"><strong>UNION ETERNAL</strong><small>ALL-UNION STATE CHRONICLE</small></span>
    </div>
    <div class="masthead-date"><small>${title ? 'EMERGENCY SESSION' : 'CONTINUITY DIRECTORATE'}</small><strong>${year}</strong></div>
    <nav class="head-actions" aria-label="Game controls">
      <button class="control-button music-control" type="button" data-do="music" aria-pressed="${radio.on}">MUSIC <b>${radio.on ? 'ON' : 'OFF'}</b></button>
      ${screen === 'campaign' ? `<button class="control-button pause-control" type="button" data-do="pause">${state.paused ? 'RESUME' : 'PAUSE'}</button>` : ''}
    </nav>
  </header>`;
}

function draw() {
  const s = state;
  const episode = EPISODES[Math.min(s.turn, EPISODES.length - 1)];
  const save = s.savedCampaign;
  let html = `<div class="game-shell screen-${s.screen}">${headerMarkup(s.screen, episode, s)}`;

  if (s.screen === 'title') {
    const savedYear = save ? EPISODES[save.turn].year : null;
    html += `<main class="title-layout">
      ${registerMarkup()}
      <section class="title-copy">
        <div class="edition-line"><span>POLITICAL FUTURE / 01</span><span>ALT-HISTORY DOSSIER</span></div>
        <p class="title-prelude">MOSCOW  /  AUGUST 1991</p>
        <h1><span>THE</span><strong>UNION</strong><em>ETERNAL</em></h1>
        <div class="title-rule"><span></span><b>1991  —  2040</b><span></span></div>
        <p class="title-lede">The coup has failed. Fifteen republics are deciding whether to stay. Rewrite the next half-century—one hard mandate at a time.</p>
        <div class="title-actions">
          <button class="primary-action go" type="button" data-do="play" aria-label="${save ? 'Continue campaign' : 'Begin campaign'}">
            <span class="action-counter">${save ? 'SAVE' : '01'}</span><span>${save ? `CONTINUE CAMPAIGN <small>${savedYear} / MANDATE ${String(save.turn + 1).padStart(2, '0')}</small>` : 'BEGIN CAMPAIGN <small>THE CONTINUITY PLAN</small>'}</span><i class="icon launch"></i>
          </button>
          ${save ? '<button class="secondary-action" type="button" data-do="new"><span>02</span> START A NEW TIMELINE <kbd>N</kbd></button>' : '<p class="save-promise">YOUR CAMPAIGN AUTOSAVES AFTER EVERY DIRECTIVE</p>'}
        </div>
        <div class="manifesto"><span>PEOPLE</span><i></i><span>INDUSTRY</span><i></i><span>TOMORROW</span></div>
      </section>
    </main>
    <footer class="title-footer"><span>ARCHIVE COPY / COMMITTEE OF CONTINUITY</span><span>DECISIONS ARE YOURS. HISTORY IS NOT.</span></footer>`;
  } else if (s.screen === 'campaign' && !s.paused) {
    const progress = Math.min(100, s.turn / EPISODES.length * 100);
    html += `<div class="campaign-layout">
      <section class="stat-ledger" aria-label="Union status">${statMarkup(s.stats)}</section>
      <section class="timeline-band" aria-label="Campaign progress">
        <strong>THE LONG FUTURE</strong><span>1991</span><div class="timeline-track"><i style="width:${progress}%"></i><b style="left:${progress}%"></b></div><span>2040</span><small>DIRECTIVE ${String(s.turn + 1).padStart(2, '0')} / 12</small>
      </section>
      <main class="command-grid">
        ${registerMarkup()}
        <article class="dossier">
          <section class="dispatch-panel">
            <div class="dispatch-stamp"><span>PRIORITY DISPATCH</span><b>NO. ${String(s.turn + 1).padStart(2, '0')}</b></div>
            <div class="dispatch-kicker">${episode.year}  /  ${s.turn < 3 ? 'SURVIVAL' : s.turn < 7 ? 'TRANSFORMATION' : 'THE NEXT AGE'}</div>
            <h1>${episode.title}</h1>
            <p class="dispatch-copy">${episode.body}</p>
            <div class="pressure-block"><small>PRESSURE IF LEFT UNCHECKED</small><div>${pressureMarkup(episode)}</div></div>
            <p class="directive-receipt" id="receipt" aria-live="polite"></p>
            <div class="dispatch-foot"><span>STATE SECRET / EYES ONLY</span><span>CCCP • 15 REPUBLICS</span></div>
          </section>
          <section class="policy-chamber" aria-labelledby="decision-title">
            <div class="chamber-heading"><div><span class="section-kicker">EXTRAORDINARY SESSION / POLICY BALLOT</span><h2 id="decision-title">Choose the next directive.</h2></div><div class="vote-stamp"><strong>3</strong><span>PROPOSALS<br>ONE MANDATE</span></div></div>
            <div class="policy-list">${CHOICES_BY_YEAR[s.turn].map((id, index) => policyMarkup(POLICIES[id], index, { ...s, episode })).join('')}</div>
            <div class="chamber-footer"><span>1 / 2 / 3 TO VOTE</span><span>TAP A DIRECTIVE TO AUTHORIZE</span></div>
          </section>
        </article>
      </main>
      <footer class="save-status">${save ? '<i class="icon check"></i>' : ''}<strong>${save ? 'TIMELINE SAVED LOCALLY' : 'LOCAL SAVE UNAVAILABLE'}</strong><span>UNION STABILITY IS NOT GUARANTEED.</span></footer>
    </div>`;
  } else {
    const paused = s.paused;
    const outcomeTitle = paused ? 'THE SESSION IS SUSPENDED' : s.victory ? 'THE UNION ENDURES' : 'THE UNION DISSOLVES';
    const outcomeCopy = paused ? 'No directive will be enacted until you return.' : s.victory ? s.victoryStory() : s.stats.unity <= 0 ? 'The republics withdrew from the compact. The Union could not hold.' : 'The state lost the stability required to survive the crisis.';
    html += `<main class="resolution-layout">
      ${registerMarkup()}
      <section class="resolution-card">
        <div class="resolution-stamp">${paused ? 'SESSION PAUSED' : s.victory ? 'CONTINUITY ACHIEVED' : 'STATE OF THE UNION'}</div>
        <p class="dispatch-kicker">${paused ? episode.year : s.victory ? '2040 / THE FUTURE' : `${EPISODES[Math.max(0, s.turn - 1)].year} / TIMELINE ENDED`}</p>
        <h1>${outcomeTitle}</h1>
        <p class="resolution-copy">${outcomeCopy}</p>
        <div class="resolution-stats">${STAT_META.map(({ key, label }) => `<span><small>${label}</small><b>${Math.round(s.stats[key])}</b></span>`).join('')}</div>
        <div class="resolution-actions">
          ${paused ? '<button class="primary-action go" type="button" data-do="pause">RESUME THE SESSION <i class="icon launch"></i></button>' : ''}
          <button class="secondary-action" type="button" data-do="new">${paused ? 'RESTART TIMELINE' : 'WRITE ANOTHER HISTORY'}</button>
        </div>
      </section>
    </main>`;
  }

  desk.innerHTML = html + '</div>';
  const receipt = desk.querySelector('#receipt');
  if (receipt && s.lastReport) receipt.textContent = s.lastReport.split('  /')[0];
  window.scrollTo(0, 0);
}

Object.assign(state, { screen: 'title', turn: 0, savedCampaign: state.readCampaignSave(), renderScreen: draw });

function act(action) {
  if (action === 'music') {
    radio.toggle();
    const button = desk.querySelector('[data-do="music"]');
    button.innerHTML = `MUSIC <b>${radio.on ? 'ON' : 'OFF'}</b>`;
    button.setAttribute('aria-pressed', radio.on);
    return;
  }
  if (radio.on) radio.sync();
  if (action === 'new' && (!state.savedCampaign || confirm('Replace your saved timeline?'))) state.startCampaign();
  if (action === 'play') state.savedCampaign ? state.continueCampaign() : state.startCampaign();
  if (action === 'pause' && state.screen === 'campaign') {
    state.paused = !state.paused;
    draw();
  }
  if (/^[012]$/.test(action)) state.choosePolicy(Number(action));
}

desk.onclick = event => {
  const button = event.target.closest('button');
  if (button) act(button.dataset.do);
};

window.onkeydown = event => {
  if (event.repeat) return;
  const key = event.key.toLowerCase();
  if (key === 'm') act('music');
  if (key === 'p' || key === 'escape') act('pause');
  if (key === 'n' && state.screen === 'title' && state.savedCampaign) act('new');
  if (/^[123]$/.test(key)) act(String(Number(key) - 1));
  if (key === 'enter' && event.target === document.body) desk.querySelector('.go,.vote,[data-do="new"]')?.click();
};

draw();
