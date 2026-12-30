const desk = document.getElementById('stage');
const state = Object.create(BootScene.prototype);
const audio = window.AudioContext || window.webkitAudioContext;
let context;
try { if (audio) context = new audio(); } catch {}
const radio = score({ sound: { context } });
setInterval(() => radio.tick(), 75);
const repeat = (count, drawItem) => Array.from({ length: count }, (_, index) => drawItem(index)).join('');
const shortNames = { stability: 'STAB', unity: 'UNION', industry: 'IND', science: 'SCI', reserve: 'RES' };
const drift = { stability: -1, unity: -1, industry: 0, science: 0, reserve: -2 };
const hexColour = value => `#${value.toString(16).padStart(6, '0')}`;

function poster() {
  return `<svg class="poster-svg" viewBox="0 0 900 640" role="img" aria-label="Constructivist poster: a Soviet rocket rises over an industrial city beneath a blazing sun">
    <defs>
      <radialGradient id="poster-sun"><stop stop-color="#fff0ae"/><stop offset=".58" stop-color="#f8ba43"/><stop offset="1" stop-color="#e57522"/></radialGradient>
      <linearGradient id="poster-red" x2=".9" y2="1"><stop stop-color="#ef522b"/><stop offset="1" stop-color="#9f1f18"/></linearGradient>
      <linearGradient id="poster-steel" x2="1" y2="1"><stop stop-color="#f5e5b8"/><stop offset=".5" stop-color="#bcb18d"/><stop offset="1" stop-color="#746b56"/></linearGradient>
      <pattern id="poster-windows" width="18" height="24" patternUnits="userSpaceOnUse"><path fill="#ed9f38" d="M4 5h6v12H4z"/></pattern>
      <pattern id="poster-lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path stroke="#fff0c3" stroke-opacity=".14" d="M0 0v8"/></pattern>
      <clipPath id="poster-disc"><circle cx="470" cy="306" r="203"/></clipPath>
    </defs>
    <path fill="#bd291d" d="M0 0h900v640H0z"/>
    <path fill="#e44822" d="M0 0h340L0 640z"/>
    <path fill="#862018" d="M900 0H585l315 640z"/>
    <path fill="url(#poster-lines)" d="M0 0h900v640H0z"/>
    <g opacity=".42" fill="#ffcf65">${repeat(24, index => `<path transform="rotate(${index * 15} 470 306)" d="M470 306l-92-450h184z"/>`)}</g>
    <circle cx="470" cy="306" r="214" fill="#f5d486"/>
    <circle cx="470" cy="306" r="203" fill="url(#poster-sun)"/>
    <g clip-path="url(#poster-disc)" fill="#d74a22" opacity=".82">${repeat(15, index => `<path transform="rotate(${index * 24} 470 306)" d="M470 306l-18-260h36z"/>`)}</g>
    <g fill="none" stroke="#fff0bb" stroke-width="3" opacity=".9" transform="rotate(-21 475 298)">
      <ellipse cx="475" cy="298" rx="390" ry="96"/><ellipse cx="475" cy="298" rx="420" ry="130"/>
      <path d="M61 272l32-28 30 28-30 28z" fill="#f5d486"/><circle cx="818" cy="328" r="13" fill="#bd291d"/>
    </g>
    <g fill="#211d19">
      ${repeat(25, index => {
        const x = index * 38 - 8;
        const top = 397 - (index * 29 % 85);
        const width = 43 + index % 3 * 7;
        return `<path d="M${x} 640V${top + 42}h${width * .22}v-31h${width * .22}v-21h${width * .28}v${width * .18}h${width * .3}V640z"/>`;
      })}
      <path d="M0 470h70v-57h24v-48h18v-61l24-105 25 105v61h18v48h42v227H0z"/>
      <path d="M560 464h42v-48h26v-38h18v-53l28-117 29 117v53h17v38h44v224H560z"/>
      <path d="M755 501h37v-40h25v-34h19v-45l21-85 22 85v45h21v34h30v179H755z"/>
    </g>
    <path fill="url(#poster-windows)" d="M84 433h113v170H84zM581 420h146v190H581zM771 478h109v124H771z"/>
    <g fill="#f1d993" opacity=".9">
      <path d="M0 594l240-45 12 91H0z"/><path d="M500 610l400-102v132H500z"/>
      <path d="M290 594h207v16H290zM300 620h108v10H300z"/>
    </g>
    <g transform="translate(607 222) rotate(36)">
      <path fill="#211d19" d="M-27 49L-111 392H98L27 49 0-119-27 49z"/>
      <path fill="url(#poster-steel)" d="M-18 40L-13-71 0-111 13-71 18 40 73 350H-73z"/>
      <path fill="#d74423" d="M0-105l13 34 5 111L73 350H0z"/>
      <path fill="#f5bc48" d="M-23 50h46l-8 31h-30z"/>
      <path fill="#f7d990" d="M-34 354h68l39 52H-73z"/>
      <path fill="#d84420" d="M-35 380h70l21 36H-56z"/>
      <path fill="#f8d88c" d="M-28 391h56l13 33H-41z"/>
      <path fill="#211d19" d="M-31 49l-48 29 62-7zM31 49l48 29-62-7z"/>
    </g>
    <g fill="#211d19" stroke="#f1d993" stroke-width="3">
      <circle cx="177" cy="421" r="22"/>
      <path d="M144 495q5-48 33-48t35 48l20 111h-107z"/>
      <path d="M154 478L108 423l18-17 50 41zM193 476l42-78 22 11-28 98z"/>
      <path d="M119 413l-9-37 11-34 17 31-4 41zM245 408l11-44 23-22 5 40-17 33z"/>
    </g>
    <g transform="translate(266 190) rotate(-14)">
      <circle r="61" fill="#211d19" stroke="#f3d68d" stroke-width="7"/>
      <circle r="48" fill="none" stroke="#e34823" stroke-width="3" stroke-dasharray="3 5"/>
      <path fill="#f4d78e" d="M-17 23L25-27l9 8-42 51zM-27-31h49v12h-49zM-33-25h12v38h-12z"/>
      <path fill="none" stroke="#f4d78e" stroke-width="8" stroke-linecap="round" d="M13 23a30 30 0 1 1 25-43"/>
      <path fill="#f4d78e" d="M30-30l11 14-18 1z"/>
    </g>
    <g fill="#f4d68c" font-family="Arial,sans-serif" font-weight="700" letter-spacing="4">
      <text x="42" y="58" font-size="20">ВПЕРЁД • К ЗВЁЗДАМ</text>
      <text x="738" y="583" font-size="17" transform="rotate(-90 738 583)">2040</text>
    </g>
    <path fill="#211d19" d="M0 625l900-112v127H0z"/>
    <path fill="#edb644" d="M0 625l900-112v17L0 645z"/>
    <text x="42" y="615" fill="#f4d68c" font-family="Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="5">PEOPLE  /  INDUSTRY  /  TOMORROW</text>
  </svg>`;
}

