const score = window.UnionScore.score;

const PALETTE = {
  night: 0x080d18,
  panel: 0x111a29,
  panelRaised: 0x172337,
  line: 0x33445a,
  red: 0xd63b35,
  redDeep: 0x78282c,
  gold: 0xf3c56b,
  paper: 0xf1eadb,
  muted: 0x9ba9bb,
  cyan: 0x75d7df,
  green: 0x8bd4a7,
  orange: 0xf09663
};

const STAT_META = [
  { key: 'stability', label: 'STABILITY', color: PALETTE.red },
  { key: 'unity', label: 'UNION', color: PALETTE.gold },
  { key: 'industry', label: 'INDUSTRY', color: PALETTE.orange },
  { key: 'science', label: 'SCIENCE', color: PALETTE.cyan },
  { key: 'reserve', label: 'RESERVE', color: PALETTE.green }
];

const EPISODES = [
  { year: 1991, title: 'THE AUGUST SHOCK', body: 'A hardline coup collapses in Moscow. Republics demand a new compact while ministries wait for orders.', pressure: { stability: -2, unity: -4, reserve: -2 } },
  { year: 1994, title: 'THE FEDERATION QUESTION', body: 'The republics will stay only if power is shared. A winter of shortages is testing public patience.', pressure: { stability: -3, unity: -3, industry: -1, reserve: -2 } },
  { year: 1998, title: 'THE ROUBLE CRISIS', body: 'Trade seizes up across the bloc. The old plan cannot move goods fast enough; the new market has no guardrails.', pressure: { stability: -3, unity: -2, industry: -2, reserve: -3 } },
  { year: 2002, title: 'A WIRED GENERATION', body: 'Young engineers connect the cities. The question is who owns the new network—and who is left offline.', pressure: { stability: -1, unity: -2, science: -1, reserve: -2 } },
  { year: 2006, title: 'THE ENERGY LEVER', body: 'A boom in fuel exports fills the treasury, but dependence on raw materials leaves the Union exposed.', pressure: { stability: -1, unity: -2, industry: -1, reserve: -1 } },
  { year: 2010, title: 'THE ORBITAL WINDOW', body: 'A rival power announces a permanent lunar base. Scientists ask for a mission worthy of a new century.', pressure: { stability: -1, unity: -1, science: -1, reserve: -2 } },
  { year: 2014, title: 'THE BORDER SIGNAL', body: 'A regional standoff turns the radio spectrum into a battlefield. Every republic wants security without subordination.', pressure: { stability: -3, unity: -3, reserve: -2 } },
  { year: 2018, title: 'THE AUTOMATION DIVIDE', body: 'Robots raise output and shutter factories. Workers want a future in the machine age, not a footnote to it.', pressure: { stability: -2, unity: -2, industry: -1, reserve: -2 } },
  { year: 2022, title: 'THE CLIMATE FRONT', body: 'Floods and crop failures strain the southern republics. A shared emergency could unite the Union—or split it.', pressure: { stability: -3, unity: -2, industry: -1, reserve: -3 } },
  { year: 2028, title: 'THE SYNTHETIC AGE', body: 'A new wave of machine intelligence arrives. Control, access and truth become matters of national survival.', pressure: { stability: -2, unity: -2, science: -1, reserve: -2 } },
  { year: 2034, title: 'THE COMMONWEALTH TEST', body: 'A generation born after the crisis asks what the Union is for. They want dignity, opportunity and a real voice.', pressure: { stability: -2, unity: -3, reserve: -2 } },
  { year: 2040, title: 'THE FUTURE IS A CHOICE', body: 'The centennial horizon is here. A final mandate will decide whether this experiment becomes a living civilization.', pressure: { stability: -2, unity: -2, industry: -1, reserve: -2 } }
];

const POLICIES = [
  { name: 'THE FEDERAL COMPACT', tag: 'REPUBLICS', body: 'Give each republic a stronger parliament and bind the Union with shared guarantees.', effects: { stability: 3, unity: 10, industry: -2, science: 1, reserve: -8 } },
  { name: 'PEOPLE’S DIVIDEND', tag: 'LIVING STANDARDS', body: 'Turn the treasury toward food, housing and universal services before faith runs out.', effects: { stability: 9, unity: 2, industry: -2, reserve: -9 } },
  { name: 'SOVIET SILICON', tag: 'NETWORKS', body: 'Link factories and universities through a public data network built for everyone.', effects: { stability: -1, unity: 4, industry: 3, science: 9, reserve: -7 } },
  { name: 'FUSION MEGAPROJECT', tag: 'INDUSTRIAL LEAP', body: 'Build a continental clean-energy grid and make advanced reactors a public mission.', effects: { stability: 2, unity: 1, industry: 8, science: 10, reserve: -14 } },
  { name: 'OPEN CONGRESS', tag: 'PUBLIC TRUST', body: 'Put live debate, local ballots and public audits at the heart of the new state.', effects: { stability: 5, unity: 7, industry: -1, science: 1, reserve: -5 } },
  { name: 'SECURITY DIRECTORATE', tag: 'EMERGENCY ORDER', body: 'Expand central control and internal security to stop the crisis from spreading.', effects: { stability: 11, unity: -7, industry: 1, science: -2, reserve: -6 } },
  { name: 'REGIONAL AUTONOMY', tag: 'LOCAL POWER', body: 'Let republics shape their own laws while keeping defense and citizenship in common.', effects: { stability: -4, unity: 12, industry: 1, science: 1, reserve: -6 } },
  { name: 'ORBITAL PROGRAM', tag: 'SPACE RACE', body: 'Build stations, launch a lunar science mission and give the next generation a horizon.', effects: { stability: 1, unity: 4, industry: 5, science: 12, reserve: -15 } },
  { name: 'EXPORT ACCORD', tag: 'TRADE', body: 'Sell energy and manufactured goods abroad to replenish the reserve and keep workshops open.', effects: { stability: -2, unity: -1, industry: 8, science: 1, reserve: 12 } },
  { name: 'ANTI-GRAFT BUREAU', tag: 'CLEAN GOVERNMENT', body: 'Expose patronage networks and send recovered funds to communities and public works.', effects: { stability: 6, unity: 3, industry: 3, science: 2, reserve: -8 } },
  { name: 'UNION WORKS', tag: 'JOBS GUARANTEE', body: 'Modernize factories with retraining, worker councils and a guarantee of meaningful work.', effects: { stability: 5, unity: 3, industry: 9, reserve: -11 } },
  { name: 'ORBITAL COMMONS', tag: 'SHARED FUTURE', body: 'Treat space, research and the coming digital frontier as common inheritance.', effects: { stability: 2, unity: 6, industry: 3, science: 10, reserve: -12 } }
];

