(function (window) {
  'use strict';

  var logic = window.FamFin.logic;
  var activeHandlers = new WeakMap();
  var tooltipEl = null;

  function getTooltip() {
    if (!tooltipEl) {
      tooltipEl = document.getElementById('chart-tooltip');
    }
    return tooltipEl;
  }

  function showTooltip(html, clientX, clientY) {
    var el = getTooltip();
    if (!el) return;
    el.innerHTML = html;
    el.classList.remove('hidden');

    var rect = el.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = clientX + 14;
    var top = clientY - rect.height / 2;

    if (left + rect.width > vw - 12) {
      left = clientX - rect.width - 14;
    }
    if (left < 10) left = 10;
    if (top < 10) top = 10;
    if (top + rect.height > vh - 10) top = vh - rect.height - 10;

    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }

  function hideTooltip() {
    var el = getTooltip();
    if (el) el.classList.add('hidden');
  }

  function getThemeColors() {
    var cs = window.getComputedStyle(document.documentElement);
    return {
      text: (cs.getPropertyValue('--chart-text') || '#37453d').trim(),
      muted: (cs.getPropertyValue('--text-muted') || '#65756c').trim(),
      grid: (cs.getPropertyValue('--chart-grid') || '#dde5e0').trim(),
      axis: (cs.getPropertyValue('--chart-axis') || '#7a8a81').trim(),
      surface: (cs.getPropertyValue('--surface') || '#ffffff').trim(),
      primary: (cs.getPropertyValue('--primary') || '#0b7a4b').trim(),
      income: (cs.getPropertyValue('--income-color') || '#0b7a4b').trim(),
      expense: (cs.getPropertyValue('--expense-color') || '#c2413b').trim(),
      personal: (cs.getPropertyValue('--personal-color') || '#d97706').trim(),
      savings: (cs.getPropertyValue('--savings-color') || '#0284c7').trim(),
      textPrimary: (cs.getPropertyValue('--text-primary') || '#111915').trim()
    };
  }

  function setupCanvas(canvas) {
    var parent = canvas.parentElement;
    var width = parent ? parent.clientWidth : canvas.clientWidth || 320;
    var height = parent ? parent.clientHeight : canvas.clientHeight || 280;
    if (width < 10) width = 320;
    if (height < 10) height = 260;

    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx: ctx, width: width, height: height };
  }

  function drawEmptyState(ctx, width, height, text, colors) {
    ctx.save();
    ctx.fillStyle = colors.muted;
    ctx.font = '500 14px "Roboto", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text || 'Нет данных за выбранный период', width / 2, height / 2);
    ctx.restore();
  }

  function bindPointer(canvas, handlers) {
    var prev = activeHandlers.get(canvas);
    if (prev) {
      canvas.removeEventListener('pointermove', prev.move);
      canvas.removeEventListener('pointerdown', prev.down);
      canvas.removeEventListener('pointerleave', prev.leave);
    }
    var wrapped = {
      move: function (e) {
        if (e.pointerType === 'touch') return;
        handlers.onMove(e);
      },
      down: function (e) {
        handlers.onMove(e);
      },
      leave: function () {
        if (handlers.onLeave) handlers.onLeave();
        hideTooltip();
      }
    };
    canvas.addEventListener('pointermove', wrapped.move);
    canvas.addEventListener('pointerdown', wrapped.down);
    canvas.addEventListener('pointerleave', wrapped.leave);
    activeHandlers.set(canvas, wrapped);
  }

  function getPointerPos(canvas, e) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function niceTicks(maxVal, targetCount) {
    targetCount = targetCount || 5;
    if (!maxVal || maxVal <= 0) {
      return { max: 1000, step: 250, ticks: [0, 250, 500, 750, 1000] };
    }
    var roughStep = maxVal / targetCount;
    var pow10 = Math.pow(10, Math.floor(Math.log10(roughStep)));
    var frac = roughStep / pow10;
    var niceFrac;
    if (frac <= 1) niceFrac = 1;
    else if (frac <= 2) niceFrac = 2;
    else if (frac <= 2.5) niceFrac = 2.5;
    else if (frac <= 5) niceFrac = 5;
    else niceFrac = 10;

    var step = niceFrac * pow10;
    var niceMax = Math.ceil(maxVal / step) * step;
    var ticks = [];
    for (var v = 0; v <= niceMax + step * 0.001; v += step) {
      ticks.push(v);
    }
    return { max: niceMax, step: step, ticks: ticks };
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    if (h <= 0 || w <= 0) return;
    r = Math.min(r, w / 2, h);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  }

  function hexToRgba(hex, alpha) {
    var clean = String(hex || '#0b7a4b').replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (clean.length !== 6) return 'rgba(11, 122, 75, ' + alpha + ')';
    var num = parseInt(clean, 16);
    if (isNaN(num)) return 'rgba(11, 122, 75, ' + alpha + ')';
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  /* ==================== 1. DONUT / PIE CHART ==================== */
  function drawDonutChart(canvas, items, options) {
    options = options || {};
    var colors = getThemeColors();
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    var valid = (items || []).filter(function (it) { return Number(it.value) > 0; });
    var total = valid.reduce(function (s, it) { return s + Number(it.value); }, 0);

    if (valid.length === 0 || total <= 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Нет общих расходов за период', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var cx = width / 2;
    var cy = height / 2;
    var outerR = Math.min(width, height) * 0.43;
    var innerR = outerR * 0.60;
    var hoveredIdx = -1;

    var slices = [];
    var angle = -Math.PI / 2;
    var gap = valid.length > 1 ? 0.025 : 0;

    valid.forEach(function (it, idx) {
      var sweep = (Number(it.value) / total) * Math.PI * 2;
      slices.push({
        idx: idx,
        label: it.label,
        value: Number(it.value),
        color: it.color || colors.primary,
        pct: (Number(it.value) / total) * 100,
        start: angle,
        end: angle + sweep,
        drawStart: angle + gap / 2,
        drawEnd: Math.max(angle + gap / 2, angle + sweep - gap / 2)
      });
      angle += sweep;
    });

    function render() {
      ctx.clearRect(0, 0, width, height);
      slices.forEach(function (sl) {
        var isHover = sl.idx === hoveredIdx;
        var rOut = isHover ? outerR + 7 : outerR;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, sl.drawStart, sl.drawEnd);
        ctx.arc(cx, cy, innerR, sl.drawEnd, sl.drawStart, true);
        ctx.closePath();
        ctx.fillStyle = sl.color;
        if (hoveredIdx !== -1 && !isHover) {
          ctx.globalAlpha = 0.45;
        }
        ctx.fill();
        ctx.restore();
      });

      // Center text
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (hoveredIdx !== -1 && slices[hoveredIdx]) {
        var h = slices[hoveredIdx];
        ctx.fillStyle = colors.muted;
        ctx.font = '500 12px "Roboto", "Segoe UI", system-ui, sans-serif';
        var shortLabel = h.label.length > 16 ? h.label.slice(0, 15) + '…' : h.label;
        ctx.fillText(shortLabel, cx, cy - 14);
        ctx.fillStyle = colors.textPrimary;
        ctx.font = '700 17px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(logic.formatCompactRUB(h.value), cx, cy + 6);
        ctx.fillStyle = h.color;
        ctx.font = '600 12px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(h.pct.toFixed(1).replace('.', ',') + '%', cx, cy + 25);
      } else {
        ctx.fillStyle = colors.muted;
        ctx.font = '500 12px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText('Всего расходов', cx, cy - 12);
        ctx.fillStyle = colors.textPrimary;
        ctx.font = '700 18px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(logic.formatCompactRUB(total), cx, cy + 10);
      }
      ctx.restore();
    }

    render();

    bindPointer(canvas, {
      onMove: function (e) {
        var pos = getPointerPos(canvas, e);
        var dx = pos.x - cx;
        var dy = pos.y - cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var found = -1;
        if (dist >= innerR - 4 && dist <= outerR + 10) {
          var a = Math.atan2(dy, dx);
          if (a < -Math.PI / 2) a += Math.PI * 2;
          for (var i = 0; i < slices.length; i++) {
            if (a >= slices[i].start && a <= slices[i].end) {
              found = i;
              break;
            }
          }
        }
        if (found !== hoveredIdx) {
          hoveredIdx = found;
          render();
        }
        if (found !== -1) {
          var s = slices[found];
          showTooltip(
            '<div class="chart-tooltip-title">' + escapeHtml(s.label) + '</div>' +
            '<div class="chart-tooltip-row"><span>Сумма:</span><strong>' + logic.formatRUB(s.value) + '</strong></div>' +
            '<div class="chart-tooltip-row"><span>Доля:</span><strong>' + s.pct.toFixed(1).replace('.', ',') + '%</strong></div>',
            e.clientX,
            e.clientY
          );
        } else {
          hideTooltip();
        }
      },
      onLeave: function () {
        hoveredIdx = -1;
        render();
      }
    });
  }

  /* ==================== 2. GROUPED BAR CHART (Members comparison) ==================== */
  function drawGroupedBarChart(canvas, labels, series, options) {
    options = options || {};
    var colors = getThemeColors();
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    if (!labels || labels.length === 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Нет данных для сравнения', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var maxVal = 0;
    series.forEach(function (s) {
      s.values.forEach(function (v) { if (v > maxVal) maxVal = v; });
    });

    if (maxVal <= 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Нет доходов и расходов за период', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var padL = 62;
    var padR = 16;
    var padT = 18;
    var padB = 38;
    var plotW = Math.max(40, width - padL - padR);
    var plotH = Math.max(40, height - padT - padB);
    var axisInfo = niceTicks(maxVal, 4);
    var yMax = axisInfo.max;
    var groupW = plotW / labels.length;
    var activeGroup = -1;

    function yPos(val) {
      return padT + plotH - (val / yMax) * plotH;
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      // Grid lines & Y labels
      ctx.save();
      ctx.font = '500 11px "Roboto", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      axisInfo.ticks.forEach(function (tv) {
        var y = yPos(tv);
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();

        ctx.fillStyle = colors.muted;
        ctx.fillText(logic.formatCompactRUB(tv).replace(' ₽', ''), padL - 8, y);
      });
      ctx.restore();

      // Highlight active group backdrop
      if (activeGroup !== -1) {
        ctx.save();
        ctx.fillStyle = hexToRgba(colors.primary, 0.08);
        ctx.fillRect(padL + activeGroup * groupW, padT, groupW, plotH);
        ctx.restore();
      }

      // Bars
      var nSeries = series.length;
      var innerPad = Math.min(groupW * 0.22, 26);
      var usableW = Math.max(12, groupW - innerPad * 2);
      var gap = Math.min(6, usableW * 0.08);
      var barW = Math.max(6, (usableW - gap * (nSeries - 1)) / nSeries);

      labels.forEach(function (lbl, gIdx) {
        var gx = padL + gIdx * groupW + (groupW - (barW * nSeries + gap * (nSeries - 1))) / 2;
        series.forEach(function (s, sIdx) {
          var v = Math.max(0, Number(s.values[gIdx]) || 0);
          var h = (v / yMax) * plotH;
          var x = gx + sIdx * (barW + gap);
          var y = padT + plotH - h;
          ctx.fillStyle = s.color;
          roundedRectPath(ctx, x, y, barW, h, 5);
          ctx.fill();
        });

        // X label
        ctx.save();
        ctx.fillStyle = activeGroup === gIdx ? colors.textPrimary : colors.text;
        ctx.font = (activeGroup === gIdx ? '700' : '500') + ' 12px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        var maxChars = Math.max(6, Math.floor(groupW / 7.5));
        var txt = lbl.length > maxChars ? lbl.slice(0, maxChars - 1) + '…' : lbl;
        ctx.fillText(txt, padL + gIdx * groupW + groupW / 2, padT + plotH + 10);
        ctx.restore();
      });
    }

    render();

    bindPointer(canvas, {
      onMove: function (e) {
        var pos = getPointerPos(canvas, e);
        var idx = -1;
        if (pos.x >= padL && pos.x <= width - padR && pos.y >= padT && pos.y <= padT + plotH + 24) {
          idx = Math.floor((pos.x - padL) / groupW);
          if (idx < 0 || idx >= labels.length) idx = -1;
        }
        if (idx !== activeGroup) {
          activeGroup = idx;
          render();
        }
        if (idx !== -1) {
          var html = '<div class="chart-tooltip-title">' + escapeHtml(labels[idx]) + '</div>';
          series.forEach(function (s) {
            html += '<div class="chart-tooltip-row"><span>' + escapeHtml(s.label) + ':</span><strong>' + logic.formatRUB(s.values[idx] || 0) + '</strong></div>';
          });
          showTooltip(html, e.clientX, e.clientY);
        } else {
          hideTooltip();
        }
      },
      onLeave: function () {
        activeGroup = -1;
        render();
      }
    });
  }

  /* ==================== 3. YEARLY DYNAMICS CHART (Bar or Line toggle) ==================== */
  function drawYearlyDynamicsChart(canvas, labels, incomeVals, expenseVals, savingsVals, options) {
    options = options || {};
    var mode = options.mode === 'line' ? 'line' : 'bar';
    var colors = getThemeColors();
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    var maxVal = 0;
    for (var i = 0; i < labels.length; i++) {
      maxVal = Math.max(maxVal, incomeVals[i] || 0, expenseVals[i] || 0, savingsVals[i] || 0);
    }
    if (maxVal <= 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Нет операций за этот год', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var padL = 62;
    var padR = 16;
    var padT = 18;
    var padB = 34;
    var plotW = Math.max(60, width - padL - padR);
    var plotH = Math.max(40, height - padT - padB);
    var axisInfo = niceTicks(maxVal, 4);
    var yMax = axisInfo.max;
    var stepW = plotW / labels.length;
    var activeIdx = -1;

    function yPos(val) {
      return padT + plotH - (val / yMax) * plotH;
    }

    function xCenter(idx) {
      return padL + stepW * idx + stepW / 2;
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      // Grid
      ctx.save();
      ctx.font = '500 11px "Roboto", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      axisInfo.ticks.forEach(function (tv) {
        var y = yPos(tv);
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();
        ctx.fillStyle = colors.muted;
        ctx.fillText(logic.formatCompactRUB(tv).replace(' ₽', ''), padL - 8, y);
      });
      ctx.restore();

      if (activeIdx !== -1) {
        ctx.save();
        ctx.fillStyle = hexToRgba(colors.primary, 0.08);
        ctx.fillRect(padL + activeIdx * stepW, padT, stepW, plotH);
        ctx.restore();
      }

      if (mode === 'bar') {
        var barW = Math.max(4, Math.min(16, (stepW * 0.72) / 3));
        var gap = Math.max(1.5, Math.min(3, barW * 0.25));
        var totalW = barW * 3 + gap * 2;
        labels.forEach(function (_, idx) {
          var startX = xCenter(idx) - totalW / 2;
          var vals = [
            { v: incomeVals[idx] || 0, c: colors.income },
            { v: expenseVals[idx] || 0, c: colors.expense },
            { v: savingsVals[idx] || 0, c: colors.savings }
          ];
          vals.forEach(function (it, sIdx) {
            var h = (Math.max(0, it.v) / yMax) * plotH;
            ctx.fillStyle = it.c;
            roundedRectPath(ctx, startX + sIdx * (barW + gap), padT + plotH - h, barW, h, 3);
            ctx.fill();
          });
        });
      } else {
        // Line mode with soft area fill under income
        drawSingleLine(ctx, incomeVals, colors.income, xCenter, yPos, true, padT + plotH, activeIdx, colors.surface);
        drawSingleLine(ctx, expenseVals, colors.expense, xCenter, yPos, false, padT + plotH, activeIdx, colors.surface);
        drawSingleLine(ctx, savingsVals, colors.savings, xCenter, yPos, false, padT + plotH, activeIdx, colors.surface);
      }

      // X labels
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      labels.forEach(function (lbl, idx) {
        // Skip every other label if extremely narrow
        if (width < 380 && idx % 2 === 1 && idx !== activeIdx) return;
        ctx.fillStyle = idx === activeIdx ? colors.textPrimary : colors.muted;
        ctx.font = (idx === activeIdx ? '700' : '500') + ' 11px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(lbl, xCenter(idx), padT + plotH + 10);
      });
      ctx.restore();
    }

    render();

    bindPointer(canvas, {
      onMove: function (e) {
        var pos = getPointerPos(canvas, e);
        var idx = -1;
        if (pos.x >= padL && pos.x <= width - padR && pos.y >= padT && pos.y <= padT + plotH + 22) {
          idx = Math.floor((pos.x - padL) / stepW);
          if (idx < 0 || idx >= labels.length) idx = -1;
        }
        if (idx !== activeIdx) {
          activeIdx = idx;
          render();
        }
        if (idx !== -1) {
          var inc = incomeVals[idx] || 0;
          var exp = expenseVals[idx] || 0;
          var sav = savingsVals[idx] || 0;
          var left = inc - exp - sav;
          showTooltip(
            '<div class="chart-tooltip-title">' + escapeHtml(labels[idx]) + '</div>' +
            '<div class="chart-tooltip-row"><span>Доход:</span><strong>' + logic.formatRUB(inc) + '</strong></div>' +
            '<div class="chart-tooltip-row"><span>Расходы:</span><strong>' + logic.formatRUB(exp) + '</strong></div>' +
            '<div class="chart-tooltip-row"><span>На счета:</span><strong>' + logic.formatRUB(sav) + '</strong></div>' +
            '<div class="chart-tooltip-row"><span>На руки:</span><strong>' + logic.formatRUB(left) + '</strong></div>',
            e.clientX,
            e.clientY
          );
        } else {
          hideTooltip();
        }
      },
      onLeave: function () {
        activeIdx = -1;
        render();
      }
    });
  }

  function drawSingleLine(ctx, values, color, xCenter, yPos, fillArea, baseY, activeIdx, bgColor, dashed) {
    if (!values || values.length === 0) return;
    ctx.save();
    if (fillArea) {
      ctx.beginPath();
      ctx.moveTo(xCenter(0), baseY);
      values.forEach(function (v, idx) {
        ctx.lineTo(xCenter(idx), yPos(Math.max(0, v || 0)));
      });
      ctx.lineTo(xCenter(values.length - 1), baseY);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(color, 0.14);
      ctx.fill();
    }

    ctx.beginPath();
    if (dashed) ctx.setLineDash([6, 5]);
    values.forEach(function (v, idx) {
      var x = xCenter(idx);
      var y = yPos(Math.max(0, v || 0));
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 2 : 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.setLineDash([]);

    // Data dots
    values.forEach(function (v, idx) {
      var x = xCenter(idx);
      var y = yPos(Math.max(0, v || 0));
      var r = idx === activeIdx ? 5.5 : 3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = idx === activeIdx ? color : bgColor;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = color;
      ctx.stroke();
    });
    ctx.restore();
  }

  /* ==================== 4. SAVINGS GROWTH MULTI-LINE CHART ==================== */
  function drawMultiLineChart(canvas, labels, series, options) {
    options = options || {};
    var colors = getThemeColors();
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    if (!series || series.length === 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Создайте виртуальный счёт для графика роста', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var maxVal = 0;
    series.forEach(function (s) {
      s.values.forEach(function (v) { if (v > maxVal) maxVal = v; });
    });

    if (maxVal <= 0) {
      drawEmptyState(ctx, width, height, options.emptyText || 'Пополните счета или задайте % от зарплаты', colors);
      bindPointer(canvas, { onMove: function () {}, onLeave: function () {} });
      return;
    }

    var padL = 66;
    var padR = 16;
    var padT = 18;
    var padB = 34;
    var plotW = Math.max(60, width - padL - padR);
    var plotH = Math.max(40, height - padT - padB);
    var axisInfo = niceTicks(maxVal, 4);
    var yMax = axisInfo.max;
    var stepW = plotW / Math.max(1, labels.length);
    var activeIdx = -1;

    function yPos(val) {
      return padT + plotH - (val / yMax) * plotH;
    }

    function xCenter(idx) {
      if (labels.length === 1) return padL + plotW / 2;
      return padL + (plotW * idx) / (labels.length - 1);
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      // Grid lines
      ctx.save();
      ctx.font = '500 11px "Roboto", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      axisInfo.ticks.forEach(function (tv) {
        var y = yPos(tv);
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();
        ctx.fillStyle = colors.muted;
        ctx.fillText(logic.formatCompactRUB(tv).replace(' ₽', ''), padL - 8, y);
      });
      ctx.restore();

      // Vertical hover crosshair
      if (activeIdx !== -1) {
        var cx = xCenter(activeIdx);
        ctx.save();
        ctx.strokeStyle = colors.axis;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, padT);
        ctx.lineTo(cx, padT + plotH);
        ctx.stroke();
        ctx.restore();
      }

      // Draw each account series
      series.forEach(function (s, idx) {
        var fill = !s.dashed && series.length === 1;
        drawSingleLine(ctx, s.values, s.color, xCenter, yPos, fill, padT + plotH, activeIdx, colors.surface, Boolean(s.dashed));
      });

      // X labels
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      labels.forEach(function (lbl, idx) {
        if (width < 420 && idx % 2 === 1 && idx !== activeIdx) return;
        ctx.fillStyle = idx === activeIdx ? colors.textPrimary : colors.muted;
        ctx.font = (idx === activeIdx ? '700' : '500') + ' 11px "Roboto", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(lbl, xCenter(idx), padT + plotH + 10);
      });
      ctx.restore();
    }

    render();

    bindPointer(canvas, {
      onMove: function (e) {
        var pos = getPointerPos(canvas, e);
        var idx = -1;
        if (pos.x >= padL - 10 && pos.x <= width - padR + 10 && pos.y >= padT && pos.y <= padT + plotH + 22) {
          var ratio = (pos.x - padL) / plotW;
          idx = Math.round(ratio * (labels.length - 1));
          if (idx < 0) idx = 0;
          if (idx >= labels.length) idx = labels.length - 1;
        }
        if (idx !== activeIdx) {
          activeIdx = idx;
          render();
        }
        if (idx !== -1) {
          var html = '<div class="chart-tooltip-title">' + escapeHtml(labels[idx]) + '</div>';
          series.forEach(function (s) {
            html += '<div class="chart-tooltip-row"><span>' + escapeHtml(s.label) + ':</span><strong>' + logic.formatRUB(s.values[idx] || 0) + '</strong></div>';
          });
          showTooltip(html, e.clientX, e.clientY);
        } else {
          hideTooltip();
        }
      },
      onLeave: function () {
        activeIdx = -1;
        render();
      }
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.FamFin = window.FamFin || {};
  window.FamFin.charts = {
    drawDonutChart: drawDonutChart,
    drawGroupedBarChart: drawGroupedBarChart,
    drawYearlyDynamicsChart: drawYearlyDynamicsChart,
    drawMultiLineChart: drawMultiLineChart,
    hideTooltip: hideTooltip
  };
})(window);