function statMarkup(stats) {
  return STAT_META.map(({ key, label, color }, index) => `
    <article class="stat-card stat-${key}" style="--stat-color:${hexColour(color)}">
      <div class="stat-index">GAUGE / 0${index + 1}</div>
      <div class="stat-heading"><span>${label}</span><strong>${Math.round(stats[key])}</strong></div>
      <meter min="0" max="100" value="${stats[key]}" aria-label="${label}"></meter>
      <span class="stat-baseline"><i>CRITICAL</i><i>SECURE</i></span>
    </article>`).join('');
}

function pressureMarkup(episode) {
  return Object.entries(episode.pressure).map(([key, value]) => `
    <span class="impact impact-loss"><b>${shortNames[key]}</b> ${value}</span>`).join('');
}

function policyMarkup(policy, index, campaign) {
  const impacts = STAT_META.map(({ key, label }) => {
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
    <span class="policy-approve">AUTHORIZE <b>→</b></span>
  </button>`;
}

function headerMarkup(screen, episode, state) {
  const title = screen === 'title';
  const year = title ? '1991 — 2040' : `${episode.year}  /  MANDATE ${String(Math.min(state.turn + 1, 12)).padStart(2, '0')} OF 12`;
  return `<header class="masthead">
    <div class="wordmark">
      <span class="brand-seal" aria-hidden="true">СССР</span>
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
      <div class="poster-frame"><div class="poster-caption"><span>ДЕЛО № 1991–2040</span><span>THE FUTURE IS A COMMON PROJECT</span></div>${poster()}<div class="poster-seal"><span>СОЮЗ</span><b>XV</b><span>REPUBLICS</span></div></div>
      <section class="title-copy">
        <div class="edition-line"><span>POLITICAL FUTURE / 01</span><span>ALT-HISTORY DOSSIER</span></div>
        <p class="title-prelude">MOSCOW  /  AUGUST 1991</p>
        <h1><span>THE</span><strong>UNION</strong><em>ETERNAL</em></h1>
        <div class="title-rule"><span></span><b>1991  —  2040</b><span></span></div>
        <p class="title-lede">The coup has failed. Fifteen republics are deciding whether to stay. Rewrite the next half-century—one hard mandate at a time.</p>
        <div class="title-actions">
          <button class="primary-action go" type="button" data-do="play" aria-label="${save ? 'Continue campaign' : 'Begin campaign'}">
            <span class="action-counter">${save ? 'SAVE' : '01'}</span><span>${save ? `CONTINUE CAMPAIGN <small>${savedYear} / MANDATE ${String(save.turn + 1).padStart(2, '0')}</small>` : 'BEGIN CAMPAIGN <small>THE CONTINUITY PLAN</small>'}</span><b>↗</b>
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
      <section class="timeline-band" aria-label="Campaign progress">
        <strong>THE LONG FUTURE</strong><span>1991</span><div class="timeline-track"><i style="width:${progress}%"></i><b style="left:${progress}%"></b></div><span>2040</span><small>DIRECTIVE ${String(s.turn + 1).padStart(2, '0')} / 12</small>
      </section>
      <section class="stat-ledger" aria-label="Union status">${statMarkup(s.stats)}</section>
      <main class="command-grid">
        <aside class="dispatch-panel">
          <div class="dispatch-stamp"><span>PRIORITY DISPATCH</span><b>NO. ${String(s.turn + 1).padStart(2, '0')}</b></div>
          <div class="dispatch-kicker">${episode.year}  /  ${s.turn < 3 ? 'SURVIVAL' : s.turn < 7 ? 'TRANSFORMATION' : 'THE NEXT AGE'}</div>
          <h1>${episode.title}</h1>
          <p class="dispatch-copy">${episode.body}</p>
          <div class="pressure-block"><small>PRESSURE IF LEFT UNCHECKED</small><div>${pressureMarkup(episode)}</div></div>
          <p class="directive-receipt" id="receipt" aria-live="polite"></p>
          <div class="dispatch-foot"><span>STATE SECRET / EYES ONLY</span><span>CCCP • 15 REPUBLICS</span></div>
        </aside>
        <section class="policy-chamber" aria-labelledby="decision-title">
          <div class="chamber-heading"><div><span class="section-kicker">EXTRAORDINARY SESSION / POLICY BALLOT</span><h2 id="decision-title">Choose the next directive.</h2></div><div class="vote-stamp"><strong>3</strong><span>PROPOSALS<br>ONE MANDATE</span></div></div>
          <div class="policy-list">${CHOICES_BY_YEAR[s.turn].map((id, index) => policyMarkup(POLICIES[id], index, { ...s, episode })).join('')}</div>
          <div class="chamber-footer"><span>1 / 2 / 3 TO VOTE</span><span>TAP A DIRECTIVE TO AUTHORIZE</span></div>
        </section>
      </main>
      <footer class="save-status"><span class="status-seal">●</span><strong>${save ? 'TIMELINE SAVED LOCALLY' : 'LOCAL SAVE UNAVAILABLE'}</strong><span>UNION STABILITY IS NOT GUARANTEED.</span></footer>
    </div>`;
  } else {
    const paused = s.paused;
    const outcomeTitle = paused ? 'THE SESSION IS SUSPENDED' : s.victory ? 'THE UNION ENDURES' : 'THE UNION DISSOLVES';
    const outcomeCopy = paused ? 'No directive will be enacted until you return.' : s.victory ? s.victoryStory() : s.stats.unity <= 0 ? 'The republics withdrew from the compact. The Union could not hold.' : 'The state lost the stability required to survive the crisis.';
    html += `<main class="resolution-layout">
      <div class="resolution-art">${poster()}</div>
      <section class="resolution-card">
        <div class="resolution-stamp">${paused ? 'SESSION PAUSED' : s.victory ? 'CONTINUITY ACHIEVED' : 'STATE OF THE UNION'}</div>
        <p class="dispatch-kicker">${paused ? episode.year : s.victory ? '2040 / THE FUTURE' : `${EPISODES[Math.max(0, s.turn - 1)].year} / TIMELINE ENDED`}</p>
        <h1>${outcomeTitle}</h1>
        <p class="resolution-copy">${outcomeCopy}</p>
        <div class="resolution-stats">${STAT_META.map(({ key, label }) => `<span><small>${label}</small><b>${Math.round(s.stats[key])}</b></span>`).join('')}</div>
        <div class="resolution-actions">
          ${paused ? '<button class="primary-action go" type="button" data-do="pause">RESUME THE SESSION <b>↗</b></button>' : ''}
          <button class="secondary-action" type="button" data-do="new">${paused ? 'RESTART TIMELINE' : 'WRITE ANOTHER HISTORY'} <kbd>R</kbd></button>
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
