(function (window) {
  'use strict';

  var STORAGE_KEY = 'famfin_v1_data';
  var SCHEMA_VERSION = 1;

  var MEMBER_COLORS = [
    '#0b7a4b',
    '#2563eb',
    '#d97706',
    '#9333ea',
    '#dc2626',
    '#0891b2',
    '#65a30d',
    '#db2777'
  ];

  var CATEGORY_COLORS = [
    '#0b7a4b',
    '#0284c7',
    '#d97706',
    '#c2413b',
    '#7c3aed',
    '#0d9488',
    '#ca8a04',
    '#e11d48',
    '#4f46e5',
    '#65a30d'
  ];

  function uid(prefix) {
    var rand = Math.random().toString(36).slice(2, 9);
    var ts = Date.now().toString(36);
    return (prefix ? prefix + '_' : '') + ts + '_' + rand;
  }

  function currentMonthStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    return y + '-' + m;
  }

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function createEmptyState() {
    return {
      version: SCHEMA_VERSION,
      initialized: false,
      settings: {
        theme: 'light',
        defaultSplitMode: 'equal', // 'equal' | 'proportional' | 'manual'
        defaultManualSplit: {
          mode: 'percent', // 'percent' | 'amount'
          values: {}
        }
      },
      members: [],
      categories: [], // Intentionally empty — user creates all categories manually
      incomes: [],
      personalExpenses: {}, // { 'YYYY-MM': { memberId: number } }
      sharedExpenses: [],
      fixedExpenses: [],
      accounts: [],
      accountDeposits: [],
      goals: []
    };
  }

  function normalizeState(raw) {
    var base = createEmptyState();
    if (!raw || typeof raw !== 'object') {
      return base;
    }

    var state = {
      version: SCHEMA_VERSION,
      initialized: Boolean(raw.initialized),
      settings: {
        theme: raw.settings && raw.settings.theme === 'dark' ? 'dark' : 'light',
        defaultSplitMode:
          raw.settings && ['equal', 'proportional', 'manual'].indexOf(raw.settings.defaultSplitMode) !== -1
            ? raw.settings.defaultSplitMode
            : 'equal',
        defaultManualSplit: {
          mode:
            raw.settings &&
            raw.settings.defaultManualSplit &&
            raw.settings.defaultManualSplit.mode === 'amount'
              ? 'amount'
              : 'percent',
          values:
            raw.settings &&
            raw.settings.defaultManualSplit &&
            raw.settings.defaultManualSplit.values &&
            typeof raw.settings.defaultManualSplit.values === 'object'
              ? raw.settings.defaultManualSplit.values
              : {}
        }
      },
      members: Array.isArray(raw.members) ? raw.members : [],
      categories: Array.isArray(raw.categories) ? raw.categories : [],
      incomes: Array.isArray(raw.incomes) ? raw.incomes : [],
      personalExpenses:
        raw.personalExpenses && typeof raw.personalExpenses === 'object' && !Array.isArray(raw.personalExpenses)
          ? raw.personalExpenses
          : {},
      sharedExpenses: Array.isArray(raw.sharedExpenses) ? raw.sharedExpenses : [],
      fixedExpenses: Array.isArray(raw.fixedExpenses) ? raw.fixedExpenses : [],
      accounts: Array.isArray(raw.accounts) ? raw.accounts : [],
      accountDeposits: Array.isArray(raw.accountDeposits) ? raw.accountDeposits : [],
      goals: Array.isArray(raw.goals) ? raw.goals : []
    };

    // Ensure every member has role and color
    state.members = state.members
      .filter(function (m) { return m && typeof m === 'object' && m.id && m.name; })
      .map(function (m, idx) {
        return {
          id: String(m.id),
          name: String(m.name).trim(),
          role: m.role === 'child' ? 'child' : 'adult',
          color: m.color || MEMBER_COLORS[idx % MEMBER_COLORS.length]
        };
      });

    // Ensure every category has valid fields
    state.categories = state.categories
      .filter(function (c) { return c && typeof c === 'object' && c.id && c.name; })
      .map(function (c, idx) {
        return {
          id: String(c.id),
          name: String(c.name).trim(),
          color: c.color || CATEGORY_COLORS[idx % CATEGORY_COLORS.length]
        };
      });

    // Ensure accounts have required structures
    state.accounts = state.accounts
      .filter(function (a) { return a && typeof a === 'object' && a.id && a.name; })
      .map(function (a) {
        return {
          id: String(a.id),
          name: String(a.name).trim(),
          type: String(a.type || 'Обычный').trim(),
          annualRate: Math.max(0, Number(a.annualRate) || 0),
          interestType: a.interestType === 'compound' ? 'compound' : 'simple',
          reinvestInterest: a.reinvestInterest == null ? a.interestType !== 'simple' : Boolean(a.reinvestInterest),
          forecastMonths: Math.max(1, Math.min(600, parseInt(a.forecastMonths, 10) || 12)),
          initialBalance: Math.max(0, Number(a.initialBalance) || 0),
          startMonth: typeof a.startMonth === 'string' && /^\d{4}-\d{2}$/.test(a.startMonth)
            ? a.startMonth
            : currentMonthStr(),
          autoRules: Array.isArray(a.autoRules)
            ? a.autoRules.map(function (r) {
                return {
                  id: r.id ? String(r.id) : uid('rule'),
                  memberId: String(r.memberId || ''),
                  percent: Math.max(0, Math.min(100, Number(r.percent) || 0)),
                  paydayDay: Math.max(1, Math.min(31, parseInt(r.paydayDay, 10) || 10))
                };
              }).filter(function (r) { return r.memberId && r.percent > 0; })
            : []
        };
      });

    // Normalize incomes (no endDate field on recurring/salary incomes)
    state.incomes = state.incomes
      .filter(function (inc) { return inc && typeof inc === 'object' && inc.id && inc.memberId; })
      .map(function (inc) {
        var type = ['salary', 'recurring', 'one_time'].indexOf(inc.type) !== -1 ? inc.type : 'one_time';
        var fallbackMonth = currentMonthStr();
        var startMonth = typeof inc.startMonth === 'string' && /^\d{4}-\d{2}$/.test(inc.startMonth)
          ? inc.startMonth
          : (typeof inc.month === 'string' && /^\d{4}-\d{2}$/.test(inc.month) ? inc.month : fallbackMonth);
        var month = typeof inc.month === 'string' && /^\d{4}-\d{2}$/.test(inc.month) ? inc.month : startMonth;
        return {
          id: String(inc.id),
          memberId: String(inc.memberId),
          type: type,
          title: String(inc.title || '').trim() || (type === 'salary' ? 'Зарплата' : type === 'recurring' ? 'Постоянный доход' : 'Разовый доход'),
          amount: Math.max(0, Number(inc.amount) || 0),
          startMonth: startMonth,
          month: month,
          date: typeof inc.date === 'string' ? inc.date : '',
          paydayDay: type === 'salary' ? Math.max(1, Math.min(31, parseInt(inc.paydayDay, 10) || 10)) : null,
          linkedDepositId: inc.linkedDepositId ? String(inc.linkedDepositId) : null
        };
      });

    state.sharedExpenses = state.sharedExpenses
      .filter(function (e) { return e && typeof e === 'object' && e.id; })
      .map(function (e) {
        var date = typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : todayStr();
        var month = typeof e.month === 'string' && /^\d{4}-\d{2}$/.test(e.month) ? e.month : date.slice(0, 7);
        var useDefault = Boolean(e.useDefaultSplit);
        var splitMode = ['equal', 'proportional', 'manual'].indexOf(e.splitMode) !== -1 ? e.splitMode : 'equal';
        return {
          id: String(e.id),
          title: String(e.title || 'Расход').trim(),
          amount: Math.max(0, Number(e.amount) || 0),
          categoryId: e.categoryId ? String(e.categoryId) : '',
          date: date,
          month: month,
          useDefaultSplit: useDefault,
          splitMode: splitMode,
          manualSplit: {
            mode: e.manualSplit && e.manualSplit.mode === 'amount' ? 'amount' : 'percent',
            values: e.manualSplit && e.manualSplit.values && typeof e.manualSplit.values === 'object'
              ? e.manualSplit.values
              : {}
          },
          fixedExpenseId: e.fixedExpenseId ? String(e.fixedExpenseId) : null
        };
      });

    state.accountDeposits = state.accountDeposits
      .filter(function (d) { return d && typeof d === 'object' && d.id && d.accountId; })
      .map(function (d) {
        var date = typeof d.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : todayStr();
        var month = typeof d.month === 'string' && /^\d{4}-\d{2}$/.test(d.month) ? d.month : date.slice(0, 7);
        return {
          id: String(d.id),
          accountId: String(d.accountId),
          amount: Math.max(0, Number(d.amount) || 0),
          date: date,
          month: month,
          note: String(d.note || '').trim(),
          memberId: d.memberId ? String(d.memberId) : null,
          allocations: Array.isArray(d.allocations) ? d.allocations.map(function (item) {
            return { memberId: String(item.memberId || ''), amount: Math.max(0, Number(item.amount) || 0) };
          }).filter(function (item) { return item.memberId && item.amount > 0; }) : [],
          linkedIncomeId: d.linkedIncomeId ? String(d.linkedIncomeId) : null,
          kind: d.kind === 'withdraw' ? 'withdraw' : 'deposit'
        };
      });

    state.fixedExpenses = state.fixedExpenses
      .filter(function (e) { return e && typeof e === 'object' && e.id && e.title; })
      .map(function (e) {
        return {
          id: String(e.id), title: String(e.title).trim(), amount: Math.max(0, Number(e.amount) || 0),
          categoryId: e.categoryId ? String(e.categoryId) : '',
          splitMode: ['equal', 'proportional', 'manual'].indexOf(e.splitMode) !== -1 ? e.splitMode : 'equal',
          manualSplit: { mode: e.manualSplit && e.manualSplit.mode === 'amount' ? 'amount' : 'percent', values: e.manualSplit && e.manualSplit.values || {} },
          monthly: Boolean(e.monthly),
          startMonth: typeof e.startMonth === 'string' && /^\d{4}-\d{2}$/.test(e.startMonth) ? e.startMonth : currentMonthStr()
        };
      });

    state.goals = state.goals
      .filter(function (g) { return g && typeof g === 'object' && g.id && g.name; })
      .map(function (g) {
        return {
          id: String(g.id),
          name: String(g.name).trim(),
          targetAmount: Math.max(0, Number(g.targetAmount) || 0),
          accountId: g.accountId ? String(g.accountId) : '',
          note: String(g.note || '').trim()
        };
      });

    if (state.members.length === 0) {
      state.initialized = false;
    }

    return state;
  }

  function loadState() {
    try {
      var rawText = window.localStorage.getItem(STORAGE_KEY);
      if (!rawText) {
        return createEmptyState();
      }
      var parsed = JSON.parse(rawText);
      return normalizeState(parsed);
    } catch (err) {
      console.warn('Не удалось прочитать localStorage:', err);
      return createEmptyState();
    }
  }

  function saveState(state) {
    try {
      var json = JSON.stringify(state);
      window.localStorage.setItem(STORAGE_KEY, json);
      return { ok: true, bytes: json.length };
    } catch (err) {
      console.error('Ошибка сохранения в localStorage:', err);
      return { ok: false, error: err && err.message ? err.message : 'Ошибка записи' };
    }
  }

  function resetState() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('Не удалось очистить localStorage:', err);
    }
    return createEmptyState();
  }

  function getStorageSizeKB() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY) || '';
      return (raw.length * 2) / 1024;
    } catch (err) {
      return 0;
    }
  }

  function exportToJSONFile(state) {
    var payload = {
      app: 'FamilyFinanceOffline',
      exportedAt: new Date().toISOString(),
      version: SCHEMA_VERSION,
      data: state
    };
    var text = JSON.stringify(payload, null, 2);
    var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'family-finance-backup-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 150);
  }

  function parseImportedJSON(text) {
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      return { ok: false, error: 'Файл не является корректным JSON.' };
    }
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Неверная структура файла.' };
    }
    // Accept either wrapped export payload or raw state object
    var candidate = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!Array.isArray(candidate.members)) {
      return { ok: false, error: 'В файле отсутствует список членов семьи (members).' };
    }
    var normalized = normalizeState(candidate);
    if (normalized.members.length > 0) {
      normalized.initialized = true;
    }
    return { ok: true, state: normalized };
  }

  window.FamFin = window.FamFin || {};
  window.FamFin.storage = {
    STORAGE_KEY: STORAGE_KEY,
    MEMBER_COLORS: MEMBER_COLORS,
    CATEGORY_COLORS: CATEGORY_COLORS,
    uid: uid,
    currentMonthStr: currentMonthStr,
    todayStr: todayStr,
    createEmptyState: createEmptyState,
    normalizeState: normalizeState,
    loadState: loadState,
    saveState: saveState,
    resetState: resetState,
    getStorageSizeKB: getStorageSizeKB,
    exportToJSONFile: exportToJSONFile,
    parseImportedJSON: parseImportedJSON
  };
})(window);
