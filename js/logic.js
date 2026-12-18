(function (window) {
  'use strict';

  var MONTH_NAMES_NOM = [
    'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
    'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
  ];

  var MONTH_NAMES_SHORT = [
    'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
    'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'
  ];

  function parseMonth(ym) {
    var parts = String(ym).split('-');
    return {
      year: parseInt(parts[0], 10) || new Date().getFullYear(),
      month: parseInt(parts[1], 10) || 1
    };
  }

  function formatMonthYM(year, month1Based) {
    return String(year) + '-' + String(month1Based).padStart(2, '0');
  }

  function addMonths(ym, delta) {
    var p = parseMonth(ym);
    var total = p.year * 12 + (p.month - 1) + delta;
    var y = Math.floor(total / 12);
    var m = ((total % 12) + 12) % 12 + 1;
    return formatMonthYM(y, m);
  }

  function monthDiff(fromYM, toYM) {
    var a = parseMonth(fromYM);
    var b = parseMonth(toYM);
    return (b.year - a.year) * 12 + (b.month - a.month);
  }

  function getMonthLabel(ym) {
    var p = parseMonth(ym);
    return MONTH_NAMES_NOM[p.month - 1] + ' ' + p.year;
  }

  function getMonthShortLabel(ym) {
    var p = parseMonth(ym);
    return MONTH_NAMES_SHORT[p.month - 1];
  }

  function getMonthsOfYear(year) {
    var list = [];
    for (var m = 1; m <= 12; m++) {
      list.push(formatMonthYM(year, m));
    }
    return list;
  }

  function formatRUB(value, decimals) {
    var num = Number(value) || 0;
    var dec = typeof decimals === 'number' ? decimals : (Math.abs(num - Math.round(num)) > 0.005 ? 2 : 0);
    var neg = num < 0;
    var abs = Math.abs(num);
    var fixed = abs.toFixed(dec);
    var parts = fixed.split('.');
    var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    var result = dec > 0 ? intPart + ',' + parts[1] : intPart;
    return (neg ? '−' : '') + result + '\u00A0₽';
  }

  function formatCompactRUB(value) {
    var num = Number(value) || 0;
    var neg = num < 0 ? '−' : '';
    var abs = Math.abs(num);
    if (abs >= 1000000) {
      return neg + (abs / 1000000).toFixed(abs >= 10000000 ? 1 : 2).replace('.', ',') + ' млн';
    }
    if (abs >= 1000) {
      return neg + (abs / 1000).toFixed(abs >= 100000 ? 0 : 1).replace(/\.0$/, '').replace('.', ',') + ' тыс.';
    }
    return neg + Math.round(abs) + ' ₽';
  }

  function formatDateRU(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
    var p = isoDate.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function getInitials(name) {
    var words = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  /* ==================== ROUNDING ALLOCATION (exact kopeck sum) ==================== */
  function allocateByWeights(totalAmount, items) {
    // items: [{ id, weight }]
    var result = {};
    if (!items || items.length === 0) return result;
    var totalKop = Math.round((Number(totalAmount) || 0) * 100);
    if (totalKop === 0) {
      items.forEach(function (it) { result[it.id] = 0; });
      return result;
    }

    var sumW = 0;
    items.forEach(function (it) { sumW += Math.max(0, Number(it.weight) || 0); });
    if (sumW <= 0) {
      // Equal fallback
      items = items.map(function (it) { return { id: it.id, weight: 1 }; });
      sumW = items.length;
    }

    var floored = [];
    var assigned = 0;
    items.forEach(function (it) {
      var w = Math.max(0, Number(it.weight) || 0);
      var exact = (totalKop * w) / sumW;
      var base = Math.floor(exact);
      assigned += base;
      floored.push({ id: it.id, base: base, frac: exact - base });
    });

    var rem = totalKop - assigned;
    floored.sort(function (a, b) { return b.frac - a.frac; });
    for (var i = 0; i < rem; i++) {
      floored[i % floored.length].base += 1;
    }
    floored.forEach(function (f) {
      result[f.id] = f.base / 100;
    });
    return result;
  }

  /* ==================== INCOMES ==================== */
  function isIncomeActiveInMonth(income, ym) {
    if (income.type === 'one_time') {
      var m = income.month || (income.date ? income.date.slice(0, 7) : income.startMonth);
      return m === ym;
    }
    // salary & recurring have NO end date — active from startMonth onwards forever
    return income.startMonth <= ym;
  }

  function getActiveIncomesForMonth(state, ym) {
    return state.incomes.filter(function (inc) {
      return isIncomeActiveInMonth(inc, ym);
    });
  }

  function getMemberIncomeBreakdown(state, memberId, ym) {
    var salary = 0;
    var recurring = 0;
    var oneTime = 0;
    var items = [];
    state.incomes.forEach(function (inc) {
      if (inc.memberId !== memberId) return;
      if (!isIncomeActiveInMonth(inc, ym)) return;
      var amt = Number(inc.amount) || 0;
      if (inc.type === 'salary') salary += amt;
      else if (inc.type === 'recurring') recurring += amt;
      else oneTime += amt;
      items.push(inc);
    });
    return {
      salary: round2(salary),
      recurring: round2(recurring),
      oneTime: round2(oneTime),
      total: round2(salary + recurring + oneTime),
      items: items
    };
  }

  function getMemberSalarySum(state, memberId, ym) {
    var total = 0;
    state.incomes.forEach(function (inc) {
      if (inc.memberId === memberId && inc.type === 'salary' && isIncomeActiveInMonth(inc, ym)) {
        total += Number(inc.amount) || 0;
      }
    });
    return round2(total);
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  /* ==================== SHARED EXPENSE SPLITTING ==================== */
  function resolveExpenseSplitConfig(state, expense) {
    if (expense.useDefaultSplit) {
      return {
        mode: state.settings.defaultSplitMode || 'equal',
        manualSplit: state.settings.defaultManualSplit || { mode: 'percent', values: {} }
      };
    }
    return {
      mode: expense.splitMode || 'equal',
      manualSplit: expense.manualSplit || { mode: 'percent', values: {} }
    };
  }

  function calculateSharedExpenseShares(state, expense, memberIncomesMap, membersOverride) {
    var members = membersOverride || state.members;
    var amount = Math.max(0, Number(expense.amount) || 0);
    var shares = {};
    var note = '';

    if (members.length === 0) {
      return { shares: shares, modeUsed: 'equal', fallbackNote: '' };
    }

    var cfg = resolveExpenseSplitConfig(state, expense);
    var mode = cfg.mode;

    if (mode === 'equal') {
      var eqItems = members.map(function (m) { return { id: m.id, weight: 1 }; });
      shares = allocateByWeights(amount, eqItems);
      return { shares: shares, modeUsed: 'equal', fallbackNote: '' };
    }

    if (mode === 'proportional') {
      var totalInc = 0;
      var incItems = members.map(function (m) {
        var inc = Math.max(0, Number(memberIncomesMap && memberIncomesMap[m.id]) || 0);
        totalInc += inc;
        return { id: m.id, weight: inc };
      });
      if (totalInc <= 0) {
        shares = allocateByWeights(amount, members.map(function (m) { return { id: m.id, weight: 1 }; }));
        return {
          shares: shares,
          modeUsed: 'equal',
          fallbackNote: 'Доход семьи за период равен 0 — поделено поровну'
        };
      }
      shares = allocateByWeights(amount, incItems);
      return { shares: shares, modeUsed: 'proportional', fallbackNote: '' };
    }

    // manual split ('percent' or 'amount')
    var ms = cfg.manualSplit || { mode: 'percent', values: {} };
    var vals = ms.values || {};
    if (ms.mode === 'amount') {
      var rawSum = 0;
      members.forEach(function (m) {
        var v = Math.max(0, Number(vals[m.id]) || 0);
        shares[m.id] = round2(v);
        rawSum += v;
      });
      if (rawSum === 0 && amount > 0) {
        shares = allocateByWeights(amount, members.map(function (m) { return { id: m.id, weight: 1 }; }));
        note = 'Суммы не заданы — поделено поровну';
      } else if (Math.abs(rawSum - amount) > 0.01) {
        // Scale proportionally if global default amount doesn't equal this expense amount,
        // or show explicit notice if expense-specific manual amount mismatches.
        if (expense.useDefaultSplit) {
          shares = allocateByWeights(amount, members.map(function (m) {
            return { id: m.id, weight: Math.max(0, Number(vals[m.id]) || 0) };
          }));
          note = 'Пропорционально шаблону';
        } else {
          note = 'Сумма долей (' + formatRUB(rawSum) + ') отличается от траты (' + formatRUB(amount) + ')';
        }
      }
      return { shares: shares, modeUsed: 'manual', fallbackNote: note };
    } else {
      // percent
      var pctSum = 0;
      var wItems = members.map(function (m) {
        var p = Math.max(0, Number(vals[m.id]) || 0);
        pctSum += p;
        return { id: m.id, weight: p };
      });
      if (pctSum <= 0) {
        shares = allocateByWeights(amount, members.map(function (m) { return { id: m.id, weight: 1 }; }));
        note = 'Проценты не заданы — поделено поровну';
      } else {
        shares = allocateByWeights(amount, wItems);
        if (Math.abs(pctSum - 100) > 0.01) {
          note = 'Сумма процентов (' + round2(pctSum) + '%) нормирована к 100%';
        }
      }
      return { shares: shares, modeUsed: 'manual', fallbackNote: note };
    }
  }

  /* ==================== VIRTUAL ACCOUNTS & INTEREST ==================== */
  function getAccountAutoContributionForMonth(state, account, ym) {
    var byMember = {};
    var details = [];
    var total = 0;

    if (ym < account.startMonth) {
      return { total: 0, byMember: byMember, details: details };
    }

    (account.autoRules || []).forEach(function (rule) {
      var salarySum = getMemberSalarySum(state, rule.memberId, ym);
      var amount = round2((salarySum * (Number(rule.percent) || 0)) / 100);
      total += amount;
      byMember[rule.memberId] = round2((byMember[rule.memberId] || 0) + amount);
      details.push({
        ruleId: rule.id,
        memberId: rule.memberId,
        percent: rule.percent,
        paydayDay: rule.paydayDay,
        salarySum: salarySum,
        amount: amount
      });
    });

    return { total: round2(total), byMember: byMember, details: details };
  }

  function getAccountManualDepositsForMonth(state, accountId, ym) {
    var net = 0;
    var depositsTotal = 0;
    var withdrawsTotal = 0;
    var byMember = {};
    var unassignedNet = 0;
    var items = [];

    state.accountDeposits.forEach(function (d) {
      if (d.accountId !== accountId || d.month !== ym) return;
      var amt = Math.max(0, Number(d.amount) || 0);
      var signed = d.kind === 'withdraw' ? -amt : amt;
      net += signed;
      if (d.kind === 'withdraw') withdrawsTotal += amt;
      else depositsTotal += amt;

      if (d.allocations && d.allocations.length > 0) {
        d.allocations.forEach(function (allocation) {
          byMember[allocation.memberId] = round2((byMember[allocation.memberId] || 0) + signed * allocation.amount / amt);
        });
      } else if (d.memberId) {
        byMember[d.memberId] = round2((byMember[d.memberId] || 0) + signed);
      } else {
        unassignedNet += signed;
      }
      items.push(d);
    });

    return {
      net: round2(net),
      depositsTotal: round2(depositsTotal),
      withdrawsTotal: round2(withdrawsTotal),
      byMember: byMember,
      unassignedNet: round2(unassignedNet),
      items: items
    };
  }

  function simulateAccountToMonth(state, account, targetYM) {
    if (!account || targetYM < account.startMonth) {
      return {
        principal: 0,
        accruedInterest: 0,
        balance: 0,
        monthAuto: 0,
        monthManual: 0,
        monthInterest: 0,
        active: false
      };
    }

    var steps = monthDiff(account.startMonth, targetYM);
    if (steps > 1200) steps = 1200; // safety guard (100 years)

    var principal = Math.max(0, Number(account.initialBalance) || 0);
    var accruedInterest = 0;
    var balance = principal;
    var monthlyRate = (Math.max(0, Number(account.annualRate) || 0) / 100) / 12;

    var lastAuto = 0;
    var lastManual = 0;
    var lastInterest = 0;

    for (var i = 0; i <= steps; i++) {
      var m = addMonths(account.startMonth, i);
      var autoObj = getAccountAutoContributionForMonth(state, account, m);
      var manObj = getAccountManualDepositsForMonth(state, account.id, m);

      lastAuto = autoObj.total;
      lastManual = manObj.net;

      var delta = lastAuto + lastManual;
      if (delta >= 0) {
        principal += delta;
        balance += delta;
      } else {
        // Withdrawal: reduce principal first down to 0, then accruedInterest
        var w = Math.abs(delta);
        if (w <= principal) {
          principal -= w;
        } else {
          var rem = w - principal;
          principal = 0;
          accruedInterest = Math.max(0, accruedInterest - rem);
        }
        balance = Math.max(0, principal + accruedInterest);
      }

      if (account.reinvestInterest === false || (account.reinvestInterest == null && account.interestType === 'simple')) {
        // Simple interest: ONLY on original net principal contributions, no compounding
        lastInterest = Math.max(0, principal) * monthlyRate;
      } else {
        // Compound interest: capitalization / reinvestment on full balance
        lastInterest = Math.max(0, balance) * monthlyRate;
      }
      accruedInterest += lastInterest;
      balance = principal + accruedInterest;
    }

    return {
      principal: round2(principal),
      accruedInterest: round2(accruedInterest),
      balance: round2(balance),
      monthAuto: round2(lastAuto),
      monthManual: round2(lastManual),
      monthInterest: round2(lastInterest),
      active: true
    };
  }

  function getAccountSeries(state, account, monthsList) {
    return monthsList.map(function (ym) {
      return simulateAccountToMonth(state, account, ym).balance;
    });
  }

  function getTotalAutoPercentForMember(state, memberId, excludeAccountId) {
    var total = 0;
    state.accounts.forEach(function (acc) {
      if (excludeAccountId && acc.id === excludeAccountId) return;
      (acc.autoRules || []).forEach(function (r) {
        if (r.memberId === memberId) total += Number(r.percent) || 0;
      });
    });
    return round2(total);
  }

  /* ==================== SAVINGS GOALS FORECAST ==================== */
  function calculateGoalProgress(state, goal, currentYM) {
    var account = state.accounts.find(function (a) { return a.id === goal.accountId; });
    var target = Math.max(0, Number(goal.targetAmount) || 0);

    if (!account) {
      return {
        account: null,
        currentBalance: 0,
        targetAmount: target,
        remaining: target,
        percent: 0,
        progress: 0,
        status: 'no_account',
        autoMonthly: 0,
        manualAvg: 0,
        paceMonthly: 0,
        monthsLeft: null,
        forecastMonth: null
      };
    }

    var snap = simulateAccountToMonth(state, account, currentYM);
    var currentBalance = snap.balance;
    var remaining = Math.max(0, round2(target - currentBalance));
    var progress = target > 0 ? Math.min(1, currentBalance / target) : 1;
    var percent = target > 0 ? Math.min(999, Math.round((currentBalance / target) * 1000) / 10) : 100;

    // Auto monthly pace from active salaries in currentYM
    var autoMonthly = getAccountAutoContributionForMonth(state, account, currentYM).total;

    // Average manual deposits across last 3 months (only positive deposits net)
    var manSum = 0;
    for (var k = 0; k < 3; k++) {
      var checkM = addMonths(currentYM, -k);
      manSum += getAccountManualDepositsForMonth(state, account.id, checkM).net;
    }
    var manualAvg = round2(Math.max(0, manSum / 3));
    var paceMonthly = round2(autoMonthly + manualAvg);

    if (currentBalance >= target && target > 0) {
      return {
        account: account,
        currentBalance: currentBalance,
        targetAmount: target,
        remaining: 0,
        percent: percent,
        progress: 1,
        status: 'reached',
        autoMonthly: autoMonthly,
        manualAvg: manualAvg,
        paceMonthly: paceMonthly,
        monthsLeft: 0,
        forecastMonth: currentYM
      };
    }

    var monthlyRate = (Math.max(0, Number(account.annualRate) || 0) / 100) / 12;
    if (paceMonthly <= 0 && (currentBalance <= 0 || monthlyRate <= 0)) {
      return {
        account: account,
        currentBalance: currentBalance,
        targetAmount: target,
        remaining: remaining,
        percent: percent,
        progress: progress,
        status: 'unreachable',
        autoMonthly: autoMonthly,
        manualAvg: manualAvg,
        paceMonthly: paceMonthly,
        monthsLeft: null,
        forecastMonth: null
      };
    }

    var principal = snap.principal;
    var accruedInterest = snap.accruedInterest;
    var balance = snap.balance;
    var baseMonth = currentYM < account.startMonth ? account.startMonth : currentYM;

    for (var i = 1; i <= 600; i++) {
      principal += paceMonthly;
      var interest;
      if (account.reinvestInterest === false || (account.reinvestInterest == null && account.interestType === 'simple')) {
        interest = Math.max(0, principal) * monthlyRate;
      } else {
        interest = Math.max(0, balance + paceMonthly) * monthlyRate;
      }
      accruedInterest += interest;
      balance = principal + accruedInterest;

      if (balance >= target) {
        return {
          account: account,
          currentBalance: currentBalance,
          targetAmount: target,
          remaining: remaining,
          percent: percent,
          progress: progress,
          status: 'forecast',
          autoMonthly: autoMonthly,
          manualAvg: manualAvg,
          paceMonthly: paceMonthly,
          monthsLeft: i,
          forecastMonth: addMonths(baseMonth, i)
        };
      }
    }

    return {
      account: account,
      currentBalance: currentBalance,
      targetAmount: target,
      remaining: remaining,
      percent: percent,
      progress: progress,
      status: 'far',
      autoMonthly: autoMonthly,
      manualAvg: manualAvg,
      paceMonthly: paceMonthly,
      monthsLeft: null,
      forecastMonth: null
    };
  }

  /* ==================== MONTHLY & YEARLY SUMMARY ==================== */
  function calculateMonthSummary(state, ym) {
    var memberIncomes = {};
    var memberData = {};
    var incomeMapSimple = {};

    state.members.forEach(function (m) {
      var inc = getMemberIncomeBreakdown(state, m.id, ym);
      memberIncomes[m.id] = inc;
      incomeMapSimple[m.id] = inc.total;
      memberData[m.id] = {
        member: m,
        salaryIncome: inc.salary,
        recurringIncome: inc.recurring,
        oneTimeIncome: inc.oneTime,
        income: inc.total,
        personalExpenses: round2(Number((state.personalExpenses[ym] && state.personalExpenses[ym][m.id]) || 0)),
        sharedShare: 0,
        autoSavings: 0,
        manualSavings: 0,
        savings: 0,
        takeHome: 0
      };
    });

    // Shared expenses & category totals
    var categoryTotals = {};
    var sharedTotal = 0;
    var monthSharedExpenses = state.sharedExpenses.filter(function (e) { return e.month === ym; }).slice();
    (state.fixedExpenses || []).forEach(function (fixed) {
      if (!fixed.monthly || fixed.startMonth > ym) return;
      var wasAdded = monthSharedExpenses.some(function (e) { return e.fixedExpenseId === fixed.id; });
      if (!wasAdded) {
        monthSharedExpenses.push({
          id: 'monthly_' + fixed.id + '_' + ym,
          monthlyGenerated: true,
          fixedExpenseId: fixed.id,
          title: fixed.title,
          amount: fixed.amount,
          categoryId: fixed.categoryId,
          date: ym + '-01',
          month: ym,
          useDefaultSplit: true,
          splitMode: fixed.splitMode,
          manualSplit: fixed.manualSplit
        });
      }
    });

    monthSharedExpenses.forEach(function (exp) {
      var amt = Math.max(0, Number(exp.amount) || 0);
      sharedTotal += amt;
      var catKey = exp.categoryId || '__uncategorized__';
      categoryTotals[catKey] = round2((categoryTotals[catKey] || 0) + amt);

      var split = calculateSharedExpenseShares(state, exp, incomeMapSimple);
      state.members.forEach(function (m) {
        memberData[m.id].sharedShare = round2(memberData[m.id].sharedShare + (split.shares[m.id] || 0));
      });
    });

    // Account contributions for this month
    var unassignedSavings = 0;
    var totalAutoSavings = 0;
    var totalManualSavings = 0;
    var totalAccountsBalance = 0;

    state.accounts.forEach(function (acc) {
      var autoObj = getAccountAutoContributionForMonth(state, acc, ym);
      var manObj = getAccountManualDepositsForMonth(state, acc.id, ym);
      totalAutoSavings += autoObj.total;
      totalManualSavings += manObj.net;
      unassignedSavings += manObj.unassignedNet;
      totalAccountsBalance += simulateAccountToMonth(state, acc, ym).balance;

      state.members.forEach(function (m) {
        var a = autoObj.byMember[m.id] || 0;
        var mn = manObj.byMember[m.id] || 0;
        memberData[m.id].autoSavings = round2(memberData[m.id].autoSavings + a);
        memberData[m.id].manualSavings = round2(memberData[m.id].manualSavings + mn);
      });
    });

    var totals = {
      income: 0,
      salaryIncome: 0,
      recurringIncome: 0,
      oneTimeIncome: 0,
      personalExpenses: 0,
      sharedExpenses: round2(sharedTotal),
      totalExpenses: 0,
      autoSavings: round2(totalAutoSavings),
      manualSavings: round2(totalManualSavings),
      savingsAssigned: 0,
      unassignedSavings: round2(unassignedSavings),
      savings: round2(totalAutoSavings + totalManualSavings),
      takeHome: 0,
      accountsBalance: round2(totalAccountsBalance)
    };

    state.members.forEach(function (m) {
      var d = memberData[m.id];
      d.savings = round2(d.autoSavings + d.manualSavings);
      d.takeHome = round2(d.income - d.sharedShare - d.personalExpenses - d.savings);

      totals.income += d.income;
      totals.salaryIncome += d.salaryIncome;
      totals.recurringIncome += d.recurringIncome;
      totals.oneTimeIncome += d.oneTimeIncome;
      totals.personalExpenses += d.personalExpenses;
      totals.savingsAssigned += d.savings;
      totals.takeHome += d.takeHome;
    });

    totals.income = round2(totals.income);
    totals.salaryIncome = round2(totals.salaryIncome);
    totals.recurringIncome = round2(totals.recurringIncome);
    totals.oneTimeIncome = round2(totals.oneTimeIncome);
    totals.personalExpenses = round2(totals.personalExpenses);
    totals.totalExpenses = round2(totals.sharedExpenses + totals.personalExpenses);
    totals.savingsAssigned = round2(totals.savingsAssigned);
    totals.takeHome = round2(totals.takeHome);

    return {
      month: ym,
      byMember: memberData,
      totals: totals,
      categoryTotals: categoryTotals,
      sharedExpensesList: monthSharedExpenses
    };
  }

  function calculateYearSummary(state, year) {
    var months = getMonthsOfYear(year);
    var monthlySummaries = [];
    var memberData = {};
    var categoryTotals = {};

    state.members.forEach(function (m) {
      memberData[m.id] = {
        member: m,
        salaryIncome: 0,
        recurringIncome: 0,
        oneTimeIncome: 0,
        income: 0,
        personalExpenses: 0,
        sharedShare: 0,
        autoSavings: 0,
        manualSavings: 0,
        savings: 0,
        takeHome: 0
      };
    });

    var totals = {
      income: 0,
      salaryIncome: 0,
      recurringIncome: 0,
      oneTimeIncome: 0,
      personalExpenses: 0,
      sharedExpenses: 0,
      totalExpenses: 0,
      autoSavings: 0,
      manualSavings: 0,
      savingsAssigned: 0,
      unassignedSavings: 0,
      savings: 0,
      takeHome: 0,
      accountsBalance: 0
    };

    months.forEach(function (ym) {
      var ms = calculateMonthSummary(state, ym);
      monthlySummaries.push(ms);

      totals.income += ms.totals.income;
      totals.salaryIncome += ms.totals.salaryIncome;
      totals.recurringIncome += ms.totals.recurringIncome;
      totals.oneTimeIncome += ms.totals.oneTimeIncome;
      totals.personalExpenses += ms.totals.personalExpenses;
      totals.sharedExpenses += ms.totals.sharedExpenses;
      totals.totalExpenses += ms.totals.totalExpenses;
      totals.autoSavings += ms.totals.autoSavings;
      totals.manualSavings += ms.totals.manualSavings;
      totals.savingsAssigned += ms.totals.savingsAssigned;
      totals.unassignedSavings += ms.totals.unassignedSavings;
      totals.savings += ms.totals.savings;
      totals.takeHome += ms.totals.takeHome;

      Object.keys(ms.categoryTotals).forEach(function (k) {
        categoryTotals[k] = round2((categoryTotals[k] || 0) + ms.categoryTotals[k]);
      });

      state.members.forEach(function (m) {
        var src = ms.byMember[m.id];
        var dst = memberData[m.id];
        dst.salaryIncome += src.salaryIncome;
        dst.recurringIncome += src.recurringIncome;
        dst.oneTimeIncome += src.oneTimeIncome;
        dst.income += src.income;
        dst.personalExpenses += src.personalExpenses;
        dst.sharedShare += src.sharedShare;
        dst.autoSavings += src.autoSavings;
        dst.manualSavings += src.manualSavings;
        dst.savings += src.savings;
        dst.takeHome += src.takeHome;
      });
    });

    // End-of-year accounts balance (December of selected year)
    totals.accountsBalance = monthlySummaries[11] ? monthlySummaries[11].totals.accountsBalance : 0;

    // Round sums cleanly
    Object.keys(totals).forEach(function (k) { totals[k] = round2(totals[k]); });
    state.members.forEach(function (m) {
      var dst = memberData[m.id];
      Object.keys(dst).forEach(function (k) {
        if (k !== 'member') dst[k] = round2(dst[k]);
      });
    });

    return {
      year: year,
      months: months,
      monthlySummaries: monthlySummaries,
      byMember: memberData,
      totals: totals,
      categoryTotals: categoryTotals
    };
  }

  /* ==================== SAFE DELETION CLEANUP ==================== */
  function removeMemberCleanup(state, memberId) {
    state.members = state.members.filter(function (m) { return m.id !== memberId; });
    state.incomes = state.incomes.filter(function (inc) { return inc.memberId !== memberId; });

    Object.keys(state.personalExpenses).forEach(function (ym) {
      if (state.personalExpenses[ym] && memberId in state.personalExpenses[ym]) {
        delete state.personalExpenses[ym][memberId];
      }
    });

    if (state.settings.defaultManualSplit && state.settings.defaultManualSplit.values) {
      delete state.settings.defaultManualSplit.values[memberId];
    }

    state.sharedExpenses.forEach(function (exp) {
      if (exp.manualSplit && exp.manualSplit.values && memberId in exp.manualSplit.values) {
        delete exp.manualSplit.values[memberId];
      }
    });

    state.accounts.forEach(function (acc) {
      acc.autoRules = (acc.autoRules || []).filter(function (r) { return r.memberId !== memberId; });
    });

    state.accountDeposits.forEach(function (d) {
      if (d.memberId === memberId) {
        d.memberId = null;
        d.linkedIncomeId = null;
      }
    });
  }

  window.FamFin = window.FamFin || {};
  window.FamFin.logic = {
    MONTH_NAMES_NOM: MONTH_NAMES_NOM,
    MONTH_NAMES_SHORT: MONTH_NAMES_SHORT,
    parseMonth: parseMonth,
    formatMonthYM: formatMonthYM,
    addMonths: addMonths,
    monthDiff: monthDiff,
    getMonthLabel: getMonthLabel,
    getMonthShortLabel: getMonthShortLabel,
    getMonthsOfYear: getMonthsOfYear,
    formatRUB: formatRUB,
    formatCompactRUB: formatCompactRUB,
    formatDateRU: formatDateRU,
    getInitials: getInitials,
    round2: round2,
    allocateByWeights: allocateByWeights,
    isIncomeActiveInMonth: isIncomeActiveInMonth,
    getActiveIncomesForMonth: getActiveIncomesForMonth,
    getMemberIncomeBreakdown: getMemberIncomeBreakdown,
    getMemberSalarySum: getMemberSalarySum,
    resolveExpenseSplitConfig: resolveExpenseSplitConfig,
    calculateSharedExpenseShares: calculateSharedExpenseShares,
    getAccountAutoContributionForMonth: getAccountAutoContributionForMonth,
    getAccountManualDepositsForMonth: getAccountManualDepositsForMonth,
    simulateAccountToMonth: simulateAccountToMonth,
    getAccountSeries: getAccountSeries,
    getTotalAutoPercentForMember: getTotalAutoPercentForMember,
    calculateGoalProgress: calculateGoalProgress,
    calculateMonthSummary: calculateMonthSummary,
    calculateYearSummary: calculateYearSummary,
    removeMemberCleanup: removeMemberCleanup
  };
})(window);
