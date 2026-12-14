/* ============================================================
   MISTERIOS BLOCK 2026 — SCRIPT.JS (ПОЛНЫЙ ФИКС + ТЕМЫ)
   ============================================================ */

(function() {
  'use strict';

  const CONFIG = {
    ROWS: 8, COLS: 8, STORAGE_KEY: 'misteriosBlock_v1_save',
    SOUND_KEY: 'misterios_sound', SKIN_KEY: 'misterios_skin', THEME_KEY: 'misterios_theme',
    TOP_KEY: 'misterios_top_scores', PET_KEY: 'misterios_pets',
    EXCHANGE_RATE: 10, XP_BASE: 100, XP_GROWTH: 1.35, TOAST_DURATION: 2500, MAX_HISTORY: 10, MAX_TOP: 10,
    ADMIN_CODES: {
      'MisteriosAdmin2026': { silver: 10000, msg: '✅ Код принят! +10 000 серебра!' },
      'Tess1kTOP': { score: 99999, silver: 50000, msg: '👑 Код разработчика!' },
      'DipsyTOP': { silver: 5000, xp: 1000, msg: '🐾 Код Дипси!' },
      'DipsyTheme': { silver: 500, xp: 200, unlockTheme: 'theme-dipsy', msg: '✨ Тема от Дипси получена!' }
    }
  };

  const QUESTS_DATA = {
    daily: [
      { id: 'd_lines_10', text: 'Собери 10 линий', target: 10, type: 'lines', rewardSilver: 50, rewardXp: 20 },
      { id: 'd_score_500', text: 'Набери 500 очков', target: 500, type: 'score', rewardSilver: 30, rewardXp: 15 },
      { id: 'd_game_1', text: 'Сыграй 1 матч', target: 1, type: 'games', rewardSilver: 20, rewardXp: 10 }
    ],
    long: [
      { id: 'l_lines_100', text: 'Собери 100 линий', target: 100, type: 'lines', rewardSilver: 300, rewardXp: 100 },
      { id: 'l_score_10000', text: 'Набери 10 000 очков', target: 10000, type: 'score', rewardSilver: 500, rewardXp: 200 }
    ]
  };

  const MEGA_CHALLENGES = [
    { id: 'mega_lines_5_60', text: 'Собери 5 линий за 60 сек', type: 'lines', target: 5, time: 60, reward: { silver: 100, xp: 50 } },
    { id: 'mega_score_2000', text: 'Набери 2000 очков', type: 'score', target: 2000, time: 0, reward: { silver: 150, xp: 75 } },
    { id: 'mega_combo_3', text: 'Сделай комбо ×3', type: 'combo', target: 3, time: 0, reward: { silver: 120, xp: 60 } },
    { id: 'mega_special_5', text: 'Активируй 5 спецклеток', type: 'special', target: 5, time: 0, reward: { silver: 100, xp: 50 } },
    { id: 'mega_lines_10', text: 'Собери 10 линий', type: 'lines', target: 10, time: 0, reward: { silver: 200, xp: 100 } }
  ];

  const RANKS = [ { minLevel: 1, name: 'НОВИЧОК' }, { minLevel: 5, name: 'УЧЕНИК' }, { minLevel: 10, name: 'ЗНАЮЩИЙ' }, { minLevel: 20, name: 'МАСТЕР' }, { minLevel: 50, name: 'ЛЕГЕНДА' } ];

  const UPGRADES = [
    { id: 'pointBonus', icon: '◆', name: 'Бонус очков', desc: '+15% очков за линию', maxLevel: 5, baseCost: 3, costGrowth: 2.2 },
    { id: 'startSilver', icon: '●', name: 'Стартовое серебро', desc: '+2 серебра при старте', maxLevel: 5, baseCost: 4, costGrowth: 2.5 },
    { id: 'hintCell', icon: '◈', name: 'Умная подсказка', desc: 'Подсвечивает клетку', maxLevel: 5, baseCost: 5, costGrowth: 2.0 },
    { id: 'xpBoost', icon: '⭐', name: 'XP-бустер', desc: '+10% XP за линии', maxLevel: 5, baseCost: 6, costGrowth: 2.3 },
    { id: 'lineBonus', icon: '✚', name: 'Бонус линий', desc: '+1 очко за каждую линию', maxLevel: 5, baseCost: 4, costGrowth: 2.4 },
    { id: 'luckyBoost', icon: '🍀', name: 'Удача', desc: '+10% к призам крутки', maxLevel: 3, baseCost: 8, costGrowth: 2.6 },
    { id: 'petDiscount', icon: '🐾', name: 'Скидка питомцу', desc: '-10% стоимости кормления', maxLevel: 5, baseCost: 7, costGrowth: 2.4 }
  ];

  const SKINS = [
    { id: 'skin-default', icon: '🎨', name: 'Классика', desc: 'Стандартные цвета', cost: 0 },
    { id: 'skin-neon',    icon: '⚡', name: 'Неон', desc: 'Светящиеся клетки', cost: 50 },
    { id: 'skin-wood',    icon: '🪵', name: 'Неоновое дерево', desc: 'Огонь и дерево', cost: 50 },
    { id: 'skin-cosmos',  icon: '🌌', name: 'Космос', desc: 'Фиолетовые клетки', cost: 100 },
    { id: 'skin-matrix',  icon: '🟩', name: 'Матрица', desc: 'Зеленый код', cost: 100 },
    { id: 'skin-sunset',  icon: '🌅', name: 'Закат', desc: 'Розово-оранжевый', cost: 100 }
  ];

  const THEMES = [
    { id: 'theme-default',   icon: '🌙', name: 'Темная', desc: 'Классическая тема', cost: 0 },
    { id: 'theme-cyberpunk', icon: '🟣', name: 'Киберпанк', desc: 'Неоновые цвета', cost: 150 },
    { id: 'theme-mint',      icon: '🌿', name: 'Мятная', desc: 'Светлая и уютная', cost: 150 },
    { id: 'theme-vampire',   icon: '🩸', name: 'Вампирская', desc: 'Кроваво-красная', cost: 200 },
    { id: 'theme-gold',      icon: '👑', name: 'Золотая', desc: 'Королевская роскошь', cost: 200 },
    { id: 'theme-ocean',     icon: '🌊', name: 'Океанская', desc: 'Глубины моря', cost: 200 },
    { id: 'theme-dipsy',     icon: '✨', name: 'Тема от Дипси', desc: 'Космос и звезды', cost: 0 }
  ];

  const PETS = [
    { id: 'cat',    icon: '🐱', name: 'Котик',    desc: 'Мурлычет и приносит серебро', cost: 100 },
    { id: 'dog',    icon: '🐶', name: 'Пёсик',    desc: 'Верный друг', cost: 100 },
    { id: 'rabbit', icon: '🐰', name: 'Кролик',   desc: 'Прыгает по клеткам', cost: 100 },
    { id: 'fox',    icon: '🦊', name: 'Лисёнок',  desc: 'Хитрый помощник', cost: 100 },
    { id: 'panda',  icon: '🐼', name: 'Панда',    desc: 'Спокойный и мудрый', cost: 100 },
    { id: 'dragon', icon: '🐲', name: 'Дракончик',desc: 'Редкий и огнедышащий', cost: 100 },
    { id: 'phoenix',icon: '🦅', name: 'Феникс',   desc: 'Возрождается из линий', cost: 100 },
    { id: 'unicorn',icon: '🦄', name: 'Единорог', desc: 'Легендарный питомец', cost: 100 },
    { id: 'dipsy',  icon: '😺', name: 'Дипси',    desc: 'Особенная кошкодевочка', cost: 250 }
  ];

  const ACCESSORIES = [
    { id: 'hat',    icon: '🎩', name: 'Цилиндр',   cost: 50,  slot: 'hat' },
    { id: 'bow',    icon: '🎀', name: 'Бантик',    cost: 30,  slot: 'neck' },
    { id: 'glasses',icon: '🕶️', name: 'Очки',      cost: 80,  slot: 'face' },
    { id: 'crown',  icon: '👑', name: 'Корона',    cost: 200, slot: 'hat' },
    { id: 'scarf',  icon: '🧣', name: 'Шарф',      cost: 60,  slot: 'neck' },
    { id: 'wings',  icon: '🪽', name: 'Крылья',    cost: 300, slot: 'back' }
  ];

  const ACH_CATEGORIES = [
    { id: 'lines',      name: 'Линии',       icon: '▤', thresholds: [1,5,10,25,50,100,250,500,1000,2500,5000,10000], types: ['totalLines'] },
    { id: 'score',      name: 'Очки',        icon: '●', thresholds: [100,500,1000,5000,10000,25000,50000,100000,250000,500000,1000000,5000000], types: ['totalScore'] },
    { id: 'level',      name: 'Уровень',     icon: '★', thresholds: [2,3,5,10,15,20,25,30,40,50,75,100], types: ['level'] },
    { id: 'combo',      name: 'Комбо',       icon: '✚', thresholds: [2,3,4,5,6,8,10,12,15,20,25,50], types: ['bestCombo'] },
    { id: 'upgrades',   name: 'Улучшения',   icon: '▲', thresholds: [1,2,3,4,5,7,10,15,20,25,30,50], types: ['upgradesBought'] },
    { id: 'skins',      name: 'Скины',       icon: '🎨', thresholds: [1,2,3,4,5,6], types: ['skinsBought'] },
    { id: 'themes',     name: 'Темы',        icon: '🟣', thresholds: [1,2,3,4,5,6], types: ['themesBought'] },
    { id: 'campaign',   name: 'Кампания',    icon: '🏆', thresholds: [1,2,3,5,7,10,15,20,30,50,75,100], types: ['campaignMaxLevel'] },
    { id: 'battles',    name: 'Бои',         icon: '⚔', thresholds: [1,2,3,5,10,15,20,30,50,75,100,150], types: ['botWins'] },
    { id: 'games',      name: 'Матчи',       icon: '🎮', thresholds: [1,5,10,25,50,100,200,300,500,750,1000,2000], types: ['gamesPlayed'] },
    { id: 'silver',     name: 'Серебро',     icon: '◆', thresholds: [100,500,1000,5000,10000,25000,50000,100000,250000,500000,1000000,5000000], types: ['silver'] },
    { id: 'petLevel',   name: 'Питомец',     icon: '🐾', thresholds: [2,3,4,5,6,7,8,10,12,15], types: ['petLevel'] },
    { id: 'petFed',     name: 'Кормления',   icon: '🍖', thresholds: [1,5,10,25,50,100,200,300,500,1000], types: ['petFed'] },
    { id: 'petsOwned',  name: 'Коллекция',   icon: '🐾', thresholds: [1,2,3,4,5,6,7,8,9], types: ['petsOwned'] },
    { id: 'dailyStreak',name: 'Стрик',       icon: '📅', thresholds: [2,3,4,5,7,10,14,21,30,60,100], types: ['loginStreak'] },
    { id: 'quests',     name: 'Квесты',      icon: '▤', thresholds: [1,3,5,10,20,30,50,75,100,150], types: ['questsClaimed'] },
    { id: 'ach',        name: 'Награды',     icon: '★', thresholds: [5,10,20,30,50,75,100,125,150,175,200,225,250], types: ['achClaimed'] },
    { id: 'spent',      name: 'Траты',       icon: '💸', thresholds: [10,50,100,250,500,1000,2500,5000,10000,25000], types: ['silverSpent'] },
    { id: 'zen',        name: 'Zen',         icon: '🧘', thresholds: [1,5,10,25,50,100], types: ['zenLines'] },
    { id: 'exchange',   name: 'Обмен',       icon: '⇄', thresholds: [10,50,100,250,500,1000,2500,5000], types: ['exchangeCount'] },
    { id: 'lucky',      name: 'Удача',       icon: '🍀', thresholds: [1,3,5,10,25,50,100], types: ['luckySpins'] },
    { id: 'special',    name: 'Спецклетки',  icon: '💣', thresholds: [1,5,10,25,50,100,200,500], types: ['specialActivated'] }
  ];

  function buildAchievements() {
    const list = [];
    ACH_CATEGORIES.forEach(cat => {
      cat.thresholds.forEach((th) => {
        list.push({
          id: `${cat.id}_${th}`, catId: cat.id, icon: cat.icon,
          name: `${cat.name}: ${th}`, desc: `Достигни ${th} (${cat.name.toLowerCase()})`,
          type: cat.types[0], req: th,
          silver: 5 + Math.floor(th / 5), xp: 3 + Math.floor(th / 10)
        });
      });
    });
    return list;
  }
  const ACHIEVEMENTS = buildAchievements();

  const PET_LEVELS = [0, 100, 250, 450, 700, 1000];
  const PET_MOODS = ['мурлычет 🐾', 'хочет кушать 🍖', 'довольна ✨', 'ловит звёзды 🌟'];

  const defaultState = () => ({
    saveVersion: 5, playerName: 'Игрок', level: 1, xp: 0, xpToNext: 100, silver: 0,
    grid: [], specialCells: {}, upgrades: {},
    totalLines: 0, totalScore: 0, bestCombo: 0, botWins: 0, gamesPlayed: 0, campaignMaxLevel: 0,
    skinsBought: 0, themesBought: 0, upgradesBought: 0, ownedSkins: ['skin-default'], ownedThemes: ['theme-default'],
    dailyLines: 0, dailyScore: 0, lastDailyReset: '', loginStreak: 0, lastLoginDate: '',
    unlockedAch: [], claimedQuests: [], questsProgress: {}, matchHistory: [],
    petLevel: 1, petXp: 0, petFed: 0, tutorialSeen: false,
    questsClaimed: 0, silverSpent: 0, zenLines: 0, zenMode: false,
    exchangeCount: 0, luckySpins: 0, specialActivated: 0,
    ownedPets: ['cat'], activePet: 'cat',
    ownedAccessories: [], equippedAccessory: null,
    megaProgress: 0, megaClaimedDate: '', megaActive: false, megaStartedAt: 0, megaDeadline: 0,
    topScores: []
  });

  let state = defaultState();
  let audioCtx = null;
  let campaignInterval = null;
  let campaignTimeLeft = 15, campaignLinesCollected = 0, campaignTargetLines = 5, campaignLevel = 1;
  let battleState = null;
  let currentDifficulty = 'normal';
  let undoStack = [];
  let petTickInterval = null;
  let currentLbFilter = 'all';
  let currentAchCategory = 'lines';
  let bbState = { active: false, pieces: [], selectedPiece: null };
  let clickCount = 0;

  const $ = id => document.getElementById(id);

  function isDoubleSilver() { const d = new Date().getDay(); return d === 0 || d === 6; }
  function silverMul() { return isDoubleSilver() ? 2 : 1; }

  function saveState() {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
      window.__mbState = state;
      if (Array.isArray(state.topScores)) localStorage.setItem(CONFIG.TOP_KEY, JSON.stringify(state.topScores));
    } catch (e) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        state = Object.assign(defaultState(), s);
        if (!state.specialCells || typeof state.specialCells !== 'object') state.specialCells = {};
        if (!Array.isArray(state.ownedSkins) || state.ownedSkins.length === 0) state.ownedSkins = ['skin-default'];
        if (!Array.isArray(state.ownedThemes) || state.ownedThemes.length === 0) state.ownedThemes = ['theme-default'];
        if (!Array.isArray(state.ownedPets) || state.ownedPets.length === 0) state.ownedPets = ['cat'];
        if (!Array.isArray(state.ownedAccessories)) state.ownedAccessories = [];
        if (!Array.isArray(state.topScores)) state.topScores = [];
        if (!state.activePet) state.activePet = 'cat';
      }
      const topRaw = localStorage.getItem(CONFIG.TOP_KEY);
      if (topRaw) { try { const t = JSON.parse(topRaw); if (Array.isArray(t)) state.topScores = t; } catch(e){} }
    } catch (e) {}
  }

  function createEmptyGrid() { return Array.from({ length: 8 }, () => Array(8).fill(false)); }
  function xpForLevel(l) { return Math.floor(CONFIG.XP_BASE * Math.pow(CONFIG.XP_GROWTH, l - 1)); }
  function getRank() { let r = RANKS[0]; for (const x of RANKS) if (state.level >= x.minLevel) r = x; return r; }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type === 'success') toast.style.borderColor = '#5a7a66';
    if (type === 'error') toast.style.borderColor = '#ff4d4d';
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => { toast.classList.remove('visible'); setTimeout(() => toast.remove(), 300); }, CONFIG.TOAST_DURATION);
  }

  function initAudio() {
    if (localStorage.getItem(CONFIG.SOUND_KEY) === 'false') return;
    if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }
  function playTone(freq, dur, type) {
    if (!audioCtx || localStorage.getItem(CONFIG.SOUND_KEY) === 'false') return;
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    g.gain.setValueAtTime(0.1, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  }
  function playKeySound() { playTone(800, 0.05); }
  function playLineSound() { playTone(600, 0.08, 'triangle'); setTimeout(() => playTone(900, 0.08, 'triangle'), 60); }
  function playAchSound() { playTone(523, 0.1); setTimeout(() => playTone(659, 0.1), 100); setTimeout(() => playTone(784, 0.15), 200); }

  function updateUI() {
    if ($('playerName')) $('playerName').textContent = state.playerName;
    if ($('levelBadge')) $('levelBadge').textContent = state.level;
    if ($('playerRank')) $('playerRank').textContent = getRank().name;
    if ($('xpText')) $('xpText').textContent = `${state.xp} / ${state.xpToNext} XP`;
    if ($('xpBar')) $('xpBar').style.width = Math.min(100, (state.xp / state.xpToNext) * 100) + '%';
    if ($('xpNext')) $('xpNext').textContent = `до ур. ${state.level + 1}`;
    if ($('silverDisplay')) $('silverDisplay').textContent = state.silver;
    if ($('scoreDisplay')) $('scoreDisplay').textContent = state.totalScore;
    if ($('doubleSilverBadge')) $('doubleSilverBadge').style.display = isDoubleSilver() ? 'flex' : 'none';
    updatePetCard();
  }

  function addXP(amount) {
    const boost = 1 + (state.upgrades['xpBoost'] || 0) * 0.1;
    state.xp += Math.floor(amount * boost);
    let leveled = false;
    while (state.xp >= state.xpToNext) { state.xp -= state.xpToNext; state.level++; state.xpToNext = xpForLevel(state.level); leveled = true; }
    if (leveled) { showToast(`⭐ Уровень ${state.level}!`, 'success'); playAchSound(); }
    updateUI(); saveState();
  }

  function addSilver(amount) {
    const m = silverMul();
    const total = Math.floor(amount * m);
    state.silver += total;
    if (m > 1 && amount > 0) showToast(`🎉 Двойное серебро! +${total} ◆`, 'success');
    updateUI(); saveState();
  }

  function petPassivePerSec(level) {
    if (level <= 1) return 1/60;
    if (level <= 2) return 1/40;
    if (level <= 3) return 1/25;
    if (level <= 4) return 1/15;
    return 1/10;
  }
  function petPassiveText(level) {
    if (level <= 1) return '+1 ◆ / мин';
    if (level <= 2) return '+1 ◆ / 40 сек';
    if (level <= 3) return '+1 ◆ / 25 сек';
    if (level <= 4) return '+1 ◆ / 15 сек';
    return '+1 ◆ / 10 сек';
  }

  function updatePetCard() {
    const pet = PETS.find(p => p.id === (state.activePet || 'cat')) || PETS[0];
    if ($('petAvatar')) {
      const acc = state.equippedAccessory ? ACCESSORIES.find(a => a.id === state.equippedAccessory) : null;
      $('petAvatar').style.position = 'relative';
      $('petAvatar').innerHTML = `${pet.icon}${acc ? `<div style="position:absolute;bottom:-8px;right:-8px;font-size:1.4rem;">${acc.icon}</div>` : ''}`;
    }
    if ($('petNameLabel')) $('petNameLabel').textContent = pet.name;
    if ($('petLevelLabel')) $('petLevelLabel').textContent = `Ур. ${state.petLevel}`;
    if ($('petLevelValue')) $('petLevelValue').textContent = state.petLevel;
    if ($('petFedCount')) $('petFedCount').textContent = state.petFed || 0;
    const cur = PET_LEVELS[state.petLevel - 1] || 0;
    const next = PET_LEVELS[state.petLevel] || PET_LEVELS[PET_LEVELS.length - 1];
    const pct = Math.min(100, ((state.petXp - cur) / Math.max(1, next - cur)) * 100);
    if ($('petXpBar')) $('petXpBar').style.width = pct + '%';
    if ($('petXpText')) $('petXpText').textContent = `${state.petXp} / ${next} XP`;
    if ($('petNextLevel')) $('petNextLevel').textContent = state.petLevel < PET_LEVELS.length - 1 ? `до ур. ${state.petLevel + 1}` : 'МАКС';
    if ($('petMood')) $('petMood').textContent = `${pet.name} ${PET_MOODS[Math.floor(Math.random() * PET_MOODS.length)]}`;
    const baseCost = 10 * state.petLevel;
    const discount = 1 - (state.upgrades['petDiscount'] || 0) * 0.1;
    const feedCost = Math.max(1, Math.floor(baseCost * discount));
    if ($('petFeedBtn')) { $('petFeedBtn').textContent = `🍖 Покормить (${feedCost} ◆)`; $('petFeedBtn').disabled = state.silver < feedCost; }
    if ($('petPassiveText')) $('petPassiveText').textContent = petPassiveText(state.petLevel);
  }

  function feedPet() {
    const baseCost = 10 * state.petLevel;
    const discount = 1 - (state.upgrades['petDiscount'] || 0) * 0.1;
    const cost = Math.max(1, Math.floor(baseCost * discount));
    if (state.silver < cost) return;
    state.silver -= cost; state.silverSpent += cost;
    state.petFed = (state.petFed || 0) + 1; state.petXp += 20;
    while (state.petLevel < PET_LEVELS.length - 1 && state.petXp >= PET_LEVELS[state.petLevel]) { state.petLevel++; showToast(`🐾 Питомец достиг уровня ${state.petLevel}!`, 'success'); }
    playTone(700, 0.1); showToast(`🍖 Питомец покушал! +20 XP`, 'success');
    updateUI(); saveState();
  }

  function renderGrid() {
    const gridEl = $('grid'); 
    if (!gridEl) return;
    
    if (!Array.isArray(state.grid) || state.grid.length === 0) {
      state.grid = createEmptyGrid();
    }

    gridEl.innerHTML = '';
    gridEl.style.display = 'grid';
    gridEl.style.gridTemplateColumns = 'repeat(8, 1fr)';
    gridEl.style.gridTemplateRows = 'repeat(8, 1fr)';
    gridEl.style.gap = '4px';
    
    gridEl.style.width = '100%';
    gridEl.style.maxWidth = 'min(90vw, 420px)';
    gridEl.style.aspectRatio = '1 / 1';
    gridEl.style.margin = '10px auto';
    gridEl.style.padding = '4px';
    gridEl.style.boxSizing = 'border-box';

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('div');
        cell.className = 'cell' + (state.grid[r] && state.grid[r][c] ? ' filled' : '');
        cell.style.width = '100%';
        cell.style.height = '100%'; 
        cell.style.borderRadius = '6px';
        cell.style.cursor = 'pointer';
        cell.style.display = 'flex';
        cell.style.alignItems = 'center';
        cell.style.justifyContent = 'center';
        cell.style.fontSize = '1.2rem';
        
        cell.dataset.row = r; cell.dataset.col = c;
        const sp = state.specialCells[`${r},${c}`];
        if (sp && state.grid[r][c]) {
          cell.classList.add('special'); cell.dataset.special = sp;
          cell.textContent = sp === 'bomb' ? '💣' : sp === 'lightning' ? '⚡' : '🌟';
        }
        gridEl.appendChild(cell);
      }
    }
  }

  function startPetAutoHelp() {
    if (petTickInterval) clearInterval(petTickInterval);
    petTickInterval = setInterval(() => {
      if (document.hidden || !state.activePet || state.zenMode || battleState || campaignInterval || bbState.active) return;
      if (Math.random() < 0.3) {
        const empties = [];
        for (let r=0; r<8; r++) for (let c=0; c<8; c++) if (!state.grid[r][c]) empties.push([r,c]);
        if (empties.length > 0) {
          const [r, c] = empties[Math.floor(Math.random() * empties.length)];
          state.grid[r][c] = true;
          const el = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
          if (el) {
            el.classList.add('filled', 'pet-helped');
            el.style.animation = 'petHelpPulse 1s ease-out';
            setTimeout(() => { el.style.animation = ''; el.classList.remove('pet-helped'); }, 1000);
          }
          showToast(`🐾 ${PETS.find(p=>p.id===state.activePet)?.name || 'Питомец'} помог тебе!`, 'info');
          playTone(800, 0.1);
          renderGrid();
          if (!processClearedLines()) saveState();
        }
      }
    }, 20000);
  }

  const BB_PIECES = [
    { shape: [[1]], color: '#9aa4b4' }, { shape: [[1,1]], color: '#f7d44a' },
    { shape: [[1,1],[1,1]], color: '#5a7a66' }, { shape: [[1,1,1]], color: '#9cc4ff' },
    { shape: [[1,1,1],[1,1,1]], color: '#ff4d4d' }, { shape: [[1,0],[1,1]], color: '#ff9ccc' },
    { shape: [[1,1,1],[0,1,0]], color: '#ffaa00' }, { shape: [[1],[1],[1]], color: '#00cec9' }
  ];

  function startBlockBlast() {
    $('gamesOverlay').classList.remove('open');
    stopCampaign(); stopBattle();
    if (state.zenMode) toggleZen();
    bbState.active = true; bbState.selectedPiece = null; bbState.pieces = [];
    state.grid = createEmptyGrid(); state.specialCells = {}; renderGrid(); undoStack = [];
    generateBBPieces();
    $('blockblastPieces').style.display = 'flex';
    showToast('🧩 Классика! Выбери фигуру.', 'info');
  }

  function generateBBPieces() {
    bbState.pieces = [];
    for (let i = 0; i < 3; i++) bbState.pieces.push(BB_PIECES[Math.floor(Math.random() * BB_PIECES.length)]);
    renderBBPieces();
  }

  function renderBBPieces() {
    const container = $('blockblastPieces'); if (!container) return;
    container.innerHTML = '';
    bbState.pieces.forEach((piece, index) => {
      const pieceDiv = document.createElement('div');
      pieceDiv.style.display = 'grid'; pieceDiv.style.gap = '2px'; pieceDiv.style.cursor = 'pointer';
      pieceDiv.style.padding = '5px'; pieceDiv.style.borderRadius = '8px';
      pieceDiv.style.border = bbState.selectedPiece === index ? '2px solid #f7d44a' : '2px solid transparent';
      pieceDiv.style.gridTemplateColumns = `repeat(${piece.shape[0].length}, 1fr)`;
      pieceDiv.style.gridTemplateRows = `repeat(${piece.shape.length}, 1fr)`;
      for (let r = 0; r < piece.shape.length; r++) for (let c = 0; c < piece.shape[0].length; c++) {
        const cell = document.createElement('div');
        cell.style.width = '20px'; cell.style.height = '20px'; cell.style.borderRadius = '4px';
        if (piece.shape[r][c]) { cell.style.background = piece.color; cell.style.boxShadow = 'inset 0 0 5px rgba(0,0,0,0.5)'; }
        pieceDiv.appendChild(cell);
      }
      pieceDiv.addEventListener('click', () => { bbState.selectedPiece = (bbState.selectedPiece === index) ? null : index; renderBBPieces(); });
      container.appendChild(pieceDiv);
    });
  }

  function bindGridClick() {
    const gridEl = $('grid'); if (!gridEl) return;
    gridEl.addEventListener('click', (e) => {
      if (bbState.active) {
        const cell = e.target.closest('.cell'); if (!cell) return;
        const r = parseInt(cell.dataset.row, 10); const c = parseInt(cell.dataset.col, 10);
        if (bbState.selectedPiece === null) { showToast('🧩 Сначала выбери фигуру!', 'error'); return; }
        const piece = bbState.pieces[bbState.selectedPiece]; if (!piece) return;
        let canPlace = true;
        for (let pr = 0; pr < piece.shape.length; pr++) for (let pc = 0; pc < piece.shape[0].length; pc++) {
          if (piece.shape[pr][pc]) {
            const nr = r + pr; const nc = c + pc;
            if (nr >= 8 || nc >= 8 || state.grid[nr][nc]) { canPlace = false; break; }
          }
        }
        if (!canPlace) { showToast('❌ Сюда не помещается!', 'error'); return; }
        for (let pr = 0; pr < piece.shape.length; pr++) for (let pc = 0; pc < piece.shape[0].length; pc++) {
          if (piece.shape[pr][pc]) {
            const nr = r + pr; const nc = c + pc;
            state.grid[nr][nc] = true;
            const el = document.querySelector(`.cell[data-row="${nr}"][data-col="${nc}"]`);
            if (el) { el.classList.add('filled', 'just-filled'); el.style.background = piece.color; setTimeout(() => el.classList.remove('just-filled'), 200); }
          }
        }
        playKeySound(); pushUndo();
        bbState.pieces.splice(bbState.selectedPiece, 1); bbState.selectedPiece = null;
        if (bbState.pieces.length === 0) generateBBPieces(); else renderBBPieces();
        processClearedLines();
        setTimeout(() => checkBlockBlastGameOver(), 400);
        return;
      }
      initAudio(); playKeySound();
      const cell = e.target.closest('.cell'); if (!cell) return;
      const r = parseInt(cell.dataset.row, 10); const c = parseInt(cell.dataset.col, 10);
      if (!state.grid[r][c] && Math.random() < 0.02) {
        state.grid[r][c] = true; cell.classList.add('filled', 'jackpot'); cell.style.boxShadow = '0 0 20px #f7d44a, inset 0 0 10px #fff';
        const reward = 50; state.silver += reward; showToast(`🎰 ДЖЕКПОТ! +${reward} серебра!`, 'success'); playTone(1200, 0.3, 'sine');
        setTimeout(() => { cell.style.boxShadow = ''; cell.classList.remove('jackpot'); }, 1500);
        updateUI(); if (!processClearedLines()) saveState(); return;
      }
      pushUndo(); const wasFilled = state.grid[r][c]; state.grid[r][c] = !wasFilled;
      if (state.grid[r][c]) {
        cell.classList.add('filled', 'just-filled'); setTimeout(() => cell.classList.remove('just-filled'), 200);
        if (!state.specialCells[`${r},${c}`] && Math.random() < 0.08) { const type = ['bomb', 'lightning', 'star'][Math.floor(Math.random() * 3)]; state.specialCells[`${r},${c}`] = type; applySpecialVisual(cell, type); }
      } else { cell.classList.remove('filled', 'special', 'just-filled'); cell.removeAttribute('data-special'); cell.textContent = ''; delete state.specialCells[`${r},${c}`]; }
      clickCount++;
      if (clickCount % 10 === 0 && !state.zenMode && !campaignInterval && !battleState) {
        for (let i = 0; i < 3; i++) {
          const nr = Math.floor(Math.random() * 8); const nc = Math.floor(Math.random() * 8); state.grid[nr][nc] = !state.grid[nr][nc];
          const el = document.querySelector(`.cell[data-row="${nr}"][data-col="${nc}"]`);
          if (el) { if (state.grid[nr][nc]) el.classList.add('filled'); else el.classList.remove('filled', 'special'); el.style.animation = 'chaosFlash 0.5s ease-out'; setTimeout(() => el.style.animation = '', 500); }
        }
        showToast('🌪 ХАОС!', 'error'); playTone(200, 0.3, 'sawtooth'); renderGrid();
      }
      if (!processClearedLines()) saveState();
    });
    gridEl.addEventListener('click', (e) => {
      const cell = e.target.closest('.cell.special'); if (!cell) return;
      const r = parseInt(cell.dataset.row, 10); const c = parseInt(cell.dataset.col, 10); const type = cell.dataset.special; if (!type) return;
      e.stopPropagation(); initAudio(); playTone(type === 'bomb' ? 200 : type === 'lightning' ? 1500 : 1000, 0.15, 'sawtooth');
      activateSpecial(r, c, type); processClearedLines(); saveState();
    }, true);
  }

  function checkBlockBlastGameOver() {
    if (!bbState.active) return;
    if (bbState.pieces.length === 0) return;
    let canPlaceAny = false;
    for (const piece of bbState.pieces) {
      for (let r = 0; r <= 8 - piece.shape.length; r++) for (let c = 0; c <= 8 - piece.shape[0].length; c++) {
        let canPlace = true;
        for (let pr = 0; pr < piece.shape.length; pr++) for (let pc = 0; pc < piece.shape[0].length; pc++) {
          if (piece.shape[pr][pc] && state.grid[r + pr][c + pc]) { canPlace = false; break; }
        }
        if (canPlace) { canPlaceAny = true; break; }
      }
      if (canPlaceAny) break;
    }
    if (!canPlaceAny) {
      bbState.active = false;
      $('blockblastPieces').style.display = 'none';
      showToast('🛑 ИГРА ОКОНЧЕНА!', 'error');
      const score = state.totalScore;
      if (score > 0) { addTopScore(score, 'Классика'); addSilver(Math.floor(score / 10)); }
      state.grid = createEmptyGrid(); state.specialCells = {}; renderGrid(); saveState();
    }
  }

  function findAllFullLines() {
    const lines = [];
    for (let r = 0; r < 8; r++) { const line = []; for (let c = 0; c < 8; c++) if (state.grid[r][c]) line.push([r, c]); if (line.length === 8) lines.push(line); }
    for (let c = 0; c < 8; c++) { const line = []; for (let r = 0; r < 8; r++) if (state.grid[r][c]) line.push([r, c]); if (line.length === 8) lines.push(line); }
    return lines;
  }

  function calcLinePoints(count) {
    const bonus = 1 + (state.upgrades['pointBonus'] || 0) * 0.15;
    const flat = (state.upgrades['lineBonus'] || 0) * count;
    return Math.floor(count * 10 * bonus + flat);
  }

  function processClearedLines() {
    const fullLines = findAllFullLines();
    if (fullLines.length === 0) return false;
    const lineCount = fullLines.length;
    const totalPoints = calcLinePoints(lineCount);
    const toClear = new Set();
    for (const line of fullLines) for (const [r, c] of line) toClear.add(`${r},${c}`);
    for (const key of toClear) {
      const [r, c] = key.split(',').map(Number);
      const el = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
      if (el) el.classList.add('clearing');
    }
    playLineSound();
    setTimeout(() => {
      for (const key of toClear) {
        const [r, c] = key.split(',').map(Number);
        state.grid[r][c] = false; delete state.specialCells[key];
      }
      state.totalScore += totalPoints; state.totalLines += lineCount; state.dailyLines += lineCount; state.dailyScore += totalPoints;
      if (state.zenMode) state.zenLines += lineCount;
      if (lineCount > state.bestCombo) state.bestCombo = lineCount;
      addXP(lineCount * 5); checkQuests('lines', lineCount); checkQuests('score', totalPoints);
      checkMegaProgress('lines', lineCount); checkMegaProgress('score', totalPoints);
      if (lineCount > 1) checkMegaProgress('combo', lineCount);
      if (campaignInterval !== null) {
        campaignLinesCollected += lineCount;
        if (campaignLinesCollected >= campaignTargetLines) {
          campaignLevel++; campaignTimeLeft += 15; campaignLinesCollected = 0; campaignTargetLines += 2;
          if (campaignLevel > state.campaignMaxLevel) state.campaignMaxLevel = campaignLevel;
          if ($('campaignLevel')) $('campaignLevel').textContent = campaignLevel;
          if ($('campaignGoal')) $('campaignGoal').textContent = campaignTargetLines;
          showToast(`🏆 Уровень ${campaignLevel}! +15 сек`, 'success');
        }
      }
      renderGrid(); updateUI(); saveState();
      if (processClearedLines()) return;
    }, 350);
    return true;
  }

  function pushUndo() {
    undoStack.push({ grid: JSON.parse(JSON.stringify(state.grid)), special: JSON.parse(JSON.stringify(state.specialCells)) });
    if (undoStack.length > 5) undoStack.shift();
    if ($('undoBtn')) $('undoBtn').disabled = false;
  }

  function performUndo() {
    if (undoStack.length === 0) return;
    const prev = undoStack.pop();
    state.grid = prev.grid; state.specialCells = prev.special;
    renderGrid();
    if (undoStack.length === 0 && $('undoBtn')) $('undoBtn').disabled = true;
    playTone(400, 0.08); saveState();
  }

  function showHint() {
    if ((state.upgrades['hintCell'] || 0) === 0) { showToast('◈ Купи «Подсказку» в магазине', 'error'); return; }
    let best = null, bestScore = -1;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if (state.grid[r][c]) continue;
      let rowFill = 0, colFill = 0;
      for (let i = 0; i < 8; i++) { if (state.grid[r][i]) rowFill++; if (state.grid[i][c]) colFill++; }
      const score = Math.max(rowFill, colFill);
      if (score > bestScore) { bestScore = score; best = [r, c]; }
    }
    if (!best) return;
    const el = document.querySelector(`.cell[data-row="${best[0]}"][data-col="${best[1]}"]`);
    if (el) { el.classList.add('hint'); setTimeout(() => el.classList.remove('hint'), 3000); }
    playTone(1200, 0.1);
  }

  function applySpecialVisual(cell, type) {
    cell.classList.add('special'); cell.dataset.special = type;
    cell.textContent = type === 'bomb' ? '💣' : type === 'lightning' ? '⚡' : '🌟';
  }

  function activateSpecial(r, c, type) {
    state.specialActivated = (state.specialActivated || 0) + 1;
    const affected = [];
    if (type === 'bomb') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) affected.push([nr, nc]);
      }
    } else if (type === 'lightning') {
      for (let i = 0; i < 8; i++) { affected.push([r, i]); affected.push([i, c]); }
    } else if (type === 'star') {
      for (let i = 0; i < 8; i++) affected.push([i, c]);
    }
    affected.forEach(([nr, nc]) => {
      state.grid[nr][nc] = true; delete state.specialCells[`${nr},${nc}`];
      const el = document.querySelector(`.cell[data-row="${nr}"][data-col="${nc}"]`);
      if (el) { el.classList.add('filled', 'burst'); el.classList.remove('special'); el.removeAttribute('data-special'); el.textContent = ''; setTimeout(() => el.classList.remove('burst'), 400); }
    });
    delete state.specialCells[`${r},${c}`];
    checkMegaProgress('special', 1);
  }

  function bindBoardTools() {
    if ($('undoBtn')) $('undoBtn').addEventListener('click', performUndo);
    if ($('hintBtn')) $('hintBtn').addEventListener('click', showHint);
    if ($('petFeedBtn')) $('petFeedBtn').addEventListener('click', feedPet);
    if ($('zenBtn')) $('zenBtn').addEventListener('click', toggleZen);
  }

  function toggleZen() {
    state.zenMode = !state.zenMode;
    if (state.zenMode) {
      stopCampaign(); stopBattle();
      if ($('campaignUI')) $('campaignUI').classList.remove('visible');
      if ($('zenActiveBadge')) $('zenActiveBadge').style.display = 'block';
      showToast('🧘 Zen-режим включён', 'success');
      if ($('zenBtn')) $('zenBtn').textContent = '🧘 Zen ON';
    } else {
      if ($('zenActiveBadge')) $('zenActiveBadge').style.display = 'none';
      showToast('Zen-режим выключен', 'info');
      if ($('zenBtn')) $('zenBtn').textContent = '🧘 Zen';
      if (state.totalScore > 0) addTopScore(state.totalScore, 'Zen-медитация');
    }
    saveState();
  }

  function getTodayMega() {
    const today = new Date().toISOString().slice(0,10);
    const idx = today.split('-').reduce((s, x) => s + parseInt(x,10), 0) % MEGA_CHALLENGES.length;
    return { ...MEGA_CHALLENGES[idx], date: today };
  }

  function renderMega() {
    const box = $('megaChallengeBox'); if (!box) return;
    const mega = getTodayMega();
    const today = new Date().toISOString().slice(0,10);
    const claimed = state.megaClaimedDate === today;
    const active = state.megaActive;
    const progress = state.megaProgress || 0;
    const pct = Math.min(100, (progress / mega.target) * 100);
    let status = '';
    if (claimed) status = '<span style="color:#5a7a66;">✅ Выполнено</span>';
    else if (active) {
      const left = mega.time > 0 ? Math.max(0, Math.ceil((state.megaDeadline - Date.now()) / 1000)) : 0;
      status = `<span style="color:#f7d44a;">⏱ ${mega.time > 0 ? left + ' сек' : 'в процессе'}</span>`;
    } else status = '<span style="color:#8a94a4;">Не начат</span>';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="quest-name" style="color:#e8edf4;font-size:0.9rem;">🎯 ${mega.text}</div>
        ${status}
      </div>
      <div style="width:100%;background:#1e242e;height:8px;border-radius:4px;overflow:hidden;margin:8px 0;">
        <div style="width:${pct}%;background:linear-gradient(90deg,#f7d44a,#ff4d4d);height:100%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:#8a94a4;">
        <span>${Math.min(progress, mega.target)} / ${mega.target}</span>
        <span>◆ ${mega.reward.silver} / +${mega.reward.xp} XP</span>
      </div>
    `;
    const btn = document.createElement('button'); btn.className = 'shop-card-buy'; btn.style.marginTop = '8px';
    if (claimed) { btn.textContent = 'ПОЛУЧЕНО'; btn.disabled = true; btn.style.background = '#2a303a'; btn.style.color = '#6a7488'; }
    else if (progress >= mega.target && active) {
      btn.textContent = 'ЗАБРАТЬ'; btn.style.background = 'linear-gradient(145deg,#b8bcc4,#8a94a4)'; btn.style.color = '#1e242e';
      btn.addEventListener('click', () => {
        state.megaClaimedDate = today; state.megaActive = false;
        state.silver += mega.reward.silver; addXP(mega.reward.xp);
        showToast(`🎯 Мега-челлендж выполнен! +${mega.reward.silver} ◆`, 'success');
        updateUI(); saveState(); renderMega();
      });
    } else if (!active) {
      btn.textContent = 'НАЧАТЬ'; btn.style.background = 'linear-gradient(145deg,#f7d44a,#d4a017)'; btn.style.color = '#1a2029';
      btn.addEventListener('click', () => {
        state.megaActive = true; state.megaProgress = 0;
        state.megaStartedAt = Date.now();
        state.megaDeadline = mega.time > 0 ? Date.now() + mega.time * 1000 : 0;
        if (!state.zenMode) toggleZen();
        showToast('🎯 Челлендж начат!', 'success');
        saveState(); renderMega();
      });
    } else { btn.textContent = 'В ПРОЦЕССЕ'; btn.disabled = true; btn.style.background = '#4a2020'; btn.style.color = '#ffb0b0'; }
    box.appendChild(btn);
  }

  function checkMegaProgress(type, amount) {
    if (!state.megaActive) return;
    const mega = getTodayMega();
    if (state.megaClaimedDate === mega.date) return;
    if (mega.type === type) { state.megaProgress = (state.megaProgress || 0) + amount; saveState(); renderMega(); }
    if (mega.time > 0 && state.megaDeadline && Date.now() > state.megaDeadline) {
      state.megaActive = false; state.megaProgress = 0;
      showToast('⏱ Время челленджа вышло!', 'error');
      saveState(); renderMega();
    }
  }

  function getTopScores() { return Array.isArray(state.topScores) ? state.topScores : []; }

  function addTopScore(score, mode) {
    if (score <= 0) return;
    const top = getTopScores();
    const newRecord = {
      score: score, mode: mode,
      date: new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' }),
      name: state.playerName || 'Игрок', level: state.level
    };
    top.push(newRecord);
    top.sort((a, b) => b.score - a.score);
    state.topScores = top.slice(0, 50);
    saveState();
  }

  function renderLeaderboard() {
    const list = $('leaderboardList'); if (!list) return;
    const tabs = document.querySelectorAll('#leaderboardTabs .ach-cat-btn');
    tabs.forEach(tab => {
      tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentLbFilter = tab.dataset.lb;
        renderLeaderboard();
      };
    });
    let top = getTopScores();
    if (currentLbFilter === 'battle') {
      top = top.filter(r => r.mode.includes('Бой') || r.mode.includes('Соревн') || r.mode.includes('Спринт'));
    } else if (currentLbFilter === 'campaign') {
      top = top.filter(r => r.mode.includes('Кампания'));
    }
    list.innerHTML = '';
    if (top.length === 0) {
      list.innerHTML = '<div style="color:#8a94a4;text-align:center;padding:20px 10px;font-size:0.85rem;">Здесь пока пусто.<br>Играй, чтобы попасть в историю! 🏆</div>';
    } else {
      top.slice(0, 10).forEach((r, i) => {
        const item = document.createElement('div');
        item.className = 'quest-item';
        let borderColor = '#3a4456';
        if (i === 0) borderColor = '#f7d44a'; 
        if (i === 1) borderColor = '#c0c0c0'; 
        if (i === 2) borderColor = '#cd7f32'; 
        item.style.borderColor = borderColor;
        let medal = `${i + 1}`;
        if (i === 0) medal = '🥇';
        if (i === 1) medal = '🥈';
        if (i === 2) medal = '🥉';
        item.innerHTML = `
          <div class="quest-icon" style="width:36px;text-align:center;font-size:1.2rem;">${medal}</div>
          <div class="quest-body">
            <div class="quest-name">${r.name} <span style="color:#8a94a4;font-size:0.65rem;font-weight:400;">Ур.${r.level || '?'}</span></div>
            <div style="color:#8a94a4;font-size:0.65rem;margin-top:2px;">${r.mode} · ${r.date}</div>
          </div>
          <div class="quest-reward" style="color:${i === 0 ? '#f7d44a' : '#e8edf4'}; font-size:0.9rem;">● ${r.score}</div>
        `;
        list.appendChild(item);
      });
    }
    const hist = $('matchHistoryList');
    if (hist) {
      hist.innerHTML = '';
      const h = state.matchHistory || [];
      if (h.length === 0) {
        hist.innerHTML = '<div style="color:#8a94a4;text-align:center;padding:10px;font-size:0.8rem;">Матчей пока нет</div>';
      } else {
        h.slice(0, 10).forEach(m => {
          const item = document.createElement('div'); item.className = 'quest-item';
          const icon = m.win ? '✅' : (m.draw ? '➖' : '❌');
          const color = m.win ? '#5a7a66' : (m.draw ? '#8a94a4' : '#ff4d4d');
          item.innerHTML = `<div class="quest-icon" style="width:30px;text-align:center;">${icon}</div><div class="quest-body"><div class="quest-name">${m.mode}</div></div><div class="quest-reward" style="color:${color}">${m.playerScore} : ${m.botScore}</div>`;
          hist.appendChild(item);
        });
      }
    }
  }

  function getAchProgress(ach) {
    switch (ach.type) {
      case 'totalLines': return state.totalLines;
      case 'totalScore': return state.totalScore;
      case 'level': return state.level;
      case 'bestCombo': return state.bestCombo;
      case 'upgradesBought': return state.upgradesBought;
      case 'skinsBought': return state.skinsBought;
      case 'themesBought': return state.themesBought;
      case 'campaignMaxLevel': return state.campaignMaxLevel;
      case 'botWins': return state.botWins;
      case 'gamesPlayed': return state.gamesPlayed;
      case 'silver': return state.silver;
      case 'petLevel': return state.petLevel;
      case 'petFed': return state.petFed || 0;
      case 'petsOwned': return state.ownedPets.length;
      case 'loginStreak': return state.loginStreak || 0;
      case 'questsClaimed': return state.questsClaimed || 0;
      case 'achClaimed': return state.unlockedAch.length;
      case 'silverSpent': return state.silverSpent || 0;
      case 'zenLines': return state.zenLines || 0;
      case 'exchangeCount': return state.exchangeCount || 0;
      case 'luckySpins': return state.luckySpins || 0;
      case 'specialActivated': return state.specialActivated || 0;
      default: return 0;
    }
  }

  function renderAchievements() {
    const grid = $('achGrid'); if (!grid) return;
    const catBox = $('achCategories');
    if (catBox) {
      catBox.innerHTML = '';
      ACH_CATEGORIES.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'ach-cat-btn' + (currentAchCategory === cat.id ? ' active' : '');
        btn.innerHTML = `${cat.icon} ${cat.name}`;
        btn.addEventListener('click', () => { currentAchCategory = cat.id; renderAchievements(); });
        catBox.appendChild(btn);
      });
    }
    grid.innerHTML = '';
    const list = ACHIEVEMENTS.filter(a => a.catId === currentAchCategory);
    list.forEach(ach => {
      const current = getAchProgress(ach);
      const isUnlocked = current >= ach.req;
      const isClaimed = state.unlockedAch.includes(ach.id);
      const card = document.createElement('div');
      card.className = 'shop-card';
      card.style.borderColor = isClaimed ? '#5a7a66' : (isUnlocked ? '#f7d44a' : '#4a5566');
      const progressText = isClaimed ? 'ПОЛУЧЕНО' : `${Math.min(current, ach.req)} / ${ach.req}`;
      card.innerHTML = `<div class="shop-card-icon" style="color:${isUnlocked || isClaimed ? '#f7d44a' : '#6a7488'};">${ach.icon}</div><div class="shop-card-name">${ach.name}</div><div class="shop-card-desc">${ach.desc}</div><div class="shop-card-level" style="color:${isUnlocked && !isClaimed ? '#f7d44a' : '#9aa4b4'};">${progressText}</div>`;
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (isClaimed) { btn.textContent = 'ПОЛУЧЕНО'; btn.disabled = true; btn.style.background = '#2a303a'; btn.style.color = '#6a7488'; }
      else if (isUnlocked) {
        btn.textContent = 'ЗАБРАТЬ'; btn.style.background = 'linear-gradient(145deg, #b8bcc4, #8a94a4)'; btn.style.color = '#1e242e';
        btn.addEventListener('click', () => {
          state.unlockedAch.push(ach.id); state.silver += ach.silver;
          if (ach.xp > 0) addXP(ach.xp);
          playAchSound(); updateUI(); renderAchievements(); saveState();
        });
      } else { btn.textContent = `◆ ${ach.silver} / +${ach.xp} XP`; btn.disabled = true; btn.style.background = '#4a2020'; btn.style.color = '#ffb0b0'; }
      card.appendChild(btn); grid.appendChild(card);
    });
    const counter = $('achCounter');
    if (counter) counter.textContent = `${state.unlockedAch.length} / ${ACHIEVEMENTS.length}`;
  }

  function initQuests() {
    if (!state.questsProgress) state.questsProgress = {};
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDailyReset !== today) {
      state.lastDailyReset = today;
      QUESTS_DATA.daily.forEach(q => { state.questsProgress[q.id] = 0; const idx = state.claimedQuests.indexOf(q.id); if (idx > -1) state.claimedQuests.splice(idx, 1); });
      saveState();
    }
    [...QUESTS_DATA.daily, ...QUESTS_DATA.long].forEach(q => { if (state.questsProgress[q.id] === undefined) state.questsProgress[q.id] = 0; });
  }

  function checkQuests(type, amount) {
    if (!state.questsProgress) return; let updated = false;
    [...QUESTS_DATA.daily, ...QUESTS_DATA.long].forEach(q => {
      if (q.type === type && !state.claimedQuests.includes(q.id)) { state.questsProgress[q.id] = (state.questsProgress[q.id] || 0) + amount; updated = true; }
    });
    if (updated) saveState();
  }

  function renderQuests() {
    const dailyContainer = $('dailyQuests'); const longContainer = $('longQuests'); if (!dailyContainer || !longContainer) return;
    dailyContainer.innerHTML = ''; longContainer.innerHTML = '';
    const createQuestCard = (q) => {
      const current = state.questsProgress[q.id] || 0; const isDone = current >= q.target; const isClaimed = state.claimedQuests.includes(q.id);
      const progressPercent = Math.min(100, (current / q.target) * 100);
      const card = document.createElement('div'); card.className = 'quest-item'; card.style.flexDirection = 'column'; card.style.alignItems = 'stretch'; card.style.gap = '8px';
      card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><div class="quest-name" style="color:#e8edf4;font-size:0.9rem;">${q.text}</div><div style="color:#f7d44a;font-size:0.8rem;font-weight:800;">◆ ${q.rewardSilver} / +${q.rewardXp} XP</div></div><div style="width:100%;background:#1e242e;height:8px;border-radius:4px;overflow:hidden;"><div style="width:${progressPercent}%;background:linear-gradient(90deg,#6b8ab8,#f7d44a);height:100%;"></div></div><div style="display:flex;justify-content:space-between;align-items:center;width:100%;font-size:0.75rem;color:#8a94a4;"><span>${current} / ${q.target}</span><span>${isDone ? '✅ Готово' : '⏳ В процессе'}</span></div>`;
      
      const btn = document.createElement('button'); btn.className = 'shop-card-buy'; btn.style.marginTop = '5px'; btn.style.padding = '8px';
      
      if (isClaimed) { 
        btn.textContent = 'ПОЛУЧЕНО'; btn.disabled = true; btn.style.background = '#2a303a'; btn.style.color = '#6a7488'; 
      } else if (isDone) {
        btn.textContent = 'ЗАБРАТЬ'; btn.style.background = 'linear-gradient(145deg,#b8bcc4,#8a94a4)'; btn.style.color = '#1e242e';
        btn.addEventListener('click', () => { state.claimedQuests.push(q.id); state.questsClaimed = (state.questsClaimed||0)+1; state.silver += q.rewardSilver; if (q.rewardXp > 0) addXP(q.rewardXp); updateUI(); saveState(); renderQuests(); });
      } else { 
        // ЖЕСТКО КРАСНЫЙ ЦВЕТ ДЛЯ НЕВЫПОЛНЕННЫХ
        btn.textContent = 'В ПРОЦЕССЕ'; 
        btn.disabled = true; 
        btn.style.background = '#4a2020'; 
        btn.style.color = '#ffb0b0'; 
      }
      
      card.appendChild(btn); return card;
    };
    QUESTS_DATA.daily.forEach(q => dailyContainer.appendChild(createQuestCard(q)));
    QUESTS_DATA.long.forEach(q => longContainer.appendChild(createQuestCard(q)));
  }

  function renderStats() {
    const grid = $('statsGrid'); if (!grid) return; grid.innerHTML = '';
    const stats = [
      { label: 'Уровень', value: state.level }, { label: 'Очки', value: state.totalScore }, { label: 'Линии', value: state.totalLines },
      { label: 'Победы', value: state.botWins }, { label: 'Улучшения', value: state.upgradesBought }, { label: 'Скины', value: state.skinsBought },
      { label: 'Темы', value: state.themesBought }, { label: 'Матчи', value: state.gamesPlayed }, { label: 'Питомец', value: `Ур. ${state.petLevel}` },
      { label: 'Zen-линии', value: state.zenLines || 0 }, { label: 'Круток', value: state.luckySpins || 0 }, { label: 'Достижений', value: `${state.unlockedAch.length}/${ACHIEVEMENTS.length}` }
    ];
    stats.forEach(s => {
      const card = document.createElement('div'); card.className = 'shop-card';
      card.innerHTML = `<div class="shop-card-name" style="font-size:0.75rem;color:#8a94a4;">${s.label}</div><div class="shop-card-desc" style="font-size:1.2rem;font-weight:900;color:#e8edf4;margin:0;">${s.value}</div>`;
      grid.appendChild(card);
    });
  }

  function isOwnedSkin(id) { return state.ownedSkins.includes(id); }
  function isOwnedTheme(id) { return state.ownedThemes.includes(id); }
  function isOwnedPet(id) { return state.ownedPets.includes(id); }
  function isOwnedAcc(id) { return state.ownedAccessories.includes(id); }

  function renderShop() {
    const shopList = $('shopList'); if (!shopList) return; shopList.innerHTML = ''; shopList.style.display = 'grid'; shopList.style.gridTemplateColumns = 'repeat(2, 1fr)'; shopList.style.gap = '10px';
    for (const up of UPGRADES) {
      const level = state.upgrades[up.id] || 0; const isMaxed = level >= up.maxLevel; const cost = isMaxed ? 0 : Math.ceil(up.baseCost * Math.pow(up.costGrowth, level)); const canAfford = isMaxed || state.silver >= cost;
      
      const card = document.createElement('div'); card.className = 'shop-card' + (isMaxed ? ' maxed' : ''); 
      // Убрали card.style.borderColor, чтобы цвет брался из CSS
      let dots = ''; for (let i = 0; i < up.maxLevel; i++) dots += i < level ? '●' : '○';
      card.innerHTML = `<div class="shop-card-icon">${up.icon}</div><div class="shop-card-name">${up.name}</div><div class="shop-card-desc">${up.desc}</div><div class="shop-card-level">Ур. ${level}/${up.maxLevel} <span style="color:var(--text-muted);letter-spacing:1px;">${dots}</span></div>`;
      
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (isMaxed) { 
        btn.textContent = 'МАКС'; btn.disabled = true; 
        // Цвет для МАКС берется из CSS (.shop-card-buy:disabled)
      }
      else {
        btn.textContent = `◆ ${cost}`; btn.disabled = !canAfford; 
        btn.addEventListener('click', () => { if (state.silver >= cost && (state.upgrades[up.id] || 0) < up.maxLevel) { state.silver -= cost; state.silverSpent += cost; state.upgrades[up.id] = (state.upgrades[up.id] || 0) + 1; state.upgradesBought++; updateUI(); renderShop(); saveState(); } });
      }
      card.appendChild(btn); shopList.appendChild(card);
    }
    
    const skinsTitle = document.createElement('div'); skinsTitle.className = 'section-title'; skinsTitle.textContent = '🎨 СКИНЫ ПОЛЯ'; skinsTitle.style.marginTop = '15px'; skinsTitle.style.gridColumn = '1 / -1'; shopList.appendChild(skinsTitle);
    SKINS.forEach(skin => {
      const owned = isOwnedSkin(skin.id); const card = document.createElement('div'); card.className = 'shop-card'; card.innerHTML = `<div class="shop-card-icon">${skin.icon}</div><div class="shop-card-name">${skin.name}</div><div class="shop-card-desc">${skin.desc}</div>`;
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (owned) {
        btn.textContent = 'ПРИМЕНИТЬ';
        btn.addEventListener('click', () => {
          document.body.classList.forEach(cls => { if (cls.startsWith('skin-')) document.body.classList.remove(cls); });
          if (skin.id !== 'skin-default') document.body.classList.add(skin.id);
          localStorage.setItem(CONFIG.SKIN_KEY, skin.id);
          showToast(`🎨 ${skin.name} применён`, 'success');
        });
      } else {
        btn.textContent = `◆ ${skin.cost}`; btn.disabled = state.silver < skin.cost;
        btn.addEventListener('click', () => { if (state.silver >= skin.cost) { state.silver -= skin.cost; state.silverSpent += skin.cost; state.ownedSkins.push(skin.id); if (skin.id !== 'skin-default') state.skinsBought++; updateUI(); renderShop(); saveState(); showToast(`🎨 ${skin.name} куплен!`, 'success'); } });
      }
      card.appendChild(btn); shopList.appendChild(card);
    });
    
    const themesTitle = document.createElement('div'); themesTitle.className = 'section-title'; themesTitle.textContent = '🎨 ТЕМЫ'; themesTitle.style.marginTop = '15px'; themesTitle.style.gridColumn = '1 / -1'; shopList.appendChild(themesTitle);
    THEMES.forEach(theme => {
      if (theme.id === 'theme-dipsy' && !isOwnedTheme('theme-dipsy')) return;
      const owned = isOwnedTheme(theme.id); const card = document.createElement('div'); card.className = 'shop-card'; card.innerHTML = `<div class="shop-card-icon">${theme.icon}</div><div class="shop-card-name">${theme.name}</div><div class="shop-card-desc">${theme.desc}</div>`;
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (owned) {
        btn.textContent = 'ПРИМЕНИТЬ';
        btn.addEventListener('click', () => {
          document.body.classList.forEach(cls => { if (cls.startsWith('theme-')) document.body.classList.remove(cls); });
          if (theme.id !== 'theme-default') document.body.classList.add(theme.id);
          localStorage.setItem(CONFIG.THEME_KEY, theme.id);
          showToast(`🎨 ${theme.name} применена`, 'success');
        });
      } else {
        btn.textContent = `◆ ${theme.cost}`; btn.disabled = state.silver < theme.cost;
        btn.addEventListener('click', () => { if (state.silver >= theme.cost) { state.silver -= theme.cost; state.silverSpent += theme.cost; state.ownedThemes.push(theme.id); if (theme.id !== 'theme-default') state.themesBought++; updateUI(); renderShop(); saveState(); showToast(`🎨 ${theme.name} куплена!`, 'success'); } });
      }
      card.appendChild(btn); shopList.appendChild(card);
    });
    
    renderPetsShop();
  }

  function renderPetsShop() {
    const box = $('petsShopList'); if (!box) return;
    box.style.display = 'grid'; box.style.gridTemplateColumns = 'repeat(2, 1fr)'; box.style.gap = '10px';
    box.innerHTML = '';
    PETS.forEach(pet => {
      const owned = isOwnedPet(pet.id);
      const active = state.activePet === pet.id;
      const card = document.createElement('div'); card.className = 'shop-card'; 
      if (active) card.classList.add('maxed'); // Используем класс для выделения активного
      card.innerHTML = `<div class="shop-card-icon">${pet.icon}</div><div class="shop-card-name">${pet.name}</div><div class="shop-card-desc">${pet.desc}</div>`;
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (owned) {
        btn.textContent = active ? 'АКТИВЕН' : 'ВЫБРАТЬ';
        btn.disabled = active;
        btn.addEventListener('click', () => { state.activePet = pet.id; updateUI(); renderPetsShop(); renderMyPets(); saveState(); showToast(`🐾 ${pet.name} теперь активен`, 'success'); });
      } else {
        btn.textContent = `◆ ${pet.cost}`; btn.disabled = state.silver < pet.cost;
        btn.addEventListener('click', () => {
          if (state.silver >= pet.cost) {
            state.silver -= pet.cost; state.silverSpent += pet.cost;
            state.ownedPets.push(pet.id);
            state.activePet = pet.id;
            updateUI(); renderPetsShop(); renderMyPets(); saveState();
            showToast(`🐾 ${pet.name} куплен и выбран!`, 'success');
          }
        });
      }
      card.appendChild(btn); box.appendChild(card);
    });
  }

  function renderMyPets() {
    const box = $('petsList'); if (!box) return;
    box.style.display = 'grid'; box.style.gridTemplateColumns = 'repeat(3, 1fr)'; box.style.gap = '8px';
    box.innerHTML = '';
    state.ownedPets.forEach(id => {
      const pet = PETS.find(p => p.id === id); if (!pet) return;
      const card = document.createElement('div'); card.className = 'pet-mini' + (state.activePet === id ? ' active' : '');
      card.innerHTML = `<div style="font-size:1.8rem;">${pet.icon}</div><div style="font-size:0.7rem;font-weight:800;">${pet.name}</div>`;
      card.addEventListener('click', () => { state.activePet = id; updateUI(); renderPetsShop(); renderMyPets(); saveState(); });
      box.appendChild(card);
    });
  }

  function renderAccessories() {
    const box = $('accessoriesList'); if (!box) return;
    box.style.display = 'grid'; box.style.gridTemplateColumns = 'repeat(2, 1fr)'; box.style.gap = '10px';
    box.innerHTML = '';
    ACCESSORIES.forEach(acc => {
      const owned = isOwnedAcc(acc.id);
      const equipped = state.equippedAccessory === acc.id;
      const card = document.createElement('div'); card.className = 'shop-card';
      card.style.borderColor = equipped ? '#f7d44a' : (owned ? '#5a7a66' : '#4a5566');
      card.innerHTML = `<div class="shop-card-icon">${acc.icon}</div><div class="shop-card-name">${acc.name}</div>`;
      const btn = document.createElement('button'); btn.className = 'shop-card-buy';
      if (owned) {
        btn.textContent = equipped ? 'СНЯТЬ' : 'НАДЕТЬ';
        btn.addEventListener('click', () => {
          state.equippedAccessory = equipped ? null : acc.id;
          updatePetCard(); renderAccessories(); saveState();
        });
      } else {
        btn.textContent = `◆ ${acc.cost}`; btn.disabled = state.silver < acc.cost;
        btn.addEventListener('click', () => {
          if (state.silver >= acc.cost) {
            state.silver -= acc.cost; state.silverSpent += acc.cost;
            state.ownedAccessories.push(acc.id);
            showToast(`✨ ${acc.name} куплен!`, 'success');
            updateUI(); renderAccessories(); saveState();
          }
        });
      }
      card.appendChild(btn); box.appendChild(card);
    });
  }

  function bindSettings() {
    if ($('soundToggle')) {
      $('soundToggle').checked = localStorage.getItem(CONFIG.SOUND_KEY) !== 'false';
      $('soundToggle').addEventListener('change', (e) => localStorage.setItem(CONFIG.SOUND_KEY, e.target.checked));
    }
    const savedId = localStorage.getItem('misterios_player_id');
    if ($('generateIdBtn')) $('generateIdBtn').addEventListener('click', () => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const newId = `MB-${randomNum}`;
      $('myIdContainer').style.display = 'block'; $('myIdDisplay').textContent = newId;
      if (navigator.clipboard) navigator.clipboard.writeText(newId).then(() => showToast('ID скопирован!', 'success')).catch(() => {});
      $('playerPromoId').value = newId;
    });
    if ($('openBotBtn')) $('openBotBtn').addEventListener('click', () => window.open('https://t.me/Misterios_Promo_Bot', '_blank'));
    if ($('savePromoIdBtn')) $('savePromoIdBtn').addEventListener('click', () => {
      const promoId = $('playerPromoId').value.trim().toUpperCase();
      if (promoId.length > 3) {
        localStorage.setItem('misterios_player_id', promoId);
        $('promoLinkStatus').textContent = `✅ Аккаунт ${promoId} привязан!`; $('promoLinkStatus').style.color = '#5a7a66';
        showToast('Аккаунт привязан!', 'success');
      } else { $('promoLinkStatus').textContent = `❌ Введи корректный ID!`; $('promoLinkStatus').style.color = '#ff8080'; }
    });
    if (savedId) {
      if ($('playerPromoId')) $('playerPromoId').value = savedId;
      if ($('promoLinkStatus')) { $('promoLinkStatus').textContent = `✅ Аккаунт ${savedId} привязан!`; $('promoLinkStatus').style.color = '#5a7a66'; }
      if ($('myIdContainer') && $('myIdDisplay')) { $('myIdContainer').style.display = 'block'; $('myIdDisplay').textContent = savedId; }
    }
    if ($('saveNicknameBtn')) $('saveNicknameBtn').addEventListener('click', () => {
      const newName = $('nicknameInput').value.trim();
      if (newName.length > 0) { state.playerName = newName; updateUI(); saveState(); $('nicknameMsg').textContent = '✅ Ник изменён!'; $('nicknameMsg').style.color = '#5a7a66'; }
      else { $('nicknameMsg').textContent = '❌ Ник не может быть пустым!'; $('nicknameMsg').style.color = '#ff8080'; }
    });
    if ($('adminCodeBtn')) $('adminCodeBtn').addEventListener('click', () => {
      const code = $('adminCodeInput').value.trim(); const msg = $('adminMsg'); const data = CONFIG.ADMIN_CODES[code];
      if (data) {
        if (data.silver) state.silver += data.silver;
        if (data.score) state.totalScore += data.score;
        if (data.xp) addXP(data.xp);
        if (data.unlockTheme && !isOwnedTheme(data.unlockTheme)) state.ownedThemes.push(data.unlockTheme);
        if (!state.unlockedAch.includes('secret_cheat')) state.unlockedAch.push('secret_cheat');
        updateUI(); saveState(); if (msg) { msg.textContent = data.msg; msg.style.color = '#5a7a66'; } $('adminCodeInput').value = ''; playAchSound();
      } else { if (msg) { msg.textContent = '❌ Неверный код.'; msg.style.color = '#ff8080'; } }
    });
  }

  function checkDailyLogin() {
    const today = new Date().toDateString();
    if (state.lastLoginDate !== today) {
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      if (state.lastLoginDate === yesterday.toDateString()) state.loginStreak = (state.loginStreak || 0) + 1; else state.loginStreak = 1;
      state.lastLoginDate = today; const rewardSilver = 10 * (state.loginStreak || 1); state.silver += rewardSilver;
      updateUI(); saveState(); setTimeout(() => showToast(`🎁 Ежедневный бонус! +${rewardSilver} серебра`, 'success'), 1000);
    }
  }

  function bindSecretLogo() {
    const title = $('secretLogo'); if (!title) return;
    let count = 0, t = null;
    title.addEventListener('click', () => {
      count++;
      if (count >= 3) { showToast('✨ Секретка временно отключена', 'info'); count = 0; return; }
      if (t) clearTimeout(t); t = setTimeout(() => { count = 0; }, 2000);
    });
  }

  function bindTabs() {
    const burger = $('burgerBtn'); const menu = $('navMenu'); if (!burger || !menu) return;
    burger.addEventListener('click', (e) => { e.stopPropagation(); burger.classList.toggle('open'); menu.classList.toggle('open'); });
    document.addEventListener('click', (e) => { if (menu.classList.contains('open') && !e.target.closest('#navMenu') && !e.target.closest('#burgerBtn')) { burger.classList.remove('open'); menu.classList.remove('open'); } });
    document.querySelectorAll('.nav-item[data-tab]').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item[data-tab]').forEach(b => b.classList.remove('active')); item.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active')); const targetTab = $('tab-' + item.dataset.tab); if (targetTab) targetTab.classList.add('active');
        const tab = item.dataset.tab;
        if (tab === 'season') renderLeaderboard();
        if (tab === 'shop') renderShop();
        if (tab === 'quests') { renderQuests(); renderMega(); }
        if (tab === 'achievements') renderAchievements();
        if (tab === 'stats') renderStats();
        if (tab === 'pet') { renderMyPets(); renderAccessories(); }
        burger.classList.remove('open'); menu.classList.remove('open'); window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function bindButtons() {
    const LUCKY_KEY = 'misterios_lucky_date';
    if ($('luckyWheelBtn')) $('luckyWheelBtn').addEventListener('click', () => {
      const overlay = $('luckyOverlay'); if (!overlay) return;
      const today = new Date().toDateString();
      const lastSpin = localStorage.getItem(LUCKY_KEY);
      $('luckyResult').textContent = ''; $('luckyDesc').textContent = ''; $('luckySpin').style.display = 'block';
      if (lastSpin === today) { $('luckyTitle').textContent = 'Уже крутил сегодня'; $('luckyDesc').textContent = 'Возвращайся завтра!'; $('luckySpin').style.display = 'none'; }
      else { $('luckyTitle').textContent = 'Крутка удачи'; $('luckyDesc').textContent = 'Испытай удачу раз в день'; }
      overlay.classList.add('open');
    });
    if ($('luckySpin')) $('luckySpin').addEventListener('click', () => {
      const today = new Date().toDateString();
      if (localStorage.getItem(LUCKY_KEY) === today) return;
      const boost = 1 + (state.upgrades['luckyBoost'] || 0) * 0.1;
      const prizes = [ { silver: 10 }, { silver: 25 }, { silver: 50 }, { silver: 100 }, { silver: 250 }, { silver: 500 }, { xp: 50 }, { xp: 150 }, { xp: 300 } ];
      const prize = prizes[Math.floor(Math.random() * prizes.length)];
      $('luckySpin').style.display = 'none'; $('luckyTitle').textContent = 'Крутим...';
      $('luckyResult').classList.add('lucky-spinning');
      playTone(400, 0.1); setTimeout(() => playTone(600, 0.1), 200); setTimeout(() => playTone(800, 0.1), 400);
      setTimeout(() => {
        $('luckyResult').classList.remove('lucky-spinning');
        $('luckyTitle').textContent = 'Поздравляем!';
        if (prize.silver) { const s = Math.floor(prize.silver * boost); state.silver += s; $('luckyResult').textContent = `◆ ${s} серебра`; showToast(`🎰 +${s} серебра!`, 'success'); }
        if (prize.xp) { addXP(prize.xp); $('luckyResult').textContent = `⭐ +${prize.xp} XP`; showToast(`🎰 +${prize.xp} XP!`, 'success'); }
        localStorage.setItem(LUCKY_KEY, today);
        state.luckySpins = (state.luckySpins || 0) + 1;
        updateUI(); saveState(); playAchSound();
      }, 1000);
    });
    if ($('luckyClose')) $('luckyClose').addEventListener('click', () => $('luckyOverlay').classList.remove('open'));

    if ($('exchangeBtn')) $('exchangeBtn').addEventListener('click', () => { $('exchangeOverlay').classList.add('open'); $('exchangeInput').value = ''; });
    if ($('exchangeCancel')) $('exchangeCancel').addEventListener('click', () => $('exchangeOverlay').classList.remove('open'));
    if ($('exchangeConfirm')) $('exchangeConfirm').addEventListener('click', () => {
      const pts = parseInt($('exchangeInput').value, 10); if (isNaN(pts) || pts <= 0 || pts > state.totalScore) return showToast('Ошибка', 'error');
      const s = Math.floor(pts / CONFIG.EXCHANGE_RATE); state.totalScore -= pts; state.silver += s * silverMul();
      state.exchangeCount = (state.exchangeCount || 0) + 1;
      $('exchangeOverlay').classList.remove('open'); updateUI(); saveState(); showToast(`◆ +${s * silverMul()} серебра`, 'success');
    });
    if ($('gamesBtn')) $('gamesBtn').addEventListener('click', () => $('gamesOverlay').classList.add('open'));
    if ($('gamesClose')) $('gamesClose').addEventListener('click', () => $('gamesOverlay').classList.remove('open'));
    if ($('resultClose')) $('resultClose').addEventListener('click', () => $('resultOverlay').classList.remove('open'));
    if ($('battleExit')) $('battleExit').addEventListener('click', () => { stopBattle(); $('battleOverlay').classList.remove('open'); });
    document.querySelectorAll('.game-mode-card').forEach(card => {
      card.addEventListener('click', () => {
        const mode = card.dataset.mode;
        if (mode === 'campaign') startCampaign();
        else if (mode === 'competition' || mode === 'sprint') startBattle(mode);
        else if (mode === 'blockblast') startBlockBlast();
        else if (mode === 'zen') { $('gamesOverlay').classList.remove('open'); if (!state.zenMode) toggleZen(); }
      });
    });
  }

  // ФИКС КАМПАНИИ: ПРИНУДИТЕЛЬНОЕ СКРЫТИЕ/ПОКАЗ
  function stopCampaign() { 
    if (campaignInterval) { clearInterval(campaignInterval); campaignInterval = null; } 
    const ui = $('campaignUI');
    if (ui) {
      ui.classList.remove('visible');
      ui.style.display = 'none'; // Принудительно скрываем
    }
  }

  function startCampaign() {
    $('gamesOverlay').classList.remove('open'); 
    if (battleState) stopBattle(); 
    stopCampaign();
    if (state.zenMode) toggleZen();

    const ui = $('campaignUI');
    if (ui) {
      ui.classList.add('visible');
      ui.style.display = 'flex'; // Принудительно показываем
    }

    campaignLevel = 1; campaignTimeLeft = 15; campaignLinesCollected = 0; campaignTargetLines = 5;
    if ($('campaignLevel')) $('campaignLevel').textContent = campaignLevel; 
    if ($('campaignGoal')) $('campaignGoal').textContent = campaignTargetLines; 
    if ($('campaignTimer')) $('campaignTimer').textContent = campaignTimeLeft;
    
    const startSilver = (state.upgrades['startSilver'] || 0) * 2; 
    if (startSilver > 0) { addSilver(startSilver); showToast(`● +${startSilver * silverMul()} серебра за старт!`, 'success'); }
    
    state.grid = createEmptyGrid(); 
    state.specialCells = {}; 
    renderGrid(); 
    undoStack = []; 
    saveState();
    
    campaignInterval = setInterval(() => {
      campaignTimeLeft--; 
      if ($('campaignTimer')) $('campaignTimer').textContent = campaignTimeLeft;
      if (campaignTimeLeft <= 0) { 
        stopCampaign(); 
        showToast('⏱ Время вышло!', 'error'); 
        if (state.totalScore > 0) addTopScore(state.totalScore, 'Кампания'); 
      }
    }, 1000);
  }

  function stopBattle() { if (!battleState) return; battleState.active = false; clearInterval(battleState.timerInterval); clearInterval(battleState.botInterval); battleState = null; }

  function startBattle(mode) {
    $('gamesOverlay').classList.remove('open'); $('battleOverlay').classList.add('open'); stopCampaign(); stopBattle();
    if (state.zenMode) toggleZen();
    const isSprint = mode === 'sprint'; const duration = isSprint ? 30 : 60; let botSpeed = 600, botSkill = 0.5;
    if (currentDifficulty === 'normal') { botSpeed = 350; botSkill = 0.75; } if (currentDifficulty === 'hard') { botSpeed = 200; botSkill = 0.95; }
    $('battleTitle').textContent = isSprint ? 'СПРИНТ' : 'СОРЕВНОВАНИЕ';
    battleState = { mode, duration, botSpeed, botSkill, timeLeft: duration, playerScore: 0, botScore: 0, playerGrid: Array.from({ length: 6 }, () => Array(6).fill(false)), botGrid: Array.from({ length: 6 }, () => Array(6).fill(false)), timerInterval: null, botInterval: null, active: true };
    renderMiniGrid($('playerMiniGrid'), battleState.playerGrid); renderMiniGrid($('botMiniGrid'), battleState.botGrid);
    $('battlePlayerScore').textContent = '0'; $('battleBotScore').textContent = '0'; $('battleTimer').textContent = duration;
    $('playerMiniGrid').onclick = (e) => {
      if (!battleState || !battleState.active) return; initAudio(); const cell = e.target.closest('div[data-row]'); if (!cell) return;
      const r = parseInt(cell.dataset.row, 10); const c = parseInt(cell.dataset.col, 10); if (battleState.playerGrid[r][c]) return;
      battleState.playerGrid[r][c] = true; cell.style.background = 'linear-gradient(145deg, #5a6478, #3a4456)'; playKeySound(); checkMiniLines('player');
    };
    battleState.timerInterval = setInterval(() => { if (!battleState || !battleState.active) return; battleState.timeLeft--; $('battleTimer').textContent = battleState.timeLeft; if (battleState.timeLeft <= 0) endBattle(); }, 1000);
    battleState.botInterval = setInterval(() => {
      if (!battleState || !battleState.active) return; const g = battleState.botGrid; const empties = [];
      for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (!g[r][c]) empties.push([r, c]);
      if (empties.length === 0) return; if (Math.random() < battleState.botSkill) {
        const [r, c] = empties[Math.floor(Math.random() * empties.length)]; g[r][c] = true;
        const cell = $('botMiniGrid').children[r * 6 + c]; if (cell) cell.style.background = 'linear-gradient(145deg, #8a6a8a, #5a3e5a)';
        checkMiniLines('bot');
      }
    }, botSpeed);
  }

  function renderMiniGrid(el, g) {
    if (!el) return; el.innerHTML = '';
    el.style.display = 'grid';
    el.style.gridTemplateColumns = 'repeat(6, 1fr)';
    el.style.gridTemplateRows = 'repeat(6, 1fr)';
    el.style.width = '100%';
    el.style.maxWidth = 'min(42vw, 180px)';
    el.style.aspectRatio = '1 / 1';
    el.style.gap = '2px';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      const cell = document.createElement('div'); 
      cell.style.background = g[r][c] ? 'linear-gradient(145deg, #5a6478, #3a4456)' : '#1e242e'; 
      cell.style.borderRadius = '6px'; 
      cell.style.width = '100%';
      cell.style.height = '100%'; 
      cell.dataset.row = r; cell.dataset.col = c; 
      el.appendChild(cell);
    }
  }

  function checkMiniLines(who) {
    if (!battleState) return; const isPlayer = who === 'player'; const g = isPlayer ? battleState.playerGrid : battleState.botGrid; const el = isPlayer ? $('playerMiniGrid') : $('botMiniGrid'); let linesCleared = 0;
    for (let r = 0; r < 6; r++) if (g[r].every(v => v)) { linesCleared++; for (let c = 0; c < 6; c++) g[r][c] = false; }
    for (let c = 0; c < 6; c++) { let full = true; for (let r = 0; r < 6; r++) if (!g[r][c]) full = false; if (full) { linesCleared++; for (let r = 0; r < 6; r++) g[r][c] = false; } }
    if (linesCleared > 0) {
      const points = linesCleared * 10; playLineSound();
      if (isPlayer) { battleState.playerScore += points; $('battlePlayerScore').textContent = battleState.playerScore; }
      else { battleState.botScore += points; $('battleBotScore').textContent = battleState.botScore; }
      renderMiniGrid(el, isPlayer ? battleState.playerGrid : battleState.botGrid);
    }
  }

  function endBattle() {
    if (!battleState) return; 
    const pScore = battleState.playerScore; 
    const bScore = battleState.botScore; 
    stopBattle();
    state.gamesPlayed++;
    let win = false, draw = false;
    if (pScore > bScore) { win = true; state.botWins++; addXP(60); addSilver(20); } 
    else if (pScore < bScore) { addXP(20); } 
    else { draw = true; addXP(35); }
    state.matchHistory = state.matchHistory || [];
    state.matchHistory.unshift({ mode: battleState.mode === 'sprint' ? 'Спринт' : 'Соревнование', win, draw, playerScore: pScore, botScore: bScore, date: new Date().toLocaleDateString('ru-RU') });
    if (state.matchHistory.length > 10) state.matchHistory.pop();
    addTopScore(pScore, battleState.mode === 'sprint' ? 'Спринт' : 'Соревнование');
    $('battleOverlay').classList.remove('open'); 
    $('resultOverlay').classList.add('open');
    $('resultTitle').textContent = win ? 'ПОБЕДА' : (draw ? 'НИЧЬЯ' : 'ПОРАЖЕНИЕ');
    if ($('resultStats')) $('resultStats').innerHTML = `<div style="color:#b8bcc4;">Твои очки: ${pScore}</div><div style="color:#b8bcc4;">Очки бота: ${bScore}</div>`;
    updateUI(); 
    saveState();
  }

  function init() {
    try {
      loadState();
      initQuests();
      checkDailyLogin();
      bindTabs();
      bindButtons();
      bindBoardTools();
      bindSettings();
      bindGridClick();
      bindSecretLogo();
      
      // Принудительно скрываем панель кампании при старте
      const ui = $('campaignUI');
      if (ui) { ui.style.display = 'none'; ui.classList.remove('visible'); }

      if (petTickInterval) clearInterval(petTickInterval);
      let acc = 0;
      petTickInterval = setInterval(() => {
        if (document.hidden) return;
        acc += petPassivePerSec(state.petLevel);
        if (acc >= 1) { const inc = Math.floor(acc); acc -= inc; state.silver += inc; updateUI(); saveState(); }
      }, 1000);

      startPetAutoHelp();
      
      const savedSkin = localStorage.getItem(CONFIG.SKIN_KEY);
      if (savedSkin && savedSkin !== 'skin-default') document.body.classList.add(savedSkin);
      const savedTheme = localStorage.getItem(CONFIG.THEME_KEY);
      if (savedTheme && savedTheme !== 'theme-default') document.body.classList.add(savedTheme);

      setTimeout(() => {
        renderGrid();
        updateUI();
      }, 100);

      if ($('nicknameInput')) $('nicknameInput').value = state.playerName || 'Игрок';
      
      if ($('loadingScreen')) {
        $('loadingScreen').classList.add('hide');
        setTimeout(() => {
          $('loadingScreen').style.display = 'none';
          if ($('gameWrapper')) $('gameWrapper').classList.remove('hidden');
        }, 800);
      }
      
      if (state.megaActive && state.megaDeadline && Date.now() > state.megaDeadline) {
        state.megaActive = false;
        showToast('⏱ Время челленджа вышло!', 'error');
        saveState();
      }
    } catch (globalError) {
      document.body.insertAdjacentHTML('beforeend', `<div style="color:red;background:white;padding:20px;z-index:9999;position:fixed;top:0;left:0;width:100%;font-size:16px;">КРИТИЧЕСКАЯ ОШИБКА В init(): ${globalError.message}</div>`);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  const newStyle = document.createElement("style");
  newStyle.innerText = `
    @keyframes petHelpPulse {
      0% { transform: scale(0.8); box-shadow: 0 0 0 0 rgba(156,196,255,0.7); }
      50% { transform: scale(1.1); box-shadow: 0 0 20px 10px rgba(156,196,255,0.3); }
      100% { transform: scale(1); box-shadow: none; }
    }
    @keyframes chaosFlash {
      0% { background: #ff00ff; }
      100% { background: var(--cell-empty); }
    }
    .cell.jackpot { background: linear-gradient(145deg, #f7d44a, #d4a017) !important; }
  `;
  document.head.appendChild(newStyle);

})();