(() => {
  'use strict';

  const STORAGE_LOGS = 'desifit_logs_v1';
  const STORAGE_CUSTOM = 'desifit_custom_foods_v1';
  const STORAGE_GOALS = 'desifit_goals_v1';
  const STORAGE_THEME = 'desifit_theme_v1';

  const RING_CIRCUMFERENCE = 2 * Math.PI * 50; // 314.159

  const COMBO_PRESETS = {
    'veg-power': [
      { id: 'soya-chunks-dry', grams: 50 },
      { id: 'rice-cooked', grams: 200 },
      { id: 'dal-cooked', grams: 150 }
    ],
    'pintola-oats': [
      { id: 'pintola-high-protein-oats', grams: 50 },
      { id: 'pintola-pb-natural', grams: 32 },
      { id: 'milk-toned', grams: 250 },
      { id: 'banana', grams: 120 }
    ],
    'desi-breakfast': [
      { id: 'poha-cooked', grams: 200 },
      { id: 'whole-egg', grams: 100 },
      { id: 'amrud', grams: 150 }
    ],
    'chana-snack': [
      { id: 'bhuna-chana', grams: 50 },
      { id: 'mungfali', grams: 30 },
      { id: 'sattu', grams: 40 }
    ]
  };

  // Helper functions
  const todayStr = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const shiftDate = (iso, deltaDays) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  };

  const formatDateLabel = (iso) => {
    const today = todayStr();
    if (iso === today) return 'Today';
    if (iso === shiftDate(today, -1)) return 'Yesterday';
    if (iso === shiftDate(today, 1)) return 'Tomorrow';
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const round1 = (n) => Math.round(n * 10) / 10;

  const safeLoad = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const safeSave = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  };

  // State
  const state = {
    date: todayStr(),
    logsByDate: safeLoad(STORAGE_LOGS, {}),
    customFoods: safeLoad(STORAGE_CUSTOM, []),
    goals: safeLoad(STORAGE_GOALS, { protein: 120, calories: 2200 }),
    theme: localStorage.getItem(STORAGE_THEME) || 'dark',
    search: '',
    category: 'all',
    sort: 'default',
    mealFilter: 'all',
    activeModalFood: null,
    comboItems: [
      { id: 'soya-chunks-dry', grams: 50 },
      { id: 'pintola-pb-natural', grams: 32 },
      { id: 'whole-egg', grams: 100 }
    ],
    deferredPrompt: null
  };

  // DOM Cache
  const $ = (id) => document.getElementById(id);

  const getAllFoods = () => [...state.customFoods, ...(window.DEFAULT_FOODS || [])];

  const getFoodById = (id) => getAllFoods().find((f) => f.id === id);

  const calcMacros = (food, grams) => {
    const factor = grams / 100;
    return {
      protein: round1(food.per100g.protein * factor),
      calories: Math.round(food.per100g.calories * factor),
      carbs: round1(food.per100g.carbs * factor),
      fat: round1(food.per100g.fat * factor)
    };
  };

  // Toast
  let toastTimer;
  const showToast = (msg) => {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  // Theme
  const applyTheme = (theme) => {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
    $('themeIconSun').classList.toggle('hidden', theme === 'light');
    $('themeIconMoon').classList.toggle('hidden', theme !== 'light');
  };

  // Date
  const renderDate = () => {
    $('dateLabel').textContent = formatDateLabel(state.date);
    $('dateInput').value = state.date;
  };

  // Summary + Rings
  const renderSummary = () => {
    const entries = state.logsByDate[state.date] || [];
    let protein = 0;
    let calories = 0;
    let carbs = 0;
    let fat = 0;

    for (const item of entries) {
      protein += item.protein;
      calories += item.calories;
      carbs += item.carbs || 0;
      fat += item.fat || 0;
    }

    protein = round1(protein);
    calories = Math.round(calories);
    carbs = round1(carbs);
    fat = round1(fat);

    const pTarget = state.goals.protein;
    const cTarget = state.goals.calories;

    $('totalProteinVal').textContent = `${protein}g`;
    $('targetProteinVal').textContent = `${pTarget}g`;
    $('totalCalVal').textContent = calories;
    $('targetCalVal').textContent = cTarget;

    $('miniProtein').textContent = `${protein}g`;
    $('miniProteinTarget').textContent = `${pTarget}g`;
    $('miniCalories').textContent = calories;
    $('miniCalTarget').textContent = cTarget;

    const pPct = Math.min(1, protein / Math.max(1, pTarget));
    const cPct = Math.min(1, calories / Math.max(1, cTarget));

    $('proteinRing').style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pPct));
    $('calorieRing').style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - cPct));

    const pDiff = round1(pTarget - protein);
    $('proteinRemainingText').textContent = pDiff > 0 ? `${pDiff}g aur chahiye` : `Target complete! (+${round1(-pDiff)}g)`;

    const cDiff = Math.round(cTarget - calories);
    $('calRemainingText').textContent = cDiff > 0 ? `${cDiff} kcal bache` : `${-cDiff} kcal extra`;

    $('totalCarbsVal').textContent = `${carbs}g`;
    $('totalFatVal').textContent = `${fat}g`;
    $('carbsBar').style.width = `${Math.min(100, (carbs / 300) * 100)}%`;
    $('fatBar').style.width = `${Math.min(100, (fat / 80) * 100)}%`;
  };

  // Today's Log List
  const renderLogList = () => {
    const entries = state.logsByDate[state.date] || [];
    $('logCountBadge').textContent = entries.length;

    const filtered = state.mealFilter === 'all'
      ? entries
      : entries.filter((e) => e.meal === state.mealFilter);

    const container = $('logList');
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">Abhi kuch add nahi hua hai. Right side (ya <strong>Foods</strong> tab) se Soya, Pintola, Oats, Egg, Roti, Chawal add karein!</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    for (const item of filtered) {
      const row = document.createElement('div');
      row.className = 'log-item';
      row.dataset.logId = item.uid;
      row.innerHTML = `
        <div class="log-item-main">
          <div class="log-item-title">
            <span>${item.emoji || '🍽️'}</span>
            <span>${escapeHtml(item.name)}</span>
          </div>
          <div class="log-item-meta">
            <span class="meal-tag">${escapeHtml(item.meal)}</span>
            <span>${item.grams}g</span>
            <strong class="protein-text">${item.protein}g P</strong>
            <strong class="cal-text">${item.calories} kcal</strong>
          </div>
        </div>
        <div class="log-item-controls">
          <button type="button" class="mini-qty-btn" data-log-action="dec" title="Decrease quantity">-</button>
          <button type="button" class="mini-qty-btn" data-log-action="inc" title="Increase quantity">+</button>
          <button type="button" class="mini-qty-btn del" data-log-action="del" title="Remove">&times;</button>
        </div>
      `;
      frag.appendChild(row);
    }
    container.replaceChildren(frag);
  };

  // Food Grid
  const renderFoodGrid = () => {
    const q = state.search.trim().toLowerCase();
    let list = getAllFoods().filter((food) => {
      if (state.category === 'custom' && !food.isCustom) return false;
      if (state.category !== 'all' && state.category !== 'custom' && food.category !== state.category) return false;
      if (!q) return true;
      const hay = `${food.name} ${food.hiName || ''} ${food.aliases || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (state.sort === 'protein-desc') {
      list.sort((a, b) => b.per100g.protein - a.per100g.protein);
    } else if (state.sort === 'calories-asc') {
      list.sort((a, b) => a.per100g.calories - b.per100g.calories);
    } else if (state.sort === 'ratio-desc') {
      const ratio = (f) => f.per100g.protein / Math.max(1, f.per100g.calories);
      list.sort((a, b) => ratio(b) - ratio(a));
    }

    const grid = $('foodGrid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">Koi food nahi mila. Search clear karein ya <strong>+ Custom Food</strong> se naya item add karein.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    for (const food of list) {
      const defUnit = food.units[food.defaultUnitIndex || 0] || { label: '100g', grams: 100 };
      const serv = calcMacros(food, defUnit.grams);

      const card = document.createElement('article');
      card.className = 'food-card';
      card.dataset.foodId = food.id;
      card.innerHTML = `
        <div class="food-top">
          <div class="food-title-wrap">
            <div class="food-emoji">${food.emoji || '🍽️'}</div>
            <div>
              <h3 class="food-name">${escapeHtml(food.name)}</h3>
              <div class="food-sub">${escapeHtml(food.hiName || defUnit.label)}</div>
            </div>
          </div>
          ${food.isCustom ? `<button type="button" class="del-custom-btn" data-food-action="delete-custom" title="Delete custom food">&times;</button>` : ''}
        </div>
        <div class="macro-pills">
          <div class="macro-pill">
            <span class="macro-pill-label">${escapeHtml(defUnit.label)}</span>
            <span class="macro-pill-val protein-text">${serv.protein}g Protein</span>
          </div>
          <div class="macro-pill">
            <span class="macro-pill-label">Energy</span>
            <span class="macro-pill-val cal-text">${serv.calories} kcal</span>
          </div>
        </div>
        <div class="per100-line">
          <span>Per 100g: <strong>${food.per100g.protein}g P</strong> • ${food.per100g.calories} kcal</span>
          <span>C:${food.per100g.carbs}g F:${food.per100g.fat}g</span>
        </div>
        <div class="food-actions">
          <button type="button" class="secondary-btn" data-food-action="check">Check Grams</button>
          <button type="button" class="primary-btn" data-food-action="quick-add">+ Add</button>
        </div>
      `;
      frag.appendChild(card);
    }
    grid.replaceChildren(frag);
  };

  // Add Log Entry
  const addFoodLog = (food, grams, meal) => {
    const macros = calcMacros(food, grams);
    const entry = {
      uid: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      foodId: food.id,
      name: food.name,
      emoji: food.emoji || '🍽️',
      grams: Math.round(grams),
      unitGrams: Math.round(grams),
      meal,
      ...macros
    };
    if (!state.logsByDate[state.date]) state.logsByDate[state.date] = [];
    state.logsByDate[state.date].unshift(entry);
    safeSave(STORAGE_LOGS, state.logsByDate);
    renderSummary();
    renderLogList();
    renderHistory();
    showToast(`Added ${entry.name} (+${entry.protein}g P, ${entry.calories} kcal)`);
  };

  // Food Modal (Check & Custom Grams)
  const openFoodModal = (foodId) => {
    const food = getFoodById(foodId);
    if (!food) return;
    state.activeModalFood = food;

    $('foodModalEmoji').textContent = food.emoji || '🍽️';
    $('foodModalTitle').textContent = food.name;
    $('foodModalSub').textContent = `${food.hiName || ''} • Per 100g: ${food.per100g.protein}g P, ${food.per100g.calories} kcal`;
    $('foodModalNote').textContent = food.note || 'Apne hisab se grams ya serving select karke exact protein aur calories check karein.';

    const unitSelect = $('modalUnitSelect');
    unitSelect.innerHTML = food.units.map((u, i) => `<option value="${u.grams}" ${i === (food.defaultUnitIndex || 0) ? 'selected' : ''}>${escapeHtml(u.label)}</option>`).join('');

    $('modalCountInput').value = '1';
    const defaultGrams = Number(unitSelect.value) || 100;
    $('modalGramsInput').value = String(defaultGrams);

    // Suggest meal based on time of day
    const hr = new Date().getHours();
    $('modalMealSelect').value = hr < 11 ? 'Breakfast' : hr < 16 ? 'Lunch' : hr < 19 ? 'Snacks' : 'Dinner';

    updateFoodModalPreview();
    $('foodModal').showModal();
  };

  const updateFoodModalPreview = () => {
    const food = state.activeModalFood;
    if (!food) return;
    const grams = Math.max(0, Number($('modalGramsInput').value) || 0);
    const m = calcMacros(food, grams);
    $('modalLiveProtein').textContent = `${m.protein}g`;
    $('modalLiveCalories').textContent = `${m.calories} kcal`;
    $('modalLiveCarbs').textContent = `${m.carbs}g`;
    $('modalLiveFat').textContent = `${m.fat}g`;
  };

  // Combo Calculator
  const populateComboSelect = () => {
    const select = $('comboFoodSelect');
    select.innerHTML = getAllFoods().map((f) => `<option value="${f.id}">${f.emoji || ''} ${escapeHtml(f.name)} (${f.per100g.protein}g P/100g)</option>`).join('');
  };

  const renderCombo = () => {
    const container = $('comboList');
    let totalP = 0, totalCal = 0, totalC = 0, totalF = 0;

    if (state.comboItems.length === 0) {
      container.innerHTML = `<div class="empty-state">Upar se food select karein ya upar diye presets try karein!</div>`;
    } else {
      const frag = document.createDocumentFragment();
      state.comboItems.forEach((item, idx) => {
        const food = getFoodById(item.id);
        if (!food) return;
        const m = calcMacros(food, item.grams);
        totalP += m.protein;
        totalCal += m.calories;
        totalC += m.carbs;
        totalF += m.fat;

        const row = document.createElement('div');
        row.className = 'combo-item';
        row.dataset.comboIdx = String(idx);
        row.innerHTML = `
          <div class="log-item-main">
            <div class="log-item-title"><span>${food.emoji || '🍽️'}</span><span>${escapeHtml(food.name)}</span></div>
            <div class="log-item-meta">
              <strong class="protein-text">${m.protein}g P</strong>
              <strong class="cal-text">${m.calories} kcal</strong>
              <span>C:${m.carbs}g F:${m.fat}g</span>
            </div>
          </div>
          <div class="log-item-controls">
            <input type="number" class="combo-item-grams" value="${item.grams}" min="0.1" max="2000" step="any" aria-label="Grams for ${escapeHtml(food.name)}">
            <span class="unit-tag">g</span>
            <button type="button" class="mini-qty-btn del" data-combo-del="${idx}" title="Remove">&times;</button>
          </div>
        `;
        frag.appendChild(row);
      });
      container.replaceChildren(frag);
    }

    $('comboTotalProtein').textContent = `${round1(totalP)}g`;
    $('comboTotalCalories').textContent = `${Math.round(totalCal)} kcal`;
    $('comboTotalCF').textContent = `${round1(totalC)}g / ${round1(totalF)}g`;
  };

  // History
  const renderHistory = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const iso = shiftDate(todayStr(), -i);
      const entries = state.logsByDate[iso] || [];
      let p = 0, cal = 0;
      for (const e of entries) { p += e.protein; cal += e.calories; }
      days.push({ iso, label: formatDateLabel(iso), protein: round1(p), calories: Math.round(cal) });
    }

    const maxP = Math.max(state.goals.protein, ...days.map((d) => d.protein), 1);
    const maxC = Math.max(state.goals.calories, ...days.map((d) => d.calories), 1);

    $('historyChart').innerHTML = days.map((d) => `
      <div class="hist-col" title="${d.label}: ${d.protein}g P, ${d.calories} kcal">
        <div class="hist-bars">
          <div class="hist-bar p" style="height: ${Math.max(4, Math.round((d.protein / maxP) * 100))}%"></div>
          <div class="hist-bar c" style="height: ${Math.max(4, Math.round((d.calories / maxC) * 100))}%"></div>
        </div>
        <span class="hist-day">${escapeHtml(d.label.slice(0, 6))}</span>
      </div>
    `).join('');

    $('historyTableWrap').innerHTML = `
      <table class="history-table">
        <thead><tr><th>Date</th><th>Protein</th><th>Calories</th><th>Status</th></tr></thead>
        <tbody>
          ${days.slice().reverse().map((d) => `
            <tr>
              <td><strong>${escapeHtml(d.label)}</strong></td>
              <td class="protein-text">${d.protein}g / ${state.goals.protein}g</td>
              <td class="cal-text">${d.calories} / ${state.goals.calories} kcal</td>
              <td>${d.protein >= state.goals.protein ? '✅ Hit' : d.protein > 0 ? '⚡ Logged' : '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  };

  // XSS safe HTML escaping
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // Event Wiring
  const initEvents = () => {
    // Date controls
    $('prevDayBtn').addEventListener('click', () => {
      state.date = shiftDate(state.date, -1);
      renderDate(); renderSummary(); renderLogList();
    });
    $('nextDayBtn').addEventListener('click', () => {
      state.date = shiftDate(state.date, 1);
      renderDate(); renderSummary(); renderLogList();
    });
    $('dateInput').addEventListener('change', (e) => {
      if (e.target.value) {
        state.date = e.target.value;
        renderDate(); renderSummary(); renderLogList();
      }
    });

    // Theme
    $('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Desktop Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        document.querySelectorAll('.tab-content').forEach((panel) => {
          panel.classList.toggle('active', panel.dataset.tabPanel === target);
        });
      });
    });

    // Mobile Bottom Navigation
    document.querySelectorAll('.bottom-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.mobileTab;
        document.querySelectorAll('.bottom-nav-btn').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('[data-mobile-panel]').forEach((p) => {
          p.classList.toggle('active-mobile-panel', p.dataset.mobilePanel === target);
          if (p.classList.contains('tab-content')) {
            p.classList.toggle('active', p.dataset.mobilePanel === target);
          }
        });
      });
    });

    // Search & Filters
    $('foodSearchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      $('clearSearchBtn').classList.toggle('hidden', !state.search);
      renderFoodGrid();
    });
    $('clearSearchBtn').addEventListener('click', () => {
      state.search = '';
      $('foodSearchInput').value = '';
      $('clearSearchBtn').classList.add('hidden');
      renderFoodGrid();
    });
    $('foodSortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderFoodGrid();
    });
    $('categoryRow').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      state.category = chip.dataset.cat;
      $('categoryRow').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderFoodGrid();
    });

    // Meal filter in log
    $('mealFilterRow').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      state.mealFilter = chip.dataset.meal;
      $('mealFilterRow').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderLogList();
    });

    // Food Grid Event Delegation
    $('foodGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-food-action]');
      const card = e.target.closest('.food-card');
      if (!card) return;
      const foodId = card.dataset.foodId;
      const action = btn ? btn.dataset.foodAction : 'check';

      if (action === 'quick-add') {
        const food = getFoodById(foodId);
        if (!food) return;
        const unit = food.units[food.defaultUnitIndex || 0] || { grams: 100 };
        const hr = new Date().getHours();
        const meal = hr < 11 ? 'Breakfast' : hr < 16 ? 'Lunch' : hr < 19 ? 'Snacks' : 'Dinner';
        addFoodLog(food, unit.grams, meal);
      } else if (action === 'delete-custom') {
        state.customFoods = state.customFoods.filter((f) => f.id !== foodId);
        safeSave(STORAGE_CUSTOM, state.customFoods);
        renderFoodGrid();
        populateComboSelect();
        showToast('Custom food removed');
      } else {
        openFoodModal(foodId);
      }
    });

    // Log List Event Delegation
    $('logList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-log-action]');
      const row = e.target.closest('.log-item');
      if (!btn || !row) return;
      const uid = row.dataset.logId;
      const entries = state.logsByDate[state.date] || [];
      const idx = entries.findIndex((x) => x.uid === uid);
      if (idx === -1) return;

      const action = btn.dataset.logAction;
      if (action === 'del') {
        entries.splice(idx, 1);
      } else {
        const item = entries[idx];
        const food = getFoodById(item.foodId);
        const step = item.unitGrams || 50;
        const nextGrams = action === 'inc' ? item.grams + step : item.grams - step;
        if (nextGrams <= 0) {
          entries.splice(idx, 1);
        } else if (food) {
          item.grams = nextGrams;
          Object.assign(item, calcMacros(food, nextGrams));
        } else {
          const scale = nextGrams / Math.max(1, item.grams);
          item.grams = nextGrams;
          item.protein = round1(item.protein * scale);
          item.calories = Math.round(item.calories * scale);
          item.carbs = round1((item.carbs || 0) * scale);
          item.fat = round1((item.fat || 0) * scale);
        }
      }
      safeSave(STORAGE_LOGS, state.logsByDate);
      renderSummary();
      renderLogList();
      renderHistory();
    });

    // Copy Yesterday & Clear Day
    $('copyYesterdayBtn').addEventListener('click', () => {
      const yIso = shiftDate(state.date, -1);
      const yItems = state.logsByDate[yIso];
      if (!yItems || yItems.length === 0) {
        showToast('Kal ka koi log nahi mila');
        return;
      }
      const clones = yItems.map((it) => ({ ...it, uid: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}` }));
      state.logsByDate[state.date] = [...clones, ...(state.logsByDate[state.date] || [])];
      safeSave(STORAGE_LOGS, state.logsByDate);
      renderSummary(); renderLogList(); renderHistory();
      showToast('Yesterday meals copied!');
    });

    $('clearDayBtn').addEventListener('click', () => {
      if (!(state.logsByDate[state.date] || []).length) return;
      state.logsByDate[state.date] = [];
      safeSave(STORAGE_LOGS, state.logsByDate);
      renderSummary(); renderLogList(); renderHistory();
      showToast('Day log cleared');
    });

    // Food Modal Controls
    $('modalUnitSelect').addEventListener('change', () => {
      const unitGrams = Number($('modalUnitSelect').value) || 100;
      const count = Number($('modalCountInput').value) || 1;
      $('modalGramsInput').value = String(Math.round(unitGrams * count));
      updateFoodModalPreview();
    });
    const syncCountToGrams = () => {
      const unitGrams = Number($('modalUnitSelect').value) || 100;
      const count = Math.max(0.25, Number($('modalCountInput').value) || 1);
      $('modalGramsInput').value = String(Math.round(unitGrams * count));
      updateFoodModalPreview();
    };
    $('modalCountInput').addEventListener('input', syncCountToGrams);
    $('modalCountMinus').addEventListener('click', () => {
      const cur = Number($('modalCountInput').value) || 1;
      $('modalCountInput').value = String(Math.max(0.5, cur - 0.5));
      syncCountToGrams();
    });
    $('modalCountPlus').addEventListener('click', () => {
      const cur = Number($('modalCountInput').value) || 1;
      $('modalCountInput').value = String(cur + 0.5);
      syncCountToGrams();
    });
    $('modalGramsInput').addEventListener('input', updateFoodModalPreview);

    $('foodModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.activeModalFood) return;
      const grams = Math.max(1, Number($('modalGramsInput').value) || 1);
      const meal = $('modalMealSelect').value;
      addFoodLog(state.activeModalFood, grams, meal);
      $('foodModal').close();
    });

    // Custom Food Modal
    $('openCustomFoodBtn').addEventListener('click', () => $('customFoodModal').showModal());
    $('customFoodForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('cfName').value.trim();
      const emoji = $('cfEmoji').value.trim() || '🍽️';
      const label = $('cfServingLabel').value.trim() || '1 Serving';
      const grams = Math.max(1, Number($('cfGrams').value) || 100);
      const p = Number($('cfProtein').value) || 0;
      const cal = Number($('cfCalories').value) || 0;
      const carbs = Number($('cfCarbs').value) || 0;
      const fat = Number($('cfFat').value) || 0;

      const factor = 100 / grams;
      const newFood = {
        id: `custom_${Date.now()}`,
        name,
        hiName: 'Custom Food',
        aliases: name.toLowerCase(),
        emoji,
        category: 'custom',
        isCustom: true,
        per100g: {
          protein: round1(p * factor),
          calories: Math.round(cal * factor),
          carbs: round1(carbs * factor),
          fat: round1(fat * factor)
        },
        units: [
          { label, grams },
          { label: '100g', grams: 100 }
        ],
        defaultUnitIndex: 0
      };

      state.customFoods.unshift(newFood);
      safeSave(STORAGE_CUSTOM, state.customFoods);
      $('customFoodForm').reset();
      $('customFoodModal').close();
      renderFoodGrid();
      populateComboSelect();
      showToast(`Saved "${name}"!`);
    });

    // Goal Modal & Calculator
    const openGoalDialog = () => {
      $('targetProteinInput').value = String(state.goals.protein);
      $('targetCaloriesInput').value = String(state.goals.calories);
      $('goalModal').showModal();
    };
    $('openGoalCalcBtn').addEventListener('click', openGoalDialog);
    $('editTargetsBtn').addEventListener('click', openGoalDialog);
    $('historyOpenGoalBtn').addEventListener('click', openGoalDialog);

    $('computeGoalBtn').addEventListener('click', () => {
      const w = Number($('gcWeight').value) || 65;
      const h = Number($('gcHeight').value) || 170;
      const age = Number($('gcAge').value) || 22;
      const gender = $('gcGender').value;
      const act = Number($('gcActivity').value) || 1.55;
      const goal = $('gcGoal').value;

      // Mifflin-St Jeor BMR
      const bmr = (10 * w) + (6.25 * h) - (5 * age) + (gender === 'male' ? 5 : -161);
      let tdee = Math.round(bmr * act);
      if (goal === 'cut') tdee -= 400;
      if (goal === 'bulk') tdee += 300;
      const recProtein = Math.round(w * (goal === 'cut' ? 2.0 : goal === 'bulk' ? 1.8 : 1.6));

      $('targetProteinInput').value = String(recProtein);
      $('targetCaloriesInput').value = String(Math.max(1200, tdee));
      showToast(`Calculated: ${recProtein}g Protein, ${Math.max(1200, tdee)} kcal`);
    });

    $('goalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.goals = {
        protein: Math.max(20, Number($('targetProteinInput').value) || 120),
        calories: Math.max(800, Number($('targetCaloriesInput').value) || 2200)
      };
      safeSave(STORAGE_GOALS, state.goals);
      $('goalModal').close();
      renderSummary();
      renderHistory();
      showToast('Daily targets updated!');
    });

    // Combo Events
    $('addToComboBtn').addEventListener('click', () => {
      const id = $('comboFoodSelect').value;
      const grams = Math.max(1, Number($('comboGramsInput').value) || 50);
      state.comboItems.push({ id, grams });
      renderCombo();
    });
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = COMBO_PRESETS[btn.dataset.preset];
        if (!preset) return;
        state.comboItems = preset.map((p) => ({ ...p }));
        renderCombo();
      });
    });
    $('comboList').addEventListener('input', (e) => {
      if (!e.target.classList.contains('combo-item-grams')) return;
      const row = e.target.closest('.combo-item');
      const idx = Number(row.dataset.comboIdx);
      state.comboItems[idx].grams = Math.max(1, Number(e.target.value) || 1);
      renderCombo();
    });
    $('comboList').addEventListener('click', (e) => {
      const del = e.target.closest('[data-combo-del]');
      if (!del) return;
      state.comboItems.splice(Number(del.dataset.comboDel), 1);
      renderCombo();
    });
    $('logComboBtn').addEventListener('click', () => {
      if (!state.comboItems.length) return;
      const meal = $('comboMealSelect').value;
      let count = 0;
      for (const item of state.comboItems) {
        const food = getFoodById(item.id);
        if (!food) continue;
        const macros = calcMacros(food, item.grams);
        if (!state.logsByDate[state.date]) state.logsByDate[state.date] = [];
        state.logsByDate[state.date].unshift({
          uid: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          foodId: food.id,
          name: food.name,
          emoji: food.emoji || '🍽️',
          grams: Math.round(item.grams),
          unitGrams: Math.round(item.grams),
          meal,
          ...macros
        });
        count++;
      }
      safeSave(STORAGE_LOGS, state.logsByDate);
      renderSummary(); renderLogList(); renderHistory();
      showToast(`Combo added (${count} items) to ${meal}!`);
    });

    // Export / Import Backup
    $('exportDataBtn').addEventListener('click', () => {
      const payload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        goals: state.goals,
        customFoods: state.customFoods,
        logsByDate: state.logsByDate
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `desifit-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON downloaded!');
    });

    $('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (data.goals) state.goals = data.goals;
          if (Array.isArray(data.customFoods)) state.customFoods = data.customFoods;
          if (data.logsByDate && typeof data.logsByDate === 'object') state.logsByDate = data.logsByDate;
          safeSave(STORAGE_GOALS, state.goals);
          safeSave(STORAGE_CUSTOM, state.customFoods);
          safeSave(STORAGE_LOGS, state.logsByDate);
          renderSummary(); renderLogList(); renderFoodGrid(); populateComboSelect(); renderHistory();
          showToast('Backup restored!');
        } catch {
          showToast('Invalid backup file');
        }
      };
      reader.readAsText(file);
    });

    // Dialog close & light dismiss (backdrop click)
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => $(btn.dataset.closeDialog).close());
    });
    document.querySelectorAll('dialog.app-dialog').forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });

    // PWA Install Prompt & Guide
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      $('triggerInstallNowBtn').classList.remove('hidden');
    });

    const triggerNativeInstall = async () => {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        const res = await state.deferredPrompt.userChoice;
        if (res.outcome === 'accepted') {
          showToast('DesiFit Android App installing...');
          $('installModal').close();
        }
        state.deferredPrompt = null;
      } else {
        $('installModal').showModal();
      }
    };

    $('installAppBtn').addEventListener('click', triggerNativeInstall);
    $('openInstallHelpBtn').addEventListener('click', () => $('installModal').showModal());
    $('triggerInstallNowBtn').addEventListener('click', triggerNativeInstall);
  };

  // Service Worker Registration (only over http/https, silently skipped on file://)
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Boot
  applyTheme(state.theme);
  renderDate();
  renderSummary();
  renderLogList();
  renderFoodGrid();
  populateComboSelect();
  renderCombo();
  renderHistory();
  initEvents();
})();
