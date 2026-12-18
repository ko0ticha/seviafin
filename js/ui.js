(function (window) {
  'use strict';

  var storage = window.FamFin.storage;
  var logic = window.FamFin.logic;
  var charts = window.FamFin.charts;

  /* ==================== ICONS (Inline SVG, Zero Emojis) ==================== */
  var ICONS = {
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M21 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/></svg>',
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    family: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    income: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    expense: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
    accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>',
    goals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    chevLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>'
  };

  var NAV_ITEMS = [
    { id: 'dashboard', label: 'Обзор', shortLabel: 'Обзор', icon: 'dashboard' },
    { id: 'incomes', label: 'Доходы', shortLabel: 'Доходы', icon: 'income' },
    { id: 'expenses', label: 'Расходы', shortLabel: 'Расходы', icon: 'expense' },
    { id: 'accounts', label: 'Счета', shortLabel: 'Счета', icon: 'accounts' },
    { id: 'goals', label: 'Цели', shortLabel: 'Цели', icon: 'goals' },
    { id: 'reports', label: 'Отчёты', shortLabel: 'Отчёты', icon: 'reports' },
    { id: 'family', label: 'Семья', shortLabel: 'Семья', icon: 'family' },
    { id: 'settings', label: 'Настройки', shortLabel: 'Опции', icon: 'settings' }
  ];

  var SPLIT_LABELS = {
    equal: 'Поровну',
    proportional: 'По доходу',
    manual: 'Вручную'
  };

  var INCOME_TYPE_LABELS = {
    salary: 'Зарплата',
    recurring: 'Постоянный',
    one_time: 'Разовый'
  };

  /* ==================== RUNTIME STATE ==================== */
  var state = storage.loadState();

  var ui = {
    view: 'dashboard',
    periodMode: 'month', // 'month' | 'year'
    selectedMonth: storage.currentMonthStr(),
    selectedYear: parseInt(storage.currentMonthStr().slice(0, 4), 10),
    // Sub-tabs & filters
    incomeTypeFilter: 'all',
    incomeMemberFilter: 'all',
    expenseTab: 'shared', // 'shared' | 'personal'
    expenseCatFilter: 'all',
    reportDynamicsMode: 'bar', // 'bar' | 'line'
    reportGrowthMode: 'year', // 'year' | 'forecast'
    // First-launch wizard draft
    wizardStep: 0,
    wizardMembers: [
      { name: '', role: 'adult' },
      { name: '', role: 'adult' }
    ],
    wizardDefaultSplit: 'equal',
    resizeTimer: null
  };

  /* ==================== HELPERS ==================== */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function persist() {
    var res = storage.saveState(state);
    if (!res.ok) {
      toast('Ошибка сохранения в localStorage: ' + (res.error || ''), true);
    }
  }

  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0b0e0c' : '#0b7a4b');

    var sideIcon = document.getElementById('sidebar-theme-icon');
    var sideLabel = document.getElementById('sidebar-theme-label');
    var topBtn = document.getElementById('topbar-theme-btn');
    var iconHtml = t === 'dark' ? ICONS.sun : ICONS.moon;
    if (sideIcon) sideIcon.innerHTML = iconHtml;
    if (sideLabel) sideLabel.textContent = t === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    if (topBtn) topBtn.innerHTML = iconHtml;
  }

  function toggleTheme() {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.settings.theme);
    persist();
    if (ui.view === 'reports') {
      renderReportsCharts();
    }
    if (ui.view === 'settings') {
      renderCurrentView();
    }
  }

  function toast(message, isError) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' error' : '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 180ms';
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 200);
    }, 3000);
  }

  function getMember(id) {
    return state.members.find(function (m) { return m.id === id; }) || null;
  }

  function getCategory(id) {
    return state.categories.find(function (c) { return c.id === id; }) || null;
  }

  function getAccount(id) {
    return state.accounts.find(function (a) { return a.id === id; }) || null;
  }

  function defaultDateInMonth(ym) {
    var p = logic.parseMonth(ym);
    var maxDay = new Date(p.year, p.month, 0).getDate();
    var day = Math.min(maxDay, new Date().getDate());
    return ym + '-' + String(day).padStart(2, '0');
  }

  function getEvaluationMonth() {
    if (ui.periodMode === 'month') return ui.selectedMonth;
    // In year mode, show end of selected year (December) for balances
    return logic.formatMonthYM(ui.selectedYear, 12);
  }

  function getCurrentMonthSummary() {
    return ui.periodMode === 'year'
      ? logic.calculateYearSummary(state, ui.selectedYear)
      : logic.calculateMonthSummary(state, ui.selectedMonth);
  }

  /* ==================== MODAL INFRASTRUCTURE ==================== */
  var activeModalOnClose = null;

  function openModal(options) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    activeModalOnClose = typeof options.onClose === 'function' ? options.onClose : null;
    root.innerHTML =
      '<div class="modal-dialog ' + (options.wide ? 'wide' : '') + '" role="document">' +
        '<div class="modal-header">' +
          '<h2 class="modal-title">' + esc(options.title || '') + '</h2>' +
          '<button type="button" class="icon-btn" data-modal-close aria-label="Закрыть">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="modal-body" id="modal-body">' + (options.bodyHtml || '') + '</div>' +
        (options.footerHtml ? '<div class="modal-footer" id="modal-footer">' + options.footerHtml + '</div>' : '') +
      '</div>';
    root.classList.remove('hidden');

    root.querySelectorAll('[data-modal-close]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    root.onclick = function (e) {
      if (e.target === root) closeModal();
    };
    if (options.onMount) {
      options.onMount(root);
    }
  }

  function closeModal() {
    var root = document.getElementById('modal-root');
    if (!root) return;
    var cb = activeModalOnClose;
    activeModalOnClose = null;
    root.classList.add('hidden');
    root.innerHTML = '';
    root.onclick = null;
    if (cb) cb();
  }

  function confirmDialog(title, message, confirmLabel, isDanger, onConfirm) {
    openModal({
      title: title,
      bodyHtml: '<p class="text-secondary" style="margin:0;line-height:1.55">' + esc(message) + '</p>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn ' + (isDanger ? 'btn-danger' : 'btn-primary') + '" id="confirm-ok-btn">' + esc(confirmLabel || 'Подтвердить') + '</button>',
      onMount: function (root) {
        root.querySelector('#confirm-ok-btn').addEventListener('click', function () {
          closeModal();
          onConfirm();
        });
      }
    });
  }

  /* ==================== NAVIGATION & SHELL ==================== */
  function renderNavigation() {
    var sidebarNav = document.getElementById('sidebar-nav');
    var bottomNav = document.getElementById('bottom-nav');

    if (sidebarNav) {
      sidebarNav.innerHTML = NAV_ITEMS.map(function (it) {
        return '<button type="button" class="sidebar-nav-item ' + (ui.view === it.id ? 'active' : '') + '" data-nav="' + it.id + '">' +
          ICONS[it.icon] +
          '<span>' + esc(it.label) + '</span>' +
        '</button>';
      }).join('');
      sidebarNav.querySelectorAll('[data-nav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setView(btn.getAttribute('data-nav'));
        });
      });
    }

    if (bottomNav) {
      bottomNav.innerHTML = NAV_ITEMS.map(function (it) {
        return '<button type="button" class="bottom-nav-item ' + (ui.view === it.id ? 'active' : '') + '" data-nav="' + it.id + '">' +
          '<span class="bottom-nav-pill">' + ICONS[it.icon] + '</span>' +
          '<span class="bottom-nav-label">' + esc(it.shortLabel) + '</span>' +
        '</button>';
      }).join('');
      bottomNav.querySelectorAll('[data-nav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setView(btn.getAttribute('data-nav'));
        });
      });
    }

    var currentNav = NAV_ITEMS.find(function (n) { return n.id === ui.view; });
    var titleEl = document.getElementById('page-title');
    if (titleEl && currentNav) titleEl.textContent = currentNav.label;
  }

  function renderPeriodBar() {
    var controls = document.getElementById('period-controls');
    if (controls) {
      var show = ['dashboard', 'incomes', 'expenses', 'accounts', 'goals', 'reports', 'family'].indexOf(ui.view) !== -1;
      controls.classList.toggle('hidden', !show);
    }

    document.querySelectorAll('[data-period-mode]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-period-mode') === ui.periodMode);
    });

    var labelEl = document.getElementById('period-label');
    if (labelEl) {
      labelEl.textContent = ui.periodMode === 'year'
        ? ui.selectedYear + ' год'
        : logic.getMonthLabel(ui.selectedMonth);
    }
  }

  function updateFAB() {
    var fab = document.getElementById('app-fab');
    var labelEl = document.getElementById('fab-label');
    var iconEl = document.getElementById('fab-icon');
    if (!fab) return;
    iconEl.innerHTML = ICONS.plus;

    var cfg = {
      dashboard: { label: 'Расход', action: function () { openSharedExpenseModal(); } },
      incomes: { label: 'Доход', action: function () { openIncomeModal(); } },
      expenses: ui.expenseTab === 'shared'
        ? { label: 'Расход', action: function () { openSharedExpenseModal(); } }
        : null,
      accounts: { label: 'Счёт', action: function () { openAccountModal(); } },
      goals: { label: 'Цель', action: function () { openGoalModal(); } },
      family: { label: 'Участник', action: function () { openMemberModal(); } }
    }[ui.view] || null;

    if (!cfg || !state.initialized) {
      fab.classList.add('hidden');
      fab.onclick = null;
    } else {
      labelEl.textContent = cfg.label;
      fab.setAttribute('aria-label', cfg.label);
      fab.classList.remove('hidden');
      fab.onclick = cfg.action;
    }
  }

  function setView(viewId) {
    charts.hideTooltip();
    ui.view = viewId;
    renderNavigation();
    renderPeriodBar();
    renderCurrentView();
    updateFAB();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderCurrentView() {
    var root = document.getElementById('view-root');
    if (!root) return;
    charts.hideTooltip();

    if (!state.initialized || state.members.length === 0) {
      root.innerHTML = '';
      showWizard();
      return;
    }

    switch (ui.view) {
      case 'dashboard': renderDashboard(root); break;
      case 'incomes': renderIncomes(root); break;
      case 'expenses': renderExpenses(root); break;
      case 'accounts': renderAccounts(root); break;
      case 'goals': renderGoals(root); break;
      case 'reports': renderReports(root); break;
      case 'family': renderFamily(root); break;
      case 'settings': renderSettings(root); break;
      default: renderDashboard(root);
    }
  }

  /* ==================== FIRST LAUNCH WIZARD ==================== */
  function showWizard() {
    var overlay = document.getElementById('wizard-overlay');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    updateFAB();
    renderWizardContent();
  }

  function hideWizard() {
    var overlay = document.getElementById('wizard-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
  }

  function renderWizardContent() {
    var overlay = document.getElementById('wizard-overlay');
    if (!overlay) return;

    var dots = [0, 1, 2].map(function (i) {
      return '<div class="wizard-step-dot ' + (i <= ui.wizardStep ? 'active' : '') + '"></div>';
    }).join('');

    var bodyHtml = '';
    var footerHtml = '';

    if (ui.wizardStep === 0) {
      bodyHtml =
        '<div class="row" style="gap:14px">' +
          '<div class="brand-mark" style="width:52px;height:52px;border-radius:16px">' + ICONS.wallet + '</div>' +
          '<div>' +
            '<h2 class="wizard-title" id="wizard-title">Семейный бюджет</h2>' +
            '<p class="wizard-desc">Полностью локальный офлайн-учёт в рублях</p>' +
          '</div>' +
        '</div>' +
        '<p class="text-secondary" style="margin:0;line-height:1.55">Все данные хранятся только в памяти этого браузера (localStorage). Приложение работает без сервера и без интернета, а резервную копию всегда можно сохранить в JSON-файл в разделе «Настройки».</p>' +
        '<div class="field">' +
          '<span class="field-label">Тема оформления</span>' +
          '<div class="grid-2">' +
            '<button type="button" class="wizard-option-card ' + (state.settings.theme === 'light' ? 'active' : '') + '" data-wiz-theme="light">' +
              ICONS.sun +
              '<div><div class="font-bold">Светлая тема</div><div class="text-sm text-muted">Чистые светлые поверхности</div></div>' +
            '</button>' +
            '<button type="button" class="wizard-option-card ' + (state.settings.theme === 'dark' ? 'active' : '') + '" data-wiz-theme="dark">' +
              ICONS.moon +
              '<div><div class="font-bold">Тёмная тема</div><div class="text-sm text-muted">Глубокий чёрно-зелёный стиль</div></div>' +
            '</button>' +
          '</div>' +
        '</div>';

      footerHtml =
        '<div></div>' +
        '<button type="button" class="btn btn-primary btn-lg" id="wiz-next-btn">Начать настройку</button>';
    } else if (ui.wizardStep === 1) {
      var rows = ui.wizardMembers.map(function (m, idx) {
        return '<div class="wizard-member-draft">' +
          '<input type="text" class="input" data-wiz-name="' + idx + '" placeholder="Имя участника" value="' + esc(m.name) + '">' +
          '<select class="select" data-wiz-role="' + idx + '">' +
            '<option value="adult" ' + (m.role === 'adult' ? 'selected' : '') + '>Взрослый</option>' +
            '<option value="child" ' + (m.role === 'child' ? 'selected' : '') + '>Ребёнок</option>' +
          '</select>' +
          '<button type="button" class="icon-btn danger" data-wiz-del="' + idx + '" aria-label="Удалить"' + (ui.wizardMembers.length <= 1 ? ' disabled' : '') + '>' + ICONS.trash + '</button>' +
        '</div>';
      }).join('');

      bodyHtml =
        '<div>' +
          '<h2 class="wizard-title" id="wizard-title">Состав семьи</h2>' +
          '<p class="wizard-desc mt-1">Добавьте всех участников. Изменить состав можно в любой момент в разделе «Семья».</p>' +
        '</div>' +
        '<div class="stack-sm" id="wiz-members-list">' + rows + '</div>' +
        '<div><button type="button" class="btn btn-tonal" id="wiz-add-member">' + ICONS.plus + '<span>Добавить участника</span></button></div>' +
        '<div class="field-error hidden" id="wiz-err">Укажите имя хотя бы одного члена семьи.</div>';

      footerHtml =
        '<button type="button" class="btn btn-text" id="wiz-prev-btn">Назад</button>' +
        '<button type="button" class="btn btn-primary btn-lg" id="wiz-next-btn">Далее</button>';
    } else {
      bodyHtml =
        '<div>' +
          '<h2 class="wizard-title" id="wizard-title">Деление общих расходов</h2>' +
          '<p class="wizard-desc mt-1">Выберите способ распределения по умолчанию. Для каждой отдельной траты его можно переопределить.</p>' +
        '</div>' +
        '<div class="stack-sm">' +
          '<button type="button" class="wizard-option-card ' + (ui.wizardDefaultSplit === 'equal' ? 'active' : '') + '" data-wiz-split="equal">' +
            '<div><div class="font-bold">Поровну на всех</div><div class="text-sm" style="opacity:.8">Общая сумма делится в равных долях между всеми участниками семьи.</div></div>' +
          '</button>' +
          '<button type="button" class="wizard-option-card ' + (ui.wizardDefaultSplit === 'proportional' ? 'active' : '') + '" data-wiz-split="proportional">' +
            '<div><div class="font-bold">Пропорционально доходу</div><div class="text-sm" style="opacity:.8">Кто больше зарабатывает в выбранном периоде, тот берёт большую долю.</div></div>' +
          '</button>' +
          '<button type="button" class="wizard-option-card ' + (ui.wizardDefaultSplit === 'manual' ? 'active' : '') + '" data-wiz-split="manual">' +
            '<div><div class="font-bold">Вручную (% или сумма)</div><div class="text-sm" style="opacity:.8">Вы сами задаёте проценты или суммы на каждого в настройках или в самой трате.</div></div>' +
          '</button>' +
        '</div>' +
        '<div class="sub-box text-sm text-secondary">Категории общих расходов создаются вами самостоятельно — предзаданных шаблонов нет. Добавить первую категорию можно сразу в разделе «Расходы».</div>';

      footerHtml =
        '<button type="button" class="btn btn-text" id="wiz-prev-btn">Назад</button>' +
        '<button type="button" class="btn btn-primary btn-lg" id="wiz-finish-btn">Готово, открыть бюджет</button>';
    }

    overlay.innerHTML =
      '<div class="wizard-card">' +
        '<div class="wizard-steps">' + dots + '</div>' +
        bodyHtml +
        '<div class="wizard-footer">' + footerHtml + '</div>' +
      '</div>';

    // Bind events
    overlay.querySelectorAll('[data-wiz-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.settings.theme = btn.getAttribute('data-wiz-theme');
        applyTheme(state.settings.theme);
        renderWizardContent();
      });
    });

    overlay.querySelectorAll('[data-wiz-split]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.wizardDefaultSplit = btn.getAttribute('data-wiz-split');
        renderWizardContent();
      });
    });

    overlay.querySelectorAll('[data-wiz-name]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var i = parseInt(inp.getAttribute('data-wiz-name'), 10);
        ui.wizardMembers[i].name = inp.value;
      });
    });

    overlay.querySelectorAll('[data-wiz-role]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var i = parseInt(sel.getAttribute('data-wiz-role'), 10);
        ui.wizardMembers[i].role = sel.value;
      });
    });

    overlay.querySelectorAll('[data-wiz-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-wiz-del'), 10);
        if (ui.wizardMembers.length > 1) {
          ui.wizardMembers.splice(i, 1);
          renderWizardContent();
        }
      });
    });

    var addBtn = overlay.querySelector('#wiz-add-member');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        ui.wizardMembers.push({ name: '', role: 'child' });
        renderWizardContent();
        var inputs = overlay.querySelectorAll('[data-wiz-name]');
        if (inputs.length) inputs[inputs.length - 1].focus();
      });
    }

    var prevBtn = overlay.querySelector('#wiz-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        ui.wizardStep = Math.max(0, ui.wizardStep - 1);
        renderWizardContent();
      });
    }

    var nextBtn = overlay.querySelector('#wiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (ui.wizardStep === 1) {
          var valid = ui.wizardMembers.filter(function (m) { return m.name.trim().length > 0; });
          if (valid.length === 0) {
            var err = overlay.querySelector('#wiz-err');
            if (err) err.classList.remove('hidden');
            return;
          }
        }
        ui.wizardStep += 1;
        renderWizardContent();
      });
    }

    var finishBtn = overlay.querySelector('#wiz-finish-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', function () {
        var valid = ui.wizardMembers.filter(function (m) { return m.name.trim().length > 0; });
        if (valid.length === 0) {
          ui.wizardStep = 1;
          renderWizardContent();
          return;
        }
        state.members = valid.map(function (m, idx) {
          return {
            id: storage.uid('mem'),
            name: m.name.trim(),
            role: m.role === 'child' ? 'child' : 'adult',
            color: storage.MEMBER_COLORS[idx % storage.MEMBER_COLORS.length]
          };
        });
        state.settings.defaultSplitMode = ui.wizardDefaultSplit;
        // Prepare equal % default manual template
        var eqPct = logic.round2(100 / state.members.length);
        var vals = {};
        state.members.forEach(function (m, idx) {
          vals[m.id] = idx === state.members.length - 1
            ? logic.round2(100 - eqPct * (state.members.length - 1))
            : eqPct;
        });
        state.settings.defaultManualSplit = { mode: 'percent', values: vals };
        state.initialized = true;
        persist();
        hideWizard();
        ui.view = 'dashboard';
        renderNavigation();
        renderPeriodBar();
        renderCurrentView();
        updateFAB();
        toast('Бюджет настроен. Добавьте доходы и расходы.');
      });
    }
  }

  /* ==================== VIEW 1: DASHBOARD ==================== */
  function renderDashboard(root) {
    var summary = getCurrentMonthSummary();
    var t = summary.totals;
    var evalMonth = getEvaluationMonth();
    var isYear = ui.periodMode === 'year';

    var kpiHtml =
      '<div class="kpi-grid">' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span class="kpi-label">Доход семьи</span><span class="kpi-dot" style="background:var(--income-color)"></span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.income) + '</div>' +
          '<div class="kpi-meta">ЗП: ' + logic.formatCompactRUB(t.salaryIncome) + ' · Прочее: ' + logic.formatCompactRUB(t.recurringIncome + t.oneTimeIncome) + '</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span class="kpi-label">Общие расходы</span><span class="kpi-dot" style="background:var(--expense-color)"></span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.sharedExpenses) + '</div>' +
          '<div class="kpi-meta">По умолчанию: ' + esc(SPLIT_LABELS[state.settings.defaultSplitMode]) + '</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span class="kpi-label">Личные расходы</span><span class="kpi-dot" style="background:var(--personal-color)"></span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.personalExpenses) + '</div>' +
          '<div class="kpi-meta">Без детализации</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span class="kpi-label">Отчисления на счета</span><span class="kpi-dot" style="background:var(--savings-color)"></span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.savings) + '</div>' +
          '<div class="kpi-meta">Авто: ' + logic.formatCompactRUB(t.autoSavings) + ' · Ручн.: ' + logic.formatCompactRUB(t.manualSavings) + '</div>' +
        '</div>' +
        '<div class="kpi-card ' + (t.takeHome < 0 ? 'danger-soft' : 'primary') + '">' +
          '<div class="kpi-top"><span class="kpi-label">Итого «на руки»</span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.takeHome) + '</div>' +
          '<div class="kpi-meta">' + (isYear ? 'За весь ' + ui.selectedYear + ' год' : 'Свободный остаток семьи') + '</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span class="kpi-label">Всего на счетах</span></div>' +
          '<div class="kpi-value">' + logic.formatRUB(t.accountsBalance) + '</div>' +
          '<div class="kpi-meta">На ' + esc(logic.getMonthLabel(evalMonth)) + '</div>' +
        '</div>' +
      '</div>';

    var noticeHtml = '';
    if (Math.abs(t.unassignedSavings) > 0.01) {
      noticeHtml =
        '<div class="notice-banner mt-4">' +
          ICONS.alert +
          '<div>Ручные пополнения без привязки к члену семьи (' + logic.formatRUB(t.unassignedSavings) + ') учтены в счетах и в общем показателе «Отчисления на счета», но не вычитались из остатка «на руки» конкретных участников.</div>' +
        '</div>';
    }

    // Desktop table
    var tableRows = state.members.map(function (m) {
      var d = summary.byMember[m.id];
      return '<tr>' +
        '<td>' +
          '<div class="row" style="gap:10px">' +
            '<div class="avatar sm" style="background:' + esc(m.color) + '">' + esc(logic.getInitials(m.name)) + '</div>' +
            '<div><div class="font-semibold">' + esc(m.name) + '</div><div class="text-xs text-muted">' + (m.role === 'child' ? 'Ребёнок' : 'Взрослый') + '</div></div>' +
          '</div>' +
        '</td>' +
        '<td class="num text-positive font-semibold">' + logic.formatRUB(d.income) + '</td>' +
        '<td class="num">' + logic.formatRUB(d.sharedShare) + '</td>' +
        '<td class="num">' + logic.formatRUB(d.personalExpenses) + '</td>' +
        '<td class="num">' + logic.formatRUB(d.savings) + '</td>' +
        '<td class="num font-bold ' + (d.takeHome < 0 ? 'text-danger' : 'text-positive') + '">' + logic.formatRUB(d.takeHome) + '</td>' +
      '</tr>';
    }).join('');

    tableRows +=
      '<tr class="totals-row">' +
        '<td>Вся семья</td>' +
        '<td class="num">' + logic.formatRUB(t.income) + '</td>' +
        '<td class="num">' + logic.formatRUB(t.sharedExpenses) + '</td>' +
        '<td class="num">' + logic.formatRUB(t.personalExpenses) + '</td>' +
        '<td class="num">' + logic.formatRUB(t.savingsAssigned) + '</td>' +
        '<td class="num ' + (t.takeHome < 0 ? 'text-danger' : 'text-positive') + '">' + logic.formatRUB(t.takeHome) + '</td>' +
      '</tr>';

    // Tablet / Mobile member cards
    var memberCards = state.members.map(function (m) {
      var d = summary.byMember[m.id];
      var denom = Math.max(d.income, d.sharedShare + d.personalExpenses + d.savings, 1);
      var wShared = Math.max(0, (d.sharedShare / denom) * 100);
      var wPersonal = Math.max(0, (d.personalExpenses / denom) * 100);
      var wSavings = Math.max(0, (d.savings / denom) * 100);
      var wLeft = Math.max(0, (Math.max(0, d.takeHome) / denom) * 100);

      return '<div class="card member-summary-card">' +
        '<div class="row-between">' +
          '<div class="row" style="gap:10px">' +
            '<div class="avatar" style="background:' + esc(m.color) + '">' + esc(logic.getInitials(m.name)) + '</div>' +
            '<div>' +
              '<div class="font-bold">' + esc(m.name) + '</div>' +
              '<div class="text-xs text-muted">' + (m.role === 'child' ? 'Ребёнок' : 'Взрослый') + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="text-align:right">' +
            '<div class="text-xs text-muted">На руки</div>' +
            '<div class="font-bold ' + (d.takeHome < 0 ? 'text-danger' : 'text-positive') + '" style="font-size:18px">' + logic.formatRUB(d.takeHome) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="allocation-bar">' +
          '<div class="allocation-seg" style="width:' + wShared + '%;background:var(--expense-color)"></div>' +
          '<div class="allocation-seg" style="width:' + wPersonal + '%;background:var(--personal-color)"></div>' +
          '<div class="allocation-seg" style="width:' + wSavings + '%;background:var(--savings-color)"></div>' +
          '<div class="allocation-seg" style="width:' + wLeft + '%;background:var(--income-color)"></div>' +
        '</div>' +
        '<div class="breakdown-list">' +
          '<div class="breakdown-row"><span class="label">Доход</span><span class="value text-positive">' + logic.formatRUB(d.income) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">Доля в общих</span><span class="value">' + logic.formatRUB(d.sharedShare) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">Личные расходы</span><span class="value">' + logic.formatRUB(d.personalExpenses) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">На счета (авто + ручн.)</span><span class="value">' + logic.formatRUB(d.savings) + '</span></div>' +
        '</div>' +
      '</div>';
    }).join('');

    // Goals snapshot
    var goalsHtml = '';
    if (state.goals.length > 0) {
      var goalCards = state.goals.slice(0, 4).map(function (g) {
        var p = logic.calculateGoalProgress(state, g, evalMonth);
        return '<div class="card">' +
          '<div class="row-between mb-2">' +
            '<div>' +
              '<div class="font-bold">' + esc(g.name) + '</div>' +
              '<div class="text-xs text-muted">' + (p.account ? esc(p.account.name) : 'Счёт удалён') + '</div>' +
            '</div>' +
            '<span class="badge ' + (p.status === 'reached' ? 'primary' : '') + '">' + p.percent.toFixed(0) + '%</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill ' + (p.status === 'reached' ? 'complete' : '') + '" style="width:' + Math.min(100, p.progress * 100) + '%"></div></div>' +
          '<div class="row-between text-xs text-muted mt-2">' +
            '<span>' + logic.formatRUB(p.currentBalance) + ' из ' + logic.formatRUB(p.targetAmount) + '</span>' +
            '<span>' + esc(formatGoalStatusShort(p)) + '</span>' +
          '</div>' +
        '</div>';
      }).join('');
      goalsHtml =
        '<div class="section-header">' +
          '<h2 class="section-title">Цели по накоплениям</h2>' +
          '<button type="button" class="btn btn-text btn-sm" data-goto="goals">Все цели</button>' +
        '</div>' +
        '<div class="grid-2">' + goalCards + '</div>';
    }

    root.innerHTML =
      '<div class="row-wrap mb-4">' +
        '<button type="button" class="btn btn-primary btn-sm" id="qa-add-expense">' + ICONS.plus + '<span>Общий расход</span></button>' +
        '<button type="button" class="btn btn-tonal btn-sm" id="qa-add-income">' + ICONS.plus + '<span>Доход</span></button>' +
        (state.accounts.length > 0
          ? '<button type="button" class="btn btn-outlined btn-sm" id="qa-add-deposit">' + ICONS.plus + '<span>Пополнить счёт</span></button>'
          : '<button type="button" class="btn btn-outlined btn-sm" data-goto="accounts">Создать счёт</button>') +
      '</div>' +
      kpiHtml +
      noticeHtml +
      '<div class="section-header">' +
        '<h2 class="section-title">Распределение «на руки»</h2>' +
        '<span class="text-xs text-muted">Доход − Общие − Личные − Счета</span>' +
      '</div>' +
      '<div class="card desktop-only"><div class="table-wrap"><table class="data-table">' +
        '<thead><tr><th>Участник</th><th class="num">Доход</th><th class="num">Доля общих</th><th class="num">Личные</th><th class="num">На счета</th><th class="num">На руки</th></tr></thead>' +
        '<tbody>' + tableRows + '</tbody>' +
      '</table></div></div>' +
      '<div class="mobile-only"><div class="stack-md">' + memberCards + '</div></div>' +
      goalsHtml;

    root.querySelector('#qa-add-expense').addEventListener('click', function () { openSharedExpenseModal(); });
    root.querySelector('#qa-add-income').addEventListener('click', function () { openIncomeModal(); });
    var qaDep = root.querySelector('#qa-add-deposit');
    if (qaDep) qaDep.addEventListener('click', function () { openDepositModal(state.accounts[0].id); });
    root.querySelectorAll('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-goto')); });
    });
  }

  /* ==================== VIEW 2: FAMILY ==================== */
  function renderFamily(root) {
    var summary = getCurrentMonthSummary();
    var cards = state.members.map(function (m) {
      var d = summary.byMember[m.id] || { income: 0, personalExpenses: 0, sharedShare: 0, savings: 0, takeHome: 0 };
      return '<div class="card">' +
        '<div class="row-between mb-3">' +
          '<div class="row" style="gap:12px">' +
            '<div class="avatar lg" style="background:' + esc(m.color) + '">' + esc(logic.getInitials(m.name)) + '</div>' +
            '<div>' +
              '<div class="font-bold" style="font-size:17px">' + esc(m.name) + '</div>' +
              '<span class="badge ' + (m.role === 'adult' ? 'primary' : 'tertiary') + ' mt-1">' + (m.role === 'child' ? 'Ребёнок' : 'Взрослый') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="row" style="gap:2px">' +
            '<button type="button" class="icon-btn" data-edit-member="' + esc(m.id) + '" aria-label="Редактировать">' + ICONS.edit + '</button>' +
            '<button type="button" class="icon-btn danger" data-del-member="' + esc(m.id) + '" aria-label="Удалить"' + (state.members.length <= 1 ? ' disabled' : '') + '>' + ICONS.trash + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="breakdown-list">' +
          '<div class="breakdown-row"><span class="label">Доход</span><span class="value text-positive">' + logic.formatRUB(d.income) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">Доля в общих</span><span class="value">' + logic.formatRUB(d.sharedShare) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">Личные расходы</span><span class="value">' + logic.formatRUB(d.personalExpenses) + '</span></div>' +
          '<div class="breakdown-row"><span class="label">Отчисления на счета</span><span class="value">' + logic.formatRUB(d.savings) + '</span></div>' +
          '<div class="breakdown-divider"></div>' +
          '<div class="breakdown-row total"><span class="label">На руки</span><span class="value ' + (d.takeHome < 0 ? 'text-danger' : 'text-positive') + '">' + logic.formatRUB(d.takeHome) + '</span></div>' +
        '</div>' +
      '</div>';
    }).join('');

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2 class="section-title">Члены семьи (' + state.members.length + ')</h2><div class="text-sm text-muted">Добавление, редактирование и удаление в любой момент</div></div>' +
        '<button type="button" class="btn btn-primary" id="add-member-btn">' + ICONS.plus + '<span>Добавить участника</span></button>' +
      '</div>' +
      '<div class="grid-auto">' + cards + '</div>';

    root.querySelector('#add-member-btn').addEventListener('click', function () { openMemberModal(); });
    root.querySelectorAll('[data-edit-member]').forEach(function (btn) {
      btn.addEventListener('click', function () { openMemberModal(btn.getAttribute('data-edit-member')); });
    });
    root.querySelectorAll('[data-del-member]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-del-member');
        var m = getMember(id);
        if (!m || state.members.length <= 1) return;
        confirmDialog(
          'Удалить участника?',
          'Участник «' + m.name + '» будет удалён вместе со своими доходами, личными расходами и правилами автопополнения счетов. Существующие пополнения в счетах сохранятся без привязки к участнику.',
          'Удалить',
          true,
          function () {
            logic.removeMemberCleanup(state, id);
            persist();
            renderCurrentView();
            toast('Участник удалён');
          }
        );
      });
    });
  }

  function openMemberModal(memberId) {
    var existing = memberId ? getMember(memberId) : null;
    var selectedColor = existing ? existing.color : storage.MEMBER_COLORS[state.members.length % storage.MEMBER_COLORS.length];

    var swatches = storage.MEMBER_COLORS.map(function (c) {
      return '<button type="button" class="swatch-btn ' + (c === selectedColor ? 'active' : '') + '" style="background:' + c + '" data-swatch="' + c + '" aria-label="Цвет"></button>';
    }).join('');

    openModal({
      title: existing ? 'Редактировать участника' : 'Новый участник семьи',
      bodyHtml:
        '<form id="member-form" class="form-stack">' +
          '<div class="field">' +
            '<label class="field-label" for="mf-name">Имя</label>' +
            '<input id="mf-name" class="input" type="text" required placeholder="Например, Анна" value="' + esc(existing ? existing.name : '') + '">' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="mf-role">Роль</label>' +
            '<select id="mf-role" class="select">' +
              '<option value="adult" ' + (!existing || existing.role === 'adult' ? 'selected' : '') + '>Взрослый</option>' +
              '<option value="child" ' + (existing && existing.role === 'child' ? 'selected' : '') + '>Ребёнок</option>' +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<span class="field-label">Цвет метки</span>' +
            '<div class="swatch-row">' + swatches + '</div>' +
          '</div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="mf-save">Сохранить</button>',
      onMount: function (root) {
        var curColor = selectedColor;
        root.querySelectorAll('[data-swatch]').forEach(function (sw) {
          sw.addEventListener('click', function () {
            curColor = sw.getAttribute('data-swatch');
            root.querySelectorAll('[data-swatch]').forEach(function (x) { x.classList.remove('active'); });
            sw.classList.add('active');
          });
        });

        function save() {
          var name = root.querySelector('#mf-name').value.trim();
          var role = root.querySelector('#mf-role').value === 'child' ? 'child' : 'adult';
          if (!name) { toast('Введите имя участника', true); return; }
          if (existing) {
            existing.name = name;
            existing.role = role;
            existing.color = curColor;
          } else {
            state.members.push({
              id: storage.uid('mem'),
              name: name,
              role: role,
              color: curColor
            });
          }
          persist();
          closeModal();
          renderCurrentView();
          toast(existing ? 'Участник обновлён' : 'Участник добавлен');
        }

        root.querySelector('#mf-save').addEventListener('click', save);
        root.querySelector('#member-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  /* ==================== VIEW 3: INCOMES ==================== */
  function renderIncomes(root) {
    var isYear = ui.periodMode === 'year';
    var summary = getCurrentMonthSummary();
    var t = summary.totals;

    // Gather relevant incomes
    var list = state.incomes.filter(function (inc) {
      if (ui.incomeTypeFilter !== 'all' && inc.type !== ui.incomeTypeFilter) return false;
      if (ui.incomeMemberFilter !== 'all' && inc.memberId !== ui.incomeMemberFilter) return false;
      if (isYear) {
        var yearMonths = logic.getMonthsOfYear(ui.selectedYear);
        return yearMonths.some(function (ym) { return logic.isIncomeActiveInMonth(inc, ym); });
      }
      return logic.isIncomeActiveInMonth(inc, ui.selectedMonth);
    });

    // Sort: salary -> recurring -> one_time, then amount desc
    var order = { salary: 0, recurring: 1, one_time: 2 };
    list.sort(function (a, b) {
      if (order[a.type] !== order[b.type]) return order[a.type] - order[b.type];
      return b.amount - a.amount;
    });

    var typeChips = [
      { id: 'all', label: 'Все' },
      { id: 'salary', label: 'Зарплаты' },
      { id: 'recurring', label: 'Постоянные' },
      { id: 'one_time', label: 'Разовые' }
    ].map(function (c) {
      return '<button type="button" class="chip ' + (ui.incomeTypeFilter === c.id ? 'active' : '') + '" data-inc-type="' + c.id + '">' + esc(c.label) + '</button>';
    }).join('');

    var memberOptions = '<option value="all">Все участники</option>' + state.members.map(function (m) {
      return '<option value="' + esc(m.id) + '" ' + (ui.incomeMemberFilter === m.id ? 'selected' : '') + '>' + esc(m.name) + '</option>';
    }).join('');

    var itemsHtml = '';
    if (list.length === 0) {
      itemsHtml = '<div class="card"><div class="empty-state">' +
        '<div class="empty-state-icon">' + ICONS.income + '</div>' +
        '<h3 class="empty-state-title">Доходов за период нет</h3>' +
        '<p class="empty-state-desc">Добавьте зарплату, постоянный или разовый доход. Регулярные доходы действуют бессрочно с указанного месяца, пока вы их не удалите.</p>' +
        '<button type="button" class="btn btn-primary" id="empty-add-inc">' + ICONS.plus + '<span>Добавить доход</span></button>' +
      '</div></div>';
    } else {
      itemsHtml = '<div class="list-card">' + list.map(function (inc) {
        var m = getMember(inc.memberId);
        var metaParts = [
          m ? esc(m.name) : 'Неизвестно',
          esc(INCOME_TYPE_LABELS[inc.type])
        ];
        if (inc.type === 'one_time') {
          metaParts.push(inc.date ? logic.formatDateRU(inc.date) : esc(logic.getMonthLabel(inc.month)));
        } else {
          metaParts.push('с ' + esc(logic.getMonthLabel(inc.startMonth)) + ' (бессрочно)');
          if (inc.type === 'salary' && inc.paydayDay) metaParts.push('день ЗП: ' + inc.paydayDay);
        }
        var linkedBadge = inc.linkedDepositId ? '<span class="badge tertiary">Связано со счётом</span>' : '';
        var periodAmt = isYear && inc.type !== 'one_time'
          ? (function () {
              var monthsActive = logic.getMonthsOfYear(ui.selectedYear).filter(function (ym) {
                return logic.isIncomeActiveInMonth(inc, ym);
              }).length;
              return logic.formatRUB(inc.amount * monthsActive) + '<div class="text-xs text-muted" style="text-align:right;font-weight:500">' + logic.formatRUB(inc.amount) + '/мес × ' + monthsActive + '</div>';
            })()
          : logic.formatRUB(inc.amount);

        return '<div class="list-item">' +
          '<div class="list-item-main">' +
            '<div class="avatar sm" style="background:' + esc(m ? m.color : '#6b7280') + '">' + esc(m ? logic.getInitials(m.name) : '?') + '</div>' +
            '<div class="list-item-info">' +
              '<div class="list-item-title">' + esc(inc.title) + '</div>' +
              '<div class="list-item-meta">' + metaParts.join(' · ') + ' ' + linkedBadge + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="list-item-right">' +
            '<div class="list-item-amount text-positive">+' + periodAmt + '</div>' +
            '<button type="button" class="icon-btn" data-edit-inc="' + esc(inc.id) + '" aria-label="Редактировать">' + ICONS.edit + '</button>' +
            '<button type="button" class="icon-btn danger" data-del-inc="' + esc(inc.id) + '" aria-label="Удалить">' + ICONS.trash + '</button>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    // Check if there are future recurring incomes not yet active in selected month
    var futureRecurring = [];
    if (!isYear) {
      futureRecurring = state.incomes.filter(function (inc) {
        return inc.type !== 'one_time' && inc.startMonth > ui.selectedMonth;
      });
    }
    var futureHtml = '';
    if (futureRecurring.length > 0) {
      futureHtml =
        '<div class="section-header"><h3 class="section-title text-secondary" style="font-size:15px">Запланированы на будущие месяцы (' + futureRecurring.length + ')</h3></div>' +
        '<div class="list-card">' + futureRecurring.map(function (inc) {
          var m = getMember(inc.memberId);
          return '<div class="list-item">' +
            '<div class="list-item-main">' +
              '<div class="avatar sm" style="background:' + esc(m ? m.color : '#6b7280') + '">' + esc(m ? logic.getInitials(m.name) : '?') + '</div>' +
              '<div class="list-item-info"><div class="list-item-title">' + esc(inc.title) + '</div><div class="list-item-meta">' + esc(m ? m.name : '') + ' · ' + esc(INCOME_TYPE_LABELS[inc.type]) + ' · начнётся с ' + esc(logic.getMonthLabel(inc.startMonth)) + '</div></div>' +
            '</div>' +
            '<div class="list-item-right">' +
              '<div class="list-item-amount">' + logic.formatRUB(inc.amount) + '</div>' +
              '<button type="button" class="icon-btn" data-edit-inc="' + esc(inc.id) + '">' + ICONS.edit + '</button>' +
              '<button type="button" class="icon-btn danger" data-del-inc="' + esc(inc.id) + '">' + ICONS.trash + '</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';
    }

    root.innerHTML =
      '<div class="kpi-grid mb-4">' +
        '<div class="kpi-card"><div class="kpi-label">Зарплаты (суммарно)</div><div class="kpi-value">' + logic.formatRUB(t.salaryIncome) + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Постоянные доходы</div><div class="kpi-value">' + logic.formatRUB(t.recurringIncome) + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Разовые доходы</div><div class="kpi-value">' + logic.formatRUB(t.oneTimeIncome) + '</div></div>' +
        '<div class="kpi-card primary"><div class="kpi-label">Всего доходов</div><div class="kpi-value">' + logic.formatRUB(t.income) + '</div></div>' +
      '</div>' +
      '<div class="row-between mb-3" style="flex-wrap:wrap;gap:12px">' +
        '<div class="chip-row">' + typeChips + '</div>' +
        '<div class="row" style="gap:8px;flex-wrap:wrap">' +
          '<select class="select" id="inc-member-filter" style="width:auto;min-width:170px;min-height:40px">' + memberOptions + '</select>' +
          '<button type="button" class="btn btn-primary btn-sm" id="add-inc-btn">' + ICONS.plus + '<span>Добавить доход</span></button>' +
        '</div>' +
      '</div>' +
      itemsHtml +
      futureHtml;

    root.querySelectorAll('[data-inc-type]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        ui.incomeTypeFilter = chip.getAttribute('data-inc-type');
        renderCurrentView();
      });
    });
    root.querySelector('#inc-member-filter').addEventListener('change', function (e) {
      ui.incomeMemberFilter = e.target.value;
      renderCurrentView();
    });
    root.querySelector('#add-inc-btn').addEventListener('click', function () { openIncomeModal(); });
    var emptyBtn = root.querySelector('#empty-add-inc');
    if (emptyBtn) emptyBtn.addEventListener('click', function () { openIncomeModal(); });
    root.querySelectorAll('[data-edit-inc]').forEach(function (b) {
      b.addEventListener('click', function () { openIncomeModal(b.getAttribute('data-edit-inc')); });
    });
    root.querySelectorAll('[data-del-inc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-del-inc');
        var inc = state.incomes.find(function (x) { return x.id === id; });
        if (!inc) return;
        var extra = inc.linkedDepositId
          ? ' Эта запись связана с ручным пополнением виртуального счёта — связанное пополнение также будет удалено.'
          : (inc.type !== 'one_time' ? ' Регулярный доход перестанет учитываться во всех месяцах.' : '');
        confirmDialog(
          'Удалить доход?',
          'Удалить «' + inc.title + '» (' + logic.formatRUB(inc.amount) + ')?' + extra,
          'Удалить',
          true,
          function () {
            state.incomes = state.incomes.filter(function (x) { return x.id !== id; });
            if (inc.linkedDepositId) {
              state.accountDeposits = state.accountDeposits.filter(function (d) { return d.id !== inc.linkedDepositId; });
            }
            persist();
            renderCurrentView();
            toast('Доход удалён');
          }
        );
      });
    });
  }

  function openIncomeModal(incomeId) {
    var existing = incomeId ? state.incomes.find(function (x) { return x.id === incomeId; }) : null;
    var type = existing ? existing.type : 'salary';
    var defaultMember = existing ? existing.memberId : (state.members[0] ? state.members[0].id : '');
    var defaultDate = existing && existing.date ? existing.date : defaultDateInMonth(ui.selectedMonth);
    var memberOpts = state.members.map(function (m) {
      return '<option value="' + esc(m.id) + '" ' + (m.id === defaultMember ? 'selected' : '') + '>' + esc(m.name) + '</option>';
    }).join('');

    openModal({
      title: existing ? 'Редактировать доход' : 'Новый доход',
      bodyHtml:
        '<form id="inc-form" class="form-stack">' +
          '<div class="field">' +
            '<span class="field-label">Тип дохода</span>' +
            '<div class="segmented-control full" id="inc-type-seg">' +
              '<button type="button" class="seg-btn ' + (type === 'salary' ? 'active' : '') + '" data-t="salary">Зарплата</button>' +
              '<button type="button" class="seg-btn ' + (type === 'recurring' ? 'active' : '') + '" data-t="recurring">Постоянный</button>' +
              '<button type="button" class="seg-btn ' + (type === 'one_time' ? 'active' : '') + '" data-t="one_time">Разовый</button>' +
            '</div>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="if-member">Член семьи</label>' +
              '<select id="if-member" class="select">' + memberOpts + '</select>' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="if-amount">Сумма</label>' +
              '<div class="input-with-suffix"><input id="if-amount" class="input input-lg" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0" value="' + (existing ? existing.amount : '') + '"><span class="input-suffix">₽</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="if-title">Название</label>' +
            '<input id="if-title" class="input" type="text" placeholder="Например, Основная работа, Премия, Кэшбэк" value="' + esc(existing ? existing.title : '') + '">' +
          '</div>' +
          '<div id="if-period-area"></div>' +
          (existing && existing.linkedDepositId
            ? '<div class="notice-banner">' + ICONS.alert + '<div>Эта запись связана с ручным пополнением виртуального счёта. Изменение суммы, даты или участника обновит и пополнение счёта.</div></div>'
            : '') +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="if-save">Сохранить</button>',
      onMount: function (root) {
        var curType = type;

        function renderPeriodFields() {
          var area = root.querySelector('#if-period-area');
          if (curType === 'salary') {
            area.innerHTML =
              '<div class="form-grid-2">' +
                '<div class="field">' +
                  '<label class="field-label" for="if-start">Действует с (месяц)</label>' +
                  '<input id="if-start" class="input" type="month" value="' + esc(existing ? existing.startMonth : ui.selectedMonth) + '">' +
                  '<span class="field-hint">Без даты окончания — активно далее, пока не удалите</span>' +
                '</div>' +
                '<div class="field">' +
                  '<label class="field-label" for="if-payday">День зарплаты (1–31)</label>' +
                  '<input id="if-payday" class="input" type="number" min="1" max="31" inputmode="numeric" value="' + esc(existing && existing.paydayDay ? existing.paydayDay : 10) + '">' +
                '</div>' +
              '</div>';
          } else if (curType === 'recurring') {
            area.innerHTML =
              '<div class="field">' +
                '<label class="field-label" for="if-start">Действует с (месяц)</label>' +
                '<input id="if-start" class="input" type="month" value="' + esc(existing ? existing.startMonth : ui.selectedMonth) + '">' +
                '<span class="field-hint">Постоянный доход активен бессрочно с указанного месяца</span>' +
              '</div>';
          } else {
            area.innerHTML =
              '<div class="field">' +
                '<label class="field-label" for="if-date">Дата получения</label>' +
                '<input id="if-date" class="input" type="date" value="' + esc(defaultDate) + '">' +
              '</div>';
          }
        }

        renderPeriodFields();

        root.querySelectorAll('#inc-type-seg [data-t]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            curType = btn.getAttribute('data-t');
            root.querySelectorAll('#inc-type-seg .seg-btn').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            renderPeriodFields();
          });
        });

        function save() {
          var memberId = root.querySelector('#if-member').value;
          var amount = parseFloat(root.querySelector('#if-amount').value);
          var title = root.querySelector('#if-title').value.trim();
          if (!memberId || isNaN(amount) || amount <= 0) {
            toast('Укажите корректную сумму дохода', true);
            return;
          }
          if (!title) {
            title = curType === 'salary' ? 'Зарплата' : (curType === 'recurring' ? 'Постоянный доход' : 'Разовый доход');
          }

          var startMonth = ui.selectedMonth;
          var month = ui.selectedMonth;
          var date = '';
          var paydayDay = null;

          if (curType === 'one_time') {
            date = root.querySelector('#if-date').value || storage.todayStr();
            month = date.slice(0, 7);
            startMonth = month;
          } else {
            startMonth = root.querySelector('#if-start').value || ui.selectedMonth;
            month = startMonth;
            if (curType === 'salary') {
              paydayDay = Math.max(1, Math.min(31, parseInt(root.querySelector('#if-payday').value, 10) || 10));
            }
          }

          if (existing) {
            existing.memberId = memberId;
            existing.type = curType;
            existing.title = title;
            existing.amount = logic.round2(amount);
            existing.startMonth = startMonth;
            existing.month = month;
            existing.date = date;
            existing.paydayDay = paydayDay;

            if (existing.linkedDepositId) {
              var dep = state.accountDeposits.find(function (d) { return d.id === existing.linkedDepositId; });
              if (dep) {
                dep.amount = logic.round2(amount);
                dep.memberId = memberId;
                if (curType === 'one_time' && date) {
                  dep.date = date;
                  dep.month = month;
                }
                dep.note = title;
              }
            }
          } else {
            state.incomes.push({
              id: storage.uid('inc'),
              memberId: memberId,
              type: curType,
              title: title,
              amount: logic.round2(amount),
              startMonth: startMonth,
              month: month,
              date: date,
              paydayDay: paydayDay,
              linkedDepositId: null
            });
          }

          persist();
          closeModal();
          renderCurrentView();
          toast(existing ? 'Доход обновлён' : 'Доход добавлен');
        }

        root.querySelector('#if-save').addEventListener('click', save);
        root.querySelector('#inc-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  /* ==================== VIEW 4: EXPENSES (Shared & Personal) ==================== */
  function renderExpenses(root) {
    var tabsHtml =
      '<div class="row-between mb-4" style="flex-wrap:wrap;gap:12px">' +
        '<div class="segmented-control">' +
          '<button type="button" class="seg-btn ' + (ui.expenseTab === 'shared' ? 'active' : '') + '" data-exp-tab="shared">Общие расходы</button>' +
          '<button type="button" class="seg-btn ' + (ui.expenseTab === 'personal' ? 'active' : '') + '" data-exp-tab="personal">Личные расходы</button>' +
        '</div>' +
        (ui.expenseTab === 'shared'
          ? '<div class="row" style="gap:8px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-outlined btn-sm" id="fixed-expenses-btn">Постоянные расходы (' + state.fixedExpenses.length + ')</button>' +
              '<button type="button" class="btn btn-outlined btn-sm" id="manage-cats-btn">' + ICONS.tag + '<span>Категории (' + state.categories.length + ')</span></button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="add-shared-btn">' + ICONS.plus + '<span>Добавить расход</span></button>' +
            '</div>'
          : (ui.periodMode === 'month'
              ? '<button type="button" class="btn btn-outlined btn-sm" id="copy-personal-btn">' + ICONS.copy + '<span>Скопировать с прошлого месяца</span></button>'
              : '')) +
      '</div>';

    var contentHtml = ui.expenseTab === 'shared' ? buildSharedExpensesHtml() : buildPersonalExpensesHtml();
    root.innerHTML = tabsHtml + contentHtml;

    root.querySelectorAll('[data-exp-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.expenseTab = btn.getAttribute('data-exp-tab');
        renderCurrentView();
        updateFAB();
      });
    });

    if (ui.expenseTab === 'shared') {
      root.querySelector('#fixed-expenses-btn').addEventListener('click', function () { openFixedExpensesModal(); });
      root.querySelector('#manage-cats-btn').addEventListener('click', function () { openCategoriesModal(); });
      root.querySelector('#add-shared-btn').addEventListener('click', function () { openSharedExpenseModal(); });
      var emptyAdd = root.querySelector('#empty-add-shared');
      if (emptyAdd) emptyAdd.addEventListener('click', function () { openSharedExpenseModal(); });
      var emptyCat = root.querySelector('#empty-add-cat');
      if (emptyCat) emptyCat.addEventListener('click', function () { openCategoriesModal(); });

      root.querySelectorAll('[data-cat-filter]').forEach(function (c) {
        c.addEventListener('click', function () {
          ui.expenseCatFilter = c.getAttribute('data-cat-filter');
          renderCurrentView();
        });
      });
      root.querySelectorAll('[data-edit-exp]').forEach(function (b) {
        b.addEventListener('click', function () { openSharedExpenseModal(b.getAttribute('data-edit-exp')); });
      });
      root.querySelectorAll('[data-del-exp]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-del-exp');
          var exp = state.sharedExpenses.find(function (e) { return e.id === id; });
          if (!exp) return;
          confirmDialog(
            'Удалить расход?',
            'Удалить общий расход «' + exp.title + '» на сумму ' + logic.formatRUB(exp.amount) + '?',
            'Удалить',
            true,
            function () {
              state.sharedExpenses = state.sharedExpenses.filter(function (e) { return e.id !== id; });
              persist();
              renderCurrentView();
              toast('Расход удалён');
            }
          );
        });
      });
    } else {
      bindPersonalExpenseEvents(root);
    }
  }

  function buildSharedExpensesHtml() {
    var isYear = ui.periodMode === 'year';
    var yearStr = String(ui.selectedYear);

    var catChips = '<button type="button" class="chip ' + (ui.expenseCatFilter === 'all' ? 'active' : '') + '" data-cat-filter="all">Все категории</button>' +
      state.categories.map(function (c) {
        return '<button type="button" class="chip ' + (ui.expenseCatFilter === c.id ? 'active' : '') + '" data-cat-filter="' + esc(c.id) + '">' +
          '<span class="color-dot" style="background:' + esc(c.color) + ';width:9px;height:9px"></span>' +
          esc(c.name) +
        '</button>';
      }).join('');

    var periodExpenses = isYear
      ? logic.getMonthsOfYear(ui.selectedYear).reduce(function (all, month) { return all.concat(logic.calculateMonthSummary(state, month).sharedExpensesList); }, [])
      : logic.calculateMonthSummary(state, ui.selectedMonth).sharedExpensesList;
    var filtered = periodExpenses.filter(function (e) {
      var inPeriod = isYear ? e.month.startsWith(yearStr + '-') : e.month === ui.selectedMonth;
      if (!inPeriod) return false;
      if (ui.expenseCatFilter !== 'all' && e.categoryId !== ui.expenseCatFilter) return false;
      return true;
    }).sort(function (a, b) {
      return (b.date || '').localeCompare(a.date || '');
    });

    var totalShown = filtered.reduce(function (s, e) { return s + (Number(e.amount) || 0); }, 0);

    var noticeCats = '';
    if (state.categories.length === 0) {
      noticeCats = '<div class="notice-banner mb-3">' + ICONS.alert +
        '<div style="flex:1">Категории общих расходов создаются пользователем вручную. <button type="button" class="btn btn-text btn-sm" id="empty-add-cat" style="padding:0 6px;min-height:auto;color:inherit;text-decoration:underline">Создать первую категорию</button></div></div>';
    }

    // Build income maps per month for accurate proportional share badges
    var incomeCache = {};
    function getIncomeMap(ym) {
      if (!incomeCache[ym]) {
        var map = {};
        state.members.forEach(function (m) {
          map[m.id] = logic.getMemberIncomeBreakdown(state, m.id, ym).total;
        });
        incomeCache[ym] = map;
      }
      return incomeCache[ym];
    }

    var listHtml = '';
    if (filtered.length === 0) {
      listHtml = '<div class="card"><div class="empty-state">' +
        '<div class="empty-state-icon">' + ICONS.expense + '</div>' +
        '<h3 class="empty-state-title">Общих расходов нет</h3>' +
        '<p class="empty-state-desc">Добавляйте общие траты с названием товара/услуги, собственной категорией и способом деления между членами семьи.</p>' +
        '<button type="button" class="btn btn-primary" id="empty-add-shared">' + ICONS.plus + '<span>Добавить расход</span></button>' +
      '</div></div>';
    } else {
      listHtml = '<div class="list-card">' + filtered.map(function (exp) {
        var cat = getCategory(exp.categoryId);
        var splitCfg = logic.resolveExpenseSplitConfig(state, exp);
        var splitRes = logic.calculateSharedExpenseShares(state, exp, getIncomeMap(exp.month));
        var splitLabel = (exp.useDefaultSplit ? 'По умолч. (' + SPLIT_LABELS[splitCfg.mode] + ')' : SPLIT_LABELS[splitCfg.mode]);

        var shareBadges = state.members.map(function (m) {
          var v = splitRes.shares[m.id] || 0;
          return '<span class="badge">' + esc(m.name) + ': ' + logic.formatRUB(v) + '</span>';
        }).join(' ');

        return '<div class="list-item" style="align-items:flex-start">' +
          '<div class="list-item-main" style="align-items:flex-start">' +
            '<div class="category-icon-box" style="background:' + esc(cat ? cat.color : '#6b7280') + '22;color:' + esc(cat ? cat.color : '#6b7280') + '">' + ICONS.tag + '</div>' +
            '<div class="list-item-info">' +
              '<div class="list-item-title">' + esc(exp.title) + '</div>' +
              '<div class="list-item-meta">' +
                '<span>' + esc(cat ? cat.name : 'Без категории') + '</span>' +
                '<span>·</span><span>' + logic.formatDateRU(exp.date) + '</span>' +
                '<span class="badge ' + (exp.useDefaultSplit ? '' : 'tertiary') + '">' + esc(splitLabel) + '</span>' +
                (exp.monthlyGenerated ? '<span class="badge primary">Ежемесячно</span>' : '') +
              '</div>' +
              '<div class="row-wrap mt-2" style="gap:6px">' + shareBadges + '</div>' +
              (splitRes.fallbackNote ? '<div class="text-xs text-muted mt-1">' + esc(splitRes.fallbackNote) + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="list-item-right">' +
            '<div class="list-item-amount">−' + logic.formatRUB(exp.amount) + '</div>' +
            (exp.monthlyGenerated ? '' : '<button type="button" class="icon-btn" data-edit-exp="' + esc(exp.id) + '" aria-label="Редактировать">' + ICONS.edit + '</button>' +
            '<button type="button" class="icon-btn danger" data-del-exp="' + esc(exp.id) + '" aria-label="Удалить">' + ICONS.trash + '</button>') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    return noticeCats +
      '<div class="row-between mb-3" style="flex-wrap:wrap;gap:10px">' +
        '<div class="chip-row">' + catChips + '</div>' +
        '<div class="font-bold">Итого: ' + logic.formatRUB(totalShown) + '</div>' +
      '</div>' +
      listHtml;
  }

  function buildPersonalExpensesHtml() {
    var isYear = ui.periodMode === 'year';
    if (isYear) {
      var yearSum = logic.calculateYearSummary(state, ui.selectedYear);
      var rows = state.members.map(function (m) {
        var val = yearSum.byMember[m.id].personalExpenses;
        return '<div class="list-item">' +
          '<div class="list-item-main">' +
            '<div class="avatar sm" style="background:' + esc(m.color) + '">' + esc(logic.getInitials(m.name)) + '</div>' +
            '<div class="list-item-info"><div class="list-item-title">' + esc(m.name) + '</div><div class="list-item-meta">Среднее: ' + logic.formatRUB(val / 12) + '/мес</div></div>' +
          '</div>' +
          '<div class="list-item-amount">' + logic.formatRUB(val) + '</div>' +
        '</div>';
      }).join('');
      return '<div class="card mb-3 text-sm text-secondary">В годовом режиме показана сумма личных расходов за ' + ui.selectedYear + ' год. Переключитесь на «Месяц», чтобы изменить суммы.</div>' +
        '<div class="list-card">' + rows + '</div>';
    }

    var monthMap = state.personalExpenses[ui.selectedMonth] || {};
    var total = 0;
    var cards = state.members.map(function (m) {
      var val = Number(monthMap[m.id]) || 0;
      total += val;
      return '<div class="card personal-card">' +
        '<div class="row" style="gap:12px">' +
          '<div class="avatar" style="background:' + esc(m.color) + '">' + esc(logic.getInitials(m.name)) + '</div>' +
          '<div>' +
            '<div class="font-bold" style="font-size:16px">' + esc(m.name) + '</div>' +
            '<div class="text-xs text-muted">' + (m.role === 'child' ? 'Ребёнок' : 'Взрослый') + ' · Карманные / личные</div>' +
          '</div>' +
        '</div>' +
        '<div class="personal-input-wrap">' +
          '<div class="input-with-suffix" style="flex:1">' +
            '<input type="number" step="0.01" min="0" inputmode="decimal" class="input input-lg" data-personal-member="' + esc(m.id) + '" placeholder="0" value="' + (val > 0 ? val : '') + '">' +
            '<span class="input-suffix">₽</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="sub-box mb-4 text-sm text-secondary">Личные (карманные) расходы учитываются единой суммой на человека за месяц — без детализации покупок и категорий. Изменения сохраняются автоматически.</div>' +
      '<div class="stack-md">' + cards + '</div>' +
      '<div class="card mt-4 row-between">' +
        '<span class="font-bold">Всего личных расходов за ' + esc(logic.getMonthLabel(ui.selectedMonth)) + '</span>' +
        '<span class="font-bold" id="personal-total-val" style="font-size:20px">' + logic.formatRUB(total) + '</span>' +
      '</div>';
  }

  function bindPersonalExpenseEvents(root) {
    var copyBtn = root.querySelector('#copy-personal-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var prev = logic.addMonths(ui.selectedMonth, -1);
        var prevMap = state.personalExpenses[prev];
        if (!prevMap || Object.keys(prevMap).length === 0) {
          toast('В прошлом месяце личные расходы не заполнены', true);
          return;
        }
        state.personalExpenses[ui.selectedMonth] = Object.assign({}, prevMap);
        persist();
        renderCurrentView();
        toast('Скопировано из ' + logic.getMonthLabel(prev));
      });
    }

    root.querySelectorAll('[data-personal-member]').forEach(function (inp) {
      function saveVal() {
        var mId = inp.getAttribute('data-personal-member');
        var v = Math.max(0, parseFloat(inp.value) || 0);
        if (!state.personalExpenses[ui.selectedMonth]) {
          state.personalExpenses[ui.selectedMonth] = {};
        }
        state.personalExpenses[ui.selectedMonth][mId] = logic.round2(v);
        persist();
        var totalEl = root.querySelector('#personal-total-val');
        if (totalEl) {
          var s = 0;
          state.members.forEach(function (m) {
            s += Number(state.personalExpenses[ui.selectedMonth][m.id]) || 0;
          });
          totalEl.textContent = logic.formatRUB(s);
        }
      }
      inp.addEventListener('input', saveVal);
      inp.addEventListener('change', function () {
        saveVal();
        toast('Личные расходы сохранены');
      });
    });
  }

  /* ==================== CATEGORIES MODAL ==================== */
  function openCategoriesModal(onDoneCallback) {
    var selColor = storage.CATEGORY_COLORS[state.categories.length % storage.CATEGORY_COLORS.length];

    function renderBody(root) {
      var listHtml = state.categories.length === 0
        ? '<div class="text-sm text-muted" style="padding:12px 0">Категорий пока нет. Создайте первую категорию ниже.</div>'
        : '<div class="stack-sm mb-4">' + state.categories.map(function (c) {
            return '<div class="auto-rule-item">' +
              '<div class="row" style="gap:10px;flex:1;min-width:0">' +
                '<span class="color-dot" style="background:' + esc(c.color) + '"></span>' +
                '<input type="text" class="input" style="min-height:38px" data-cat-rename="' + esc(c.id) + '" value="' + esc(c.name) + '">' +
              '</div>' +
              '<button type="button" class="icon-btn danger" data-cat-del="' + esc(c.id) + '" aria-label="Удалить">' + ICONS.trash + '</button>' +
            '</div>';
          }).join('') + '</div>';

      var swatches = storage.CATEGORY_COLORS.map(function (col) {
        return '<button type="button" class="swatch-btn ' + (col === selColor ? 'active' : '') + '" style="width:28px;height:28px;background:' + col + '" data-csw="' + col + '"></button>';
      }).join('');

      root.querySelector('#modal-body').innerHTML =
        listHtml +
        '<div class="sub-box">' +
          '<div class="font-semibold mb-2">Новая категория</div>' +
          '<div class="row" style="gap:8px;flex-wrap:wrap">' +
            '<input id="new-cat-name" type="text" class="input" style="flex:1;min-width:160px" placeholder="Название категории (например, Еда)">' +
            '<button type="button" class="btn btn-primary" id="add-cat-confirm">Добавить</button>' +
          '</div>' +
          '<div class="swatch-row mt-2">' + swatches + '</div>' +
        '</div>';

      root.querySelectorAll('[data-csw]').forEach(function (sw) {
        sw.addEventListener('click', function () {
          selColor = sw.getAttribute('data-csw');
          root.querySelectorAll('[data-csw]').forEach(function (x) { x.classList.remove('active'); });
          sw.classList.add('active');
        });
      });

      root.querySelector('#add-cat-confirm').addEventListener('click', function () {
        var name = root.querySelector('#new-cat-name').value.trim();
        if (!name) { toast('Введите название категории', true); return; }
        state.categories.push({ id: storage.uid('cat'), name: name, color: selColor });
        selColor = storage.CATEGORY_COLORS[state.categories.length % storage.CATEGORY_COLORS.length];
        persist();
        renderBody(root);
        toast('Категория добавлена');
      });

      root.querySelectorAll('[data-cat-rename]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          var c = getCategory(inp.getAttribute('data-cat-rename'));
          var name = inp.value.trim();
          if (c && name) {
            c.name = name;
            persist();
          }
        });
      });

      root.querySelectorAll('[data-cat-del]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-cat-del');
          state.categories = state.categories.filter(function (c) { return c.id !== id; });
          state.sharedExpenses.forEach(function (e) { if (e.categoryId === id) e.categoryId = ''; });
          if (ui.expenseCatFilter === id) ui.expenseCatFilter = 'all';
          persist();
          renderBody(root);
          toast('Категория удалена');
        });
      });
    }

    openModal({
      title: 'Категории общих расходов',
      bodyHtml: '',
      footerHtml: '<button type="button" class="btn btn-primary" data-modal-close>Готово</button>',
      onClose: function () {
        if (typeof onDoneCallback === 'function') onDoneCallback();
        else renderCurrentView();
      },
      onMount: function (root) {
        renderBody(root);
      }
    });
  }

  /* ==================== SHARED EXPENSE MODAL ==================== */
  function openSharedExpenseModal(expenseId) {
    var existing = expenseId ? state.sharedExpenses.find(function (e) { return e.id === expenseId; }) : null;
    var defaultDate = existing ? existing.date : defaultDateInMonth(ui.selectedMonth);
    var useDefault = existing ? existing.useDefaultSplit : true;
    var splitMode = existing ? existing.splitMode : state.settings.defaultSplitMode;
    var manualMode = existing && existing.manualSplit ? existing.manualSplit.mode : 'percent';
    var manualVals = {};
    state.members.forEach(function (m, idx) {
      if (existing && existing.manualSplit && existing.manualSplit.values && existing.manualSplit.values[m.id] != null) {
        manualVals[m.id] = Number(existing.manualSplit.values[m.id]);
      } else {
        var eq = logic.round2(100 / state.members.length);
        manualVals[m.id] = idx === state.members.length - 1 ? logic.round2(100 - eq * (state.members.length - 1)) : eq;
      }
    });

    function buildCatOptions(selectedId) {
      var opts = '<option value="">— Без категории —</option>';
      state.categories.forEach(function (c) {
        opts += '<option value="' + esc(c.id) + '" ' + (c.id === selectedId ? 'selected' : '') + '>' + esc(c.name) + '</option>';
      });
      return opts;
    }

    openModal({
      title: existing ? 'Редактировать общий расход' : 'Новый общий расход',
      wide: true,
      bodyHtml:
        '<form id="exp-form" class="form-stack">' +
          '<div class="field">' +
            '<label class="field-label" for="ef-title">Название товара или услуги</label>' +
            '<input id="ef-title" class="input" type="text" placeholder="Например, Продукты в супермаркете, Коммуналка" value="' + esc(existing ? existing.title : '') + '">' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="ef-amount">Сумма</label>' +
              '<div class="input-with-suffix"><input id="ef-amount" class="input input-lg" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0" value="' + (existing ? existing.amount : '') + '"><span class="input-suffix">₽</span></div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="ef-date">Дата</label>' +
              '<input id="ef-date" class="input" type="date" value="' + esc(defaultDate) + '">' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="ef-cat">Категория</label>' +
            '<div class="row" style="gap:8px">' +
              '<select id="ef-cat" class="select" style="flex:1">' + buildCatOptions(existing ? existing.categoryId : '') + '</select>' +
              '<button type="button" class="btn btn-tonal btn-sm" id="ef-new-cat-toggle">' + ICONS.plus + '<span>Новая</span></button>' +
            '</div>' +
            '<div class="row mt-2 hidden" id="ef-quick-cat-box" style="gap:8px">' +
              '<input id="ef-quick-cat-name" type="text" class="input" style="flex:1;min-height:40px" placeholder="Название новой категории">' +
              '<button type="button" class="btn btn-primary btn-sm" id="ef-quick-cat-save">Создать</button>' +
            '</div>' +
          '</div>' +
          '<div class="sub-box">' +
            '<label class="check-row" style="padding:0;background:none;border:none">' +
              '<input type="checkbox" id="ef-use-default" ' + (useDefault ? 'checked' : '') + '>' +
              '<div><div class="font-semibold">Использовать способ по умолчанию (' + esc(SPLIT_LABELS[state.settings.defaultSplitMode]) + ')</div>' +
              '<div class="text-xs text-muted">Снимите галочку, чтобы переопределить деление для этой конкретной траты</div></div>' +
            '</label>' +
            '<div id="ef-split-override" class="mt-3 ' + (useDefault ? 'hidden' : '') + '">' +
              '<div class="segmented-control full mb-3" id="ef-split-seg">' +
                '<button type="button" class="seg-btn ' + (splitMode === 'equal' ? 'active' : '') + '" data-sm="equal">Поровну</button>' +
                '<button type="button" class="seg-btn ' + (splitMode === 'proportional' ? 'active' : '') + '" data-sm="proportional">По доходу</button>' +
                '<button type="button" class="seg-btn ' + (splitMode === 'manual' ? 'active' : '') + '" data-sm="manual">Вручную</button>' +
              '</div>' +
              '<div id="ef-manual-area" class="' + (splitMode === 'manual' ? '' : 'hidden') + '"></div>' +
            '</div>' +
            '<div class="mt-3">' +
              '<div class="text-xs font-semibold text-muted mb-1">Расчёт долей:</div>' +
              '<div class="split-preview-grid" id="ef-preview"></div>' +
              '<div class="text-xs text-muted mt-1" id="ef-preview-note"></div>' +
            '</div>' +
          '</div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="ef-save">Сохранить</button>',
      onMount: function (root) {
        var curUseDef = useDefault;
        var curMode = splitMode;
        var curManualMode = manualMode;
        var curManualVals = Object.assign({}, manualVals);

        function renderManualInputs() {
          var box = root.querySelector('#ef-manual-area');
          if (curMode !== 'manual') {
            box.classList.add('hidden');
            return;
          }
          box.classList.remove('hidden');
          var suffix = curManualMode === 'amount' ? '₽' : '%';
          var rows = state.members.map(function (m) {
            return '<div class="split-member-row">' +
              '<div class="row" style="gap:8px"><span class="color-dot" style="background:' + esc(m.color) + '"></span><span>' + esc(m.name) + '</span></div>' +
              '<div class="input-with-suffix"><input type="number" step="0.01" min="0" inputmode="decimal" class="input" style="min-height:40px" data-man-val="' + esc(m.id) + '" value="' + (curManualVals[m.id] != null ? curManualVals[m.id] : 0) + '"><span class="input-suffix">' + suffix + '</span></div>' +
            '</div>';
          }).join('');

          box.innerHTML =
            '<div class="row-between mb-2" style="flex-wrap:wrap;gap:8px">' +
              '<div class="segmented-control compact">' +
                '<button type="button" class="seg-btn ' + (curManualMode === 'percent' ? 'active' : '') + '" data-mm="percent">Проценты (%)</button>' +
                '<button type="button" class="seg-btn ' + (curManualMode === 'amount' ? 'active' : '') + '" data-mm="amount">Суммы (₽)</button>' +
              '</div>' +
              '<button type="button" class="btn btn-text btn-sm" id="ef-distribute-eq">Поровну</button>' +
            '</div>' +
            rows;

          box.querySelectorAll('[data-mm]').forEach(function (b) {
            b.addEventListener('click', function () {
              var next = b.getAttribute('data-mm');
              if (next === curManualMode) return;
              curManualMode = next;
              var amt = Math.max(0, parseFloat(root.querySelector('#ef-amount').value) || 0);
              var target = curManualMode === 'percent' ? 100 : amt;
              var eq = logic.round2(target / Math.max(1, state.members.length));
              state.members.forEach(function (m, idx) {
                curManualVals[m.id] = idx === state.members.length - 1
                  ? logic.round2(target - eq * (state.members.length - 1))
                  : eq;
              });
              renderManualInputs();
              updatePreview();
            });
          });

          box.querySelector('#ef-distribute-eq').addEventListener('click', function () {
            var amt = Math.max(0, parseFloat(root.querySelector('#ef-amount').value) || 0);
            var target = curManualMode === 'percent' ? 100 : amt;
            var eq = logic.round2(target / Math.max(1, state.members.length));
            state.members.forEach(function (m, idx) {
              curManualVals[m.id] = idx === state.members.length - 1
                ? logic.round2(target - eq * (state.members.length - 1))
                : eq;
            });
            renderManualInputs();
            updatePreview();
          });

          box.querySelectorAll('[data-man-val]').forEach(function (inp) {
            inp.addEventListener('input', function () {
              curManualVals[inp.getAttribute('data-man-val')] = Math.max(0, parseFloat(inp.value) || 0);
              updatePreview();
            });
          });
        }

        function updatePreview() {
          var amt = Math.max(0, parseFloat(root.querySelector('#ef-amount').value) || 0);
          var dateVal = root.querySelector('#ef-date').value || defaultDate;
          var ym = dateVal.slice(0, 7);
          var incMap = {};
          state.members.forEach(function (m) {
            incMap[m.id] = logic.getMemberIncomeBreakdown(state, m.id, ym).total;
          });
          var draft = {
            amount: amt,
            useDefaultSplit: curUseDef,
            splitMode: curMode,
            manualSplit: { mode: curManualMode, values: curManualVals }
          };
          var res = logic.calculateSharedExpenseShares(state, draft, incMap);
          root.querySelector('#ef-preview').innerHTML = state.members.map(function (m) {
            return '<span class="badge primary">' + esc(m.name) + ': ' + logic.formatRUB(res.shares[m.id] || 0) + '</span>';
          }).join('');
          root.querySelector('#ef-preview-note').textContent = res.fallbackNote || '';
        }

        root.querySelector('#ef-use-default').addEventListener('change', function (e) {
          curUseDef = e.target.checked;
          root.querySelector('#ef-split-override').classList.toggle('hidden', curUseDef);
          renderManualInputs();
          updatePreview();
        });

        root.querySelectorAll('#ef-split-seg [data-sm]').forEach(function (b) {
          b.addEventListener('click', function () {
            curMode = b.getAttribute('data-sm');
            root.querySelectorAll('#ef-split-seg .seg-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            renderManualInputs();
            updatePreview();
          });
        });

        root.querySelector('#ef-amount').addEventListener('input', updatePreview);
        root.querySelector('#ef-date').addEventListener('change', updatePreview);

        // Quick inline category creator
        root.querySelector('#ef-new-cat-toggle').addEventListener('click', function () {
          root.querySelector('#ef-quick-cat-box').classList.toggle('hidden');
          root.querySelector('#ef-quick-cat-name').focus();
        });
        root.querySelector('#ef-quick-cat-save').addEventListener('click', function () {
          var name = root.querySelector('#ef-quick-cat-name').value.trim();
          if (!name) { toast('Введите название категории', true); return; }
          var newCat = {
            id: storage.uid('cat'),
            name: name,
            color: storage.CATEGORY_COLORS[state.categories.length % storage.CATEGORY_COLORS.length]
          };
          state.categories.push(newCat);
          persist();
          root.querySelector('#ef-cat').innerHTML = buildCatOptions(newCat.id);
          root.querySelector('#ef-quick-cat-name').value = '';
          root.querySelector('#ef-quick-cat-box').classList.add('hidden');
          toast('Категория «' + name + '» создана');
        });

        renderManualInputs();
        updatePreview();

        function save() {
          var title = root.querySelector('#ef-title').value.trim();
          var amount = parseFloat(root.querySelector('#ef-amount').value);
          var date = root.querySelector('#ef-date').value || storage.todayStr();
          var categoryId = root.querySelector('#ef-cat').value;
          if (!title) { toast('Введите название товара или услуги', true); return; }
          if (isNaN(amount) || amount <= 0) { toast('Укажите сумму больше 0', true); return; }

          var month = date.slice(0, 7);
          var record = {
            id: existing ? existing.id : storage.uid('exp'),
            title: title,
            amount: logic.round2(amount),
            categoryId: categoryId,
            date: date,
            month: month,
            useDefaultSplit: curUseDef,
            splitMode: curMode,
            manualSplit: { mode: curManualMode, values: Object.assign({}, curManualVals) }
          };

          if (existing) {
            Object.assign(existing, record);
          } else {
            state.sharedExpenses.push(record);
          }
          persist();
          closeModal();
          renderCurrentView();
          toast(existing ? 'Расход обновлён' : 'Расход добавлен');
        }

        root.querySelector('#ef-save').addEventListener('click', save);
        root.querySelector('#exp-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  function openFixedExpensesModal() {
    function render(root) {
      var body = root.querySelector('#modal-body');
      var editing = null;
      var used = state.sharedExpenses.filter(function (e) { return e.month === ui.selectedMonth; }).map(function (e) { return e.fixedExpenseId; });
      body.innerHTML = '<p class="text-sm text-secondary mb-3">Создайте шаблоны и добавляйте их в расходы выбранного месяца — ' + esc(logic.getMonthLabel(ui.selectedMonth)) + '.</p>' +
        '<div class="stack-sm mb-4">' + (state.fixedExpenses.length ? state.fixedExpenses.map(function (e) {
      var alreadyAdded = used.indexOf(e.id) !== -1;
      return '<div class="auto-rule-item"><div style="min-width:0;flex:1"><div class="font-semibold">' + esc(e.title) + '</div><div class="text-xs text-muted">' + logic.formatRUB(e.amount) + (getCategory(e.categoryId) ? ' · ' + esc(getCategory(e.categoryId).name) : '') + (e.monthly ? ' · Каждый месяц с ' + esc(logic.getMonthLabel(e.startMonth)) : '') + '</div></div>' +
            (e.monthly ? '<span class="badge primary">Ежемесячно</span>' : '<button type="button" class="btn btn-tonal btn-sm" data-fixed-add="' + esc(e.id) + '"' + (alreadyAdded ? ' disabled' : '') + '>' + (alreadyAdded ? 'Добавлено' : 'Добавить в месяц') + '</button>') +
            '<button type="button" class="icon-btn" data-fixed-edit="' + esc(e.id) + '" aria-label="Изменить">' + ICONS.edit + '</button><button type="button" class="icon-btn danger" data-fixed-del="' + esc(e.id) + '" aria-label="Удалить">' + ICONS.trash + '</button></div>';
        }).join('') : '<div class="text-sm text-muted">Шаблонов пока нет.</div>') + '</div>' +
        '<form id="fixed-form" class="sub-box form-stack"><div class="font-semibold">Новый постоянный расход</div>' +
        '<div class="form-grid-2"><input id="fixed-title" class="input" required placeholder="Название, например аренда"><div class="input-with-suffix"><input id="fixed-amount" class="input" type="number" min="0.01" step="0.01" required placeholder="Сумма"><span class="input-suffix">₽</span></div></div>' +
        '<select id="fixed-category" class="select"><option value="">— Без категории —</option>' + state.categories.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('') + '</select>' +
        '<label class="check-row"><input type="checkbox" id="fixed-monthly"><span><strong>Списывать каждый месяц</strong><span class="text-xs text-muted" style="display:block">Расход будет учитываться автоматически, начиная с выбранного месяца.</span></span></label>' +
        '<div class="field"><label class="field-label" for="fixed-start">Начать списания с</label><input id="fixed-start" class="input" type="month" value="' + esc(ui.selectedMonth) + '"></div>' +
        '<button class="btn btn-primary" type="submit">Сохранить шаблон</button></form>';
      body.querySelector('#fixed-form').addEventListener('submit', function (event) {
        event.preventDefault();
        var title = body.querySelector('#fixed-title').value.trim();
        var amount = Number(body.querySelector('#fixed-amount').value);
        if (!title || !(amount > 0)) return;
        if (editing) {
          editing.title = title; editing.amount = logic.round2(amount); editing.categoryId = body.querySelector('#fixed-category').value;
          editing.monthly = body.querySelector('#fixed-monthly').checked; editing.startMonth = body.querySelector('#fixed-start').value || ui.selectedMonth;
        } else {
          state.fixedExpenses.push({ id: storage.uid('fix'), title: title, amount: logic.round2(amount), categoryId: body.querySelector('#fixed-category').value, splitMode: 'equal', manualSplit: { mode: 'percent', values: {} }, monthly: body.querySelector('#fixed-monthly').checked, startMonth: body.querySelector('#fixed-start').value || ui.selectedMonth });
        }
        persist(); render(root);
      });
      body.querySelectorAll('[data-fixed-add]').forEach(function (button) {
        button.addEventListener('click', function () {
          var template = state.fixedExpenses.find(function (e) { return e.id === button.getAttribute('data-fixed-add'); });
          if (!template) return;
          state.sharedExpenses.push({ id: storage.uid('exp'), title: template.title, amount: template.amount, categoryId: template.categoryId, date: defaultDateInMonth(ui.selectedMonth), month: ui.selectedMonth, useDefaultSplit: true, splitMode: template.splitMode, manualSplit: template.manualSplit, fixedExpenseId: template.id });
          persist(); render(root); renderCurrentView(); toast('Постоянный расход добавлен в месяц');
        });
      });
      body.querySelectorAll('[data-fixed-del]').forEach(function (button) { button.addEventListener('click', function () {
        var id = button.getAttribute('data-fixed-del'); state.fixedExpenses = state.fixedExpenses.filter(function (e) { return e.id !== id; }); persist(); render(root);
      }); });
      body.querySelectorAll('[data-fixed-edit]').forEach(function (button) { button.addEventListener('click', function () {
        var template = state.fixedExpenses.find(function (e) { return e.id === button.getAttribute('data-fixed-edit'); }); if (!template) return; editing = template;
        body.querySelector('#fixed-title').value = template.title; body.querySelector('#fixed-amount').value = template.amount; body.querySelector('#fixed-category').value = template.categoryId; body.querySelector('#fixed-monthly').checked = Boolean(template.monthly); body.querySelector('#fixed-start').value = template.startMonth || ui.selectedMonth;
        var form = body.querySelector('#fixed-form'); form.querySelector('button[type="submit"]').textContent = 'Обновить шаблон';
      }); });
    }
    openModal({ title: 'Постоянные расходы', wide: true, bodyHtml: '', footerHtml: '<button type="button" class="btn btn-primary" data-modal-close>Готово</button>', onMount: function (root) { render(root); } });
  }

  /* ==================== VIEW 5: VIRTUAL ACCOUNTS ==================== */
  function renderAccounts(root) {
    var evalMonth = getEvaluationMonth();

    var headerHtml =
      '<div class="section-header">' +
        '<div><h2 class="section-title">Виртуальные счета (' + state.accounts.length + ')</h2><div class="text-sm text-muted">Остатки и начисления рассчитаны на ' + esc(logic.getMonthLabel(evalMonth)) + '</div></div>' +
        '<button type="button" class="btn btn-primary" id="add-account-btn">' + ICONS.plus + '<span>Создать счёт</span></button>' +
      '</div>';

    if (state.accounts.length === 0) {
      root.innerHTML = headerHtml +
        '<div class="card"><div class="empty-state">' +
          '<div class="empty-state-icon">' + ICONS.accounts + '</div>' +
          '<h3 class="empty-state-title">Нет виртуальных счетов</h3>' +
          '<p class="empty-state-desc">Создайте счета любых типов (накопительный, брокерский, обычный или свой), задайте ставку, простой или сложный процент, автоотчисление от зарплаты и/или ручное пополнение.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-add-acc">' + ICONS.plus + '<span>Создать первый счёт</span></button>' +
        '</div></div>';
      root.querySelector('#add-account-btn').addEventListener('click', function () { openAccountModal(); });
      root.querySelector('#empty-add-acc').addEventListener('click', function () { openAccountModal(); });
      return;
    }

    var cardsHtml = state.accounts.map(function (acc) {
      var snap = logic.simulateAccountToMonth(state, acc, evalMonth);
      var forecast = logic.simulateAccountToMonth(state, acc, logic.addMonths(evalMonth, acc.forecastMonths || 12));
      var autoInfo = logic.getAccountAutoContributionForMonth(state, acc, evalMonth);
      var linkedGoals = state.goals.filter(function (g) { return g.accountId === acc.id; });
      var deposits = state.accountDeposits
        .filter(function (d) { return d.accountId === acc.id; })
        .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

      var rulesHtml = (acc.autoRules || []).length === 0
        ? '<div class="text-xs text-muted">Автоотчислений от зарплаты нет</div>'
        : acc.autoRules.map(function (r) {
            var m = getMember(r.memberId);
            var det = autoInfo.details.find(function (d) { return d.ruleId === r.id; });
            return '<div class="auto-rule-item">' +
              '<span><strong>' + esc(m ? m.name : 'Участник') + '</strong>: ' + r.percent + '% от зарплаты (день ' + r.paydayDay + ')</span>' +
              '<span class="font-semibold text-positive">' + logic.formatRUB(det ? det.amount : 0) + '/мес</span>' +
            '</div>';
          }).join('');

      var depsHtml = deposits.length === 0
        ? ''
        : '<details class="mt-3"><summary class="text-sm font-semibold text-secondary" style="cursor:pointer;user-select:none">Ручные операции (' + deposits.length + ')</summary>' +
            '<div class="stack-sm mt-2">' + deposits.slice(0, 12).map(function (d) {
              var m = d.memberId ? getMember(d.memberId) : null;
              var allocationNames = (d.allocations || []).map(function (item) { var member = getMember(item.memberId); return member ? member.name + ' ' + logic.formatRUB(item.amount) : ''; }).filter(Boolean).join(' + ');
              var isW = d.kind === 'withdraw';
              return '<div class="auto-rule-item">' +
                '<div style="min-width:0;flex:1">' +
                  '<div class="font-semibold">' + esc(d.note || (isW ? 'Снятие' : 'Пополнение')) + '</div>' +
                  '<div class="text-xs text-muted">' + logic.formatDateRU(d.date) + (allocationNames ? ' · ' + esc(allocationNames) : (m ? ' · ' + esc(m.name) : ' · Без списания «на руки»')) + (d.linkedIncomeId ? ' · В доходах' : '') + '</div>' +
                '</div>' +
                '<div class="row" style="gap:4px">' +
                  '<span class="font-bold ' + (isW ? 'text-danger' : 'text-positive') + '">' + (isW ? '−' : '+') + logic.formatRUB(d.amount) + '</span>' +
                  '<button type="button" class="icon-btn danger" style="width:34px;height:34px" data-del-dep="' + esc(d.id) + '" aria-label="Удалить операцию">' + ICONS.trash + '</button>' +
                '</div>' +
              '</div>';
            }).join('') + '</div>' +
          '</details>';

      return '<div class="card">' +
        '<div class="row-between mb-3" style="align-items:flex-start">' +
          '<div>' +
            '<div class="font-bold" style="font-size:18px">' + esc(acc.name) + '</div>' +
            '<div class="row-wrap mt-1" style="gap:6px">' +
              '<span class="badge">' + esc(acc.type) + '</span>' +
              '<span class="badge primary">' + acc.annualRate + '% годовых</span>' +
              '<span class="badge tertiary">' + (acc.reinvestInterest ? 'С реинвестированием' : 'Без реинвестирования') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="row" style="gap:2px">' +
            '<button type="button" class="icon-btn" data-edit-acc="' + esc(acc.id) + '" aria-label="Изменить">' + ICONS.edit + '</button>' +
            '<button type="button" class="icon-btn danger" data-del-acc="' + esc(acc.id) + '" aria-label="Удалить">' + ICONS.trash + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="account-metric-grid mb-3">' +
          '<div class="account-metric"><div class="account-metric-label">Баланс на ' + esc(logic.getMonthShortLabel(evalMonth)) + '</div><div class="account-metric-value text-positive" style="font-size:20px">' + logic.formatRUB(snap.balance) + '</div></div>' +
          '<div class="account-metric"><div class="account-metric-label">Начислено % (всего)</div><div class="account-metric-value">' + logic.formatRUB(snap.accruedInterest) + '</div></div>' +
          '<div class="account-metric"><div class="account-metric-label">Тело взносов</div><div class="account-metric-value">' + logic.formatRUB(snap.principal) + '</div></div>' +
          '<div class="account-metric"><div class="account-metric-label">Автопополнение/мес</div><div class="account-metric-value">' + logic.formatRUB(autoInfo.total) + '</div></div>' +
        '</div>' +
        '<div class="text-xs text-muted mb-2">Открыт с ' + esc(logic.getMonthLabel(acc.startMonth)) + (acc.initialBalance > 0 ? ' · Начальный остаток: ' + logic.formatRUB(acc.initialBalance) : '') + (linkedGoals.length > 0 ? ' · Целей: ' + linkedGoals.length : '') + '</div>' +
        '<div class="sub-box mb-3"><div class="font-semibold">Прогноз на ' + (acc.forecastMonths || 12) + ' мес.</div><div class="text-sm text-secondary mt-1">Ожидаемый баланс: <strong>' + logic.formatRUB(forecast.balance) + '</strong> · доход за срок: <strong>' + logic.formatRUB(forecast.accruedInterest - snap.accruedInterest) + '</strong></div></div>' +
        '<div class="stack-sm mb-3">' + rulesHtml + '</div>' +
        '<div class="row-wrap" style="gap:8px">' +
          '<button type="button" class="btn btn-tonal btn-sm" data-deposit-acc="' + esc(acc.id) + '">' + ICONS.plus + '<span>Ручное пополнение / снятие</span></button>' +
        '</div>' +
        depsHtml +
      '</div>';
    }).join('');

    root.innerHTML = headerHtml + '<div class="grid-auto">' + cardsHtml + '</div>';

    root.querySelector('#add-account-btn').addEventListener('click', function () { openAccountModal(); });
    root.querySelectorAll('[data-edit-acc]').forEach(function (b) {
      b.addEventListener('click', function () { openAccountModal(b.getAttribute('data-edit-acc')); });
    });
    root.querySelectorAll('[data-deposit-acc]').forEach(function (b) {
      b.addEventListener('click', function () { openDepositModal(b.getAttribute('data-deposit-acc')); });
    });
    root.querySelectorAll('[data-del-acc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-del-acc');
        var acc = getAccount(id);
        if (!acc) return;
        confirmDialog(
          'Удалить виртуальный счёт?',
          'Счёт «' + acc.name + '» и история его ручных операций будут удалены. Связанные цели останутся без счёта.',
          'Удалить',
          true,
          function () {
            var removedDeps = state.accountDeposits.filter(function (d) { return d.accountId === id; });
            var linkedIncIds = removedDeps.map(function (d) { return d.linkedIncomeId; }).filter(Boolean);
            state.accounts = state.accounts.filter(function (a) { return a.id !== id; });
            state.accountDeposits = state.accountDeposits.filter(function (d) { return d.accountId !== id; });
            if (linkedIncIds.length > 0) {
              state.incomes = state.incomes.filter(function (inc) { return linkedIncIds.indexOf(inc.id) === -1; });
            }
            persist();
            renderCurrentView();
            toast('Счёт удалён');
          }
        );
      });
    });
    root.querySelectorAll('[data-del-dep]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-del-dep');
        var dep = state.accountDeposits.find(function (d) { return d.id === id; });
        if (!dep) return;
        confirmDialog(
          'Удалить операцию?',
          'Удалить «' + (dep.note || 'Пополнение') + '» (' + logic.formatRUB(dep.amount) + ')?' + (dep.linkedIncomeId ? ' Связанный разовый доход в разделе «Доходы» также будет удалён.' : ''),
          'Удалить',
          true,
          function () {
            state.accountDeposits = state.accountDeposits.filter(function (d) { return d.id !== id; });
            if (dep.linkedIncomeId) {
              state.incomes = state.incomes.filter(function (inc) { return inc.id !== dep.linkedIncomeId; });
            }
            persist();
            renderCurrentView();
            toast('Операция удалена');
          }
        );
      });
    });
  }

  function openAccountModal(accountId) {
    var existing = accountId ? getAccount(accountId) : null;
    var interestType = existing ? existing.interestType : 'compound';
    var reinvest = existing ? existing.reinvestInterest !== false : true;
    var rules = existing ? existing.autoRules.map(function (r) { return Object.assign({}, r); }) : [];

    openModal({
      title: existing ? 'Редактировать счёт' : 'Новый виртуальный счёт',
      wide: true,
      bodyHtml:
        '<form id="acc-form" class="form-stack">' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="af-name">Название счёта</label>' +
              '<input id="af-name" class="input" type="text" placeholder="Например, Подушка безопасности" value="' + esc(existing ? existing.name : '') + '">' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="af-type">Тип счёта (произвольный)</label>' +
              '<input id="af-type" class="input" list="acc-type-list" placeholder="Накопительный, Брокерский..." value="' + esc(existing ? existing.type : '') + '">' +
              '<datalist id="acc-type-list">' +
                '<option value="Накопительный"></option>' +
                '<option value="Брокерский"></option>' +
                '<option value="Обычный"></option>' +
                '<option value="Депозит"></option>' +
                '<option value="Наличные"></option>' +
              '</datalist>' +
            '</div>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="af-rate">Доходность (% годовых)</label>' +
              '<div class="input-with-suffix"><input id="af-rate" class="input" type="number" step="0.01" min="0" max="200" inputmode="decimal" placeholder="0" value="' + (existing ? existing.annualRate : '') + '"><span class="input-suffix">%</span></div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="af-start">Месяц открытия</label>' +
              '<input id="af-start" class="input" type="month" value="' + esc(existing ? existing.startMonth : ui.selectedMonth) + '">' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<span class="field-label">Реинвестировать начисленные проценты?</span>' +
            '<div class="segmented-control full" id="af-interest-seg">' +
              '<button type="button" class="seg-btn ' + (!reinvest ? 'active' : '') + '" data-it="simple">Нет, простой процент</button>' +
              '<button type="button" class="seg-btn ' + (reinvest ? 'active' : '') + '" data-it="compound">Да, капитализация</button>' +
            '</div>' +
            '<span class="field-hint" id="af-int-hint"></span>' +
          '</div>' +
          '<div class="field"><label class="field-label" for="af-forecast">Срок прогноза (месяцев)</label><input id="af-forecast" class="input" type="number" min="1" max="600" step="1" value="' + (existing ? existing.forecastMonths || 12 : 12) + '"></div>' +
          '<div class="field">' +
            '<label class="field-label" for="af-init">Начальный остаток (необязательно)</label>' +
            '<div class="input-with-suffix"><input id="af-init" class="input" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0" value="' + (existing && existing.initialBalance > 0 ? existing.initialBalance : '') + '"><span class="input-suffix">₽</span></div>' +
          '</div>' +
          '<div class="sub-box">' +
            '<div class="row-between mb-2">' +
              '<div><div class="font-semibold">Автоотчисление % от зарплаты</div><div class="text-xs text-muted">Если у человека несколько зарплат, они суммируются до расчёта %</div></div>' +
              '<button type="button" class="btn btn-tonal btn-sm" id="af-add-rule">' + ICONS.plus + '<span>Правило</span></button>' +
            '</div>' +
            '<div class="stack-sm" id="af-rules-list"></div>' +
            '<div class="field-error mt-2 hidden" id="af-rule-warn"></div>' +
          '</div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="af-save">Сохранить</button>',
      onMount: function (root) {
        var curIT = interestType;

        function updateHint() {
          var hint = root.querySelector('#af-int-hint');
          hint.textContent = curIT === 'simple'
            ? 'Проценты начисляются только на сумму внесённых средств (тело), без реинвестирования.'
            : 'Ежемесячная капитализация: проценты прибавляются к телу и сами приносят доход.';
        }

        function checkRuleWarning() {
          var warnEl = root.querySelector('#af-rule-warn');
          var totals = {};
          rules.forEach(function (r) {
            totals[r.memberId] = (totals[r.memberId] || 0) + (Number(r.percent) || 0);
          });
          var warns = [];
          Object.keys(totals).forEach(function (mId) {
            var other = logic.getTotalAutoPercentForMember(state, mId, existing ? existing.id : null);
            var sum = logic.round2(totals[mId] + other);
            if (sum > 100) {
              var m = getMember(mId);
              warns.push((m ? m.name : 'Участник') + ': сумма автоотчислений по всем счетам ' + sum + '% (>100%)');
            }
          });
          if (warns.length > 0) {
            warnEl.textContent = warns.join('; ');
            warnEl.classList.remove('hidden');
          } else {
            warnEl.classList.add('hidden');
          }
        }

        function renderRules() {
          var box = root.querySelector('#af-rules-list');
          if (rules.length === 0) {
            box.innerHTML = '<div class="text-xs text-muted">Правила не заданы. Счёт можно пополнять вручную в любой момент.</div>';
            checkRuleWarning();
            return;
          }
          box.innerHTML = rules.map(function (r, idx) {
            var mOpts = state.members.map(function (m) {
              return '<option value="' + esc(m.id) + '" ' + (m.id === r.memberId ? 'selected' : '') + '>' + esc(m.name) + '</option>';
            }).join('');
            return '<div class="auto-rule-editor">' +
              '<select class="select" style="min-height:40px" data-r-mem="' + idx + '">' + mOpts + '</select>' +
              '<div class="input-with-suffix"><input class="input" style="min-height:40px" type="number" step="0.1" min="0" max="100" data-r-pct="' + idx + '" value="' + r.percent + '"><span class="input-suffix">%</span></div>' +
              '<div class="input-with-suffix"><input class="input" style="min-height:40px" type="number" min="1" max="31" data-r-day="' + idx + '" value="' + r.paydayDay + '" title="День перечисления (день ЗП)"><span class="input-suffix" style="font-size:11px">д.</span></div>' +
              '<button type="button" class="icon-btn danger" data-r-del="' + idx + '">' + ICONS.trash + '</button>' +
            '</div>';
          }).join('');

          box.querySelectorAll('[data-r-mem]').forEach(function (el) {
            el.addEventListener('change', function () {
              rules[parseInt(el.getAttribute('data-r-mem'), 10)].memberId = el.value;
              checkRuleWarning();
            });
          });
          box.querySelectorAll('[data-r-pct]').forEach(function (el) {
            el.addEventListener('input', function () {
              rules[parseInt(el.getAttribute('data-r-pct'), 10)].percent = Math.max(0, Math.min(100, parseFloat(el.value) || 0));
              checkRuleWarning();
            });
          });
          box.querySelectorAll('[data-r-day]').forEach(function (el) {
            el.addEventListener('input', function () {
              rules[parseInt(el.getAttribute('data-r-day'), 10)].paydayDay = Math.max(1, Math.min(31, parseInt(el.value, 10) || 10));
            });
          });
          box.querySelectorAll('[data-r-del]').forEach(function (el) {
            el.addEventListener('click', function () {
              rules.splice(parseInt(el.getAttribute('data-r-del'), 10), 1);
              renderRules();
            });
          });
          checkRuleWarning();
        }

        root.querySelectorAll('#af-interest-seg [data-it]').forEach(function (b) {
          b.addEventListener('click', function () {
            curIT = b.getAttribute('data-it');
            root.querySelectorAll('#af-interest-seg .seg-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            updateHint();
          });
        });

        root.querySelector('#af-add-rule').addEventListener('click', function () {
          if (state.members.length === 0) return;
          rules.push({
            id: storage.uid('rule'),
            memberId: state.members[0].id,
            percent: 10,
            paydayDay: 10
          });
          renderRules();
        });

        updateHint();
        renderRules();

        function save() {
          var name = root.querySelector('#af-name').value.trim();
          var type = root.querySelector('#af-type').value.trim() || 'Обычный';
          var annualRate = Math.max(0, parseFloat(root.querySelector('#af-rate').value) || 0);
          var startMonth = root.querySelector('#af-start').value || ui.selectedMonth;
          var initialBalance = Math.max(0, parseFloat(root.querySelector('#af-init').value) || 0);
          if (!name) { toast('Введите название счёта', true); return; }

          var cleanRules = rules.filter(function (r) { return r.memberId && r.percent > 0; });
          if (existing) {
            existing.name = name;
            existing.type = type;
            existing.annualRate = annualRate;
            existing.interestType = curIT;
            existing.reinvestInterest = curIT === 'compound';
            existing.forecastMonths = Math.max(1, Math.min(600, parseInt(root.querySelector('#af-forecast').value, 10) || 12));
            existing.startMonth = startMonth;
            existing.initialBalance = logic.round2(initialBalance);
            existing.autoRules = cleanRules;
          } else {
            state.accounts.push({
              id: storage.uid('acc'),
              name: name,
              type: type,
              annualRate: annualRate,
              interestType: curIT,
              reinvestInterest: curIT === 'compound',
              forecastMonths: Math.max(1, Math.min(600, parseInt(root.querySelector('#af-forecast').value, 10) || 12)),
              startMonth: startMonth,
              initialBalance: logic.round2(initialBalance),
              autoRules: cleanRules
            });
          }
          persist();
          closeModal();
          renderCurrentView();
          toast(existing ? 'Счёт обновлён' : 'Счёт создан');
        }

        root.querySelector('#af-save').addEventListener('click', save);
        root.querySelector('#acc-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  /* ==================== MANUAL DEPOSIT / WITHDRAW MODAL ==================== */
  function openDepositModal(accountId) {
    var acc = getAccount(accountId);
    if (!acc) return;
    var defaultDate = defaultDateInMonth(ui.selectedMonth);
    var accOpts = state.accounts.map(function (a) {
      return '<option value="' + esc(a.id) + '" ' + (a.id === acc.id ? 'selected' : '') + '>' + esc(a.name) + ' (' + esc(a.type) + ')</option>';
    }).join('');
    var memOptsIncome = state.members.map(function (m) {
      return '<option value="' + esc(m.id) + '">' + esc(m.name) + '</option>';
    }).join('');

    openModal({
      title: 'Ручная операция по счёту',
      bodyHtml:
        '<form id="dep-form" class="form-stack">' +
          '<div class="segmented-control full" id="dep-kind-seg">' +
            '<button type="button" class="seg-btn active" data-k="deposit">Пополнение</button>' +
            '<button type="button" class="seg-btn" data-k="withdraw">Снятие</button>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="df-acc">Виртуальный счёт</label>' +
            '<select id="df-acc" class="select">' + accOpts + '</select>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="df-amount">Сумма</label>' +
              '<div class="input-with-suffix"><input id="df-amount" class="input input-lg" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0"><span class="input-suffix">₽</span></div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="df-date">Дата</label>' +
              '<input id="df-date" class="input" type="date" value="' + esc(defaultDate) + '">' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="df-note">Комментарий / источник</label>' +
            '<input id="df-note" class="input" type="text" placeholder="Например, Квартальная премия, Подработка">' +
          '</div>' +
          '<div id="df-income-link-wrap" class="stack-sm">' +
            '<label class="check-row">' +
              '<input type="checkbox" id="df-also-income">' +
              '<div><div class="font-semibold">Также учесть как разовый доход (премия / подработка)</div>' +
              '<div class="text-xs text-muted">Сумма попадёт одновременно и в раздел «Доходы», и на виртуальный счёт</div></div>' +
            '</label>' +
            '<div class="field hidden" id="df-inc-member-box">' +
              '<label class="field-label" for="df-inc-member">Получатель дохода</label>' +
              '<select id="df-inc-member" class="select">' + memOptsIncome + '</select>' +
            '</div>' +
            '<div class="field" id="df-opt-member-box">' +
              '<span class="field-label">Кто пополняет? (можно выбрать двух)</span>' +
              '<div class="stack-sm">' + state.members.map(function (m, i) { return '<label class="check-row"><input type="checkbox" data-dep-member="' + esc(m.id) + '" ' + (i < 2 ? 'checked' : '') + '><span>' + esc(m.name) + '</span></label>'; }).join('') + '</div>' +
              '<div class="segmented-control compact mt-2" id="df-split-mode"><button type="button" class="seg-btn active" data-mode="equal">Поровну</button><button type="button" class="seg-btn" data-mode="percent">По процентам</button></div>' +
              '<div class="stack-sm mt-2" id="df-allocation-fields"></div>' +
            '</div>' +
          '</div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="df-save">Сохранить</button>',
      onMount: function (root) {
        var curKind = 'deposit';
        var contributionMode = 'equal';
        function renderContributionFields() {
          var box = root.querySelector('#df-allocation-fields');
          var selected = Array.prototype.slice.call(root.querySelectorAll('[data-dep-member]:checked'));
          box.innerHTML = contributionMode === 'percent' ? selected.map(function (el, index) {
            return '<div class="input-with-suffix"><span class="text-sm" style="flex:1">' + esc(getMember(el.value).name) + '</span><input class="input" type="number" min="0" max="100" step="0.01" data-dep-percent="' + esc(el.value) + '" value="' + (selected.length === 2 ? (index === 0 ? 50 : 50) : 100) + '"><span class="input-suffix">%</span></div>';
          }).join('') : '<div class="text-xs text-muted">Сумма будет поделена между выбранными участниками поровну.</div>';
        }
        var alsoIncCheck = root.querySelector('#df-also-income');

        function syncVisibility() {
          var isDep = curKind === 'deposit';
          root.querySelector('#df-income-link-wrap').classList.toggle('hidden', !isDep);
          var linkOn = isDep && alsoIncCheck.checked;
          root.querySelector('#df-inc-member-box').classList.toggle('hidden', !linkOn);
          root.querySelector('#df-opt-member-box').classList.toggle('hidden', linkOn);
        }

        root.querySelectorAll('#dep-kind-seg [data-k]').forEach(function (b) {
          b.addEventListener('click', function () {
            curKind = b.getAttribute('data-k');
            root.querySelectorAll('#dep-kind-seg .seg-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            syncVisibility();
          });
        });

        alsoIncCheck.addEventListener('change', syncVisibility);
        root.querySelectorAll('[data-dep-member]').forEach(function (check) { check.addEventListener('change', renderContributionFields); });
        root.querySelectorAll('#df-split-mode [data-mode]').forEach(function (button) { button.addEventListener('click', function () {
          contributionMode = button.getAttribute('data-mode'); root.querySelectorAll('#df-split-mode .seg-btn').forEach(function (item) { item.classList.toggle('active', item === button); }); renderContributionFields();
        }); });
        renderContributionFields();
        syncVisibility();

        function save() {
          var targetAccId = root.querySelector('#df-acc').value;
          var amount = parseFloat(root.querySelector('#df-amount').value);
          var date = root.querySelector('#df-date').value || storage.todayStr();
          var month = date.slice(0, 7);
          var note = root.querySelector('#df-note').value.trim();
          if (isNaN(amount) || amount <= 0) { toast('Укажите корректную сумму', true); return; }

          var depositId = storage.uid('dep');
          var linkedIncomeId = null;
          var memberId = null;
          var allocations = [];

          if (curKind === 'deposit' && alsoIncCheck.checked) {
            memberId = root.querySelector('#df-inc-member').value;
            linkedIncomeId = storage.uid('inc');
            state.incomes.push({
              id: linkedIncomeId,
              memberId: memberId,
              type: 'one_time',
              title: note || 'Разовый доход (пополнение счёта)',
              amount: logic.round2(amount),
              startMonth: month,
              month: month,
              date: date,
              paydayDay: null,
              linkedDepositId: depositId
            });
          } else if (curKind === 'deposit') {
            var selectedMembers = Array.prototype.slice.call(root.querySelectorAll('[data-dep-member]:checked'));
            if (selectedMembers.length > 2) { toast('Можно выбрать не более двух участников', true); return; }
            if (contributionMode === 'equal' && selectedMembers.length) {
              var each = logic.round2(amount / selectedMembers.length);
              selectedMembers.forEach(function (item, index) { allocations.push({ memberId: item.value, amount: index === selectedMembers.length - 1 ? logic.round2(amount - each * (selectedMembers.length - 1)) : each }); });
            } else if (contributionMode === 'percent' && selectedMembers.length) {
              var percents = selectedMembers.map(function (item) { var field = root.querySelector('[data-dep-percent="' + item.value + '"]'); return { id: item.value, weight: field ? Math.max(0, Number(field.value) || 0) : 0 }; });
              if (percents.reduce(function (sum, item) { return sum + item.weight; }, 0) <= 0) { toast('Укажите проценты участия', true); return; }
              var amounts = logic.allocateByWeights(amount, percents);
              allocations = selectedMembers.map(function (item) { return { memberId: item.value, amount: amounts[item.value] || 0 }; }).filter(function (item) { return item.amount > 0; });
            }
            if (allocations.length === 1) memberId = allocations[0].memberId;
          }

          state.accountDeposits.push({
            id: depositId,
            accountId: targetAccId,
            amount: logic.round2(amount),
            date: date,
            month: month,
            note: note || (curKind === 'withdraw' ? 'Снятие' : 'Ручное пополнение'),
            memberId: memberId,
            allocations: allocations,
            linkedIncomeId: linkedIncomeId,
            kind: curKind
          });

          persist();
          closeModal();
          renderCurrentView();
          toast(linkedIncomeId ? 'Пополнение и разовый доход добавлены' : 'Операция сохранена');
        }

        root.querySelector('#df-save').addEventListener('click', save);
        root.querySelector('#dep-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  /* ==================== VIEW 6: SAVINGS GOALS ==================== */
  function formatGoalStatusShort(p) {
    if (p.status === 'reached') return 'Цель достигнута';
    if (p.status === 'forecast') return 'Прогноз: ' + logic.getMonthLabel(p.forecastMonth);
    if (p.status === 'far') return 'Более 50 лет';
    if (p.status === 'no_account') return 'Счёт не найден';
    return 'Нет темпа пополнения';
  }

  function renderGoals(root) {
    var evalMonth = getEvaluationMonth();

    var headerHtml =
      '<div class="section-header">' +
        '<div><h2 class="section-title">Цели по накоплениям (' + state.goals.length + ')</h2><div class="text-sm text-muted">Привязаны к виртуальным счетам с автоматическим прогнозом даты достижения</div></div>' +
        '<button type="button" class="btn btn-primary" id="add-goal-btn"' + (state.accounts.length === 0 ? ' disabled' : '') + '>' + ICONS.plus + '<span>Новая цель</span></button>' +
      '</div>';

    if (state.accounts.length === 0) {
      root.innerHTML = headerHtml +
        '<div class="card"><div class="empty-state">' +
          '<div class="empty-state-icon">' + ICONS.goals + '</div>' +
          '<h3 class="empty-state-title">Сначала создайте виртуальный счёт</h3>' +
          '<p class="empty-state-desc">Цель привязывается к конкретному счёту, а не напрямую к участнику семьи. Прогресс и прогноз даты рассчитываются по балансу и темпу пополнения этого счёта.</p>' +
          '<button type="button" class="btn btn-primary" id="go-accounts-btn">Перейти к счетам</button>' +
        '</div></div>';
      root.querySelector('#go-accounts-btn').addEventListener('click', function () { setView('accounts'); });
      return;
    }

    if (state.goals.length === 0) {
      root.innerHTML = headerHtml +
        '<div class="card"><div class="empty-state">' +
          '<div class="empty-state-icon">' + ICONS.goals + '</div>' +
          '<h3 class="empty-state-title">Целей пока нет</h3>' +
          '<p class="empty-state-desc">Создайте цель (например, отпуск, ремонт, крупная покупка) и привяжите её к одному из ваших виртуальных счетов.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-add-goal">' + ICONS.plus + '<span>Создать цель</span></button>' +
        '</div></div>';
      root.querySelector('#add-goal-btn').addEventListener('click', function () { openGoalModal(); });
      root.querySelector('#empty-add-goal').addEventListener('click', function () { openGoalModal(); });
      return;
    }

    var cardsHtml = state.goals.map(function (g) {
      var p = logic.calculateGoalProgress(state, g, evalMonth);
      var forecastBlock = '';
      if (p.status === 'reached') {
        forecastBlock = '<span class="badge primary">Цель достигнута</span>';
      } else if (p.status === 'forecast') {
        forecastBlock = '<span class="badge tertiary">Прогноз: ' + esc(logic.getMonthLabel(p.forecastMonth)) + ' (через ' + p.monthsLeft + ' мес.)</span>';
      } else if (p.status === 'far') {
        forecastBlock = '<span class="badge warning">При текущем темпе — более 50 лет</span>';
      } else {
        forecastBlock = '<span class="badge danger">' + esc(formatGoalStatusShort(p)) + '</span>';
      }

      return '<div class="card">' +
        '<div class="row-between mb-3" style="align-items:flex-start">' +
          '<div>' +
            '<div class="font-bold" style="font-size:18px">' + esc(g.name) + '</div>' +
            '<div class="text-xs text-muted mt-1">' + (p.account ? 'Счёт: ' + esc(p.account.name) + ' (' + p.account.annualRate + '%, ' + (p.account.interestType === 'compound' ? 'сложный %' : 'простой %') + ')' : 'Привязанный счёт удалён') + '</div>' +
          '</div>' +
          '<div class="row" style="gap:2px">' +
            '<button type="button" class="icon-btn" data-edit-goal="' + esc(g.id) + '" aria-label="Изменить">' + ICONS.edit + '</button>' +
            '<button type="button" class="icon-btn danger" data-del-goal="' + esc(g.id) + '" aria-label="Удалить">' + ICONS.trash + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="row-between mb-2">' +
          '<span class="font-bold" style="font-size:22px">' + logic.formatRUB(p.currentBalance) + '</span>' +
          '<span class="text-secondary font-semibold">из ' + logic.formatRUB(p.targetAmount) + ' (' + p.percent.toFixed(1).replace('.', ',') + '%)</span>' +
        '</div>' +
        '<div class="progress-track mb-3"><div class="progress-fill ' + (p.status === 'reached' ? 'complete' : '') + '" style="width:' + Math.min(100, p.progress * 100) + '%"></div></div>' +
        '<div class="row-between" style="flex-wrap:wrap;gap:8px">' +
          forecastBlock +
          '<span class="text-sm text-muted">Осталось: <strong>' + logic.formatRUB(p.remaining) + '</strong></span>' +
        '</div>' +
        '<div class="text-xs text-muted mt-2">Расчётный темп счёта: ' + logic.formatRUB(p.paceMonthly) + '/мес (авто: ' + logic.formatRUB(p.autoMonthly) + ', средние ручные за 3 мес.: ' + logic.formatRUB(p.manualAvg) + ')</div>' +
        (g.note ? '<div class="text-sm text-secondary mt-2">' + esc(g.note) + '</div>' : '') +
      '</div>';
    }).join('');

    root.innerHTML = headerHtml + '<div class="grid-2">' + cardsHtml + '</div>';

    root.querySelector('#add-goal-btn').addEventListener('click', function () { openGoalModal(); });
    root.querySelectorAll('[data-edit-goal]').forEach(function (b) {
      b.addEventListener('click', function () { openGoalModal(b.getAttribute('data-edit-goal')); });
    });
    root.querySelectorAll('[data-del-goal]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-del-goal');
        var g = state.goals.find(function (x) { return x.id === id; });
        if (!g) return;
        confirmDialog('Удалить цель?', 'Удалить цель «' + g.name + '»? Виртуальный счёт останется без изменений.', 'Удалить', true, function () {
          state.goals = state.goals.filter(function (x) { return x.id !== id; });
          persist();
          renderCurrentView();
          toast('Цель удалена');
        });
      });
    });
  }

  function openGoalModal(goalId) {
    var existing = goalId ? state.goals.find(function (x) { return x.id === goalId; }) : null;
    if (state.accounts.length === 0) {
      toast('Сначала создайте хотя бы один виртуальный счёт', true);
      return;
    }
    var accOpts = state.accounts.map(function (a) {
      return '<option value="' + esc(a.id) + '" ' + ((existing ? existing.accountId : state.accounts[0].id) === a.id ? 'selected' : '') + '>' + esc(a.name) + ' (' + esc(a.type) + ', ' + a.annualRate + '%)</option>';
    }).join('');

    openModal({
      title: existing ? 'Редактировать цель' : 'Новая цель накоплений',
      bodyHtml:
        '<form id="goal-form" class="form-stack">' +
          '<div class="field">' +
            '<label class="field-label" for="gf-name">Название цели</label>' +
            '<input id="gf-name" class="input" type="text" placeholder="Например, Отпуск летом, Ремонт кухни" value="' + esc(existing ? existing.name : '') + '">' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field">' +
              '<label class="field-label" for="gf-target">Сумма цели</label>' +
              '<div class="input-with-suffix"><input id="gf-target" class="input input-lg" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0" value="' + (existing ? existing.targetAmount : '') + '"><span class="input-suffix">₽</span></div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="gf-acc">Привязанный счёт</label>' +
              '<select id="gf-acc" class="select">' + accOpts + '</select>' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="gf-note">Заметка (необязательно)</label>' +
            '<input id="gf-note" class="input" type="text" value="' + esc(existing ? existing.note : '') + '">' +
          '</div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-text" data-modal-close>Отмена</button>' +
        '<button type="button" class="btn btn-primary" id="gf-save">Сохранить</button>',
      onMount: function (root) {
        function save() {
          var name = root.querySelector('#gf-name').value.trim();
          var target = parseFloat(root.querySelector('#gf-target').value);
          var accountId = root.querySelector('#gf-acc').value;
          var note = root.querySelector('#gf-note').value.trim();
          if (!name) { toast('Введите название цели', true); return; }
          if (isNaN(target) || target <= 0) { toast('Укажите сумму цели больше 0', true); return; }

          if (existing) {
            existing.name = name;
            existing.targetAmount = logic.round2(target);
            existing.accountId = accountId;
            existing.note = note;
          } else {
            state.goals.push({
              id: storage.uid('goal'),
              name: name,
              targetAmount: logic.round2(target),
              accountId: accountId,
              note: note
            });
          }
          persist();
          closeModal();
          renderCurrentView();
          toast(existing ? 'Цель обновлена' : 'Цель создана');
        }
        root.querySelector('#gf-save').addEventListener('click', save);
        root.querySelector('#goal-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
      }
    });
  }

  /* ==================== VIEW 7: REPORTS (Pure Canvas Charts) ==================== */
  function renderReports(root) {
    var periodText = ui.periodMode === 'year' ? ui.selectedYear + ' год' : logic.getMonthLabel(ui.selectedMonth);

    root.innerHTML =
      '<div class="grid-2">' +
        '<div class="card chart-card">' +
          '<div class="card-header" style="margin-bottom:4px">' +
            '<div><h3 class="card-title">Общие расходы по категориям</h3><div class="card-subtitle">' + esc(periodText) + '</div></div>' +
          '</div>' +
          '<div class="chart-canvas-wrap"><canvas id="chart-donut"></canvas></div>' +
          '<div class="chart-legend" id="legend-donut"></div>' +
        '</div>' +

        '<div class="card chart-card">' +
          '<div class="card-header" style="margin-bottom:4px">' +
            '<div><h3 class="card-title">Доходы и расходы по участникам</h3><div class="card-subtitle">' + esc(periodText) + '</div></div>' +
          '</div>' +
          '<div class="chart-canvas-wrap"><canvas id="chart-members"></canvas></div>' +
          '<div class="chart-legend">' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--income-color)"></span>Доход</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--expense-color)"></span>Расходы (личные + общие)</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--savings-color)"></span>На счета</span>' +
          '</div>' +
        '</div>' +

        '<div class="card chart-card">' +
          '<div class="card-header" style="margin-bottom:4px">' +
            '<div><h3 class="card-title">Годовая динамика (' + ui.selectedYear + ')</h3><div class="card-subtitle">Помесячно за 12 месяцев</div></div>' +
            '<div class="segmented-control compact">' +
              '<button type="button" class="seg-btn ' + (ui.reportDynamicsMode === 'bar' ? 'active' : '') + '" data-dyn="bar">Столбцы</button>' +
              '<button type="button" class="seg-btn ' + (ui.reportDynamicsMode === 'line' ? 'active' : '') + '" data-dyn="line">Линии</button>' +
            '</div>' +
          '</div>' +
          '<div class="chart-canvas-wrap tall"><canvas id="chart-dynamics"></canvas></div>' +
          '<div class="chart-legend">' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--income-color)"></span>Доход</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--expense-color)"></span>Расходы</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--savings-color)"></span>На счета</span>' +
          '</div>' +
        '</div>' +

        '<div class="card chart-card">' +
          '<div class="card-header" style="margin-bottom:4px">' +
            '<div><h3 class="card-title">Рост накоплений по счетам</h3><div class="card-subtitle">12 месяцев с учётом процентов</div></div>' +
            '<div class="segmented-control compact">' +
              '<button type="button" class="seg-btn ' + (ui.reportGrowthMode === 'year' ? 'active' : '') + '" data-grow="year">' + ui.selectedYear + '</button>' +
              '<button type="button" class="seg-btn ' + (ui.reportGrowthMode === 'forecast' ? 'active' : '') + '" data-grow="forecast">+12 мес.</button>' +
            '</div>' +
          '</div>' +
          '<div class="chart-canvas-wrap tall"><canvas id="chart-growth"></canvas></div>' +
          '<div class="chart-legend" id="legend-growth"></div>' +
        '</div>' +
      '</div>';

    root.querySelectorAll('[data-dyn]').forEach(function (b) {
      b.addEventListener('click', function () {
        ui.reportDynamicsMode = b.getAttribute('data-dyn');
        root.querySelectorAll('[data-dyn]').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderReportsCharts();
      });
    });

    root.querySelectorAll('[data-grow]').forEach(function (b) {
      b.addEventListener('click', function () {
        ui.reportGrowthMode = b.getAttribute('data-grow');
        root.querySelectorAll('[data-grow]').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderReportsCharts();
      });
    });

    renderReportsCharts();
  }

  function renderReportsCharts() {
    var summary = getCurrentMonthSummary();
    var cs = window.getComputedStyle(document.documentElement);
    var colIncome = (cs.getPropertyValue('--income-color') || '#0b7a4b').trim();
    var colExpense = (cs.getPropertyValue('--expense-color') || '#c2413b').trim();
    var colSavings = (cs.getPropertyValue('--savings-color') || '#0284c7').trim();

    // 1. Donut chart (shared expenses by category)
    var donutCanvas = document.getElementById('chart-donut');
    if (donutCanvas) {
      var catItems = Object.keys(summary.categoryTotals).map(function (catId) {
        if (catId === '__uncategorized__') {
          return { label: 'Без категории', value: summary.categoryTotals[catId], color: '#64748b' };
        }
        var c = getCategory(catId);
        return {
          label: c ? c.name : 'Удалённая категория',
          value: summary.categoryTotals[catId],
          color: c ? c.color : '#64748b'
        };
      }).sort(function (a, b) { return b.value - a.value; });

      charts.drawDonutChart(donutCanvas, catItems);

      var legDonut = document.getElementById('legend-donut');
      if (legDonut) {
        var total = catItems.reduce(function (s, i) { return s + i.value; }, 0);
        legDonut.innerHTML = catItems.map(function (it) {
          var pct = total > 0 ? ((it.value / total) * 100).toFixed(1).replace('.', ',') : '0';
          return '<span class="legend-item">' +
            '<span class="legend-swatch" style="background:' + esc(it.color) + '"></span>' +
            '<span>' + esc(it.label) + '</span>' +
            '<span class="legend-value">' + logic.formatCompactRUB(it.value) + ' (' + pct + '%)</span>' +
          '</span>';
        }).join('');
      }
    }

    // 2. Members comparison grouped bar chart
    var memCanvas = document.getElementById('chart-members');
    if (memCanvas) {
      var labels = state.members.map(function (m) { return m.name; });
      var incVals = state.members.map(function (m) { return summary.byMember[m.id].income; });
      var expVals = state.members.map(function (m) {
        return logic.round2(summary.byMember[m.id].personalExpenses + summary.byMember[m.id].sharedShare);
      });
      var savVals = state.members.map(function (m) { return summary.byMember[m.id].savings; });

      charts.drawGroupedBarChart(memCanvas, labels, [
        { label: 'Доход', values: incVals, color: colIncome },
        { label: 'Расходы', values: expVals, color: colExpense },
        { label: 'На счета', values: savVals, color: colSavings }
      ]);
    }

    // 3. Yearly 12-month dynamics
    var dynCanvas = document.getElementById('chart-dynamics');
    if (dynCanvas) {
      var yearSum = logic.calculateYearSummary(state, ui.selectedYear);
      var mLabels = yearSum.months.map(function (ym) { return logic.getMonthShortLabel(ym); });
      var yInc = yearSum.monthlySummaries.map(function (ms) { return ms.totals.income; });
      var yExp = yearSum.monthlySummaries.map(function (ms) { return ms.totals.totalExpenses; });
      var ySav = yearSum.monthlySummaries.map(function (ms) { return ms.totals.savings; });

      charts.drawYearlyDynamicsChart(dynCanvas, mLabels, yInc, yExp, ySav, { mode: ui.reportDynamicsMode });
    }

    // 4. Savings growth over 12 months
    var growCanvas = document.getElementById('chart-growth');
    var legGrowth = document.getElementById('legend-growth');
    if (growCanvas) {
      var gMonths = [];
      if (ui.reportGrowthMode === 'forecast') {
        for (var k = 0; k < 12; k++) gMonths.push(logic.addMonths(ui.selectedMonth, k));
      } else {
        gMonths = logic.getMonthsOfYear(ui.selectedYear);
      }
      var gLabels = gMonths.map(function (ym) { return logic.getMonthShortLabel(ym); });
      var series = state.accounts.map(function (acc, idx) {
        return {
          label: acc.name,
          color: storage.CATEGORY_COLORS[idx % storage.CATEGORY_COLORS.length],
          values: logic.getAccountSeries(state, acc, gMonths)
        };
      });

      if (series.length > 1) {
        var totalVals = gMonths.map(function (_, mIdx) {
          return logic.round2(series.reduce(function (s, ser) { return s + (ser.values[mIdx] || 0); }, 0));
        });
        series.push({
          label: 'Всего',
          color: colIncome,
          dashed: true,
          values: totalVals
        });
      }

      charts.drawMultiLineChart(growCanvas, gLabels, series);

      if (legGrowth) {
        legGrowth.innerHTML = series.map(function (s) {
          var last = s.values[s.values.length - 1] || 0;
          return '<span class="legend-item">' +
            '<span class="legend-swatch" style="background:' + esc(s.color) + (s.dashed ? ';border-radius:99px;height:4px' : '') + '"></span>' +
            '<span>' + esc(s.label) + '</span>' +
            '<span class="legend-value">' + logic.formatCompactRUB(last) + '</span>' +
          '</span>';
        }).join('');
      }
    }
  }

  /* ==================== VIEW 8: SETTINGS ==================== */
  function renderSettings(root) {
    var defMode = state.settings.defaultSplitMode;
    var defMan = state.settings.defaultManualSplit || { mode: 'percent', values: {} };
    var sizeKB = storage.getStorageSizeKB().toFixed(1);

    var manualDefHtml = '';
    if (defMode === 'manual') {
      var suffix = defMan.mode === 'amount' ? '₽' : '%';
      manualDefHtml =
        '<div class="sub-box mt-3">' +
          '<div class="row-between mb-2" style="flex-wrap:wrap;gap:8px">' +
            '<div class="font-semibold text-sm">Шаблон ручного деления по умолчанию</div>' +
            '<div class="segmented-control compact">' +
              '<button type="button" class="seg-btn ' + (defMan.mode === 'percent' ? 'active' : '') + '" data-def-mm="percent">%</button>' +
              '<button type="button" class="seg-btn ' + (defMan.mode === 'amount' ? 'active' : '') + '" data-def-mm="amount">₽</button>' +
            '</div>' +
          '</div>' +
          state.members.map(function (m) {
            return '<div class="split-member-row">' +
              '<div class="row" style="gap:8px"><span class="color-dot" style="background:' + esc(m.color) + '"></span><span>' + esc(m.name) + '</span></div>' +
              '<div class="input-with-suffix"><input type="number" step="0.01" min="0" inputmode="decimal" class="input" style="min-height:40px" data-def-mv="' + esc(m.id) + '" value="' + (defMan.values[m.id] != null ? defMan.values[m.id] : 0) + '"><span class="input-suffix">' + suffix + '</span></div>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    root.innerHTML =
      '<div class="stack-lg" style="max-width:780px">' +
        '<div class="card">' +
          '<h3 class="card-title mb-2">Оформление</h3>' +
          '<div class="switch-row">' +
            '<div><div class="switch-label">Тёмная тема</div><div class="switch-desc">Переключает между светлым и тёмным оформлением</div></div>' +
            '<label class="switch">' +
              '<input type="checkbox" id="settings-theme-switch" ' + (state.settings.theme === 'dark' ? 'checked' : '') + '>' +
              '<span class="switch-track"><span class="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title">Способ деления общих расходов по умолчанию</h3>' +
          '<p class="card-subtitle mb-3">Применяется ко всем тратам с включённым параметром «Использовать способ по умолчанию».</p>' +
          '<div class="segmented-control full" id="settings-split-seg">' +
            '<button type="button" class="seg-btn ' + (defMode === 'equal' ? 'active' : '') + '" data-def-split="equal">Поровну</button>' +
            '<button type="button" class="seg-btn ' + (defMode === 'proportional' ? 'active' : '') + '" data-def-split="proportional">По доходу</button>' +
            '<button type="button" class="seg-btn ' + (defMode === 'manual' ? 'active' : '') + '" data-def-split="manual">Вручную</button>' +
          '</div>' +
          manualDefHtml +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title">Резервная копия и перенос данных</h3>' +
          '<p class="card-subtitle mb-4">Экспортируйте все данные в JSON-файл на диск или восстановите их на другом устройстве.</p>' +
          '<div class="row-wrap" style="gap:10px">' +
            '<button type="button" class="btn btn-primary" id="btn-export-json">' + ICONS.download + '<span>Экспорт в JSON</span></button>' +
            '<label class="btn btn-tonal" style="cursor:pointer">' + ICONS.upload + '<span>Импорт из JSON</span><input type="file" id="input-import-json" accept=".json,application/json" style="display:none"></label>' +
          '</div>' +
          '<div class="sub-box mt-4 text-sm text-secondary">' +
            'Участников: <strong>' + state.members.length + '</strong> · ' +
            'Доходов: <strong>' + state.incomes.length + '</strong> · ' +
            'Общих трат: <strong>' + state.sharedExpenses.length + '</strong> · ' +
            'Категорий: <strong>' + state.categories.length + '</strong> · ' +
            'Счетов: <strong>' + state.accounts.length + '</strong> · ' +
            'Целей: <strong>' + state.goals.length + '</strong> · ' +
            'Объём в localStorage: <strong>' + sizeKB + ' КБ</strong>' +
          '</div>' +
        '</div>' +

        '<div class="card" style="border-color:var(--danger-container)">' +
          '<h3 class="card-title text-danger">Опасная зона</h3>' +
          '<p class="card-subtitle mb-4">Полностью очистит localStorage браузера и запустит мастер первоначальной настройки.</p>' +
          '<button type="button" class="btn btn-danger-tonal" id="btn-reset-all">' + ICONS.trash + '<span>Сбросить все данные</span></button>' +
        '</div>' +
      '</div>';

    root.querySelector('#settings-theme-switch').addEventListener('change', function (e) {
      state.settings.theme = e.target.checked ? 'dark' : 'light';
      applyTheme(state.settings.theme);
      persist();
    });

    root.querySelectorAll('[data-def-split]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.settings.defaultSplitMode = b.getAttribute('data-def-split');
        if (state.settings.defaultSplitMode === 'manual') {
          var vals = state.settings.defaultManualSplit.values || {};
          var hasAny = state.members.some(function (m) { return Number(vals[m.id]) > 0; });
          if (!hasAny && state.members.length > 0) {
            var eq = logic.round2(100 / state.members.length);
            state.members.forEach(function (m, i) {
              vals[m.id] = i === state.members.length - 1 ? logic.round2(100 - eq * (state.members.length - 1)) : eq;
            });
            state.settings.defaultManualSplit = { mode: 'percent', values: vals };
          }
        }
        persist();
        renderCurrentView();
        toast('Способ по умолчанию обновлён');
      });
    });

    root.querySelectorAll('[data-def-mm]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.settings.defaultManualSplit.mode = b.getAttribute('data-def-mm');
        persist();
        renderCurrentView();
      });
    });

    root.querySelectorAll('[data-def-mv]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var mId = inp.getAttribute('data-def-mv');
        state.settings.defaultManualSplit.values[mId] = Math.max(0, parseFloat(inp.value) || 0);
        persist();
      });
    });

    root.querySelector('#btn-export-json').addEventListener('click', function () {
      storage.exportToJSONFile(state);
      toast('Резервная копия выгружена в JSON');
    });

    root.querySelector('#input-import-json').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = storage.parseImportedJSON(String(reader.result || ''));
        if (!res.ok) {
          toast(res.error || 'Ошибка импорта файла', true);
          return;
        }
        confirmDialog(
          'Импортировать данные?',
          'Текущие данные будут полностью заменены данными из файла «' + file.name + '» (участников: ' + res.state.members.length + ', счетов: ' + res.state.accounts.length + ').',
          'Импортировать',
          false,
          function () {
            state = res.state;
            applyTheme(state.settings.theme);
            persist();
            hideWizard();
            setView('dashboard');
            toast('Данные успешно импортированы');
          }
        );
      };
      reader.onerror = function () { toast('Не удалось прочитать файл', true); };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    });

    root.querySelector('#btn-reset-all').addEventListener('click', function () {
      confirmDialog(
        'Сбросить все данные?',
        'Все участники, доходы, расходы, виртуальные счета, цели и настройки будут безвозвратно удалены из localStorage. Рекомендуется заранее сделать экспорт в JSON.',
        'Сбросить всё',
        true,
        function () {
          state = storage.resetState();
          applyTheme('light');
          ui.wizardStep = 0;
          ui.wizardMembers = [{ name: '', role: 'adult' }, { name: '', role: 'adult' }];
          ui.wizardDefaultSplit = 'equal';
          renderCurrentView();
          toast('Все данные очищены');
        }
      );
    });
  }

  /* ==================== INIT ==================== */
  function init() {
    var brandEl = document.getElementById('brand-icon');
    var mobBrandEl = document.getElementById('mobile-brand-icon');
    if (brandEl) brandEl.innerHTML = ICONS.wallet;
    if (mobBrandEl) mobBrandEl.innerHTML = ICONS.wallet;

    var prevBtn = document.getElementById('period-prev-btn');
    var nextBtn = document.getElementById('period-next-btn');
    if (prevBtn) {
      prevBtn.innerHTML = ICONS.chevLeft;
      prevBtn.addEventListener('click', function () {
        if (ui.periodMode === 'year') ui.selectedYear -= 1;
        else {
          ui.selectedMonth = logic.addMonths(ui.selectedMonth, -1);
          ui.selectedYear = parseInt(ui.selectedMonth.slice(0, 4), 10);
        }
        renderPeriodBar();
        renderCurrentView();
      });
    }
    if (nextBtn) {
      nextBtn.innerHTML = ICONS.chevRight;
      nextBtn.addEventListener('click', function () {
        if (ui.periodMode === 'year') ui.selectedYear += 1;
        else {
          ui.selectedMonth = logic.addMonths(ui.selectedMonth, 1);
          ui.selectedYear = parseInt(ui.selectedMonth.slice(0, 4), 10);
        }
        renderPeriodBar();
        renderCurrentView();
      });
    }

    document.querySelectorAll('[data-period-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.periodMode = btn.getAttribute('data-period-mode');
        renderPeriodBar();
        renderCurrentView();
      });
    });

    var sThemeBtn = document.getElementById('sidebar-theme-btn');
    var tThemeBtn = document.getElementById('topbar-theme-btn');
    if (sThemeBtn) sThemeBtn.addEventListener('click', toggleTheme);
    if (tThemeBtn) tThemeBtn.addEventListener('click', toggleTheme);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var modal = document.getElementById('modal-root');
        if (modal && !modal.classList.contains('hidden')) closeModal();
      }
    });

    document.addEventListener('pointerdown', function (e) {
      if (!e.target || e.target.tagName !== 'CANVAS') {
        charts.hideTooltip();
      }
    });

    window.addEventListener('resize', function () {
      if (ui.view !== 'reports') return;
      clearTimeout(ui.resizeTimer);
      ui.resizeTimer = setTimeout(function () {
        renderReportsCharts();
      }, 120);
    });

    applyTheme(state.settings.theme);
    renderNavigation();
    renderPeriodBar();
    renderCurrentView();
    updateFAB();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
