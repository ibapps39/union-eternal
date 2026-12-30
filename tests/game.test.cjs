'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const source = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const plain = (value) => JSON.parse(JSON.stringify(value));

function memoryStorage() {
  const values = new Map();
  const storage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
  return new Proxy(storage, {
    get(target, property) {
      if (property in target) return Reflect.get(target, property);
      return target.getItem(property) ?? undefined;
    },
    set(target, property, value) {
      target.setItem(property, value);
      return true;
    },
    deleteProperty(target, property) {
      target.removeItem(property);
      return true;
    }
  });
}

function loadCampaign(savedValue) {
  const localStorage = memoryStorage();
  if (savedValue !== undefined) localStorage.setItem('unionCampaignSave', savedValue);
  const window = {
    UnionScore: {
      score: () => ({ on: false, sync() {}, toggle() {}, tick() {} })
    }
  };
  const context = vm.createContext({
    console,
    localStorage,
    window,
    Phaser: {
      Scene: class Scene {},
      Math: { Clamp: (value, min, max) => Math.min(max, Math.max(min, value)) }
    }
  });
  new vm.Script(source('src/scenes/BootScene.js'), { filename: 'BootScene.js' }).runInContext(context);
  const data = vm.runInContext('({ EPISODES, POLICIES, CHOICES_BY_YEAR, STAT_META })', context);
  const scene = Object.create(window.BootScene.prototype);
  Object.assign(scene, {
    screen: 'title',
    paused: false,
    turn: 0,
    selectedPolicy: 0,
    lastReport: '',
    renderScreen() {},
    savedCampaign: scene.readCampaignSave()
  });
  return { context, data, localStorage, scene, window };
}

test('campaign data has twelve valid, chronological mandates', () => {
  const { data } = loadCampaign();
  const { EPISODES, POLICIES, CHOICES_BY_YEAR, STAT_META } = data;
  assert.equal(EPISODES.length, 12);
  assert.equal(EPISODES[0].year, 1991);
  assert.equal(EPISODES.at(-1).year, 2040);
  assert.equal(CHOICES_BY_YEAR.length, EPISODES.length);
  assert.equal(new Set(EPISODES.map((episode) => episode.year)).size, EPISODES.length);
  for (let index = 1; index < EPISODES.length; index += 1) {
    assert.ok(EPISODES[index].year > EPISODES[index - 1].year);
  }
  for (const choices of CHOICES_BY_YEAR) {
    assert.equal(choices.length, 3);
    assert.equal(new Set(choices).size, 3);
    for (const id of choices) assert.ok(POLICIES[id], `unknown policy ${id}`);
  }
  for (const policy of POLICIES) {
    for (const value of Object.values(policy.effects)) assert.ok(Number.isFinite(value));
  }
  assert.deepEqual(plain(STAT_META.map((stat) => stat.key)), ['stability', 'unity', 'industry', 'science', 'reserve']);
});

test('starting and choosing a policy applies drift, pressure, effects and autosave', () => {
  const { data, localStorage, scene } = loadCampaign();
  scene.startCampaign();
  assert.equal(scene.screen, 'campaign');
  assert.equal(scene.turn, 0);
  const before = { ...scene.stats };
  const episode = data.EPISODES[0];
  const policy = data.POLICIES[data.CHOICES_BY_YEAR[0][0]];
  scene.choosePolicy(0);
  const drift = { stability: -1, unity: -1, industry: 0, science: 0, reserve: -2 };
  for (const { key } of data.STAT_META) {
    const expected = Math.max(0, Math.min(100,
      before[key] + drift[key] + (episode.pressure[key] || 0) + (policy.effects[key] || 0)));
    assert.equal(scene.stats[key], expected, key);
  }
  assert.equal(scene.turn, 1);
  assert.match(scene.lastReport, new RegExp(policy.name));
  const saved = JSON.parse(localStorage.getItem('unionCampaignSave'));
  assert.equal(saved.version, 1);
  assert.equal(saved.turn, 1);
  assert.deepEqual(plain(saved.stats), plain(scene.stats));
});

