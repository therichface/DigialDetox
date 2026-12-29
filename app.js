(function () {
  'use strict';

  /* ==================== CONSTANTS ==================== */
  const STORAGE_KEY = 'digital_detox_state_v1';
  const MS_SEC = 1000;
  const MS_MIN = 60 * MS_SEC;
  const MS_HOUR = 60 * MS_MIN;
  const MS_DAY = 24 * MS_HOUR;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 140; // ~879.6459

  const QUOTES = [
    '“Almost everything will work again if you unplug it for a few minutes, including you.”',
    '“Attention is the rarest and purest form of generosity — give it back to your real life.”',
    '“Every hour offline is an hour you actually remember.”',
    '“Quiet moments rebuild the focus that endless scrolling borrows.”',
    '“You are not missing out — you are tuning in to where you actually are.”'
  ];

  const MILESTONES = [
    { id: 'd1', days: 1, title: '1 Day', category: 'days', desc: 'Your first full 24 hours off social media.', icon: 'seed' },
    { id: 'd2', days: 2, title: '2 Days', category: 'days', desc: 'Breaking the automatic reach for the feed.', icon: 'sprout' },
    { id: 'd3', days: 3, title: '3 Days', category: 'days', desc: 'Three quiet days — clarity starts to return.', icon: 'leaf' },
    { id: 'd4', days: 4, title: '4 Days', category: 'days', desc: 'Momentum is building. Keep guarding your focus.', icon: 'branch' },
    { id: 'd5', days: 5, title: '5 Days', category: 'days', desc: 'A full workweek unplugged from the noise.', icon: 'sun' },
    { id: 'd6', days: 6, title: '6 Days', category: 'days', desc: 'One day away from a major weekly milestone.', icon: 'wave' },
    { id: 'w1', days: 7, title: '1 Week', category: 'weeks', desc: 'Seven straight days reclaiming your attention.', icon: 'shield' },
    { id: 'w2', days: 14, title: '2 Weeks', category: 'weeks', desc: 'Two weeks offline — new habits are sticking.', icon: 'compass' },
    { id: 'w3', days: 21, title: '3 Weeks', category: 'weeks', desc: 'Twenty-one days of intentional presence.', icon: 'star' },
    { id: 'm1', days: 30, title: '1 Month', category: 'months', desc: 'A full month free from endless scrolling.', icon: 'crown' },
    { id: 'm2', days: 60, title: '2 Months', category: 'months', desc: 'Two months of deep focus and calm.', icon: 'gem' },
    { id: 'm3', days: 90, title: '3 Months', category: 'months', desc: 'A whole season lived in the real world.', icon: 'mountain' },
    { id: 'm6', days: 180, title: '6 Months', category: 'months', desc: 'Half a year unplugged. Remarkable discipline.', icon: 'flame' },
    { id: 'y1', days: 365, title: '1 Year', category: 'year', desc: '365 days off social media. Complete mastery.', icon: 'trophy' }
  ];

  const ICONS = {
    seed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4-3 6-7 6-11a6 6 0 1 0-12 0c0 4 2 8 6 11Z"/><circle cx="12" cy="11" r="1.5"/></svg>',
    sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V10"/><path d="M12 10C12 6 9 4 4 4c0 5 2 8 8 8"/><path d="M12 13c0-4 3-6 8-6 0 5-2 8-8 8"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    branch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V4"/><path d="m7 9 5-5 5 5"/><path d="m6 15 6-5 6 5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-4 5-4 7 0s5 4 7 0 5-4 6 0"/><path d="M2 17c2-4 5-4 7 0s5 4 7 0 5-4 6 0"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 18 2-11 5 4 3-6 3 6 5-4 2 11Z"/><path d="M2 21h20"/></svg>',
    gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
  };

  /* ==================== STATE ==================== */
  const defaultState = () => ({
    activeStart: null,       // timestamp ms when current streak began, or null
    sessions: [],            // { id, start, end, note }
    unlockedAwards: {},      // { milestoneId: unlockedTimestamp }
    theme: 'light',
    timerMode: 'elapsed'     // 'elapsed' | 'countdown'
  });

  let state = loadState();
  let currentView = 'timer';
  let historyTab = 'daily';
  let chartRange = 7;
  let chartType = 'daily';
  let awardFilter = 'all';
  let awardCategory = 'all';
  let celebrationQueue = [];
  let timerInterval = null;
  let deferredInstallPrompt = null;

  /* ==================== STORAGE ==================== */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        unlockedAwards: parsed.unlockedAwards && typeof parsed.unlockedAwards === 'object' ? parsed.unlockedAwards : {}
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  /* ==================== DATE & FORMAT HELPERS ==================== */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function localDayKey(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function startOfLocalDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  }

  function formatDurationCompact(ms) {
    const safe = Math.max(0, Math.floor(ms / MS_MIN));
    const hours = Math.floor(safe / 60);
    const mins = safe % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  }

  function formatDurationDaysHours(ms) {
    const totalHours = Math.max(0, Math.floor(ms / MS_HOUR));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    if (days === 0) return `${hours}h`;
    return `${days}d ${hours}h`;
  }

  function formatRemaining(ms) {
    if (ms <= 0) return 'Done';
    const d = Math.floor(ms / MS_DAY);
    const h = Math.floor((ms % MS_DAY) / MS_HOUR);
    const m = Math.floor((ms % MS_HOUR) / MS_MIN);
    if (d > 0) return `${d}d ${h}h left`;
    if (h > 0) return `${h}h ${m}m left`;
    return `${Math.max(1, m)}m left`;
  }

  function formatShortDate(key) {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function formatFullDateLabel(key) {
    const todayKey = localDayKey(Date.now());
    const yesterdayKey = localDayKey(Date.now() - MS_DAY);
    if (key === todayKey) return 'Today';
    if (key === yesterdayKey) return 'Yesterday';
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function toDatetimeLocalValue(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  function formatDateTime(ts) {
    return new Date(ts).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  /* ==================== CORE CALCULATIONS ==================== */
  function getAllIntervals(now = Date.now()) {
    const list = state.sessions
      .filter(s => s && typeof s.start === 'number' && typeof s.end === 'number' && s.end > s.start)
      .map(s => ({ start: s.start, end: s.end, active: false }));
    if (state.activeStart && now > state.activeStart) {
      list.push({ start: state.activeStart, end: now, active: true });
    }
    return list;
  }

  /**
   * Splits all sessions (and active timer) across local calendar midnights.
   * Returns a Map<YYYY-MM-DD, { ms: number, hasActive: boolean }> clamped to 24h per day.
   */
  function buildDailyTotals(now = Date.now()) {
    const totals = new Map();
    const intervals = getAllIntervals(now);

    for (const iv of intervals) {
      let cursor = iv.start;
      const end = Math.min(iv.end, now);
      while (cursor < end) {
        const d = new Date(cursor);
        const dayStart = startOfLocalDay(d);
        const nextDayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
        const sliceEnd = Math.min(end, nextDayStart);
        const sliceMs = Math.max(0, sliceEnd - cursor);
        const key = localDayKey(dayStart);

        const prev = totals.get(key) || { ms: 0, hasActive: false };
        prev.ms = Math.min(MS_DAY, prev.ms + sliceMs);
        if (iv.active) prev.hasActive = true;
        totals.set(key, prev);

        cursor = sliceEnd;
      }
    }
    return totals;
  }

  function getCurrentStreakMs(now = Date.now()) {
    if (!state.activeStart || now <= state.activeStart) return 0;
    return now - state.activeStart;
  }

  function getBestStreakMs(now = Date.now()) {
    let best = getCurrentStreakMs(now);
    for (const s of state.sessions) {
      if (s.end > s.start) {
        best = Math.max(best, s.end - s.start);
      }
    }
    return best;
  }

  function getTotalReclaimedMs(now = Date.now()) {
    return getAllIntervals(now).reduce((sum, iv) => sum + (iv.end - iv.start), 0);
  }

  function getPeriodSeries(days, now = Date.now()) {
    const totals = buildDailyTotals(now);
    const todayStart = startOfLocalDay(new Date(now));
    const series = [];
    for (let i = days - 1; i >= 0; i--) {
      const dt = new Date(todayStart);
      dt.setDate(dt.getDate() - i);
      const key = localDayKey(dt.getTime());
      const entry = totals.get(key) || { ms: 0, hasActive: false };
      series.push({
        key,
        label: dt.toLocaleDateString(undefined, { weekday: 'narrow' }),
        shortDate: formatShortDate(key),
        ms: entry.ms,
        hours: entry.ms / MS_HOUR,
        hasActive: entry.hasActive,
        isToday: i === 0
      });
    }
    return series;
  }

  function checkMilestones(allowCelebrate = true) {
    const now = Date.now();
    const bestMs = getBestStreakMs(now);
    let newlyUnlocked = false;

    for (const m of MILESTONES) {
      const reqMs = m.days * MS_DAY;
      if (bestMs >= reqMs && !state.unlockedAwards[m.id]) {
        state.unlockedAwards[m.id] = now;
        newlyUnlocked = true;
        if (allowCelebrate) {
          celebrationQueue.push(m);
        }
      }
    }

    if (newlyUnlocked) {
      saveState();
      if (allowCelebrate) processCelebrationQueue();
    }
  }

  function getNextMilestone(currentMs) {
    for (const m of MILESTONES) {
      if (currentMs < m.days * MS_DAY) return m;
    }
    return null;
  }

  /* ==================== DOM HELPERS ==================== */
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const container = $('#toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  /* ==================== RENDERING: TIMER VIEW ==================== */
  function renderTimerTick() {
    const now = Date.now();
    const isRunning = Boolean(state.activeStart && now >= state.activeStart);
    const elapsed = isRunning ? now - state.activeStart : 0;

    // Status pill & buttons
    const pill = $('#timer-status-pill');
    const statusText = $('#timer-status-text');
    const startedLabel = $('#timer-started-label');
    pill.classList.toggle('running', isRunning);
    statusText.textContent = isRunning ? 'Detox active' : 'Ready to begin';
    startedLabel.textContent = isRunning ? `Since ${formatDateTime(state.activeStart)}` : '';

    $('#btn-start').classList.toggle('hidden', isRunning);
    $('#btn-edit-start').classList.toggle('hidden', !isRunning);
    $('#btn-reset').classList.toggle('hidden', !isRunning);

    // Timer mode toggle state
    const isCountdown = state.timerMode === 'countdown';
    $$('[data-timer-mode]').forEach(btn => {
      const active = btn.dataset.timerMode === (isCountdown ? 'countdown' : 'elapsed');
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Progress ring & digits based on mode
    const next = getNextMilestone(elapsed);
    const prevDays = next ? (MILESTONES[MILESTONES.indexOf(next) - 1]?.days || 0) : 365;
    let progress = 1;
    let displayMs = elapsed;
    let ringFraction = 0;

    if (isCountdown && next) {
      const startMs = prevDays * MS_DAY;
      const targetMs = next.days * MS_DAY;
      const remainingMs = Math.max(0, targetMs - elapsed);
      progress = Math.max(0, Math.min(1, (elapsed - startMs) / (targetMs - startMs)));
      displayMs = remainingMs;
      ringFraction = isRunning ? Math.max(0.012, 1 - progress) : 1;

      $('#timer-mode-label').textContent = `COUNTDOWN TO ${next.title.toUpperCase()}`;
      $('#next-milestone-chip').innerHTML = isRunning
        ? `Total elapsed: <strong>${elapsed >= MS_DAY ? formatDurationDaysHours(elapsed) : formatDurationCompact(elapsed)}</strong>`
        : `Start timer to begin <strong>${next.title}</strong> countdown`;
    } else if (next) {
      const startMs = prevDays * MS_DAY;
      const targetMs = next.days * MS_DAY;
      progress = Math.max(0, Math.min(1, (elapsed - startMs) / (targetMs - startMs)));
      displayMs = elapsed;
      ringFraction = isRunning ? Math.max(0.012, progress) : 0;

      $('#timer-mode-label').textContent = 'TIME OFF SOCIAL MEDIA';
      $('#next-milestone-chip').innerHTML = `Next goal: <strong>${next.title}</strong> (${formatRemaining(targetMs - elapsed)})`;
    } else {
      displayMs = elapsed;
      ringFraction = 1;
      $('#timer-mode-label').textContent = 'TIME OFF SOCIAL MEDIA';
      $('#next-milestone-chip').innerHTML = isCountdown
        ? `All milestones reached &mdash; <strong>showing elapsed</strong>`
        : `All milestones complete &mdash; <strong>keep going!</strong>`;
    }

    const days = Math.floor(displayMs / MS_DAY);
    const hours = Math.floor((displayMs % MS_DAY) / MS_HOUR);
    const mins = Math.floor((displayMs % MS_HOUR) / MS_MIN);
    const secs = Math.floor((displayMs % MS_MIN) / MS_SEC);

    $('#timer-days-display').innerHTML = `${days}<span class="unit">d</span>`;
    $('#timer-hms-display').textContent = `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`;

    const offset = RING_CIRCUMFERENCE * (1 - ringFraction);
    $('#timer-ring-fill').style.strokeDashoffset = String(offset);

    // Side stats
    const totals = buildDailyTotals(now);
    const todayMs = (totals.get(localDayKey(now))?.ms) || 0;
    const elapsedToday = Math.max(MS_MIN, now - startOfLocalDay(new Date(now)));
    const todayPct = Math.min(100, Math.round((todayMs / MS_DAY) * 100));

    $('#stat-today').textContent = formatDurationCompact(todayMs);
    $('#stat-today-pct').textContent = `${todayPct}% of 24h (${Math.min(100, Math.round((todayMs / elapsedToday) * 100))}% so far)`;

    const bestMs = getBestStreakMs(now);
    $('#stat-best').textContent = formatDurationDaysHours(bestMs);

    const totalMs = getTotalReclaimedMs(now);
    $('#stat-total').textContent = totalMs >= MS_DAY ? formatDurationDaysHours(totalMs) : formatDurationCompact(totalMs);
    const sessCount = state.sessions.length + (isRunning ? 1 : 0);
    $('#stat-sessions-count').textContent = `${sessCount} ${sessCount === 1 ? 'session' : 'sessions'}`;

    const unlockedCount = Object.keys(state.unlockedAwards).length;
    $('#stat-awards').textContent = `${unlockedCount} / ${MILESTONES.length}`;
    $('#stat-awards-pct').textContent = `${Math.round((unlockedCount / MILESTONES.length) * 100)}% unlocked`;
    $('#nav-awards-count').textContent = String(unlockedCount);

    // Next milestone preview card
    const preview = $('#next-milestone-card');
    if (next) {
      const pct = Math.max(0, Math.min(100, Math.round((bestMs / (next.days * MS_DAY)) * 100)));
      preview.innerHTML = `
        <div class="milestone-icon-wrap tier-${next.category}">${ICONS[next.icon]}</div>
        <div class="milestone-preview-info">
          <div class="milestone-preview-title">${next.title}</div>
          <div class="milestone-preview-sub">${formatRemaining(next.days * MS_DAY - bestMs)} &bull; ${pct}%</div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    } else {
      preview.innerHTML = `
        <div class="milestone-icon-wrap tier-year">${ICONS.trophy}</div>
        <div class="milestone-preview-info">
          <div class="milestone-preview-title">Every Badge Unlocked</div>
          <div class="milestone-preview-sub">You reached the 1 Year milestone!</div>
          <div class="bar-track"><div class="bar-fill" style="width:100%"></div></div>
        </div>
      `;
    }

    // Mini 7-day bars
    const week = getPeriodSeries(7, now);
    $('#mini-week-bars').innerHTML = week.map(day => {
      const pct = Math.min(100, Math.round((day.hours / 24) * 100));
      const cls = day.hours >= 23.8 ? 'full' : 'partial';
      return `
        <div class="mini-bar-col" title="${day.shortDate}: ${formatDurationCompact(day.ms)}">
          <div class="mini-bar-track">
            <div class="mini-bar-fill ${cls}" style="height:${day.ms > 0 ? Math.max(6, pct) : 0}%"></div>
          </div>
          <span class="mini-bar-label ${day.isToday ? 'today' : ''}">${day.label}</span>
        </div>
      `;
    }).join('');

    if (isRunning) {
      checkMilestones(true);
    }
  }

  /* ==================== RENDERING: HISTORY VIEW ==================== */
  function renderHistory() {
    const now = Date.now();
    const totals = buildDailyTotals(now);
    const todayKey = localDayKey(now);
    const todayMs = (totals.get(todayKey)?.ms) || 0;
    const week = getPeriodSeries(7, now);
    const avg7Ms = week.reduce((s, d) => s + d.ms, 0) / 7;

    let fullDays = 0;
    for (const entry of totals.values()) {
      if (entry.ms >= 23.8 * MS_HOUR) fullDays++;
    }

    $('#hist-today').textContent = formatDurationCompact(todayMs);
    $('#hist-avg7').textContent = formatDurationCompact(avg7Ms);
    $('#hist-full-days').textContent = String(fullDays);
    $('#hist-total-days').textContent = String(totals.size);

    // Daily Log panel
    const keys = Array.from(totals.keys()).sort((a, b) => b.localeCompare(a));
    const dailyList = $('#daily-log-list');
    if (keys.length === 0) {
      dailyList.innerHTML = `
        <div class="empty-state">
          <h3>No detox history yet</h3>
          <p>Start your timer or load sample data to see your daily log.</p>
          <button class="btn btn-primary btn-sm" id="btn-empty-demo">Load Sample Data</button>
        </div>
      `;
      const btn = document.getElementById('btn-empty-demo');
      if (btn) btn.addEventListener('click', loadDemoData);
    } else {
      dailyList.innerHTML = keys.map(key => {
        const entry = totals.get(key);
        const pct = Math.min(100, Math.round((entry.ms / MS_DAY) * 100));
        const isFull = entry.ms >= 23.8 * MS_HOUR;
        const badgeCls = entry.hasActive ? 'active' : (isFull ? 'full' : 'partial');
        const badgeTxt = entry.hasActive ? 'In Progress' : (isFull ? 'Full Day' : `${pct}%`);
        return `
          <div class="history-row">
            <div>
              <div class="hist-date">${formatFullDateLabel(key)}</div>
              <div class="hist-date-sub">${formatShortDate(key)}</div>
            </div>
            <div class="bar-track" aria-label="${pct}% of day unplugged">
              <div class="bar-fill" style="width:${pct}%"></div>
            </div>
            <div class="hist-duration">${formatDurationCompact(entry.ms)}</div>
            <span class="hist-badge ${badgeCls}">${badgeTxt}</span>
          </div>
        `;
      }).join('');
    }

    // Sessions panel
    const sessionsList = $('#sessions-log-list');
    const allSessions = [];
    if (state.activeStart) {
      allSessions.push({ id: '__active__', start: state.activeStart, end: now, note: '', active: true });
    }
    const sortedPast = [...state.sessions].sort((a, b) => b.start - a.start);
    allSessions.push(...sortedPast.map(s => ({ ...s, active: false })));

    if (allSessions.length === 0) {
      sessionsList.innerHTML = `
        <div class="empty-state">
          <h3>No sessions recorded</h3>
          <p>Each completed or active detox stretch will appear here.</p>
        </div>
      `;
    } else {
      sessionsList.innerHTML = allSessions.map(s => {
        const dur = Math.max(0, s.end - s.start);
        return `
          <div class="session-row">
            <div>
              <div class="hist-date">
                ${formatDateTime(s.start)} &rarr; ${s.active ? 'Now' : formatDateTime(s.end)}
              </div>
              ${s.note ? `<div class="session-note">${escapeHtml(s.note)}</div>` : ''}
            </div>
            <div style="text-align:right">
              <div class="hist-duration">${dur >= MS_DAY ? formatDurationDaysHours(dur) : formatDurationCompact(dur)}</div>
              ${s.active ? '<span class="hist-badge active">Active</span>' : ''}
            </div>
            ${s.active ? '<div style="width:28px"></div>' : `
              <button class="session-delete" data-delete-session="${s.id}" title="Delete session" aria-label="Delete session">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
            `}
          </div>
        `;
      }).join('');

      sessionsList.querySelectorAll('[data-delete-session]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.deleteSession;
          state.sessions = state.sessions.filter(s => s.id !== id);
          saveState();
          renderAll();
          showToast('Session removed');
        });
      });
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  /* ==================== RENDERING: PROGRESS GRAPH ==================== */
  function renderProgress() {
    const now = Date.now();
    const series = getPeriodSeries(chartRange, now);
    const totalMs = series.reduce((sum, d) => sum + d.ms, 0);
    const avgMs = totalMs / chartRange;
    const bestDay = series.reduce((best, d) => d.ms > best.ms ? d : best, { ms: 0, shortDate: '—' });
    const activeDays = series.filter(d => d.ms >= MS_HOUR).length;
    const consistency = Math.round((activeDays / chartRange) * 100);

    $('#prog-total').textContent = totalMs >= MS_DAY ? formatDurationDaysHours(totalMs) : formatDurationCompact(totalMs);
    $('#prog-avg').textContent = formatDurationCompact(avgMs);
    $('#prog-best-day').textContent = bestDay.ms > 0 ? formatDurationCompact(bestDay.ms) : '0h';
    $('#prog-consistency').textContent = `${consistency}%`;

    const isDaily = chartType === 'daily';
    $('#chart-title').textContent = isDaily ? 'Daily Hours Off Social Media' : 'Cumulative Hours Reclaimed';
    $('#chart-subtitle').textContent = `Showing the last ${chartRange} days`;
    $('#chart-legend').innerHTML = isDaily
      ? '<span class="legend-item"><span class="legend-swatch swatch-bar"></span>Hours unplugged</span><span class="legend-item"><span class="legend-swatch swatch-avg"></span>Period average</span>'
      : '<span class="legend-item"><span class="legend-swatch swatch-bar"></span>Total hours reclaimed</span>';

    const container = $('#chart-container');
    const tooltip = $('#chart-tooltip');
    tooltip.classList.add('hidden');

    const W = 760;
    const H = 280;
    const pad = { top: 20, right: 16, bottom: 34, left: 44 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    // Remove previous svg
    const oldSvg = container.querySelector('svg');
    if (oldSvg) oldSvg.remove();

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('class', 'chart-svg');

    const makeEl = (tag, attrs = {}) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };

    if (isDaily) {
      const maxY = 24;
      const ticks = [0, 6, 12, 18, 24];
      ticks.forEach(t => {
        const y = pad.top + plotH - (t / maxY) * plotH;
        svg.appendChild(makeEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, class: 'chart-grid-line' }));
        const txt = makeEl('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-text' });
        txt.textContent = `${t}h`;
        svg.appendChild(txt);
      });

      const slotW = plotW / series.length;
      const barW = Math.max(3, Math.min(38, slotW * 0.66));
      const labelStep = chartRange <= 7 ? 1 : chartRange <= 14 ? 2 : chartRange <= 30 ? 5 : 14;

      series.forEach((d, idx) => {
        const cx = pad.left + idx * slotW + slotW / 2;
        const barH = Math.max(d.hours > 0 ? 3 : 0, (d.hours / maxY) * plotH);
        const y = pad.top + plotH - barH;
        const bar = makeEl('rect', {
          x: cx - barW / 2,
          y,
          width: barW,
          height: barH,
          rx: Math.min(6, barW / 2),
          class: `chart-bar${d.isToday ? ' today' : ''}`
        });
        bar.addEventListener('mouseenter', e => showTooltip(e, d.shortDate, formatDurationCompact(d.ms), `${Math.round((d.hours / 24) * 100)}% of day`));
        bar.addEventListener('mousemove', e => positionTooltip(e));
        bar.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
        svg.appendChild(bar);

        if (idx % labelStep === 0 || idx === series.length - 1) {
          const lx = makeEl('text', { x: cx, y: H - 10, 'text-anchor': 'middle', class: 'chart-axis-text' });
          lx.textContent = d.shortDate;
          svg.appendChild(lx);
        }
      });

      const avgHours = avgMs / MS_HOUR;
      if (avgHours > 0.05) {
        const ay = pad.top + plotH - (avgHours / maxY) * plotH;
        svg.appendChild(makeEl('line', { x1: pad.left, y1: ay, x2: W - pad.right, y2: ay, class: 'chart-avg-line' }));
      }
    } else {
      // Cumulative area/line chart
      let running = 0;
      const cumSeries = series.map(d => {
        running += d.hours;
        return { ...d, cumHours: running };
      });
      const maxCum = Math.max(12, Math.ceil(running / 12) * 12);
      const tickCount = 4;
      for (let i = 0; i <= tickCount; i++) {
        const val = (maxCum / tickCount) * i;
        const y = pad.top + plotH - (val / maxCum) * plotH;
        svg.appendChild(makeEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, class: 'chart-grid-line' }));
        const txt = makeEl('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-text' });
        txt.textContent = `${Math.round(val)}h`;
        svg.appendChild(txt);
      }

      const xFor = i => pad.left + (cumSeries.length === 1 ? plotW / 2 : (i / (cumSeries.length - 1)) * plotW);
      const yFor = val => pad.top + plotH - (val / maxCum) * plotH;

      const linePts = cumSeries.map((d, i) => `${xFor(i).toFixed(1)},${yFor(d.cumHours).toFixed(1)}`);
      const areaD = `M ${xFor(0).toFixed(1)},${pad.top + plotH} L ${linePts.join(' L ')} L ${xFor(cumSeries.length - 1).toFixed(1)},${pad.top + plotH} Z`;
      const lineD = `M ${linePts.join(' L ')}`;

      svg.appendChild(makeEl('path', { d: areaD, class: 'chart-area' }));
      svg.appendChild(makeEl('path', { d: lineD, class: 'chart-line' }));

      const labelStep = chartRange <= 7 ? 1 : chartRange <= 14 ? 2 : chartRange <= 30 ? 5 : 14;
      cumSeries.forEach((d, idx) => {
        const cx = xFor(idx);
        const cy = yFor(d.cumHours);
        if (chartRange <= 30 || idx % 3 === 0 || idx === cumSeries.length - 1) {
          const dot = makeEl('circle', { cx, cy, r: chartRange <= 14 ? 4.5 : 3.2, class: 'chart-dot' });
          dot.addEventListener('mouseenter', e => showTooltip(e, d.shortDate, `${d.cumHours.toFixed(1)}h total`, `+${formatDurationCompact(d.ms)} that day`));
          dot.addEventListener('mousemove', e => positionTooltip(e));
          dot.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
          svg.appendChild(dot);
        }
        if (idx % labelStep === 0 || idx === cumSeries.length - 1) {
          const lx = makeEl('text', { x: cx, y: H - 10, 'text-anchor': 'middle', class: 'chart-axis-text' });
          lx.textContent = d.shortDate;
          svg.appendChild(lx);
        }
      });
    }

    container.appendChild(svg);

    function showTooltip(e, title, primary, secondary) {
      tooltip.innerHTML = `<strong>${title}</strong>${primary} &bull; ${secondary}`;
      tooltip.classList.remove('hidden');
      positionTooltip(e);
    }

    function positionTooltip(e) {
      const rect = container.getBoundingClientRect();
      tooltip.style.left = `${e.clientX - rect.left}px`;
      tooltip.style.top = `${e.clientY - rect.top}px`;
    }
  }

  /* ==================== RENDERING: AWARDS VIEW ==================== */
  function renderAwards() {
    const now = Date.now();
    const bestMs = getBestStreakMs(now);
    const unlockedIds = state.unlockedAwards;
    const unlockedCount = Object.keys(unlockedIds).length;
    const pctTotal = Math.round((unlockedCount / MILESTONES.length) * 100);

    $('#awards-banner-title').textContent = `${unlockedCount} of ${MILESTONES.length} Milestones Unlocked`;
    $('#awards-banner-sub').textContent = unlockedCount === MILESTONES.length
      ? 'Incredible! You earned every single milestone badge.'
      : `Best streak: ${formatDurationDaysHours(bestMs)} (${pctTotal}% complete)`;
    $('#awards-progress-fill').style.width = `${pctTotal}%`;
    $('#nav-awards-count').textContent = String(unlockedCount);

    const filtered = MILESTONES.filter(m => {
      const isUnlocked = Boolean(unlockedIds[m.id]);
      if (awardFilter === 'unlocked' && !isUnlocked) return false;
      if (awardFilter === 'locked' && isUnlocked) return false;
      if (awardCategory !== 'all' && m.category !== awardCategory) return false;
      return true;
    });

    const grid = $('#awards-grid');
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><h3>No badges match this filter</h3><p>Try switching categories or keep growing your streak.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(m => {
      const unlockedAt = unlockedIds[m.id];
      const isUnlocked = Boolean(unlockedAt);
      const reqMs = m.days * MS_DAY;
      const pct = isUnlocked ? 100 : Math.min(99, Math.round((bestMs / reqMs) * 100));
      const metaRight = isUnlocked
        ? `Unlocked ${formatShortDate(localDayKey(unlockedAt))}`
        : formatRemaining(reqMs - bestMs);

      return `
        <article class="award-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="award-top">
            <div class="award-icon-box tier-${m.category}">${ICONS[m.icon]}</div>
            <span class="award-status-tag ${isUnlocked ? 'unlocked' : 'locked'}">${isUnlocked ? 'Unlocked' : 'Locked'}</span>
          </div>
          <div>
            <h3 class="award-title">${m.title}</h3>
            <p class="award-desc">${m.desc}</p>
          </div>
          <div class="award-footer">
            <div class="award-meta">
              <span>${pct}%</span>
              <span>${metaRight}</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ==================== CELEBRATION & CONFETTI ==================== */
  function processCelebrationQueue() {
    if (celebrationQueue.length === 0) return;
    if (!$('#modal-celebrate').classList.contains('hidden')) return;

    const m = celebrationQueue.shift();
    const iconEl = $('#celebrate-icon');
    iconEl.className = `celebrate-icon tier-${m.category}`;
    iconEl.innerHTML = ICONS[m.icon];
    $('#celebrate-title').textContent = `${m.title} Off Social Media`;
    $('#celebrate-desc').textContent = m.desc;
    openModal('modal-celebrate');
    fireConfetti();
  }

  function fireConfetti() {
    const canvas = $('#confetti-canvas');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#2d6a4f', '#52b788', '#c9922c', '#e0ad4f', '#c05640', '#5b4d96'];
    const particles = Array.from({ length: 80 }, () => ({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 140,
      y: window.innerHeight * 0.38,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12
    }));

    let frames = 0;
    function step() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      frames++;
      if (frames < 110) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    requestAnimationFrame(step);
  }

  /* ==================== ACTIONS ==================== */
  function startTimer() {
    state.activeStart = Date.now();
    saveState();
    renderAll();
    showToast('Detox timer started — you got this!');
  }

  function loadDemoData() {
    const now = Date.now();
    const todayStart = startOfLocalDay(new Date(now));
    const sessions = [];

    // Build realistic 21-day history with a few slips
    const dayBlocks = [
      { startOffsetDays: 20, durationHours: 19, note: 'First serious try — uninstalled Instagram.' },
      { startOffsetDays: 19, durationHours: 38, note: 'Checked X after dinner.' },
      { startOffsetDays: 17, durationHours: 120, note: 'Strong 5-day run! Slept much better.' },
      { startOffsetDays: 11, durationHours: 64, note: 'Scroll slip during lunch break.' },
      { startOffsetDays: 8, durationHours: 96, note: 'Weekend hike with no phone.' }
    ];

    dayBlocks.forEach((b, i) => {
      const start = todayStart - b.startOffsetDays * MS_DAY + 7 * MS_HOUR;
      const end = start + b.durationHours * MS_HOUR;
      if (end < now - 2 * MS_HOUR) {
        sessions.push({ id: `demo-${i}`, start, end, note: b.note });
      }
    });

    state.sessions = sessions;
    state.activeStart = now - (3 * MS_DAY + 6 * MS_HOUR + 42 * MS_MIN);
    state.unlockedAwards = {};
    checkMilestones(false);
    saveState();
    renderAll();
    closeModal('modal-settings');
    showToast('Loaded 21 days of sample detox data');
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `digital-detox-backup-${localDayKey(Date.now())}.json`);
    showToast('Exported JSON backup');
  }

  function exportCSV() {
    const totals = buildDailyTotals(Date.now());
    const rows = ['Date,Hours Off Social Media,Minutes'];
    Array.from(totals.keys()).sort().forEach(k => {
      const ms = totals.get(k).ms;
      rows.push(`${k},${(ms / MS_HOUR).toFixed(2)},${Math.round(ms / MS_MIN)}`);
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    downloadBlob(blob, `digital-detox-daily-${localDayKey(Date.now())}.csv`);
    showToast('Exported CSV daily log');
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function switchView(viewName) {
    currentView = viewName;
    $$('.nav-tab').forEach(btn => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $$('.view').forEach(sec => sec.classList.toggle('active', sec.id === `view-${viewName}`));
    renderActiveView();
  }

  function renderActiveView() {
    if (currentView === 'timer') renderTimerTick();
    if (currentView === 'history') renderHistory();
    if (currentView === 'progress') renderProgress();
    if (currentView === 'awards') renderAwards();
  }

  function renderAll() {
    renderTimerTick();
    if (currentView === 'history') renderHistory();
    if (currentView === 'progress') renderProgress();
    if (currentView === 'awards') renderAwards();
  }

  /* ==================== THEME ==================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#101513' : '#2d6a4f');
    saveState();
  }

  /* ==================== EVENT LISTENERS ==================== */
  function bindEvents() {
    // Nav tabs
    $$('.nav-tab').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));
    $$('[data-goto]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.goto)));

    // Topbar actions
    const installBtn = $('#btn-install');
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          showToast('App installed! Check your home screen.');
        }
        deferredInstallPrompt = null;
        installBtn.classList.add('hidden');
      });
    }
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.classList.remove('hidden');
    });
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      if (installBtn) installBtn.classList.add('hidden');
    });

    $('#btn-theme').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    $('#btn-demo').addEventListener('click', loadDemoData);
    $('#btn-settings').addEventListener('click', () => openModal('modal-settings'));

    // Timer mode toggle (Elapsed vs Countdown)
    $$('[data-timer-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.timerMode = btn.dataset.timerMode === 'countdown' ? 'countdown' : 'elapsed';
        saveState();
        renderTimerTick();
      });
    });

    // Timer buttons
    $('#btn-start').addEventListener('click', startTimer);

    $('#btn-reset').addEventListener('click', () => {
      const elapsed = getCurrentStreakMs(Date.now());
      $('#reset-duration-preview').textContent = elapsed >= MS_DAY ? formatDurationDaysHours(elapsed) : formatDurationCompact(elapsed);
      $('#reset-note').value = '';
      $('#reset-restart').checked = true;
      openModal('modal-reset');
    });

    $('#btn-confirm-reset').addEventListener('click', () => {
      const now = Date.now();
      if (state.activeStart && now > state.activeStart) {
        state.sessions.push({
          id: `s-${now}`,
          start: state.activeStart,
          end: now,
          note: $('#reset-note').value.trim()
        });
      }
      state.activeStart = $('#reset-restart').checked ? now : null;
      saveState();
      closeModal('modal-reset');
      renderAll();
      showToast(state.activeStart ? 'Session saved. Fresh timer started!' : 'Session saved to history.');
    });

    $('#btn-edit-start').addEventListener('click', () => {
      const base = state.activeStart || Date.now();
      $('#edit-start-input').value = toDatetimeLocalValue(base);
      openModal('modal-edit-start');
    });

    $$('[data-backdate-hours]').forEach(chip => {
      chip.addEventListener('click', () => {
        const hrs = Number(chip.dataset.backdateHours);
        $('#edit-start-input').value = toDatetimeLocalValue(Date.now() - hrs * MS_HOUR);
      });
    });

    $('#btn-save-start').addEventListener('click', () => {
      const val = $('#edit-start-input').value;
      const ts = new Date(val).getTime();
      if (Number.isNaN(ts) || ts > Date.now()) {
        showToast('Please choose a date & time in the past');
        return;
      }
      state.activeStart = ts;
      checkMilestones(false);
      saveState();
      closeModal('modal-edit-start');
      renderAll();
      showToast('Start time updated');
    });

    // History sub-tabs
    $$('[data-history-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        historyTab = btn.dataset.historyTab;
        $$('[data-history-tab]').forEach(b => b.classList.toggle('active', b === btn));
        $('#history-daily-panel').classList.toggle('hidden', historyTab !== 'daily');
        $('#history-sessions-panel').classList.toggle('hidden', historyTab !== 'sessions');
      });
    });

    // Add past session
    $('#btn-add-entry').addEventListener('click', () => {
      const now = Date.now();
      $('#entry-start').value = toDatetimeLocalValue(now - 24 * MS_HOUR);
      $('#entry-end').value = toDatetimeLocalValue(now - 12 * MS_HOUR);
      $('#entry-note').value = '';
      $('#entry-error').classList.add('hidden');
      openModal('modal-add-entry');
    });

    $('#btn-save-entry').addEventListener('click', () => {
      const start = new Date($('#entry-start').value).getTime();
      const end = new Date($('#entry-end').value).getTime();
      const err = $('#entry-error');
      if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
        err.textContent = 'End time must be after start time.';
        err.classList.remove('hidden');
        return;
      }
      if (end > Date.now()) {
        err.textContent = 'Past sessions cannot end in the future.';
        err.classList.remove('hidden');
        return;
      }
      state.sessions.push({
        id: `m-${Date.now()}`,
        start,
        end,
        note: $('#entry-note').value.trim()
      });
      checkMilestones(false);
      saveState();
      closeModal('modal-add-entry');
      renderAll();
      showToast('Past detox session added');
    });

    // Chart controls
    $$('[data-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        chartRange = Number(btn.dataset.range);
        $$('[data-range]').forEach(b => b.classList.toggle('active', b === btn));
        renderProgress();
      });
    });

    $$('[data-chart-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        chartType = btn.dataset.chartType;
        $$('[data-chart-type]').forEach(b => b.classList.toggle('active', b === btn));
        renderProgress();
      });
    });

    // Award filters
    $$('[data-award-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        awardFilter = btn.dataset.awardFilter;
        $$('[data-award-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderAwards();
      });
    });

    $$('[data-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        awardCategory = btn.dataset.category;
        $$('[data-category]').forEach(b => b.classList.toggle('active', b === btn));
        renderAwards();
      });
    });

    // Settings modal buttons
    $('#btn-export-json').addEventListener('click', exportJSON);
    $('#btn-export-csv').addEventListener('click', exportCSV);
    $('#btn-load-demo-modal').addEventListener('click', loadDemoData);
    $('#btn-clear-data').addEventListener('click', () => {
      if (!confirm('Delete all detox sessions, active timer, and unlocked awards?')) return;
      const keepTheme = state.theme;
      state = defaultState();
      state.theme = keepTheme;
      saveState();
      closeModal('modal-settings');
      renderAll();
      showToast('All data cleared');
    });

    // Close modals
    $$('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.close;
        closeModal(id);
        if (id === 'modal-celebrate') processCelebrationQueue();
      });
    });
    $$('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', e => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
          if (backdrop.id === 'modal-celebrate') processCelebrationQueue();
        }
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        $$('.modal-backdrop:not(.hidden)').forEach(m => m.classList.add('hidden'));
      }
    });
  }

  /* ==================== INIT ==================== */
  function init() {
    applyTheme(state.theme || 'light');
    $('#mindful-quote').textContent = QUOTES[new Date().getDate() % QUOTES.length];
    bindEvents();
    checkMilestones(false);
    renderAll();

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (currentView === 'timer') renderTimerTick();
    }, 1000);

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  init();
})();