const CHOICES_BY_YEAR = [
  [0, 4, 1], [6, 3, 5], [2, 8, 1], [9, 7, 4],
  [6, 10, 3], [11, 7, 8], [2, 9, 0], [3, 10, 4],
  [7, 8, 6], [2, 11, 9], [3, 8, 5], [11, 3, 0]
];

const SAVE_KEY = 'unionCampaignSave';

class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    this.screen = 'title';
    this.paused = false;
    this.turn = 0;
    this.selectedPolicy = 0;
    this.lastReport = '';
    this.uiObjects = [];
    this.music = score(this);
    this.savedCampaign = this.readCampaignSave();
    this.cursors = this.input.keyboard.createCursorKeys();
    this.enterKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
    this.newTimelineKey = this.input.keyboard.addKey('N');
    this.restartKey = this.input.keyboard.addKey('R');
    this.pauseKey = this.input.keyboard.addKey('P');
    this.musicKey = this.input.keyboard.addKey('M');
    this.escapeKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    this.numberKeys = [
      this.input.keyboard.addKey('ONE'),
      this.input.keyboard.addKey('TWO'),
      this.input.keyboard.addKey('THREE')
    ];
    this.backdrop = this.add.graphics();
    this.scale.on('resize', this.layout, this);
    this.renderScreen();
    this.layout(this.scale.gameSize);
  }

  layout(gameSize) {
    const { width, height } = gameSize;
    this.cameras.resize(width, height);
    this.width = width;
    this.height = height;
    this.drawBackdrop(width, height);
    this.renderScreen();
  }

  update() {
    this.music?.tick();
    const enter = Phaser.Input.Keyboard.JustDown(this.enterKey);
    const restart = Phaser.Input.Keyboard.JustDown(this.restartKey);
    const newTimeline = Phaser.Input.Keyboard.JustDown(this.newTimelineKey);
    const pause = Phaser.Input.Keyboard.JustDown(this.pauseKey) || Phaser.Input.Keyboard.JustDown(this.escapeKey);
    if (Phaser.Input.Keyboard.JustDown(this.musicKey)) {
      this.music.toggle();
      this.renderScreen();
      return;
    }
    const up = Phaser.Input.Keyboard.JustDown(this.cursors.up);
    const down = Phaser.Input.Keyboard.JustDown(this.cursors.down);
    const confirm = enter || Phaser.Input.Keyboard.JustDown(this.cursors.space);

    if (this.screen === 'title') {
      if (this.savedCampaign) {
        if (newTimeline) this.startCampaign();
        else if (confirm) this.continueCampaign();
      } else if (confirm || newTimeline) {
        this.startCampaign();
      }
      return;
    }

    if (this.screen === 'ended') {
      if (restart || confirm) this.startCampaign();
      return;
    }

    if (this.screen !== 'campaign') return;

    if (pause) {
      this.paused = !this.paused;
      this.renderScreen();
      return;
    }

    if (this.paused) {
      if (confirm) {
        this.paused = false;
        this.renderScreen();
      } else if (restart) {
        this.startCampaign();
      }
      return;
    }

    if (up) {
      this.selectedPolicy = (this.selectedPolicy + 2) % 3;
      this.renderScreen();
      return;
    }
    if (down) {
      this.selectedPolicy = (this.selectedPolicy + 1) % 3;
      this.renderScreen();
      return;
    }

    for (let i = 0; i < this.numberKeys.length; i += 1) {
      if (Phaser.Input.Keyboard.JustDown(this.numberKeys[i])) {
        this.choosePolicy(i);
        return;
      }
    }

    if (confirm) this.choosePolicy(this.selectedPolicy);
  }

  startCampaign() {
    this.screen = 'campaign';
    this.paused = false;
    this.turn = 0;
    this.selectedPolicy = 0;
    this.lastReport = '';
    this.stats = { stability: 61, unity: 65, industry: 48, science: 34, reserve: 62 };
    this.saveCampaign();
    this.renderScreen();
  }

  continueCampaign() {
    const saved = this.readCampaignSave() || this.savedCampaign;
    if (!saved) {
      this.startCampaign();
      return;
    }
    this.screen = 'campaign';
    this.paused = false;
    this.turn = saved.turn;
    this.selectedPolicy = 0;
    this.lastReport = saved.lastReport;
    this.stats = { ...saved.stats };
    this.savedCampaign = saved;
    this.renderScreen();
  }

  readCampaignSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      const validStats = saved && saved.stats && STAT_META.every(({ key }) =>
        Number.isFinite(saved.stats[key]) && saved.stats[key] >= 0 && saved.stats[key] <= 100
      );
      if (saved?.version !== 1 || !Number.isInteger(saved.turn) || saved.turn < 0 || saved.turn >= EPISODES.length || !validStats) return null;
      return {
        version: 1,
        turn: saved.turn,
        stats: Object.fromEntries(STAT_META.map(({ key }) => [key, saved.stats[key]])),
        lastReport: typeof saved.lastReport === 'string' ? saved.lastReport : ''
      };
    } catch {
      return null;
    }
  }

  saveCampaign() {
    const saved = {
      version: 1,
      turn: this.turn,
      stats: { ...this.stats },
      lastReport: this.lastReport
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
      this.savedCampaign = saved;
    } catch {
      this.savedCampaign = null;
    }
  }

  clearCampaignSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {}
    this.savedCampaign = null;
  }

  choosePolicy(index) {
    if (this.screen !== 'campaign' || this.paused || index < 0 || index > 2) return;
    const policy = POLICIES[CHOICES_BY_YEAR[this.turn][index]];
    const episode = EPISODES[this.turn];
    const drift = { stability: -1, unity: -1, industry: 0, science: 0, reserve: -2 };
    const changed = {};

    STAT_META.forEach((stat) => {
      const delta = (drift[stat.key] || 0) + (episode.pressure[stat.key] || 0) + (policy.effects[stat.key] || 0);
      this.stats[stat.key] = Phaser.Math.Clamp(this.stats[stat.key] + delta, 0, 100);
      changed[stat.key] = delta;
    });

    this.lastReport = `DIRECTIVE ADOPTED: ${policy.name}  /  ${this.effectSummary(changed)}`;
    this.turn += 1;

    if (this.stats.stability <= 0 || this.stats.unity <= 0) {
      this.screen = 'ended';
      this.victory = false;
    } else if (this.turn >= EPISODES.length) {
      this.screen = 'ended';
      this.victory = true;
    }

    this.selectedPolicy = 0;
    if (this.screen === 'ended') this.clearCampaignSave();
    else this.saveCampaign();
    this.renderScreen();
  }

  renderScreen() {
    if (!this.width || !this.height || !this.backdrop) return;
    this.clearUI();
    if (this.screen === 'title') this.renderTitle();
    else if (this.screen === 'ended') this.renderEnding();
    else {
      this.renderCampaign();
      if (this.paused) this.renderPauseOverlay();
    }
  }

  clearUI() {
    this.uiObjects.forEach((object) => object.destroy());
    this.uiObjects = [];
  }

  keep(object) {
    this.uiObjects.push(object);
    return object;
  }

  addText(x, y, value, size, color = PALETTE.paper, options = {}) {
    const style = {
      fontFamily: 'Arial, Helvetica, sans-serif',
      fontSize: `${Math.max(9, Math.round(size))}px`,
      color: this.colorString(color),
      fontStyle: 'normal',
      lineSpacing: 2,
      ...options
    };
    return this.keep(this.add.text(x, y, value, style));
  }

  addPanel(x, y, width, height, fill = PALETTE.panel, stroke = PALETTE.line, alpha = 1) {
    const panel = this.add.rectangle(x + width / 2, y + height / 2, width, height, fill, alpha);
    panel.setStrokeStyle(1, stroke, 0.9);
    return this.keep(panel);
  }

  addButton(x, y, width, height, label, callback, options = {}) {
    const fill = options.fill ?? PALETTE.redDeep;
    const stroke = options.stroke ?? PALETTE.gold;
    const background = this.add.rectangle(x + width / 2, y + height / 2, width, height, fill, 1);
    background.setStrokeStyle(2, stroke, 1);
    background.setInteractive({ useHandCursor: true });
    background.on('pointerover', () => background.setFillStyle(PALETTE.red, 1));
    background.on('pointerout', () => background.setFillStyle(fill, 1));
    background.on('pointerdown', callback);
    this.keep(background);
    const text = this.addText(x + width / 2, y + height / 2, label, options.fontSize ?? 15, options.textColor ?? PALETTE.paper, {
      fontStyle: 'bold',
      align: 'center'
    });
    text.setOrigin(0.5);
    return background;
  }

  renderTitle() {
    const w = this.width;
    const h = this.height;
    const scale = this.uiScale();
    const panelW = Math.min(w - 32, 680 * scale);
    const panelH = Math.min(h - 34, 670 * scale);
    const x = (w - panelW) / 2;
    const y = (h - panelH) / 2;
    this.addPanel(x, y, panelW, panelH, 0x0e1725, PALETTE.gold, 0.96);
    this.drawCornerMarks(x, y, panelW, panelH, 0.7);

    const emblemY = y + panelH * 0.22;
    const halo = this.keep(this.add.circle(w / 2, emblemY, 55 * scale, PALETTE.redDeep, 0.32));
    halo.setStrokeStyle(1, PALETTE.red, 0.8);
    this.keep(this.add.circle(w / 2, emblemY, 43 * scale, PALETTE.night, 1).setStrokeStyle(1, PALETTE.gold, 0.7));
    const star = this.keep(this.add.star(w / 2, emblemY, 5, 16 * scale, 34 * scale, PALETTE.red));
    star.setStrokeStyle(2, PALETTE.gold, 1);
    this.tweens.add({ targets: star, angle: 360, duration: 26000, repeat: -1, ease: 'Linear' });
    this.addText(w / 2, emblemY + 42 * scale, '★  1991   /   2040  ★', 10 * scale, PALETTE.gold, {
      fontStyle: 'bold', align: 'center', letterSpacing: 2
    }).setOrigin(0.5);

    this.addText(w / 2, y + panelH * 0.39, 'THE UNION', Math.min(46 * scale, panelW * 0.115), PALETTE.paper, {
      fontStyle: 'bold', align: 'center', letterSpacing: 2
    }).setOrigin(0.5);
    this.addText(w / 2, y + panelH * 0.48, 'DOES NOT END HERE.', Math.min(19 * scale, panelW * 0.055), PALETTE.gold, {
      fontStyle: 'bold', align: 'center', letterSpacing: 1
    }).setOrigin(0.5);
    this.addText(w / 2, y + panelH * 0.58,
      'An alternate-history strategy campaign.\nMake the hard choices, hold the republics together,\nand carry a civilization into the future.',
      13 * scale, PALETTE.muted, { align: 'center', lineSpacing: 5, wordWrap: { width: panelW - 56 } }
    ).setOrigin(0.5, 0);

    const buttonW = Math.min(panelW - 50, 330 * scale);
    const buttonH = 48 * scale;
    const buttonY = y + panelH * 0.76;
    if (this.savedCampaign) {
      const rowW = Math.min(panelW - 50, 430 * scale);
      const gap = 6 * scale;
      const itemW = (rowW - gap * 2) / 3;
      const left = w / 2 - rowW / 2;
      const savedYear = EPISODES[this.savedCampaign.turn].year;
      this.addButton(left, buttonY, itemW, buttonH, `CONTINUE ${savedYear}`, () => this.continueCampaign(), {
        fontSize: 9 * scale
      });
      this.addButton(left + itemW + gap, buttonY, itemW, buttonH, 'NEW TIMELINE', () => this.startCampaign(), {
        fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 9 * scale
      });
      this.addButton(left + (itemW + gap) * 2, buttonY, itemW, buttonH, this.music.on ? 'MUSIC ON' : 'MUSIC OFF', () => {
        this.music.toggle();
        this.renderScreen();
      }, { fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 9 * scale });
      if (h > 450) {
        this.addText(w / 2, buttonY + buttonH + 10 * scale, 'ENTER CONTINUE  /  N NEW TIMELINE  /  M MUSIC', 8 * scale, PALETTE.muted, {
          align: 'center', letterSpacing: 0.4
        }).setOrigin(0.5);
      }
    } else {
      this.addButton(w / 2 - buttonW / 2, buttonY, buttonW, buttonH, 'BEGIN THE CONTINUITY PLAN', () => this.startCampaign(), {
        fontSize: 14 * scale
      });
      const musicW = Math.min(190 * scale, panelW - 50);
      const musicY = buttonY + buttonH + 22 * scale;
      this.addButton(w / 2 - musicW / 2, musicY, musicW, 30 * scale, this.music.on ? 'MUSIC  ON' : 'MUSIC  OFF', () => {
        this.music.toggle();
        this.renderScreen();
      }, { fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 10 * scale });
      if (h > 430) {
        const prompt = this.touchMode() ? 'TAP TO BEGIN' : 'PRESS ENTER TO BEGIN';
        this.addText(w / 2, musicY + 40 * scale, prompt, 10 * scale, PALETTE.muted, {
          align: 'center', letterSpacing: 2
        }).setOrigin(0.5);
      }
    }
    this.addText(w / 2, y + panelH - 20 * scale, 'A UNION ETERNAL  /  A FUTURE UNWRITTEN', 9 * scale, PALETTE.red, {
      align: 'center', fontStyle: 'bold', letterSpacing: 1
    }).setOrigin(0.5);
  }

  renderCampaign() {
    const w = this.width;
    const h = this.height;
    const scale = this.uiScale();
    const margin = Math.max(12, 15 * scale);
    const wide = w >= 720 || w > h * 1.22;
    const episode = EPISODES[Math.min(this.turn, EPISODES.length - 1)];

    this.renderHeader(margin, scale, episode);

    if (wide) {
      const headerY = margin;
      const headerH = 48 * scale;
      const statsY = headerY + headerH + 8 * scale;
      const statsH = 65 * scale;
      this.renderStats(margin, statsY, w - margin * 2, statsH, true, scale);

      const contentStart = statsY + statsH + 10 * scale;
      const availableH = h - contentStart - 28 * scale;
      const contentH = Math.min(availableH, 258 * scale);
      const contentY = contentStart + (availableH - contentH) / 2;
      const gap = 12 * scale;
      const eventW = Math.max(200 * scale, (w - margin * 2 - gap) * 0.33);
      const policyX = margin + eventW + gap;
      const policyW = w - margin - policyX;
      this.renderEventPanel(margin, contentY, eventW, contentH, scale, true, episode);
      this.renderPolicyPanel(policyX, contentY, policyW, contentH, scale, true);
      this.renderFooter(margin, h - 20 * scale, w - margin * 2, scale, true);
    } else {
      const headerH = 49 * scale;
      const statsY = margin + headerH + 7 * scale;
      const statsH = 94 * scale;
      this.renderStats(margin, statsY, w - margin * 2, statsH, false, scale);

      const eventY = statsY + statsH + 9 * scale;
      const eventH = Math.max(98 * scale, Math.min(142 * scale, h * 0.17));
      this.renderEventPanel(margin, eventY, w - margin * 2, eventH, scale, false, episode);
      const policyY = eventY + eventH + 8 * scale;
      const policyH = Math.max(130 * scale, h - policyY - 31 * scale);
      this.renderPolicyPanel(margin, policyY, w - margin * 2, policyH, scale, false);
      this.renderFooter(margin, h - 18 * scale, w - margin * 2, scale, false);
    }
  }

  renderHeader(margin, scale, episode) {
    const w = this.width;
    this.addText(margin, margin + 1 * scale, `STATE COMMITTEE  /  ${episode.year}  /  MANDATE ${String(Math.min(this.turn + 1, 12)).padStart(2, '0')} OF 12`, 8.5 * scale, PALETTE.gold, {
      fontStyle: 'bold', letterSpacing: 0.5
    });
    this.addText(margin, margin + 16 * scale, 'THE UNION, REWRITTEN', 16 * scale, PALETTE.paper, {
      fontStyle: 'bold', letterSpacing: 0.5
    });

    const pauseW = 67 * scale;
    const pauseH = 31 * scale;
    const pauseX = w - margin - pauseW;
    this.addButton(pauseX, margin + 8 * scale, pauseW, pauseH, 'PAUSE', () => {
      if (this.screen === 'campaign') {
        this.paused = true;
        this.renderScreen();
      }
    }, { fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 10 * scale });
    const musicW = 72 * scale;
    const musicX = pauseX - musicW - 8 * scale;
    this.addButton(musicX, margin + 8 * scale, musicW, pauseH, this.music.on ? 'MUSIC ON' : 'MUSIC OFF', () => {
      this.music.toggle();
      this.renderScreen();
    }, { fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 8.5 * scale });
  }

  renderStats(x, y, width, height, wide, scale) {
    const count = STAT_META.length;
    const gap = 6 * scale;
    const columns = wide ? count : 3;
    const rows = Math.ceil(count / columns);
    const cellW = (width - gap * (columns - 1)) / columns;
    const cellH = (height - gap * (rows - 1)) / rows;

    STAT_META.forEach((stat, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      this.renderStatCard(x + col * (cellW + gap), y + row * (cellH + gap), cellW, cellH, stat, scale, wide);
    });
  }

  renderStatCard(x, y, width, height, stat, scale, wide) {
    const value = this.stats[stat.key];
    this.addPanel(x, y, width, height, PALETTE.panel, PALETTE.line, 0.97);
    const pad = 9 * scale;
    this.addText(x + pad, y + 7 * scale, stat.label, 8.5 * scale, PALETTE.muted, {
      fontStyle: 'bold', letterSpacing: 0.6
    });
    this.addText(x + width - pad, y + 5 * scale, `${Math.round(value)}`, wide ? 18 * scale : 17 * scale, stat.color, {
      fontStyle: 'bold', align: 'right'
    }).setOrigin(1, 0);
    const barY = y + height - 13 * scale;
    const barW = width - pad * 2;
    this.addPanel(x + pad, barY, barW, 4 * scale, 0x273347, 0x273347, 1);
    const fillW = Math.max(2, barW * value / 100);
    const bar = this.add.rectangle(x + pad + fillW / 2, barY + 2 * scale, fillW, 4 * scale, stat.color, 1);
    this.keep(bar);
  }

  renderEventPanel(x, y, width, height, scale, wide, episode) {
    this.addPanel(x, y, width, height, 0x111927, PALETTE.red, 0.97);
    this.drawCornerMarks(x, y, width, height, 0.4);
    const pad = 12 * scale;
    this.addText(x + pad, y + 8 * scale, 'INCOMING DISPATCH   /   ' + episode.year, 8.5 * scale, PALETTE.red, {
      fontStyle: 'bold', letterSpacing: 0.8
    });
    this.addText(x + pad, y + 24 * scale, episode.title, wide ? 15 * scale : 14 * scale, PALETTE.paper, {
      fontStyle: 'bold', letterSpacing: 0.2, wordWrap: { width: width - pad * 2 }
    });
    const bodyY = y + (wide ? 52 : 49) * scale;
    const bottomSpace = (this.lastReport ? 44 : 27) * scale;
    this.addText(x + pad, bodyY, episode.body, wide ? 12 * scale : 11.5 * scale, PALETTE.muted, {
      lineSpacing: 3,
      wordWrap: { width: width - pad * 2 }
    });
    const pressureY = y + height - (this.lastReport ? 34 : 20) * scale;
    this.addText(x + pad, pressureY, `AUTO PRESSURE  ${this.effectSummary(episode.pressure)}`, 8.5 * scale, PALETTE.orange, {
      fontStyle: 'bold', wordWrap: { width: width - pad * 2 }
    });
    if (this.lastReport) {
      this.addText(x + pad, y + height - 18 * scale, this.lastReport, 8 * scale, PALETTE.green, {
        fontStyle: 'bold', wordWrap: { width: width - pad * 2 }, maxLines: 2
      });
    }
  }

  renderPolicyPanel(x, y, width, height, scale, wide) {
    const titleH = 26 * scale;
    this.addText(x, y, 'SELECT A MANDATE', 11 * scale, PALETTE.gold, {
      fontStyle: 'bold', letterSpacing: 1
    });
    this.addText(x + width, y, 'ONE DECISION CHANGES THE UNION', 8 * scale, PALETTE.muted, {
      align: 'right', letterSpacing: 0.5
    }).setOrigin(1, 0);
    const cardsY = y + titleH;
    const gap = 8 * scale;

    if (wide) {
      const cardW = (width - gap * 2) / 3;
      const cardH = Math.max(88 * scale, height - titleH - 1 * scale);
      for (let index = 0; index < 3; index += 1) {
        const policy = POLICIES[CHOICES_BY_YEAR[this.turn][index]];
        this.renderPolicyCard(x + index * (cardW + gap), cardsY, cardW, cardH, policy, index, scale, true);
      }
    } else {
      const cardH = Math.max(62 * scale, Math.min(114 * scale, (height - titleH - gap * 2) / 3));
      const cardW = width;
      for (let index = 0; index < 3; index += 1) {
        const policy = POLICIES[CHOICES_BY_YEAR[this.turn][index]];
        this.renderPolicyCard(x, cardsY + index * (cardH + gap), cardW, cardH, policy, index, scale, false);
      }
    }
  }

  renderPolicyCard(x, y, width, height, policy, index, scale, wide) {
    const selected = this.selectedPolicy === index;
    const fill = selected ? 0x1a293c : PALETTE.panel;
    const stroke = selected ? PALETTE.gold : PALETTE.line;
    const card = this.add.rectangle(x + width / 2, y + height / 2, width, height, fill, 1);
    card.setStrokeStyle(selected ? 2 : 1, stroke, selected ? 1 : 0.95);
    card.setInteractive({ useHandCursor: true });
    card.on('pointerover', () => card.setStrokeStyle(2, PALETTE.gold, 1));
    card.on('pointerout', () => card.setStrokeStyle(selected ? 2 : 1, selected ? PALETTE.gold : PALETTE.line, 1));
    card.on('pointerdown', () => this.choosePolicy(index));
    this.keep(card);

    const pad = 11 * scale;
    const keySize = 23 * scale;
    this.addPanel(x + pad, y + 9 * scale, keySize, keySize, selected ? PALETTE.red : PALETTE.redDeep, PALETTE.gold, 1);
    this.addText(x + pad + keySize / 2, y + 9 * scale + keySize / 2, `${index + 1}`, 12 * scale, PALETTE.paper, {
      fontStyle: 'bold', align: 'center'
    }).setOrigin(0.5);
    const contentX = x + pad + keySize + 8 * scale;
    const contentW = width - (contentX - x) - pad;
    this.addText(contentX, y + 8 * scale, policy.tag, 8 * scale, PALETTE.cyan, {
      fontStyle: 'bold', letterSpacing: 0.5, wordWrap: { width: contentW }
    });
    const titleY = y + 25 * scale;
    this.addText(x + pad, titleY, policy.name, wide ? 12 * scale : 14 * scale, PALETTE.paper, {
      fontStyle: 'bold', letterSpacing: 0.1, wordWrap: { width: width - pad * 2 }, maxLines: 2
    });

    const descY = y + (wide ? 48 : 47) * scale;
    const effectSpace = wide ? 48 * scale : 30 * scale;
    this.addText(x + pad, descY, policy.body, wide ? 10.5 * scale : 11 * scale, PALETTE.muted, {
      lineSpacing: 2,
      wordWrap: { width: width - pad * 2 },
      maxLines: wide ? 6 : 2
    });
    const effectText = this.effectSummary(policy.effects);
    this.addText(x + pad, y + height - effectSpace, effectText, wide ? 9 * scale : 9.5 * scale, PALETTE.gold, {
      fontStyle: 'bold', wordWrap: { width: width - pad * 2 }, maxLines: 2
    });
  }

  renderFooter(margin, y, width, scale, wide) {
    const line = this.add.rectangle(margin + width / 2, y - 7 * scale, width, 1, PALETTE.line, 0.9);
    this.keep(line);
    const text = this.touchMode()
      ? 'TAP A DIRECTIVE TO DECIDE   /   THE UNION STANDS OR FALLS WITH YOU'
      : '1–3 SELECT  ·  ↑↓ BROWSE  ·  ENTER DECIDE  ·  P / ESC PAUSE';
    this.addText(margin, y, text, 8 * scale, PALETTE.muted, {
      letterSpacing: 0.25, wordWrap: { width }, maxLines: 1
    });
  }

  renderPauseOverlay() {
    const w = this.width;
    const h = this.height;
    const scale = this.uiScale();
    const dim = this.add.rectangle(w / 2, h / 2, w, h, 0x03060c, 0.78);
    dim.setInteractive();
    this.keep(dim);
    const panelW = Math.min(w - 42, 390 * scale);
    const panelH = 286 * scale;
    const x = (w - panelW) / 2;
    const y = (h - panelH) / 2;
    this.addPanel(x, y, panelW, panelH, PALETTE.panel, PALETTE.gold, 1);
    this.drawCornerMarks(x, y, panelW, panelH, 0.65);
    this.addText(w / 2, y + 38 * scale, 'DIRECTIVE PAUSED', 22 * scale, PALETTE.paper, {
      fontStyle: 'bold', align: 'center', letterSpacing: 1
    }).setOrigin(0.5);
    this.addText(w / 2, y + 79 * scale, 'The state waits for your next order.', 12 * scale, PALETTE.muted, {
      align: 'center'
    }).setOrigin(0.5);
    const buttonW = Math.min(panelW - 50, 270 * scale);
    const buttonH = 44 * scale;
    this.addButton(w / 2 - buttonW / 2, y + 120 * scale, buttonW, buttonH, 'RESUME CAMPAIGN', () => {
      this.paused = false;
      this.renderScreen();
    }, { fontSize: 12 * scale });
    this.addButton(w / 2 - buttonW / 2, y + 177 * scale, buttonW, buttonH, 'RESTART TIMELINE', () => this.startCampaign(), {
      fill: PALETTE.panelRaised, stroke: PALETTE.line, fontSize: 12 * scale
    });
    this.addText(w / 2, y + 244 * scale, 'P / ESC RESUME    ·    R RESTART', 9 * scale, PALETTE.muted, {
      align: 'center', letterSpacing: 1
    }).setOrigin(0.5);
  }

  renderEnding() {
    const w = this.width;
    const h = this.height;
    const scale = this.uiScale();
    const panelW = Math.min(w - 34, 640 * scale);
    const panelH = Math.min(h - 34, 610 * scale);
    const x = (w - panelW) / 2;
    const y = (h - panelH) / 2;
    this.addPanel(x, y, panelW, panelH, 0x0e1725, this.victory ? PALETTE.gold : PALETTE.red, 0.98);
    this.drawCornerMarks(x, y, panelW, panelH, 0.7);

    const emblemY = y + 63 * scale;
    const emblem = this.keep(this.add.star(w / 2, emblemY, 5, 13 * scale, 27 * scale, this.victory ? PALETTE.gold : PALETTE.red));
    emblem.setStrokeStyle(1, PALETTE.paper, 0.8);
    const title = this.victory ? 'THE UNION CONTINUES' : 'THE UNION FRACTURES';
    this.addText(w / 2, y + 111 * scale, title, Math.min(23 * scale, panelW * 0.065), this.victory ? PALETTE.gold : PALETTE.red, {
      fontStyle: 'bold', align: 'center', letterSpacing: 0.8, wordWrap: { width: panelW - 42 }
    }).setOrigin(0.5);
    const year = this.victory ? '2040  /  A NEW CENTURY, A SHARED FUTURE' : `${EPISODES[Math.min(this.turn - 1, EPISODES.length - 1)].year}  /  THE CONTINUITY PLAN FAILED`;
    this.addText(w / 2, y + 150 * scale, year, 10 * scale, PALETTE.muted, {
      fontStyle: 'bold', align: 'center', letterSpacing: 0.6
    }).setOrigin(0.5);

    const story = this.victory
      ? this.victoryStory()
      : `The Union lost the trust it needed to endure. ${this.stats.unity <= 0 ? 'The republics walked away.' : 'The state could no longer hold.'} Try another path through the crisis.`;
    this.addText(w / 2, y + 190 * scale, story, 13 * scale, PALETTE.paper, {
      align: 'center', lineSpacing: 5, wordWrap: { width: panelW - 60 }
    }).setOrigin(0.5, 0);

    const scoreY = y + panelH * 0.58;
    const scoreW = Math.min(panelW - 46, 490 * scale);
    this.addPanel(w / 2 - scoreW / 2, scoreY, scoreW, 56 * scale, PALETTE.panel, PALETTE.line, 1);
    const scoreLabels = [
      `STABILITY ${Math.round(this.stats.stability)}`,
      `UNITY ${Math.round(this.stats.unity)}`,
      `INDUSTRY ${Math.round(this.stats.industry)}`,
      `SCIENCE ${Math.round(this.stats.science)}`,
      `RESERVE ${Math.round(this.stats.reserve)}`
    ];
    this.addText(w / 2, scoreY + 20 * scale, scoreLabels.join('   ·   '), 9 * scale, PALETTE.gold, {
      fontStyle: 'bold', align: 'center', wordWrap: { width: scoreW - 16 }, lineSpacing: 4
    }).setOrigin(0.5);

    const buttonW = Math.min(panelW - 48, 330 * scale);
    const buttonH = 49 * scale;
    this.addButton(w / 2 - buttonW / 2, y + panelH - 103 * scale, buttonW, buttonH, 'REWRITE THE TIMELINE', () => this.startCampaign(), {
      fontSize: 13 * scale
    });
    const prompt = this.touchMode() ? 'TAP TO BEGIN AGAIN' : 'PRESS ENTER OR R TO BEGIN AGAIN';
    this.addText(w / 2, y + panelH - 39 * scale, prompt, 9 * scale, PALETTE.muted, {
      align: 'center', letterSpacing: 1
    }).setOrigin(0.5);
  }

  victoryStory() {
    if (this.stats.science >= 60) return 'A networked, spacefaring federation enters the future with its republics still at the table.';
    if (this.stats.industry >= 65) return 'A renewed industrial commonwealth carries its workers and its republics into the next age.';
    return 'A battered but living federation survives the century—and leaves its future open to its people.';
  }

  effectSummary(effects) {
    const shortNames = { stability: 'STAB', unity: 'UNION', industry: 'IND', science: 'SCI', reserve: 'RES' };
    return Object.entries(effects)
      .filter(([, value]) => value !== 0)
      .map(([key, value]) => `${shortNames[key]} ${value > 0 ? '+' : '−'}${Math.abs(value)}`)
      .join('  ·  ');
  }

  drawBackdrop(width, height) {
    const g = this.backdrop;
    g.clear();
    g.fillGradientStyle(0x080d18, 0x140f19, 0x0a1220, 0x07101a, 1, 1, 1, 1);
    g.fillRect(0, 0, width, height);

    g.fillStyle(PALETTE.red, 0.08);
    g.fillCircle(width * 0.78, height * 0.18, Math.min(width, height) * 0.3);
    g.lineStyle(1, PALETTE.cyan, 0.06);
    const grid = Math.max(30, Math.min(58, width / 14));
    for (let x = 0; x < width; x += grid) g.lineBetween(x, 0, x, height);
    for (let y = 0; y < height; y += grid) g.lineBetween(0, y, width, y);

    for (let i = 0; i < 46; i += 1) {
      const sx = (i * 83 + 27) % Math.max(1, width);
      const sy = (i * 137 + 19) % Math.max(1, height * 0.74);
      const radius = i % 9 === 0 ? 1.7 : 0.8;
      g.fillStyle(i % 5 === 0 ? PALETTE.gold : PALETTE.paper, i % 5 === 0 ? 0.42 : 0.2);
      g.fillCircle(sx, sy, radius);
    }

    g.lineStyle(1, PALETTE.gold, 0.09);
    g.strokeCircle(width * 0.84, height * 0.26, Math.min(width, height) * 0.16);
    g.strokeCircle(width * 0.84, height * 0.26, Math.min(width, height) * 0.21);

    const skylineY = height * 0.91;
    g.fillStyle(0x0c1421, 0.92);
    for (let i = 0; i < 28; i += 1) {
      const blockW = Math.max(14, width / 36);
      const bx = i * (width / 27) - blockW / 2;
      const buildingH = height * (0.035 + ((i * 17) % 9) / 100);
      g.fillRect(bx, skylineY - buildingH, blockW, buildingH + height * 0.1);
      if (i % 4 === 1) {
        g.fillTriangle(bx, skylineY - buildingH, bx + blockW / 2, skylineY - buildingH - 8, bx + blockW, skylineY - buildingH);
      }
      g.fillStyle(PALETTE.gold, 0.14);
      for (let row = 0; row < 3; row += 1) {
        g.fillRect(bx + 4, skylineY - buildingH + 7 + row * 8, 2, 3);
        g.fillRect(bx + 10, skylineY - buildingH + 7 + row * 8, 2, 3);
      }
      g.fillStyle(0x0c1421, 0.92);
    }

    g.lineStyle(1, PALETTE.gold, 0.3);
    g.strokeRect(7, 7, Math.max(0, width - 14), Math.max(0, height - 14));
    g.lineStyle(2, PALETTE.red, 0.56);
    g.lineBetween(16, 16, Math.min(width * 0.32, 180), 16);
    g.lineBetween(width - 16, height - 16, Math.max(width * 0.68, width - 180), height - 16);
  }

  drawCornerMarks(x, y, width, height, alpha = 1) {
    const marks = this.add.graphics();
    const length = Math.min(14 * this.uiScale(), width / 5, height / 5);
    marks.lineStyle(2, PALETTE.gold, alpha);
    marks.lineBetween(x, y + length, x, y);
    marks.lineBetween(x, y, x + length, y);
    marks.lineBetween(x + width - length, y, x + width, y);
    marks.lineBetween(x + width, y, x + width, y + length);
    marks.lineBetween(x, y + height - length, x, y + height);
    marks.lineBetween(x, y + height, x + length, y + height);
    marks.lineBetween(x + width - length, y + height, x + width, y + height);
    marks.lineBetween(x + width, y + height - length, x + width, y + height);
    this.keep(marks);
  }

  uiScale() {
    return Phaser.Math.Clamp(Math.min(this.width / 390, this.height / 720), 0.68, 1.12);
  }

  touchMode() {
    return window.matchMedia('(any-pointer: coarse)').matches;
  }

  colorString(color) {
    return `#${color.toString(16).padStart(6, '0')}`;
  }
}

window.BootScene = BootScene;
