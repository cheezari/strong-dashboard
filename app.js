(() => {
  'use strict';

  // Explicit muscle group mapping for all 81 exercises in Strong log
  const EXERCISE_MUSCLES = {
    'Back Extension': 'Back',
    'Back Extension (Machine)': 'Back',
    'Back Extension (Plate Loaded)': 'Back',
    'Bayesian Curl (Single Arm)': 'Biceps',
    'Bench Press (Barbell)': 'Chest',
    'Bench Press (Dumbbell)': 'Chest',
    'Bent Over One Arm Row (Dumbbell)': 'Back',
    'Bent Over Row (Barbell)': 'Back',
    'Bent Over Row (Dumbbell)': 'Back',
    'Bicep Curl (Cable)': 'Biceps',
    'Bicep Curl (Dumbbell)': 'Biceps',
    'Bicep Curl (Machine)': 'Biceps',
    'Bulgarian Split Squat': 'Quads',
    'Bulgarian Split Squat (Plate Loaded)': 'Quads',
    'Cable Crossover': 'Chest',
    'Calf Press on Leg Press': 'Calves',
    'Calf Press on Seated Leg Press': 'Calves',
    'Chest Fly': 'Chest',
    'Chest Fly (Machine)': 'Chest',
    'Chest Press (Machine)': 'Chest',
    'Concentration Curl (Dumbbell)': 'Biceps',
    'Crunch': 'Core',
    'Crunch (Machine)': 'Core',
    'Deadlift (Barbell)': 'Back',
    'Decline Crunch': 'Core',
    'Face Pull (Cable)': 'Shoulders',
    'Goblet Squat (Kettlebell)': 'Quads',
    'Hack Squat': 'Quads',
    'Hammer Curl (Dumbbell)': 'Biceps',
    'Hip Abductor (Machine)': 'Glutes',
    'Hip Adductor (Machine)': 'Quads',
    'Hip Thrust (Barbell)': 'Glutes',
    'Incline Bench Press (Barbell)': 'Chest',
    'Incline Bench Press (Dumbbell)': 'Chest',
    'Incline Bench Press (Smith Machine)': 'Chest',
    'Incline Chest Press (Machine)': 'Chest',
    'Incline Row (Dumbbell)': 'Back',
    'Inverted Row (Bodyweight)': 'Back',
    'Iso-Lateral Chest Press (Machine)': 'Chest',
    'Iso-Lateral Row (Plate Loaded)': 'Back',
    'Lat Pulldown (Cable)': 'Back',
    'Lat Pulldown (Single Arm)': 'Back',
    'Lateral Raise (Cable)': 'Shoulders',
    'Lateral Raise (Dumbbell)': 'Shoulders',
    'Lateral Raise (Machine)': 'Shoulders',
    'Leg Extension (Machine)': 'Quads',
    'Leg Press': 'Quads',
    'Lunge (Dumbbell)': 'Quads',
    'Lying Leg Curl (Machine)': 'Hamstrings',
    'Overhead Press (Barbell)': 'Shoulders',
    'Preacher Curl (Barbell)': 'Biceps',
    'Preacher Curl (Dumbbell)': 'Biceps',
    'Preacher Curl (Machine)': 'Biceps',
    'Pull Up': 'Back',
    'Pull Up (Assisted)': 'Back',
    'Pullover (Dumbbell)': 'Back',
    'Push Up': 'Chest',
    'Reverse Fly (Machine)': 'Shoulders',
    'Romanian Deadlift (Barbell)': 'Hamstrings',
    'Romanian Deadlift (Dumbbell)': 'Hamstrings',
    'Running (Treadmill)': 'Cardio',
    'Seated Calf Raise (Machine)': 'Calves',
    'Seated Leg Curl (Machine)': 'Hamstrings',
    'Seated Leg Press (Machine)': 'Quads',
    'Seated Overhead Press (Dumbbell)': 'Shoulders',
    'Seated Palms Up Wrist Curl (Dumbbell)': 'Forearms',
    'Seated Row (Cable)': 'Back',
    'Seated Row (Machine)': 'Back',
    'Seated Wrist Extension': 'Forearms',
    'Shoulder Press (Machine)': 'Shoulders',
    'Shoulder Press (Plate Loaded)': 'Shoulders',
    'Skullcrusher (Dumbbell)': 'Triceps',
    'Squat (Barbell)': 'Quads',
    'Squat (Bodyweight)': 'Quads',
    'Standing Calf Raise (Bodyweight)': 'Calves',
    'Standing Calf Raise (Machine)': 'Calves',
    'T Bar Row': 'Back',
    'Triceps Extension': 'Triceps',
    'Triceps Extension (Cable)': 'Triceps',
    'Triceps Extension (Dumbbell)': 'Triceps',
    'Triceps Pushdown (Cable - Straight Bar)': 'Triceps',
  };

  function getMuscleGroup(exercise) {
    if (EXERCISE_MUSCLES[exercise]) return EXERCISE_MUSCLES[exercise];
    const name = (exercise || '').toLowerCase();
    if (/running|cycling|rowing|walk|stair|elliptical|cardio|swim/.test(name)) return 'Cardio';
    if (/calf/.test(name)) return 'Calves';
    if (/wrist|forearm|farmer/.test(name)) return 'Forearms';
    if (/crunch|plank|ab |abs |sit up|leg raise|russian twist|woodchop/.test(name)) return 'Core';
    if (/bicep|curl|hammer|preacher|bayesian/.test(name)) return 'Biceps';
    if (/tricep|skullcrusher|pushdown|dip/.test(name)) return 'Triceps';
    if (/romanian deadlift|rdl|leg curl|hamstring|good morning/.test(name)) return 'Hamstrings';
    if (/hip thrust|glute|abductor|kickback/.test(name)) return 'Glutes';
    if (/squat|leg press|leg extension|lunge|split squat|adductor/.test(name)) return 'Quads';
    if (/shoulder|overhead press|lateral raise|face pull|rear delt|reverse fly|shrug|upright row/.test(name)) return 'Shoulders';
    if (/bench|chest|pec|fly|push up|crossover/.test(name)) return 'Chest';
    if (/row|pulldown|pull up|chin up|deadlift|pullover|back extension|lat /.test(name)) return 'Back';
    return 'Other';
  }

  const MUSCLE_COLORS = {
    Back: '#3b82f6',
    Chest: '#f97316',
    Shoulders: '#a855f7',
    Quads: '#10b981',
    Hamstrings: '#14b8a6',
    Glutes: '#ec4899',
    Biceps: '#06b6d4',
    Triceps: '#eab308',
    Calves: '#84cc16',
    Core: '#f43f5e',
    Forearms: '#8b5cf6',
    Cardio: '#64748b',
    Other: '#94a3b8',
  };

  // App state
  const state = {
    allWorkouts: [],
    filteredWorkouts: [],
    latestDate: null,
    range: 'ALL',
    metric: 'e1rm',
    selectedExercise: '',
    exerciseSearch: '',
    heatmapYear: null,
    activeTab: 'workouts',
    tableSearch: '',
    prSort: 'recent',
    workoutsVisible: 25,
    sourceLabel: 'data.csv',
    selectedBlock: '',
    gymCostMonthly: 50,
  };

  const charts = {
    exercise: null,
    muscleBar: null,
    muscleShare: null,
    monthlyVolume: null,
    weeklyFreq: null,
  };

  // DOM refs
  const els = {
    datasetSubtitle: document.getElementById('dataset-subtitle'),
    rangeControl: document.getElementById('range-control'),
    metricControl: document.getElementById('metric-control'),
    csvFileInput: document.getElementById('csv-file-input'),
    themeToggle: document.getElementById('theme-toggle'),
    dropOverlay: document.getElementById('drop-overlay'),
    emptyState: document.getElementById('empty-state'),
    emptyReason: document.getElementById('empty-reason'),
    dashboardMain: document.getElementById('dashboard-main'),
    kpiWorkouts: document.getElementById('kpi-workouts'),
    kpiWorkoutsSub: document.getElementById('kpi-workouts-sub'),
    kpiSets: document.getElementById('kpi-sets'),
    kpiSetsSub: document.getElementById('kpi-sets-sub'),
    kpiVolume: document.getElementById('kpi-volume'),
    kpiVolumeSub: document.getElementById('kpi-volume-sub'),
    kpiDuration: document.getElementById('kpi-duration'),
    kpiDurationSub: document.getElementById('kpi-duration-sub'),
    gymCostInput: document.getElementById('gym-cost-input'),
    kpiCost: document.getElementById('kpi-cost'),
    kpiCostSub: document.getElementById('kpi-cost-sub'),
    blockSelect: document.getElementById('block-select'),
    blockSummary: document.getElementById('block-summary'),
    blockGrid: document.getElementById('block-grid'),
    bodymapSub: document.getElementById('bodymap-sub'),
    bodymapStats: document.getElementById('bodymap-stats'),
    bodymapFront: document.getElementById('bodymap-front'),
    bodymapBack: document.getElementById('bodymap-back'),
    heatmapYear: document.getElementById('heatmap-year'),
    heatmapSummary: document.getElementById('heatmap-summary'),
    heatmapGrid: document.getElementById('heatmap-grid'),
    heatmapTooltip: document.getElementById('heatmap-tooltip'),
    exerciseSearch: document.getElementById('exercise-search'),
    exerciseSelect: document.getElementById('exercise-select'),
    exBestE1rm: document.getElementById('ex-best-e1rm'),
    exBestWeight: document.getElementById('ex-best-weight'),
    exBestVolume: document.getElementById('ex-best-volume'),
    exSessions: document.getElementById('ex-sessions'),
    exLastDate: document.getElementById('ex-last-date'),
    exerciseChartEmpty: document.getElementById('exercise-chart-empty'),
    muscleBarSub: document.getElementById('muscle-bar-sub'),
    tabWorkouts: document.getElementById('tab-workouts'),
    tabPrs: document.getElementById('tab-prs'),
    panelWorkouts: document.getElementById('panel-workouts'),
    panelPrs: document.getElementById('panel-prs'),
    tableSearch: document.getElementById('table-search'),
    prSort: document.getElementById('pr-sort'),
    workoutsTbody: document.getElementById('workouts-tbody'),
    workoutsCount: document.getElementById('workouts-count'),
    workoutsShowMore: document.getElementById('workouts-show-more'),
    prsTbody: document.getElementById('prs-tbody'),
    prsCount: document.getElementById('prs-count'),
    dialog: document.getElementById('workout-dialog'),
    dialogTitle: document.getElementById('dialog-title'),
    dialogMeta: document.getElementById('dialog-meta'),
    dialogBody: document.getElementById('dialog-body'),
    dialogClose: document.getElementById('dialog-close'),
  };

  // Helpers
  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[ch]);
  }

  function parseNumber(val) {
    if (val === null || val === undefined || val === '') return null;
    const n = Number(val);
    return Number.isFinite(n) ? n : null;
  }

  function parseDurationSeconds(row) {
    const v6 = parseNumber(row['Workout Duration (s)']);
    if (v6 !== null) return v6;
    const v5 = row['Duration'];
    if (!v5) return 0;
    const str = String(v5).trim();
    if (/^\d+$/.test(str)) return Number(str);
    let total = 0;
    const h = str.match(/(\d+)\s*h/i);
    const m = str.match(/(\d+)\s*m/i);
    const s = str.match(/(\d+)\s*s/i);
    if (h) total += Number(h[1]) * 3600;
    if (m) total += Number(m[1]) * 60;
    if (s) total += Number(s[1]);
    return total;
  }

  function epley(weight, reps) {
    if (weight === null || weight <= 0 || reps === null || reps <= 0) return 0;
    if (reps === 1) return weight;
    return weight * (1 + reps / 30);
  }

  function formatWeight(kg) {
    if (kg === null || kg === undefined || !Number.isFinite(kg)) return '—';
    return Number.isInteger(kg) ? `${kg} kg` : `${kg.toFixed(1)} kg`;
  }

  function formatNumber(n, decimals = 0) {
    return Number(n).toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function formatDuration(seconds) {
    if (!seconds || seconds <= 0) return '—';
    const mins = Math.round(seconds / 60);
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }

  function parseLocalDate(dateStr) {
    const [datePart] = String(dateStr).split(/[ T]/);
    const [y, m, d] = datePart.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function toIsoDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatDisplayDate(isoDate) {
    const dt = parseLocalDate(isoDate);
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function getIsoWeekKey(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = (d.getDay() + 6) % 7; // Monday = 0
    d.setDate(d.getDate() - day + 3); // Thursday of current ISO week
    const firstThu = new Date(d.getFullYear(), 0, 4);
    const week = 1 + Math.round(((d - firstThu) / 86400000 - 3 + ((firstThu.getDay() + 6) % 7)) / 7);
    return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
  }

  function getMondayStart(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return d;
  }

  function themeColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      text: styles.getPropertyValue('--text').trim(),
      muted: styles.getPropertyValue('--text-muted').trim(),
      faint: styles.getPropertyValue('--text-faint').trim(),
      border: styles.getPropertyValue('--border').trim(),
      accent: styles.getPropertyValue('--accent').trim(),
      accentSoft: styles.getPropertyValue('--accent-soft').trim(),
      bgElevated: styles.getPropertyValue('--bg-elevated').trim(),
      positive: styles.getPropertyValue('--positive').trim(),
    };
  }

  // Theme management
  function initTheme() {
    const saved = localStorage.getItem('strong-dashboard-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      document.documentElement.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('strong-dashboard-theme', next);
    if (state.allWorkouts.length) renderChartsOnly();
  }

  // CSV parsing (supports Strong v6 & Strong v5 headers)
  function parseStrongRows(rawRows) {
    const workoutMap = new Map();

    for (const row of rawRows) {
      const dateRaw = (row['Date'] || '').trim();
      const exercise = (row['Exercise'] || row['Exercise Name'] || '').trim();
      if (!dateRaw || !exercise) continue;

      const workoutName = (row['Workout'] || row['Workout Name'] || 'Workout').trim();
      const durationS = parseDurationSeconds(row);
      const setLabel = String(row['Set'] ?? row['Set Order'] ?? '').trim();
      const weight = parseNumber(row['Weight (kg)'] ?? row['Weight']);
      const reps = parseNumber(row['Reps']);
      const rpe = parseNumber(row['RPE']);
      const distance = parseNumber(row['Distance (m)'] ?? row['Distance']);
      const setDuration = parseNumber(row['Duration (s)'] ?? row['Seconds']);
      const group = (row['Group'] || '').trim();
      const workoutNotes = (row['Workout Notes'] || row['Notes'] || '').trim();
      const exerciseNotes = (row['Exercise Notes'] || '').trim();

      const key = `${dateRaw}__${workoutName}`;
      if (!workoutMap.has(key)) {
        const isoDate = dateRaw.split(/[ T]/)[0];
        workoutMap.set(key, {
          key,
          dateRaw,
          isoDate,
          date: parseLocalDate(dateRaw),
          year: Number(isoDate.slice(0, 4)),
          month: isoDate.slice(0, 7),
          name: workoutName,
          durationS,
          notes: workoutNotes,
          sets: [],
          exercisesOrder: [],
          exerciseMap: new Map(),
          workingSets: 0,
          volume: 0,
        });
      }

      const w = workoutMap.get(key);
      if (durationS > w.durationS) w.durationS = durationS;
      if (workoutNotes && !w.notes) w.notes = workoutNotes;

      const isWarmup = setLabel.toUpperCase() === 'W';
      const setVolume = !isWarmup && weight !== null && reps !== null && weight > 0 && reps > 0
        ? weight * reps
        : 0;
      const setE1rm = !isWarmup && weight !== null && reps !== null && weight > 0 && reps > 0
        ? epley(weight, reps)
        : 0;

      const setObj = {
        exercise,
        muscle: getMuscleGroup(exercise),
        setLabel: setLabel || '1',
        isWarmup,
        weight,
        reps,
        rpe,
        distance,
        durationS: setDuration,
        group,
        volume: setVolume,
        e1rm: setE1rm,
        note: exerciseNotes,
      };

      w.sets.push(setObj);
      if (!isWarmup) {
        w.workingSets += 1;
        w.volume += setVolume;
      }

      if (!w.exerciseMap.has(exercise)) {
        w.exercisesOrder.push(exercise);
        w.exerciseMap.set(exercise, {
          name: exercise,
          muscle: setObj.muscle,
          group,
          note: exerciseNotes,
          sets: [],
        });
      }
      const exEntry = w.exerciseMap.get(exercise);
      if (exerciseNotes && !exEntry.note) exEntry.note = exerciseNotes;
      if (group && !exEntry.group) exEntry.group = group;
      exEntry.sets.push(setObj);
    }

    const workouts = Array.from(workoutMap.values()).sort((a, b) => a.date - b.date || a.dateRaw.localeCompare(b.dateRaw));
    return workouts;
  }

  function applyRangeFilter() {
    if (!state.allWorkouts.length) {
      state.filteredWorkouts = [];
      return;
    }
    if (state.range === 'ALL') {
      state.filteredWorkouts = state.allWorkouts.slice();
      return;
    }
    const anchor = new Date(state.latestDate.getFullYear(), state.latestDate.getMonth(), state.latestDate.getDate());
    const cutoff = new Date(anchor);
    if (state.range === '1M') cutoff.setMonth(cutoff.getMonth() - 1);
    else if (state.range === '3M') cutoff.setMonth(cutoff.getMonth() - 3);
    else if (state.range === '6M') cutoff.setMonth(cutoff.getMonth() - 6);
    else if (state.range === '1Y') cutoff.setFullYear(cutoff.getFullYear() - 1);
    else if (state.range === '2Y') cutoff.setFullYear(cutoff.getFullYear() - 2);
    state.filteredWorkouts = state.allWorkouts.filter((w) => w.date >= cutoff);
  }

  function getSpanWeeks(workouts) {
    if (!workouts.length) return 1;
    const minD = workouts[0].date;
    const maxD = workouts[workouts.length - 1].date;
    const days = Math.max(7, Math.round((maxD - minD) / 86400000) + 1);
    return days / 7;
  }

  function loadParsedData(workouts, sourceLabel) {
    if (!workouts.length) {
      showEmpty('No valid workouts found in that CSV. Make sure it is a Strong v5 or v6 export.');
      return;
    }
    state.allWorkouts = workouts;
    state.latestDate = workouts[workouts.length - 1].date;
    state.sourceLabel = sourceLabel;
    state.workoutsVisible = 25;

    const years = Array.from(new Set(workouts.map((w) => w.year))).sort((a, b) => b - a);
    state.heatmapYear = years[0];
    els.heatmapYear.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join('');

    const totalSets = workouts.reduce((sum, w) => sum + w.workingSets, 0);
    const firstIso = workouts[0].isoDate;
    const lastIso = workouts[workouts.length - 1].isoDate;
    els.datasetSubtitle.textContent = `${workouts.length} workouts · ${formatNumber(totalSets)} working sets · ${formatDisplayDate(firstIso)} – ${formatDisplayDate(lastIso)}`;

    els.emptyState.hidden = true;
    els.dashboardMain.hidden = false;

    applyRangeFilter();
    populateExerciseSelect();
    populateBlockSelect();
    renderAll();
  }

  function showEmpty(reason) {
    els.dashboardMain.hidden = true;
    els.emptyState.hidden = false;
    els.datasetSubtitle.textContent = 'No CSV loaded';
    if (reason) els.emptyReason.textContent = reason;
  }

  // Exercise stats helper
  function getExerciseCounts(workouts) {
    const counts = new Map();
    for (const w of workouts) {
      for (const s of w.sets) {
        if (s.isWarmup) continue;
        counts.set(s.exercise, (counts.get(s.exercise) || 0) + 1);
      }
    }
    return counts;
  }

  function populateExerciseSelect() {
    const counts = getExerciseCounts(state.filteredWorkouts);
    const q = state.exerciseSearch.trim().toLowerCase();
    const sorted = Array.from(counts.entries())
      .filter(([name]) => !q || name.toLowerCase().includes(q) || getMuscleGroup(name).toLowerCase().includes(q))
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    if (!sorted.length) {
      els.exerciseSelect.innerHTML = '<option value="">No matches in range</option>';
      return;
    }

    if (!state.selectedExercise || !counts.has(state.selectedExercise)) {
      state.selectedExercise = sorted[0][0];
    }

    els.exerciseSelect.innerHTML = sorted
      .map(([name, cnt]) => `<option value="${escapeHtml(name)}">${escapeHtml(name)} (${cnt} sets)</option>`)
      .join('');

    if (sorted.some(([name]) => name === state.selectedExercise)) {
      els.exerciseSelect.value = state.selectedExercise;
    } else {
      state.selectedExercise = sorted[0][0];
      els.exerciseSelect.value = state.selectedExercise;
    }
  }

  // Training Block grouping & tracker
  function buildTrainingBlocks(workouts) {
    // First pass: check suffix patterns for grouping like DB-A/DB-B or DAY 1/DAY 2
    const uniqueNames = Array.from(new Set(workouts.map((w) => w.name)));
    const suffixGroups = new Map();
    const suffixRegex = /^(.+?)[\s-]+([ABCD1234])$/i;
    for (const name of uniqueNames) {
      if (name.includes('(') && name.endsWith(')')) continue;
      const m = name.match(suffixRegex);
      if (m) {
        const prefix = m[1].trim();
        if (!suffixGroups.has(prefix)) suffixGroups.set(prefix, new Set());
        suffixGroups.get(prefix).add(name);
      }
    }

    const blocks = new Map();
    for (const w of workouts) {
      let blockName = w.name;
      let subName = w.name;
      const paren = w.name.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      if (paren) {
        blockName = paren[1].trim();
        subName = paren[2].trim();
      } else {
        const m = w.name.match(suffixRegex);
        if (m) {
          const prefix = m[1].trim();
          if (suffixGroups.get(prefix) && suffixGroups.get(prefix).size >= 2) {
            blockName = prefix;
            subName = m[2].toUpperCase();
          }
        }
      }

      if (!blocks.has(blockName)) {
        blocks.set(blockName, {
          name: blockName,
          workouts: [],
          subOrder: [],
          lastDate: w.isoDate,
          firstDate: w.isoDate,
        });
      }
      const b = blocks.get(blockName);
      b.workouts.push({ workout: w, subName });
      if (!b.subOrder.includes(subName)) b.subOrder.push(subName);
      if (w.isoDate > b.lastDate) b.lastDate = w.isoDate;
      if (w.isoDate < b.firstDate) b.firstDate = w.isoDate;
    }

    return Array.from(blocks.values()).sort((a, b) => b.lastDate.localeCompare(a.lastDate) || b.workouts.length - a.workouts.length);
  }

  function populateBlockSelect() {
    const blocks = buildTrainingBlocks(state.allWorkouts);
    if (!blocks.length) {
      els.blockSelect.innerHTML = '<option value="">No blocks</option>';
      return;
    }
    if (!state.selectedBlock || !blocks.some((b) => b.name === state.selectedBlock)) {
      state.selectedBlock = blocks[0].name;
    }
    els.blockSelect.innerHTML = blocks
      .map((b) => `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)} (${b.workouts.length} sessions)</option>`)
      .join('');
    els.blockSelect.value = state.selectedBlock;
  }

  function renderBlockTracker() {
    const blocks = buildTrainingBlocks(state.allWorkouts);
    const block = blocks.find((b) => b.name === state.selectedBlock);
    if (!block) {
      els.blockSummary.textContent = 'No training block data found.';
      els.blockGrid.innerHTML = '';
      return;
    }

    els.blockSummary.textContent = `${block.workouts.length} sessions · ${formatDisplayDate(block.firstDate)} – ${formatDisplayDate(block.lastDate)}`;

    // Group exercises by sub-session (e.g. Workout A, B, C) sorted cleanly
    const subOrderSorted = block.subOrder.slice().sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const cardsHtml = [];

    for (const subName of subOrderSorted) {
      const subWorkouts = block.workouts
        .filter((item) => item.subName === subName)
        .map((item) => item.workout)
        .sort((a, b) => a.date - b.date);

      if (!subWorkouts.length) continue;

      // Track last 2 sessions per exercise in this sub-workout
      const exHistory = new Map();
      const exOrder = [];
      for (const w of subWorkouts) {
        for (const exName of w.exercisesOrder) {
          const workingSets = w.exerciseMap.get(exName).sets.filter((s) => !s.isWarmup);
          if (!workingSets.length) continue;
          if (!exHistory.has(exName)) {
            exHistory.set(exName, []);
            exOrder.push(exName);
          }
          exHistory.get(exName).push({ isoDate: w.isoDate, sets: workingSets });
        }
      }

      const lastSubDate = subWorkouts[subWorkouts.length - 1].isoDate;
      const rowsHtml = exOrder.map((exName) => {
        const hist = exHistory.get(exName);
        const latest = hist[hist.length - 1];
        const prev = hist.length >= 2 ? hist[hist.length - 2] : null;

        const setsSummary = latest.sets.map((s) => {
          if (s.weight !== null && s.weight > 0 && s.reps !== null) {
            return `${formatWeight(s.weight)} × ${s.reps}`;
          }
          if (s.reps !== null) return `BW × ${s.reps}`;
          if (s.durationS !== null) return formatDuration(s.durationS);
          return '—';
        }).join(' · ');

        let deltaHtml = '';
        if (prev) {
          const latestBestE1rm = Math.max(...latest.sets.map((s) => s.e1rm || 0));
          const prevBestE1rm = Math.max(...prev.sets.map((s) => s.e1rm || 0));
          if (latestBestE1rm > 0 && prevBestE1rm > 0) {
            const diff = latestBestE1rm - prevBestE1rm;
            if (Math.abs(diff) >= 0.5) {
              const cls = diff > 0 ? 'delta-up' : 'delta-down';
              const sign = diff > 0 ? '+' : '';
              deltaHtml = `<span class="${cls}">${sign}${diff.toFixed(1)} kg e1RM</span>`;
            }
          }
        }

        return `
          <button type="button" class="block-ex-row" data-exercise="${escapeHtml(exName)}">
            <div class="block-ex-top">
              <span class="block-ex-name">${escapeHtml(exName)}</span>
              <span class="block-ex-date tabular">${escapeHtml(formatDisplayDate(latest.isoDate))}</span>
            </div>
            <div class="block-ex-sets">
              <span>${escapeHtml(setsSummary)}</span>
              ${deltaHtml}
            </div>
          </button>
        `;
      }).join('');

      cardsHtml.push(`
        <div class="block-subcard">
          <div class="block-subcard-head">
            <span>${escapeHtml(subName)}</span>
            <span>${subWorkouts.length}× · last ${escapeHtml(formatDisplayDate(lastSubDate))}</span>
          </div>
          <div class="block-ex-list">${rowsHtml}</div>
        </div>
      `);
    }

    els.blockGrid.innerHTML = cardsHtml.join('');
    els.blockGrid.querySelectorAll('.block-ex-row').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = btn.dataset.exercise;
        state.selectedExercise = ex;
        state.exerciseSearch = '';
        els.exerciseSearch.value = '';
        populateExerciseSelect();
        renderExerciseChart();
        document.getElementById('exercise-chart').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  // Rendering
  function renderAll() {
    renderKpis();
    renderHeatmap();
    renderExerciseChart();
    renderBlockTracker();
    renderBodyMap();
    renderMuscleCharts();
    renderTrendCharts();
    renderTables();
  }

  function renderChartsOnly() {
    renderExerciseChart();
    renderMuscleCharts();
    renderTrendCharts();
  }

  function renderKpis() {
    const ws = state.filteredWorkouts;
    const count = ws.length;
    const weeks = getSpanWeeks(ws);
    const totalSets = ws.reduce((s, w) => s + w.workingSets, 0);
    const totalVolKg = ws.reduce((s, w) => s + w.volume, 0);
    const durations = ws.map((w) => w.durationS).filter((d) => d > 0);
    const avgDur = durations.length ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;
    const totalHours = durations.reduce((a, b) => a + b, 0) / 3600;

    els.kpiWorkouts.textContent = formatNumber(count);
    els.kpiWorkoutsSub.textContent = `${(count / weeks).toFixed(1)} avg / week`;

    els.kpiSets.textContent = formatNumber(totalSets);
    els.kpiSetsSub.textContent = count ? `${(totalSets / count).toFixed(1)} avg / workout` : '—';

    const tonnes = totalVolKg / 1000;
    els.kpiVolume.textContent = `${formatNumber(tonnes, tonnes >= 100 ? 1 : 2)} t`;
    els.kpiVolumeSub.textContent = count ? `${formatNumber(Math.round(totalVolKg / count))} kg avg / workout` : '—';

    els.kpiDuration.textContent = formatDuration(avgDur);
    els.kpiDurationSub.textContent = `${formatNumber(totalHours, 1)} total hours`;

    renderCostKpi();
  }

  function renderCostKpi() {
    const ws = state.filteredWorkouts;
    const monthly = Math.max(0, Number(state.gymCostMonthly) || 0);
    let months = 1;
    if (state.range === '1M') months = 1;
    else if (state.range === '3M') months = 3;
    else if (state.range === '6M') months = 6;
    else if (state.range === '1Y') months = 12;
    else if (state.range === '2Y') months = 24;
    else if (ws.length) {
      const days = Math.max(1, Math.round((ws[ws.length - 1].date - ws[0].date) / 86400000) + 1);
      months = Math.max(1, Math.round(days / 30.4375));
    }

    const totalCost = monthly * months;
    const costPerWorkout = ws.length ? totalCost / ws.length : 0;

    els.kpiCost.textContent = `£${formatNumber(totalCost, totalCost % 1 === 0 ? 0 : 2)}`;
    els.kpiCostSub.textContent = ws.length
      ? `£${costPerWorkout.toFixed(2)} / workout (${months} mo)`
      : `${months} month${months === 1 ? '' : 's'}`;
  }

  // Consistency heatmap
  function renderHeatmap() {
    const year = Number(state.heatmapYear);
    if (!year) return;

    const byDate = new Map();
    for (const w of state.allWorkouts) {
      if (w.year !== year) continue;
      if (!byDate.has(w.isoDate)) byDate.set(w.isoDate, []);
      byDate.get(w.isoDate).push(w);
    }

    const yearWorkouts = state.allWorkouts.filter((w) => w.year === year);
    const activeWeeks = new Set(yearWorkouts.map((w) => getIsoWeekKey(w.date)));
    const allYearWeeks = [];
    const jan1 = new Date(year, 0, 1);
    const dec31 = new Date(year, 11, 31);
    const seenWeeks = new Set();
    for (let d = new Date(jan1); d <= dec31; d.setDate(d.getDate() + 1)) {
      const wk = getIsoWeekKey(d);
      if (!seenWeeks.has(wk)) {
        seenWeeks.add(wk);
        allYearWeeks.push(wk);
      }
    }
    let bestStreak = 0;
    let curStreak = 0;
    for (const wk of allYearWeeks) {
      if (activeWeeks.has(wk)) {
        curStreak += 1;
        if (curStreak > bestStreak) bestStreak = curStreak;
      } else {
        curStreak = 0;
      }
    }

    els.heatmapSummary.textContent = `${yearWorkouts.length} workouts · ${activeWeeks.size} active weeks · ${bestStreak}-week longest streak`;

    const maxSets = Math.max(1, ...Array.from(byDate.values()).map((arr) => arr.reduce((s, w) => s + w.workingSets, 0)));

    // Build grid from Monday of week containing Jan 1 through Sunday of week containing Dec 31
    const start = getMondayStart(jan1);
    const endDay = (dec31.getDay() + 6) % 7;
    const end = new Date(dec31);
    end.setDate(dec31.getDate() + (6 - endDay));

    const monthLabels = new Array(54).fill('');
    let prevMonth = -1;
    let weekIdx = 0;
    const cellsHtml = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dow = (d.getDay() + 6) % 7;
      if (dow === 0 && d > start) weekIdx += 1;

      const inYear = d.getFullYear() === year;
      if (inYear && d.getMonth() !== prevMonth) {
        monthLabels[weekIdx] = d.toLocaleDateString(undefined, { month: 'short' });
        prevMonth = d.getMonth();
      }

      if (!inYear) {
        cellsHtml.push('<button type="button" class="heatmap-cell is-empty" tabindex="-1" aria-hidden="true"></button>');
        continue;
      }

      const iso = toIsoDate(d);
      const dayWorkouts = byDate.get(iso) || [];
      if (!dayWorkouts.length) {
        cellsHtml.push(`<button type="button" class="heatmap-cell level-0" data-date="${iso}" tabindex="-1" aria-label="${iso}: Rest day"></button>`);
        continue;
      }

      const sets = dayWorkouts.reduce((s, w) => s + w.workingSets, 0);
      const ratio = sets / maxSets;
      let level = 1;
      if (ratio >= 0.75) level = 4;
      else if (ratio >= 0.5) level = 3;
      else if (ratio >= 0.25) level = 2;

      const label = `${formatDisplayDate(iso)}: ${dayWorkouts.map((w) => w.name).join(', ')} (${sets} sets)`;
      cellsHtml.push(
        `<button type="button" class="heatmap-cell has-workout level-${level}" data-date="${iso}" data-key="${escapeHtml(dayWorkouts[0].key)}" aria-label="${escapeHtml(label)}"></button>`
      );
    }

    const totalWeeks = weekIdx + 1;
    const monthHtml = Array.from({ length: totalWeeks }, (_, i) => `<span>${monthLabels[i] || ''}</span>`).join('');

    els.heatmapGrid.innerHTML = `
      <div class="heatmap-months" style="grid-template-columns: repeat(${totalWeeks}, 1fr)">${monthHtml}</div>
      <div class="heatmap-body">
        <div class="heatmap-days">
          <span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span>
        </div>
        <div class="heatmap-weeks" style="grid-template-columns: repeat(${totalWeeks}, minmax(10px, 1fr))">
          ${cellsHtml.join('')}
        </div>
      </div>
    `;

    // Tooltip & click handlers
    els.heatmapGrid.querySelectorAll('.heatmap-cell:not(.is-empty)').forEach((cell) => {
      cell.addEventListener('pointerenter', (e) => {
        const iso = cell.dataset.date;
        const list = byDate.get(iso) || [];
        if (!list.length) {
          els.heatmapTooltip.innerHTML = `<div class="tooltip-title">${escapeHtml(formatDisplayDate(iso))}</div><div class="tooltip-meta">Rest day</div>`;
        } else {
          const lines = list.map((w) => {
            const vol = `${formatNumber(Math.round(w.volume))} kg`;
            const dur = formatDuration(w.durationS);
            return `<div class="tooltip-title">${escapeHtml(w.name)}</div><div class="tooltip-meta">${w.workingSets} sets · ${vol} · ${dur}</div>`;
          }).join('');
          els.heatmapTooltip.innerHTML = `<div class="tooltip-meta">${escapeHtml(formatDisplayDate(iso))}</div>${lines}`;
        }
        els.heatmapTooltip.hidden = false;
        positionTooltip(e);
      });
      cell.addEventListener('pointermove', positionTooltip);
      cell.addEventListener('pointerleave', () => {
        els.heatmapTooltip.hidden = true;
      });
      if (cell.dataset.key) {
        cell.addEventListener('click', () => {
          const workout = state.allWorkouts.find((w) => w.key === cell.dataset.key);
          if (workout) openWorkoutDialog(workout);
        });
      }
    });
  }

  function positionTooltip(e) {
    const tt = els.heatmapTooltip;
    const pad = 12;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    const rect = tt.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 8) x = e.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 8) y = e.clientY - rect.height - pad;
    tt.style.left = `${x}px`;
    tt.style.top = `${y}px`;
  }

  // Exercise progression chart
  function computeExerciseSessions(exerciseName, workouts) {
    const sessions = [];
    for (const w of workouts) {
      const exSets = w.sets.filter((s) => s.exercise === exerciseName && !s.isWarmup);
      if (!exSets.length) continue;

      let bestE1rm = 0;
      let bestSet = null;
      let maxWeight = 0;
      let volume = 0;
      let reps = 0;

      for (const s of exSets) {
        if (s.e1rm > bestE1rm) {
          bestE1rm = s.e1rm;
          bestSet = s;
        }
        if ((s.weight || 0) > maxWeight) maxWeight = s.weight || 0;
        volume += s.volume;
        reps += s.reps || 0;
      }

      sessions.push({
        isoDate: w.isoDate,
        workoutName: w.name,
        setsCount: exSets.length,
        bestE1rm,
        bestSet,
        maxWeight,
        volume,
        reps,
      });
    }
    return sessions;
  }

  function renderExerciseChart() {
    const ex = state.selectedExercise;
    if (!ex) return;

    // All-time PR strip
    const allSessions = computeExerciseSessions(ex, state.allWorkouts);
    let prE1rm = 0;
    let prWeight = 0;
    let prVolume = 0;
    let prWeightSet = null;
    for (const s of allSessions) {
      if (s.bestE1rm > prE1rm) prE1rm = s.bestE1rm;
      if (s.maxWeight > prWeight) {
        prWeight = s.maxWeight;
        prWeightSet = s.bestSet;
      }
      if (s.volume > prVolume) prVolume = s.volume;
    }

    els.exBestE1rm.textContent = prE1rm > 0 ? formatWeight(Math.round(prE1rm * 10) / 10) : '—';
    els.exBestWeight.textContent = prWeight > 0 ? formatWeight(prWeight) : (prWeightSet && prWeightSet.reps ? `${prWeightSet.reps} reps` : '—');
    els.exBestVolume.textContent = prVolume > 0 ? `${formatNumber(Math.round(prVolume))} kg` : '—';
    els.exSessions.textContent = String(allSessions.length);
    els.exLastDate.textContent = allSessions.length ? formatDisplayDate(allSessions[allSessions.length - 1].isoDate) : '—';

    // Chart data respects time range filter
    const sessions = computeExerciseSessions(ex, state.filteredWorkouts);
    const colors = themeColors();

    if (charts.exercise) {
      charts.exercise.destroy();
      charts.exercise = null;
    }

    if (!sessions.length) {
      els.exerciseChartEmpty.hidden = false;
      return;
    }
    els.exerciseChartEmpty.hidden = true;

    const metricMeta = {
      e1rm: { label: 'Est. 1RM (kg)', key: 'bestE1rm', unit: 'kg' },
      maxWeight: { label: 'Top Weight (kg)', key: 'maxWeight', unit: 'kg' },
      volume: { label: 'Session Volume (kg)', key: 'volume', unit: 'kg' },
      reps: { label: 'Total Reps', key: 'reps', unit: 'reps' },
    }[state.metric];

    const labels = sessions.map((s) => formatDisplayDate(s.isoDate));
    const values = sessions.map((s) => Math.round(s[metricMeta.key] * 10) / 10);

    const ctx = document.getElementById('exercise-chart').getContext('2d');
    charts.exercise = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: metricMeta.label,
            data: values,
            borderColor: colors.accent,
            backgroundColor: colors.accentSoft,
            fill: true,
            tension: 0.25,
            borderWidth: 2,
            pointRadius: sessions.length > 50 ? 2 : 3.5,
            pointHoverRadius: 6,
            pointBackgroundColor: colors.accent,
            pointBorderColor: colors.bgElevated,
            pointBorderWidth: 1.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.bgElevated,
            titleColor: colors.text,
            bodyColor: colors.muted,
            borderColor: colors.border,
            borderWidth: 1,
            padding: 10,
            callbacks: {
              title: (items) => {
                const s = sessions[items[0].dataIndex];
                return `${formatDisplayDate(s.isoDate)} · ${s.workoutName}`;
              },
              label: (item) => {
                const s = sessions[item.dataIndex];
                const lines = [`${metricMeta.label}: ${formatNumber(item.parsed.y, metricMeta.key === 'bestE1rm' ? 1 : 0)} ${metricMeta.unit}`];
                if (s.bestSet && s.bestSet.weight > 0) {
                  lines.push(`Best set: ${formatWeight(s.bestSet.weight)} × ${s.bestSet.reps ?? 0}`);
                }
                lines.push(`Working sets: ${s.setsCount}`);
                return lines;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: colors.faint, maxTicksLimit: 9, font: { size: 11 } },
          },
          y: {
            beginAtZero: false,
            grid: { color: colors.border },
            ticks: {
              color: colors.faint,
              font: { size: 11 },
              callback: (v) => formatNumber(v),
            },
          },
        },
      },
    });
  }

  // SVG Body Map
  function renderBodyMap() {
    const ws = state.filteredWorkouts;
    const weeks = getSpanWeeks(ws);
    const bodyMuscles = ['Back', 'Chest', 'Shoulders', 'Quads', 'Hamstrings', 'Glutes', 'Biceps', 'Triceps', 'Calves', 'Core', 'Forearms'];
    const totals = new Map(bodyMuscles.map((m) => [m, 0]));

    for (const w of ws) {
      for (const s of w.sets) {
        if (s.isWarmup || !totals.has(s.muscle)) continue;
        totals.set(s.muscle, totals.get(s.muscle) + 1);
      }
    }

    els.bodymapSub.textContent = `Average working sets per week across Front & Back (${weeks.toFixed(0)} wks)`;

    function levelFor(avg) {
      if (avg <= 0) return 0;
      if (avg < 4) return 1;
      if (avg < 8) return 2;
      if (avg < 12) return 3;
      return 4;
    }

    const allRegions = document.querySelectorAll('.bm-region');
    allRegions.forEach((g) => {
      const m = g.dataset.muscle;
      const total = totals.get(m) || 0;
      const avg = total / weeks;
      const lvl = levelFor(avg);
      g.classList.remove('bm-0', 'bm-1', 'bm-2', 'bm-3', 'bm-4');
      g.classList.add(`bm-${lvl}`);

      g.onpointerenter = (e) => {
        els.heatmapTooltip.innerHTML = `<div class="tooltip-title">${escapeHtml(m)}</div><div class="tooltip-meta">${avg.toFixed(1)} sets / week · ${formatNumber(total)} total</div>`;
        els.heatmapTooltip.hidden = false;
        positionTooltip(e);
      };
      g.onpointermove = positionTooltip;
      g.onpointerleave = () => {
        els.heatmapTooltip.hidden = true;
      };
    });

    const sortedStats = bodyMuscles
      .map((m) => {
        const total = totals.get(m) || 0;
        const avg = total / weeks;
        return { muscle: m, total, avg, lvl: levelFor(avg) };
      })
      .sort((a, b) => b.avg - a.avg || a.muscle.localeCompare(b.muscle));

    els.bodymapStats.innerHTML = sortedStats.map((st) => `
      <div class="bm-stat-item">
        <span class="bm-stat-left">
          <span class="bm-stat-dot swatch bm-${st.lvl}"></span>
          <span>${escapeHtml(st.muscle)}</span>
        </span>
        <span class="bm-stat-val">${st.avg.toFixed(1)}/wk</span>
      </div>
    `).join('');
  }

  // Muscle group charts
  function renderMuscleCharts() {
    const ws = state.filteredWorkouts;
    const weeks = getSpanWeeks(ws);
    const counts = new Map();

    for (const w of ws) {
      for (const s of w.sets) {
        if (s.isWarmup || s.muscle === 'Cardio') continue;
        counts.set(s.muscle, (counts.get(s.muscle) || 0) + 1);
      }
    }

    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const labels = sorted.map(([m]) => m);
    const weeklyAvgs = sorted.map(([, c]) => Math.round((c / weeks) * 10) / 10);
    const totalSets = sorted.reduce((s, [, c]) => s + c, 0);
    const colorsList = labels.map((m) => MUSCLE_COLORS[m] || '#64748b');
    const c = themeColors();

    els.muscleBarSub.textContent = `Average working sets per week (${weeks.toFixed(0)} wks)`;

    if (charts.muscleBar) charts.muscleBar.destroy();
    charts.muscleBar = new Chart(document.getElementById('muscle-bar-chart').getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Avg sets / week',
            data: weeklyAvgs,
            backgroundColor: colorsList,
            borderRadius: 5,
            barPercentage: 0.72,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: c.bgElevated,
            titleColor: c.text,
            bodyColor: c.muted,
            borderColor: c.border,
            borderWidth: 1,
            callbacks: {
              label: (item) => {
                const raw = sorted[item.dataIndex][1];
                return `${item.parsed.x} sets / wk (${formatNumber(raw)} total)`;
              },
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: c.border },
            ticks: { color: c.faint, font: { size: 11 } },
          },
          y: {
            grid: { display: false },
            ticks: { color: c.muted, font: { size: 11.5 } },
          },
        },
      },
    });

    if (charts.muscleShare) charts.muscleShare.destroy();
    charts.muscleShare = new Chart(document.getElementById('muscle-share-chart').getContext('2d'), {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data: sorted.map(([, cnt]) => cnt),
            backgroundColor: colorsList,
            borderColor: c.bgElevated,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: c.muted,
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 10,
              font: { size: 11.5 },
            },
          },
          tooltip: {
            backgroundColor: c.bgElevated,
            titleColor: c.text,
            bodyColor: c.muted,
            borderColor: c.border,
            borderWidth: 1,
            callbacks: {
              label: (item) => {
                const pct = totalSets ? ((item.parsed / totalSets) * 100).toFixed(1) : '0.0';
                return ` ${item.label}: ${formatNumber(item.parsed)} sets (${pct}%)`;
              },
            },
          },
        },
      },
    });
  }

  // Training trends charts
  function renderTrendCharts() {
    const ws = state.filteredWorkouts;
    const c = themeColors();

    // Monthly volume & sets
    const byMonth = new Map();
    for (const w of ws) {
      if (!byMonth.has(w.month)) byMonth.set(w.month, { volume: 0, sets: 0 });
      const entry = byMonth.get(w.month);
      entry.volume += w.volume / 1000; // tonnes
      entry.sets += w.workingSets;
    }
    const months = Array.from(byMonth.keys()).sort();
    const monthLabels = months.map((m) => {
      const [y, mo] = m.split('-').map(Number);
      return new Date(y, mo - 1, 1).toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
    });

    if (charts.monthlyVolume) charts.monthlyVolume.destroy();
    charts.monthlyVolume = new Chart(document.getElementById('monthly-volume-chart').getContext('2d'), {
      data: {
        labels: monthLabels,
        datasets: [
          {
            type: 'bar',
            label: 'Volume (tonnes)',
            data: months.map((m) => Math.round(byMonth.get(m).volume * 10) / 10),
            backgroundColor: c.accentSoft,
            borderColor: c.accent,
            borderWidth: 1,
            borderRadius: 4,
            yAxisID: 'y',
          },
          {
            type: 'line',
            label: 'Working sets',
            data: months.map((m) => byMonth.get(m).sets),
            borderColor: c.positive,
            backgroundColor: c.positive,
            borderWidth: 2,
            tension: 0.3,
            pointRadius: months.length > 24 ? 1.5 : 3,
            yAxisID: 'y1',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: { color: c.muted, boxWidth: 10, boxHeight: 10, font: { size: 11 } },
          },
          tooltip: {
            backgroundColor: c.bgElevated,
            titleColor: c.text,
            bodyColor: c.muted,
            borderColor: c.border,
            borderWidth: 1,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: c.faint, maxTicksLimit: 10, font: { size: 11 } },
          },
          y: {
            position: 'left',
            beginAtZero: true,
            grid: { color: c.border },
            ticks: { color: c.faint, font: { size: 11 }, callback: (v) => `${v}t` },
          },
          y1: {
            position: 'right',
            beginAtZero: true,
            grid: { drawOnChartArea: false },
            ticks: { color: c.faint, font: { size: 11 } },
          },
        },
      },
    });

    // Weekly frequency
    const byWeek = new Map();
    for (const w of ws) {
      const wk = getIsoWeekKey(w.date);
      byWeek.set(wk, (byWeek.get(wk) || 0) + 1);
    }
    const weeksSorted = Array.from(byWeek.keys()).sort();

    if (charts.weeklyFreq) charts.weeklyFreq.destroy();
    charts.weeklyFreq = new Chart(document.getElementById('weekly-freq-chart').getContext('2d'), {
      type: 'bar',
      data: {
        labels: weeksSorted.map((wk) => wk.replace('-W', ' W')),
        datasets: [
          {
            label: 'Workouts',
            data: weeksSorted.map((wk) => byWeek.get(wk)),
            backgroundColor: c.accent,
            borderRadius: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: c.bgElevated,
            titleColor: c.text,
            bodyColor: c.muted,
            borderColor: c.border,
            borderWidth: 1,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: c.faint, maxTicksLimit: 10, font: { size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: c.border },
            ticks: { color: c.faint, stepSize: 1, font: { size: 11 } },
          },
        },
      },
    });
  }

  // Tables
  function renderTables() {
    renderWorkoutsTable();
    renderPrsTable();
  }

  function renderWorkoutsTable() {
    const q = state.tableSearch.trim().toLowerCase();
    const list = state.filteredWorkouts
      .slice()
      .reverse()
      .filter((w) => !q
        || w.name.toLowerCase().includes(q)
        || w.isoDate.includes(q)
        || w.exercisesOrder.some((ex) => ex.toLowerCase().includes(q)));

    const visible = list.slice(0, state.workoutsVisible);
    els.workoutsTbody.innerHTML = visible.map((w) => `
      <tr class="clickable" data-key="${escapeHtml(w.key)}" tabindex="0">
        <td class="cell-muted tabular">${escapeHtml(formatDisplayDate(w.isoDate))}</td>
        <td class="cell-primary">${escapeHtml(w.name)}</td>
        <td class="num cell-muted">${formatDuration(w.durationS)}</td>
        <td class="num">${w.exercisesOrder.length}</td>
        <td class="num">${w.workingSets}</td>
        <td class="num">${w.volume > 0 ? `${formatNumber(Math.round(w.volume))} kg` : '—'}</td>
      </tr>
    `).join('') || '<tr><td colspan="6" class="cell-muted" style="text-align:center;padding:24px">No matching workouts.</td></tr>';

    els.workoutsCount.textContent = `Showing ${visible.length} of ${list.length} workouts`;
    els.workoutsShowMore.hidden = visible.length >= list.length;

    els.workoutsTbody.querySelectorAll('tr.clickable').forEach((tr) => {
      const open = () => {
        const w = state.allWorkouts.find((item) => item.key === tr.dataset.key);
        if (w) openWorkoutDialog(w);
      };
      tr.addEventListener('click', open);
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderPrsTable() {
    const q = state.tableSearch.trim().toLowerCase();
    const prMap = new Map();

    for (const w of state.allWorkouts) {
      for (const s of w.sets) {
        if (s.isWarmup) continue;
        if (!prMap.has(s.exercise)) {
          prMap.set(s.exercise, {
            exercise: s.exercise,
            muscle: s.muscle,
            bestWeight: 0,
            bestE1rm: 0,
            bestSetLabel: '—',
            bestDate: w.isoDate,
            lastDate: w.isoDate,
            sessions: new Set(),
          });
        }
        const entry = prMap.get(s.exercise);
        entry.sessions.add(w.key);
        if (w.isoDate > entry.lastDate) entry.lastDate = w.isoDate;
        if ((s.weight || 0) > entry.bestWeight) entry.bestWeight = s.weight || 0;
        if (s.e1rm > entry.bestE1rm) {
          entry.bestE1rm = s.e1rm;
          entry.bestSetLabel = s.weight !== null && s.reps !== null ? `${formatWeight(s.weight)} × ${s.reps}` : '—';
          entry.bestDate = w.isoDate;
        }
      }
    }

    const rows = Array.from(prMap.values())
      .filter((r) => !q || r.exercise.toLowerCase().includes(q) || r.muscle.toLowerCase().includes(q));

    rows.sort((a, b) => {
      if (state.prSort === 'e1rm') return b.bestE1rm - a.bestE1rm;
      if (state.prSort === 'weight') return b.bestWeight - a.bestWeight;
      if (state.prSort === 'sessions') return b.sessions.size - a.sessions.size;
      if (state.prSort === 'name') return a.exercise.localeCompare(b.exercise);
      return b.lastDate.localeCompare(a.lastDate);
    });

    els.prsTbody.innerHTML = rows.map((r) => `
      <tr class="clickable" data-exercise="${escapeHtml(r.exercise)}" tabindex="0" title="View progression chart for ${escapeHtml(r.exercise)}">
        <td class="cell-primary">${escapeHtml(r.exercise)}</td>
        <td><span class="pill">${escapeHtml(r.muscle)}</span></td>
        <td class="num">${r.bestWeight > 0 ? formatWeight(r.bestWeight) : '—'}</td>
        <td class="num">${r.bestE1rm > 0 ? formatWeight(Math.round(r.bestE1rm * 10) / 10) : '—'}</td>
        <td class="num cell-muted">${escapeHtml(r.bestSetLabel)}</td>
        <td class="num cell-muted">${escapeHtml(formatDisplayDate(r.bestDate))}</td>
      </tr>
    `).join('') || '<tr><td colspan="6" class="cell-muted" style="text-align:center;padding:24px">No matching exercises.</td></tr>';

    els.prsCount.textContent = `${rows.length} exercises · click any row to load its progression chart`;

    els.prsTbody.querySelectorAll('tr.clickable').forEach((tr) => {
      const select = () => {
        const ex = tr.dataset.exercise;
        state.selectedExercise = ex;
        state.exerciseSearch = '';
        els.exerciseSearch.value = '';
        populateExerciseSelect();
        renderExerciseChart();
        document.getElementById('exercise-chart').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      tr.addEventListener('click', select);
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });
  }

  // Workout detail dialog
  function openWorkoutDialog(workout) {
    els.dialogTitle.textContent = workout.name;
    els.dialogMeta.textContent = `${formatDisplayDate(workout.isoDate)} · ${formatDuration(workout.durationS)} · ${workout.workingSets} working sets · ${formatNumber(Math.round(workout.volume))} kg volume`;

    const parts = [];
    if (workout.notes) {
      parts.push(`<div class="workout-note">${escapeHtml(workout.notes)}</div>`);
    }

    for (const exName of workout.exercisesOrder) {
      const ex = workout.exerciseMap.get(exName);
      const setRows = ex.sets.map((s) => {
        const upper = s.setLabel.toUpperCase();
        let badgeClass = 'set-badge';
        if (upper === 'W') badgeClass += ' is-warmup';
        else if (upper === 'F') badgeClass += ' is-failure';
        else if (upper === 'D') badgeClass += ' is-drop';

        let detail = '—';
        if (s.distance !== null && s.durationS !== null) {
          detail = `${formatNumber(s.distance)} m · ${formatDuration(s.durationS)}`;
        } else if (s.weight !== null && s.reps !== null) {
          detail = `${formatWeight(s.weight)} × ${s.reps}`;
        } else if (s.reps !== null) {
          detail = `BW × ${s.reps}`;
        } else if (s.durationS !== null) {
          detail = formatDuration(s.durationS);
        }

        const rpeText = s.rpe !== null ? `RPE ${s.rpe}` : '';
        const e1rmText = !s.isWarmup && s.e1rm > 0 ? `e1RM ${formatWeight(Math.round(s.e1rm * 10) / 10)}` : '';

        return `
          <tr>
            <td style="width:42px"><span class="${badgeClass}">${escapeHtml(s.setLabel)}</span></td>
            <td>${escapeHtml(detail)}</td>
            <td style="text-align:right;color:var(--text-faint)">${escapeHtml([rpeText, e1rmText].filter(Boolean).join(' · '))}</td>
          </tr>
        `;
      }).join('');

      const groupPill = ex.group ? `<span class="pill">SS ${escapeHtml(ex.group)}</span>` : '';
      const noteHtml = ex.note ? `<div class="ex-note">${escapeHtml(ex.note)}</div>` : '';

      parts.push(`
        <div class="ex-block">
          <div class="ex-block-header">
            <span>${escapeHtml(ex.name)}</span>
            <span class="ex-block-meta">${groupPill}<span class="pill">${escapeHtml(ex.muscle)}</span></span>
          </div>
          <table class="set-list"><tbody>${setRows}</tbody></table>
          ${noteHtml}
        </div>
      `);
    }

    els.dialogBody.innerHTML = parts.join('');
    if (typeof els.dialog.showModal === 'function') {
      els.dialog.showModal();
    }
  }

  // CSV loading
  function parseCsvText(csvText, sourceLabel) {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (!results.data || !results.data.length) {
          showEmpty('The CSV file appears to be empty.');
          return;
        }
        const workouts = parseStrongRows(results.data);
        loadParsedData(workouts, sourceLabel);
      },
      error: (err) => {
        showEmpty(`Failed to parse CSV: ${err.message}`);
      },
    });
  }

  function handleFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => parseCsvText(String(reader.result || ''), file.name);
    reader.onerror = () => showEmpty('Could not read the selected file.');
    reader.readAsText(file);
  }

  async function tryAutoLoad() {
    try {
      const res = await fetch('./data.csv', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      parseCsvText(text, 'data.csv');
    } catch {
      showEmpty('Drop a Strong export CSV anywhere on this page, or click "Choose CSV File" to explore your workouts locally.');
    }
  }

  // Wire up events
  function bindEvents() {
    els.themeToggle.addEventListener('click', toggleTheme);

    els.rangeControl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-range]');
      if (!btn) return;
      state.range = btn.dataset.range;
      state.workoutsVisible = 25;
      els.rangeControl.querySelectorAll('button').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyRangeFilter();
      populateExerciseSelect();
      renderAll();
    });

    els.metricControl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-metric]');
      if (!btn) return;
      state.metric = btn.dataset.metric;
      els.metricControl.querySelectorAll('button').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderExerciseChart();
    });

    els.heatmapYear.addEventListener('change', () => {
      state.heatmapYear = Number(els.heatmapYear.value);
      renderHeatmap();
    });

    els.exerciseSearch.addEventListener('input', () => {
      state.exerciseSearch = els.exerciseSearch.value;
      populateExerciseSelect();
      renderExerciseChart();
    });

    els.exerciseSelect.addEventListener('change', () => {
      state.selectedExercise = els.exerciseSelect.value;
      renderExerciseChart();
    });

    els.blockSelect.addEventListener('change', () => {
      state.selectedBlock = els.blockSelect.value;
      renderBlockTracker();
    });

    els.gymCostInput.addEventListener('input', () => {
      const val = Math.max(0, Number(els.gymCostInput.value) || 0);
      state.gymCostMonthly = val;
      localStorage.setItem('strong-dashboard-gym-cost', String(val));
      renderCostKpi();
    });

    els.tabWorkouts.addEventListener('click', () => switchTab('workouts'));
    els.tabPrs.addEventListener('click', () => switchTab('prs'));

    els.tableSearch.addEventListener('input', () => {
      state.tableSearch = els.tableSearch.value;
      state.workoutsVisible = 25;
      renderTables();
    });

    els.prSort.addEventListener('change', () => {
      state.prSort = els.prSort.value;
      renderPrsTable();
    });

    els.workoutsShowMore.addEventListener('click', () => {
      state.workoutsVisible += 25;
      renderWorkoutsTable();
    });

    els.csvFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleFile(file);
      e.target.value = '';
    });

    els.dialogClose.addEventListener('click', () => els.dialog.close());
    els.dialog.addEventListener('click', (e) => {
      if (e.target === els.dialog) els.dialog.close();
    });

    // Global drag-and-drop CSV upload
    let dragDepth = 0;
    window.addEventListener('dragenter', (e) => {
      e.preventDefault();
      dragDepth += 1;
      els.dropOverlay.classList.add('is-visible');
    });
    window.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    window.addEventListener('dragleave', () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) els.dropOverlay.classList.remove('is-visible');
    });
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      dragDepth = 0;
      els.dropOverlay.classList.remove('is-visible');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    const isWorkouts = tab === 'workouts';
    els.tabWorkouts.classList.toggle('is-active', isWorkouts);
    els.tabWorkouts.setAttribute('aria-selected', String(isWorkouts));
    els.tabPrs.classList.toggle('is-active', !isWorkouts);
    els.tabPrs.setAttribute('aria-selected', String(!isWorkouts));
    els.panelWorkouts.hidden = !isWorkouts;
    els.panelPrs.hidden = isWorkouts;
    els.prSort.hidden = isWorkouts;
  }

  const savedCost = localStorage.getItem('strong-dashboard-gym-cost');
  if (savedCost !== null && Number.isFinite(Number(savedCost))) {
    state.gymCostMonthly = Math.max(0, Number(savedCost));
    els.gymCostInput.value = String(state.gymCostMonthly);
  }

  initTheme();
  bindEvents();
  tryAutoLoad();
})();