test('invalid or paused decisions cannot change campaign state', () => {
  const { scene } = loadCampaign();
  scene.startCampaign();
  const before = JSON.stringify(scene.stats);
  scene.paused = true;
  scene.choosePolicy(0);
  scene.paused = false;
  scene.choosePolicy(-1);
  scene.choosePolicy(3);
  scene.screen = 'title';
  scene.choosePolicy(0);
  assert.equal(scene.turn, 0);
  assert.equal(JSON.stringify(scene.stats), before);
});

test('continuing restores the saved turn, report and stats', () => {
  const first = loadCampaign();
  first.scene.startCampaign();
  first.scene.choosePolicy(1);
  const saved = first.localStorage.getItem('unionCampaignSave');
  const resumed = loadCampaign(saved);
  assert.equal(resumed.scene.savedCampaign.turn, 1);
  resumed.scene.continueCampaign();
  assert.equal(resumed.scene.screen, 'campaign');
  assert.equal(resumed.scene.turn, 1);
  assert.deepEqual(plain(resumed.scene.stats), plain(first.scene.stats));
  assert.equal(resumed.scene.lastReport, first.scene.lastReport);
});

test('the twelfth mandate wins and clears the active save', () => {
  const { scene } = loadCampaign();
  scene.startCampaign();
  for (let turn = 0; turn < 12; turn += 1) {
    for (const key of Object.keys(scene.stats)) scene.stats[key] = 100;
    scene.choosePolicy(0);
  }
  assert.equal(scene.turn, 12);
  assert.equal(scene.screen, 'ended');
  assert.equal(scene.victory, true);
  assert.equal(scene.savedCampaign, null);
});

test('losing stability or unity ends the timeline and clears its save', () => {
  const { scene } = loadCampaign();
  scene.startCampaign();
  scene.stats.stability = 0;
  scene.choosePolicy(0);
  assert.equal(scene.screen, 'ended');
  assert.equal(scene.victory, false);
  assert.equal(scene.savedCampaign, null);
});

test('save validation rejects malformed or impossible states', () => {
  const invalid = [
    '{not json',
    null,
    -1,
    12,
    1.5
  ];
  for (const turn of invalid.slice(1)) {
    const saved = JSON.stringify({ version: 1, turn, stats: { stability: 50, unity: 50, industry: 50, science: 50, reserve: 50 } });
    assert.equal(loadCampaign(saved).scene.savedCampaign, null, `turn ${turn}`);
  }
  assert.equal(loadCampaign(invalid[0]).scene.savedCampaign, null);
  const base = { version: 1, turn: 0, stats: { stability: 50, unity: 50, industry: 50, science: 50, reserve: 50 } };
  assert.equal(loadCampaign(JSON.stringify({ ...base, version: 2 })).scene.savedCampaign, null);
  assert.equal(loadCampaign(JSON.stringify({ ...base, stats: { ...base.stats, unity: 101 } })).scene.savedCampaign, null);
  assert.equal(loadCampaign(JSON.stringify({ ...base, stats: { ...base.stats, science: '50' } })).scene.savedCampaign, null);
});

test('music preference toggles persistently and silences the audio bus', () => {
  const localStorage = memoryStorage();
  const levels = [];
  const audio = {
    currentTime: 0,
    state: 'suspended',
    destination: {},
    resume() { this.state = 'running'; return Promise.resolve(); },
    createGain() {
      return {
        gain: { value: 0, setTargetAtTime(value) { levels.push(value); } },
        connect() {}
      };
    }
  };
  const window = {};
  const context = vm.createContext({ localStorage, window });
  new vm.Script(source('src/score.js'), { filename: 'score.js' }).runInContext(context);
  const radio = window.UnionScore.score({ sound: { context: audio } });
  assert.equal(radio.on, false);
  radio.toggle();
  assert.equal(radio.on, true);
  assert.equal(localStorage.unionMusic, 'on');
  assert.equal(levels.at(-1), 0.38);
  radio.toggle();
  assert.equal(radio.on, false);
  assert.equal(localStorage.unionMusic, 'off');
  assert.equal(levels.at(-1), 0);
});

test('the actual desk entry point starts and enters a campaign without a browser', () => {
  const game = loadCampaign();
  const desk = { innerHTML: '', querySelector() { return null; } };
  game.context.document = {
    getElementById(id) { assert.equal(id, 'stage'); return desk; },
    querySelector() { return null; }
  };
  game.context.setInterval = () => 1;
  game.context.confirm = () => true;
  game.window.scrollTo = () => {};
  new vm.Script(source('src/desk.js'), { filename: 'desk.js' }).runInContext(game.context);
  assert.match(desk.innerHTML, /class="title-layout"/);
  assert.match(desk.innerHTML, /aria-label="Begin campaign"/);
  const flags = [...desk.innerHTML.matchAll(/src="(assets\/flags\/\w+\.svg)"/g)].map(m => m[1]);
  assert.equal(new Set(flags).size, 15);
  for (const flag of flags) assert.match(source(flag), /<svg\b/);
  assert.match(desk.innerHTML, /MUSIC <b>OFF<\/b>/);
  desk.onclick({ target: { closest: () => ({ dataset: { do: 'play' } }) } });
  assert.equal(vm.runInContext('state.screen', game.context), 'campaign');
  assert.match(desk.innerHTML, /class="campaign-layout"/);
  assert.match(desk.innerHTML, /class="dispatch-panel"/);
  assert.match(desk.innerHTML, /class="policy-card vote"/);
  assert.match(desk.innerHTML, /TIMELINE SAVED LOCALLY/);
  for (const label of ['Treasury', 'Stability', 'Military readiness', 'Party loyalty', 'Science']) {
    assert.ok(desk.innerHTML.includes(label));
  }
  game.window.onkeydown({ key: 'p' });
  assert.match(desk.innerHTML, /SESSION PAUSED/);
  game.window.onkeydown({ key: 'Escape' });
  game.window.onkeydown({ key: '1' });
  assert.equal(vm.runInContext('state.turn', game.context), 1);
});

test('active scripts parse and index references only existing local assets', () => {
  for (const file of ['src/score.js', 'src/scenes/BootScene.js', 'src/desk.js', 'src/main.js']) {
    assert.doesNotThrow(() => new vm.Script(source(file), { filename: file }), file);
  }
  const html = source('index.html');
  const references = [
    ...[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]),
    ...[...html.matchAll(/<link\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1])
  ];
  assert.ok(references.length >= 5);
  for (const reference of references) {
    assert.doesNotMatch(reference, /^(?:https?:)?\/\//, reference);
    assert.ok(fs.existsSync(path.join(ROOT, reference)), reference);
  }
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(scripts, ['vendor/phaser.min.js', 'src/score.js', 'src/scenes/BootScene.js', 'src/desk.js']);
  assert.doesNotMatch(html, /<script\b[^>]*\btype="module"/);
});


test('the active DOM screens have local dossier assets and mobile layouts', () => {
  const html = source('src/desk.js');
  const css = source('styles/main.css');
  for (const token of ['register', 'title-layout', 'stat-ledger', 'dispatch-panel', 'policy-card', 'resolution-layout']) {
    assert.ok(html.includes(token) || css.includes(`.${token}`), `missing UI component ${token}`);
    assert.ok(css.includes(`.${token}`), `missing styles for ${token}`);
  }
  assert.match(css, /@media \(max-width: 680px\)/);
  assert.doesNotMatch(html, /<svg\b|<path\b/i);
  assert.doesNotMatch(css, /gradient\(|box-shadow:|animation:|transition:/);
  assert.match(css, /border-radius: 0px/);
  assert.match(css, /position: sticky/);
  for (const [, file] of css.matchAll(/url\("([^"]+)"\)/g)) {
    assert.ok(fs.existsSync(path.resolve(ROOT, 'styles', file)), file);
  }
  assert.match(html, /aria-label="Game controls"/);
  assert.match(html, /aria-live="polite"/);
});
