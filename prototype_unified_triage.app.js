function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const Icon = ({
  d,
  size = 16,
  color = 'currentColor',
  fill = 'none',
  strokeWidth = 2,
  viewBox = '0 0 24 24',
  extra
}) => React.createElement("svg", {
  width: size,
  height: size,
  viewBox: viewBox,
  fill: fill,
  stroke: color,
  strokeWidth: strokeWidth,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: {
    display: 'inline-block',
    flexShrink: 0,
    ...extra
  }
}, Array.isArray(d) ? d.map((p, i) => React.createElement("path", {
  key: i,
  d: p
})) : React.createElement("path", {
  d: d
}));
const Plus = p => React.createElement(Icon, _extends({}, p, {
  d: "M12 5v14M5 12h14"
}));
const X = p => React.createElement(Icon, _extends({}, p, {
  d: "M18 6 6 18M6 6l12 12"
}));
const Check = p => React.createElement(Icon, _extends({}, p, {
  d: "M20 6 9 17l-5-5"
}));
const Zap = p => React.createElement(Icon, _extends({}, p, {
  d: "M13 2 3 14h9l-1 8 10-12h-9l1-8z"
}));
const Focus = p => React.createElement(Icon, _extends({}, p, {
  d: ["M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "M3 7V5a2 2 0 0 1 2-2h2", "M17 3h2a2 2 0 0 1 2 2v2", "M21 17v2a2 2 0 0 1-2 2h-2", "M7 21H5a2 2 0 0 1-2-2v-2"]
}));
const Clock = p => React.createElement(Icon, _extends({}, p, {
  d: ["M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z", "M12 6v6l4 2"]
}));
const Trash2 = p => React.createElement(Icon, _extends({}, p, {
  d: ["M3 6h18", "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M10 11v6", "M14 11v6"]
}));
const BedDouble = p => React.createElement(Icon, _extends({}, p, {
  d: ["M2 4v16", "M2 14h20", "M22 10v10", "M6 10h4a2 2 0 0 1 2 2v2", "M12 14v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M6 20v-2", "M18 20v-2"]
}));
const ChevronDown = p => React.createElement(Icon, _extends({}, p, {
  d: "M6 9l6 6 6-6"
}));
const ChevronRight = p => React.createElement(Icon, _extends({}, p, {
  d: "M9 18l6-6-6-6"
}));
const AlertCircle = p => React.createElement(Icon, _extends({}, p, {
  d: ["M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z", "M12 8v4", "M12 16h.01"]
}));
const Play = p => React.createElement(Icon, _extends({}, p, {
  d: "M5 3l14 9-14 9V3z"
}));
const RotateCcw = p => React.createElement(Icon, _extends({}, p, {
  d: ["M1 4v6h6", "M3.51 15a9 9 0 1 0 .49-4.95"]
}));
const Target = p => React.createElement(Icon, _extends({}, p, {
  d: ["M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z", "M12 6a6 6 0 1 0 0 12A6 6 0 0 0 12 6z", "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"]
}));
const Coffee = p => React.createElement(Icon, _extends({}, p, {
  d: ["M18 8h1a4 4 0 0 1 0 8h-1", "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z", "M6 1v3", "M10 1v3", "M14 1v3"]
}));
const AlertTriangle = p => React.createElement(Icon, _extends({}, p, {
  d: ["M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z", "M12 9v4", "M12 17h.01"]
}));
const Pencil = p => React.createElement(Icon, _extends({}, p, {
  d: ["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"]
}));
const Sparkles = p => React.createElement(Icon, _extends({}, p, {
  d: ["M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z", "M5 16l.9 2.1L8 19l-2.1.9L5 22l-.9-2.1L2 19l2.1-.9L5 16z", "M19 1l.6 1.4L21 3l-1.4.6L19 5l-.6-1.4L17 3l1.4-.6L19 1z"]
}));
const TASK_TYPES = [{
  id: 'order',
  label: '指示',
  dot: '#3B82F6'
}, {
  id: 'exam',
  label: '診察',
  dot: '#10B981'
}, {
  id: 'test',
  label: '検査',
  dot: '#14B8A6'
}, {
  id: 'chart',
  label: 'カルテ',
  dot: '#F59E0B'
}, {
  id: 'result',
  label: '結果',
  dot: '#8B5CF6'
}, {
  id: 'family',
  label: 'IC/説明',
  dot: '#EC4899'
}, {
  id: 'consult',
  label: '相談',
  dot: '#F97316'
}, {
  id: 'discharge',
  label: '退院',
  dot: '#06B6D4'
}, {
  id: 'docs',
  label: '書類',
  dot: '#6366F1'
}, {
  id: 'other',
  label: 'その他',
  dot: '#94A3B8'
}];
const ESTIMATES = [{
  id: '2',
  label: '2分'
}, {
  id: '5',
  label: '5分'
}, {
  id: '10',
  label: '10分'
}, {
  id: '15',
  label: '15分'
}, {
  id: '30',
  label: '30分+'
}];
const GENERAL_TASK_TYPES = [{
  id: 'receipt',
  label: 'レセプト',
  dot: '#0EA5E9'
}, {
  id: 'letter',
  label: '紹介状',
  dot: '#6366F1'
}, {
  id: 'docs',
  label: '書類',
  dot: '#F59E0B'
}, {
  id: 'call',
  label: '連絡',
  dot: '#10B981'
}, {
  id: 'study',
  label: '自己研鑽',
  dot: '#EC4899'
}, {
  id: 'organize',
  label: '整理',
  dot: '#8B5CF6'
}, {
  id: 'medi',
  label: 'メディパピルス',
  dot: '#14B8A6'
}, {
  id: 'round',
  label: '回診',
  dot: '#22C55E'
}, {
  id: 'wardChart',
  label: '病棟カルテ',
  dot: '#A855F7'
}, {
  id: 'findings',
  label: '所見',
  dot: '#F43F5E'
}, {
  id: 'other',
  label: 'その他',
  dot: '#94A3B8'
}];
const DAILY_TASK_TYPES = [{
  id: 'home',
  label: '家',
  dot: '#22C55E'
}, {
  id: 'outside',
  label: '外',
  dot: '#F97316'
}, {
  id: 'contact',
  label: '連絡',
  dot: '#10B981'
}, {
  id: 'shopping',
  label: '買う',
  dot: '#F59E0B'
}, {
  id: 'health',
  label: '体調',
  dot: '#EC4899'
}, {
  id: 'docs',
  label: '書類',
  dot: '#6366F1'
}, {
  id: 'pc',
  label: 'PC',
  dot: '#0EA5E9'
}, {
  id: 'later',
  label: 'あとで',
  dot: '#94A3B8'
}];
const QUICK_GENERAL_TASKS = [{
  title: 'レセプト',
  type: 'receipt',
  estimate: '15'
}, {
  title: '紹介状',
  type: 'letter',
  estimate: '10'
}, {
  title: 'メディパピルス',
  type: 'medi',
  estimate: '5'
}, {
  title: '回診',
  type: 'round',
  estimate: '15'
}, {
  title: '病棟カルテ',
  type: 'wardChart',
  estimate: '15'
}];
const QUICK_PATIENT_TASKS = QUICK_GENERAL_TASKS;
const PATIENT_EXAM_QUICK_ITEMS = Object.freeze([
  { id: 'ld', label: 'L/D', title: 'L/D' },
  { id: 'xp', label: 'X-p', title: 'X-p' },
  { id: 'us', label: 'US', title: 'US' },
  { id: 'ct', label: 'CT', title: 'CT' },
  { id: 'mri', label: 'MRI', title: 'MRI' },
  { id: 'other', label: '他', title: '検査' }
]);
const PATIENT_EXAM_QUICK_ACTIONS = Object.freeze([
  { id: 'order', label: 'オーダー', suffix: 'オーダー', type: 'order', estimate: '5' },
  { id: 'check', label: 'チェック', suffix: 'チェック', type: 'test', estimate: '5' }
]);
const EXAM_CYCLE_PRESETS = Object.freeze([
  { id: 'mwf', label: '月水金', weekdays: [1, 3, 5] },
  { id: 'mth', label: '月木', weekdays: [1, 4] },
  { id: 'tf', label: '火金', weekdays: [2, 5] }
]);
const EXAM_CYCLE_WEEKDAY_LABELS = Object.freeze(['日', '月', '火', '水', '木', '金', '土']);
const DEFAULT_EXAM_CHECK_PROMPT = Object.freeze({
  enabled: true,
  times: ['09:00', '11:00'],
  weekdaysOnly: true
});
// タイマー・件数クリッカーのプリセット。{ timer: [{ id, title, mins }], tally: [{ id, title, count }] }
const RUNNING_PRESET_LIMIT = 12;
const DEFAULT_RUNNING_PRESETS = Object.freeze({ timer: [], tally: [] });
const normalizeRunningPresets = value => {
  const source = value && typeof value === 'object' ? value : {};
  const clean = (list, key, min, max, integer) => (Array.isArray(list) ? list : []).map(item => {
    const title = String(item?.title || '').trim().slice(0, 40);
    const raw = Number(item?.[key]);
    const amount = integer ? Math.round(raw) : Math.round(raw * 10) / 10;
    if (!title || !Number.isFinite(amount) || amount < min || amount > max) return null;
    return { id: String(item.id || uid()), title, [key]: amount };
  }).filter(Boolean).slice(0, RUNNING_PRESET_LIMIT);
  return {
    timer: clean(source.timer, 'mins', 0.5, 600, false),
    tally: clean(source.tally, 'count', 1, 9999, true)
  };
};
const normalizeExamCheckPrompt = value => ({
  enabled: value?.enabled !== false,
  times: [0, 1].map(index => value?.times?.[index] === '' ? '' : /^\d{2}:\d{2}$/.test(value?.times?.[index] || '') ? value.times[index] : DEFAULT_EXAM_CHECK_PROMPT.times[index]),
  weekdaysOnly: value?.weekdaysOnly !== false
});
const QUICK_DAILY_TASKS = [{
  title: '掃除',
  type: 'home',
  estimate: '10',
  dailyPriority: 'normal'
}, {
  title: '洗濯',
  type: 'home',
  estimate: '5',
  dailyPriority: 'today'
}, {
  title: '洗濯干し',
  type: 'home',
  estimate: '5',
  dailyPriority: 'today'
}, {
  title: '風呂',
  type: 'health',
  estimate: '30',
  dailyPriority: 'normal'
}, {
  title: '食器',
  type: 'home',
  estimate: '5',
  dailyPriority: 'normal'
}, {
  title: 'ゴミ整理',
  type: 'home',
  estimate: '5',
  dailyPriority: 'normal'
}, {
  title: '書類整理',
  type: 'docs',
  estimate: '10',
  dailyPriority: 'normal'
}, {
  title: '買い物メモ',
  type: 'shopping',
  estimate: '5',
  dailyPriority: 'normal'
}, {
  title: 'LINE返す',
  type: 'contact',
  estimate: '5',
  dailyPriority: 'today'
}, {
  title: '明日の準備',
  type: 'later',
  estimate: '10',
  dailyPriority: 'today'
}];
const DEFAULT_DAILY_TASK_SETS = [{
  id: 'daily-set-laundry',
  name: '洗濯セット',
  items: [{
    title: '洗濯機を回す',
    type: 'home',
    estimate: '5',
    dailyPriority: 'today'
  }, {
    title: '洗濯を干す',
    type: 'home',
    estimate: '10',
    dailyPriority: 'today'
  }, {
    title: '畳む場所を空ける',
    type: 'home',
    estimate: '2',
    dailyPriority: 'normal'
  }]
}, {
  id: 'daily-set-bath',
  name: '風呂洗いセット',
  items: [{
    title: '浴槽を洗う',
    type: 'health',
    estimate: '5',
    dailyPriority: 'today'
  }, {
    title: '排水口だけ見る',
    type: 'home',
    estimate: '2',
    dailyPriority: 'normal'
  }, {
    title: '湯はり準備',
    type: 'health',
    estimate: '2',
    dailyPriority: 'normal'
  }]
}, {
  id: 'daily-set-reset',
  name: '生活リセット',
  items: [{
    title: '食器を片づける',
    type: 'home',
    estimate: '5',
    dailyPriority: 'today'
  }, {
    title: '明日の準備',
    type: 'later',
    estimate: '10',
    dailyPriority: 'today'
  }, {
    title: 'ゴミをまとめる',
    type: 'home',
    estimate: '5',
    dailyPriority: 'normal'
  }]
}];
const LAST_DONE_CYCLES = [{
  id: 'days',
  label: '数日',
  due: 4
}, {
  id: 'weekly',
  label: '毎週',
  due: 8
}, {
  id: 'biweekly',
  label: '隔週',
  due: 16
}, {
  id: 'monthly',
  label: '毎月',
  due: 32
}, {
  id: 'months',
  label: '数ヶ月',
  due: 95
}];
const DEFAULT_LAST_DONE_CYCLE = 'days';
function lastDoneCycle(id) {
  return LAST_DONE_CYCLES.find(c => c.id === id) || LAST_DONE_CYCLES[0];
}
// 項目ごとのカスタム「そろそろ」日数(1以上の整数のみ有効、無効ならundefined=プリセット値を使う)
function normalizeLastDoneDueDays(value) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}
function lastDoneDueDaysFor(item) {
  return normalizeLastDoneDueDays(item?.dueDays) || lastDoneCycle(item?.cycle).due;
}
const DEFAULT_LAST_DONE_ITEMS = [{
  id: 'laundry',
  label: '洗濯',
  cycle: 'days'
}, {
  id: 'bath-clean',
  label: '風呂洗い',
  cycle: 'weekly'
}];
const DAILY_TASK_PRIORITIES = [{
  id: 'urgent',
  label: '急ぎ',
  color: '#EF4444',
  weight: 2.8
}, {
  id: 'today',
  label: '今日',
  color: '#F59E0B',
  weight: 2.0
}, {
  id: 'normal',
  label: '通常',
  color: '#3B82F6',
  weight: 1.0
}, {
  id: 'easy',
  label: '余裕',
  color: '#22C55E',
  weight: .62
}];
const WEEKDAY_OPTIONS = [{
  id: 1,
  label: '月'
}, {
  id: 2,
  label: '火'
}, {
  id: 3,
  label: '水'
}, {
  id: 4,
  label: '木'
}, {
  id: 5,
  label: '金'
}, {
  id: 6,
  label: '土'
}, {
  id: 0,
  label: '日'
}];
const DEFAULT_ROUTINE_PRESETS = [{
  id: 'weekday-review',
  kind: 'task',
  mode: 'patient',
  title: '書類確認',
  type: 'docs',
  estimate: '5',
  dailyPriority: 'normal',
  weekdays: [1, 2, 3, 4, 5]
}, {
  id: 'daily-reset',
  kind: 'task',
  mode: 'daily',
  title: '明日の準備',
  type: 'later',
  estimate: '10',
  dailyPriority: 'today',
  weekdays: [1, 2, 3, 4, 5]
}, {
  id: 'conference',
  kind: 'event',
  mode: 'both',
  title: 'カンファレンス',
  scheduledTime: '16:00',
  weekdays: [1, 2, 3, 4, 5]
}];
const PRIORITIES = [{
  id: 'er',
  label: 'ER',
  color: '#DC2626',
  bar: '#DC2626',
  cls: 'pri-er'
}, {
  id: 'high',
  label: '高',
  color: '#EF4444',
  bar: '#EF4444',
  cls: 'pri-high'
}, {
  id: 'normal',
  label: '中',
  color: '#D4930A',
  bar: '#D4930A',
  cls: 'pri-normal'
}, {
  id: 'low',
  label: '低',
  color: '#22C55E',
  bar: '#22C55E',
  cls: 'pri-low'
}, {
  id: 'planned',
  label: '予',
  color: '#94A3B8',
  bar: '#CBD5E1',
  cls: 'pri-planned'
}];
const WARDS = [{
  id: '',
  label: '\uFF08\u306A\u3057\uFF09'
}, {
  id: '5E',
  label: '5E'
}, {
  id: '5S',
  label: '5S'
}, {
  id: '4E',
  label: '4E'
}, {
  id: '4S',
  label: '4S'
}, {
  id: '3E',
  label: '3E'
}];
const WARD_ORDER = WARDS.reduce((acc, ward, index) => {
  acc[ward.id] = index;
  return acc;
}, {});
// 下から回診する時の病棟順: フロアの並びだけ逆転し、同一フロア内は東→南の順を保つ
// (例: 3E → 4E → 4S → 5E → 5S。機械的な逆順 3E→4S→4E→5S→5E とは違う)
const WARD_ORDER_DESC = (() => {
  const floors = [];
  const byFloor = {};
  WARDS.filter(w => w.id).forEach(w => {
    const floor = (String(w.id).match(/^\d+/) || [w.id])[0];
    if (!byFloor[floor]) {
      byFloor[floor] = [];
      floors.push(floor);
    }
    byFloor[floor].push(w.id);
  });
  const seq = floors.slice().reverse().flatMap(f => byFloor[f]);
  const map = {};
  seq.forEach((id, i) => {
    map[id] = i;
  });
  map[''] = seq.length; // 病棟未設定は最後
  return map;
})();
const PATIENT_KINDS = [{
  id: 'referral',
  label: '紹介外来',
  color: '#0EA5E9'
}, {
  id: 'admission',
  label: '予定入院',
  color: '#8B5CF6'
}, {
  id: 'cath',
  label: '心カテ',
  color: '#EC4899'
}, {
  id: 'revisit',
  label: '再診',
  color: '#0D9488'
}, {
  id: 'someday',
  label: 'いつか再来',
  color: '#94A3B8'
}, {
  id: 'other',
  label: 'その他',
  color: '#64748B'
}];
const PENDING_PATIENT_ALERT_DAYS = 3;
const daysUntilDateStr = dateStr => {
  if (!dateStr) return null;
  const target = new Date(dateStr + 'T00:00:00').getTime();
  const today = new Date(todayStr() + 'T00:00:00').getTime();
  if (Number.isNaN(target)) return null;
  return Math.round((target - today) / (24 * 60 * 60 * 1000));
};
const hospitalDayForDate = dateStr => {
  const [year, month, day] = String(dateStr || '').split('-').map(Number);
  if (!year || !month || !day) return null;
  const now = new Date();
  const admission = Date.UTC(year, month - 1, day);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const elapsed = Math.floor((today - admission) / (24 * 60 * 60 * 1000));
  return elapsed >= 0 ? elapsed + 1 : null;
};
const DEFAULT_TEMPLATES = [{
  id: 'tpl-admission',
  name: '入院時セット',
  items: [{
    title: '入院部屋確保',
    type: 'other',
    estimate: '2'
  }, {
    title: '持参薬鑑別依頼',
    type: 'consult',
    estimate: '2'
  }, {
    title: '持参薬処方',
    type: 'order',
    estimate: '5'
  }, {
    title: '入院時カルテ記述',
    type: 'chart',
    estimate: '5'
  }, {
    title: '入院点滴入力',
    type: 'order',
    estimate: '2'
  }]
}, {
  id: 'tpl-discharge',
  name: '退院セット',
  items: [{
    title: '退院処方入力',
    type: 'order',
    estimate: '5'
  }, {
    title: '退院時サマリー記載',
    type: 'chart',
    estimate: '15'
  }, {
    title: '栄養指導オーダー',
    type: 'order',
    estimate: '2'
  }, {
    title: '次回外来予約',
    type: 'order',
    estimate: '2'
  }, {
    title: '退院時患者指導',
    type: 'family',
    estimate: '15'
  }]
}, {
  id: 'tpl-preop',
  name: 'オペ出し前セット',
  items: [{
    title: '術前同意書確認',
    type: 'chart',
    estimate: '2'
  }, {
    title: '術前検査オーダー',
    type: 'order',
    estimate: '5'
  }, {
    title: 'NPO指示入力',
    type: 'order',
    estimate: '2'
  }, {
    title: '術前点滴指示',
    type: 'order',
    estimate: '2'
  }, {
    title: '予防的抗菌薬オーダー',
    type: 'order',
    estimate: '2'
  }]
}, {
  id: 'tpl-emergency',
  name: '急変時セット',
  items: [{
    title: 'ABGオーダー',
    type: 'order',
    estimate: '2'
  }, {
    title: 'ポータブル胸写',
    type: 'order',
    estimate: '2'
  }, {
    title: '12誘導心電図',
    type: 'order',
    estimate: '2'
  }, {
    title: '家族への連絡',
    type: 'family',
    estimate: '5'
  }, {
    title: '上級医への報告',
    type: 'consult',
    estimate: '2'
  }]
}];
const TIME_STATES = {
  past: {
    bg: '#FEE2E2',
    fg: '#991B1B'
  },
  now: {
    bg: '#FEF3C7',
    fg: '#92400E'
  },
  soon: {
    bg: '#FEF9C3',
    fg: '#713F12'
  },
  upcoming: {
    bg: '#EDE9FE',
    fg: '#4C1D95'
  },
  future: {
    bg: '#F3F4F6',
    fg: '#6B7280'
  }
};
const STORAGE_KEY = 'patient-triage-v1';
const GAS_CONFIG_KEY = 'patient-triage-gas-config';
const GAS_SINGLE_PROPERTY_LIMIT_BYTES = 9000;
const GAS_TOTAL_SAFE_BYTES = 450000;
// 分割保存GAS前提。実際の保存上限(450KB)の9割で「そろそろ整理」を促す
const GAS_NEAR_LIMIT_BYTES = 405000;
const MANUAL_TIMER_TITLE_STORAGE_KEY = 'patient-triage-manual-timer-title';
const MANUAL_TALLY_TITLE_STORAGE_KEY = 'patient-triage-manual-tally-title';
const SUSPENDED_RUNNING_STORAGE_KEY = 'patient-triage-suspended-running';
const COACH_CAST_STORAGE_KEY = 'patient-triage-coach-cast-enabled';
const COACH_CAST_OPTIONS = (window.CoachWorkshop?.options || (items => items))([
  { id: 'mentor', label: 'エスト' },
  { id: 'spark', label: 'ナディア' },
  { id: 'butler', label: 'ジーン' },
  { id: 'yushka', label: 'ユシュカ' },
  { id: 'adjutant', label: 'ナジーン' },
  { id: 'gray', label: 'グレイ' },
  { id: 'sangrail', label: 'サングレイル' }
]);
const COACH_MENTOR_ART_OPTIONS = [
  { id: 'classic', label: '既存エスト', preview: 'blue_white_girl_01_neutral.png' },
  { id: 'variant', label: '色違いエスト', preview: 'est_variant_01_neutral.png?v=20260827-head-v3' }
];
const DEFAULT_COACH_CAST = Object.freeze({
  ...COACH_CAST_OPTIONS.reduce((acc, item) => {
    acc[item.id] = true;
    return acc;
  }, {}),
  mentorArt: 'classic'
});
// 右下のキャラ表示の大きさ（倍率）。設定画面のスライダーで変える。
function normalizeCoachSize(value) {
  const size = Number(value);
  return Number.isFinite(size) ? Math.round(Math.min(1.5, Math.max(0.7, size)) * 20) / 20 : 1;
}
// キャラ別の大きさ（全体の倍率に掛ける）。100%のキャラは保存しない。
const COACH_SIZE_ID = /^[a-z][a-z0-9_-]{0,39}$/;
function normalizeCoachSizes(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return Object.fromEntries(Object.entries(source)
    .filter(([id]) => COACH_SIZE_ID.test(id))
    .map(([id, size]) => [id, normalizeCoachSize(size)])
    .filter(([, size]) => size !== 1));
}
function normalizeCoachCast(value) {
  const next = { ...DEFAULT_COACH_CAST, ...(value && typeof value === 'object' ? value : {}) };
  next.mentorArt = next.mentorArt === 'variant' ? 'variant' : 'classic';
  next.coachSize = normalizeCoachSize(next.coachSize);
  next.coachSizes = normalizeCoachSizes(next.coachSizes);
  const hasEnabled = COACH_CAST_OPTIONS.some(item => next[item.id] !== false);
  return hasEnabled ? next : { ...DEFAULT_COACH_CAST, coachSize: next.coachSize, coachSizes: next.coachSizes };
}
const jsonByteLength = value => {
  const text = typeof value === 'string' ? value : JSON.stringify(value || {});
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(text).length;
  return unescape(encodeURIComponent(text)).length;
};
const formatBytes = bytes => {
  if (!Number.isFinite(bytes)) return '--';
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
};

const ROUTINE_PROMPT_STORAGE_KEY = 'patient-triage-routine-prompt-date';
const LUNCH_NUDGE_STORAGE_KEY = 'patient-triage-lunch-nudge-date';
const EXAM_CHECK_PROMPT_STORAGE_KEY = 'patient-triage-exam-check-prompt-date';
const THEMES = [{
  id: 'lavender',
  label: 'ラベンダー',
  swatch: '#A078F8',
  vars: {
    '--bg': '#EEE8FF',
    '--surface': '#FFFFFF',
    '--surface-2': '#F7F4FF',
    '--surface-3': '#EDE6FF',
    '--border': '#DDD6F5',
    '--border-2': '#C4B8EE',
    '--text': '#180F3E',
    '--text-2': '#4E4280',
    '--text-3': '#9B90BC',
    '--accent': '#6C3EF8',
    '--accent-h': '#5530D4',
    '--done': '#16A34A',
    '--stuck-fg': '#DC2626',
    '--shadow-xs': '0 1px 3px rgba(108,62,248,.10)',
    '--shadow-sm': '0 2px 10px rgba(108,62,248,.10), 0 1px 3px rgba(108,62,248,.06)',
    '--shadow': '0 4px 20px rgba(108,62,248,.14), 0 2px 6px rgba(108,62,248,.08)',
    '--shadow-lg': '0 8px 36px rgba(108,62,248,.20), 0 3px 10px rgba(108,62,248,.10)'
  },
  headerGrad: 'linear-gradient(135deg, #180F3E 0%, #3D2080 60%, #5E3AC4 100%)',
  dotColor: 'rgba(108,62,248,.07)'
}, {
  id: 'beige',
  label: 'ベージュ',
  swatch: '#C4A070',
  vars: {
    '--bg': '#F4EFE4',
    '--surface': '#FDFAF2',
    '--surface-2': '#F7F1E3',
    '--surface-3': '#EFE7D4',
    '--border': '#DDD3BC',
    '--border-2': '#CFC4AB',
    '--text': '#2A1D0E',
    '--text-2': '#6E5E48',
    '--text-3': '#9E8E78',
    '--accent': '#A0723A',
    '--accent-h': '#80522A',
    '--done': '#4E7A44',
    '--stuck-fg': '#8A4040',
    '--shadow-xs': '0 1px 3px rgba(42,29,14,.08)',
    '--shadow-sm': '0 2px 10px rgba(42,29,14,.08), 0 1px 3px rgba(42,29,14,.05)',
    '--shadow': '0 4px 20px rgba(42,29,14,.12), 0 2px 6px rgba(42,29,14,.07)',
    '--shadow-lg': '0 8px 36px rgba(42,29,14,.16), 0 3px 10px rgba(42,29,14,.09)'
  },
  headerGrad: 'linear-gradient(135deg, #2A1D0E 0%, #5A3A1A 60%, #8A6035 100%)',
  dotColor: 'rgba(42,29,14,.05)'
}, {
  id: 'mint',
  label: 'ミント',
  swatch: '#3DAA70',
  vars: {
    '--bg': '#EDFBF4',
    '--surface': '#FFFFFF',
    '--surface-2': '#F2FDF7',
    '--surface-3': '#DCF7E8',
    '--border': '#B8E8CC',
    '--border-2': '#90D4AE',
    '--text': '#0A2A18',
    '--text-2': '#2A6644',
    '--text-3': '#70A888',
    '--accent': '#1A9E5A',
    '--accent-h': '#14784A',
    '--done': '#16A34A',
    '--stuck-fg': '#DC2626',
    '--shadow-xs': '0 1px 3px rgba(26,158,90,.10)',
    '--shadow-sm': '0 2px 10px rgba(26,158,90,.10), 0 1px 3px rgba(26,158,90,.06)',
    '--shadow': '0 4px 20px rgba(26,158,90,.14), 0 2px 6px rgba(26,158,90,.08)',
    '--shadow-lg': '0 8px 36px rgba(26,158,90,.20), 0 3px 10px rgba(26,158,90,.10)'
  },
  headerGrad: 'linear-gradient(135deg, #0A2A18 0%, #1A5A34 60%, #2A8A52 100%)',
  dotColor: 'rgba(26,158,90,.07)'
}, {
  id: 'rose',
  label: 'ピンク',
  swatch: '#E060A0',
  vars: {
    '--bg': '#FDF0F6',
    '--surface': '#FFFFFF',
    '--surface-2': '#FDF5FA',
    '--surface-3': '#FAE0EE',
    '--border': '#F0C0DA',
    '--border-2': '#E0A0C4',
    '--text': '#280F1A',
    '--text-2': '#7A2A60',
    '--text-3': '#BC7AA0',
    '--accent': '#C82868',
    '--accent-h': '#A02050',
    '--done': '#16A34A',
    '--stuck-fg': '#DC2626',
    '--shadow-xs': '0 1px 3px rgba(200,40,104,.10)',
    '--shadow-sm': '0 2px 10px rgba(200,40,104,.10), 0 1px 3px rgba(200,40,104,.06)',
    '--shadow': '0 4px 20px rgba(200,40,104,.14), 0 2px 6px rgba(200,40,104,.08)',
    '--shadow-lg': '0 8px 36px rgba(200,40,104,.20), 0 3px 10px rgba(200,40,104,.10)'
  },
  headerGrad: 'linear-gradient(135deg, #280F1A 0%, #7A2050 60%, #C82868 100%)',
  dotColor: 'rgba(200,40,104,.07)'
}, {
  id: 'sky',
  label: 'スカイ',
  swatch: '#2080E0',
  vars: {
    '--bg': '#EEF6FF',
    '--surface': '#FFFFFF',
    '--surface-2': '#F4F9FF',
    '--surface-3': '#DDEEFF',
    '--border': '#C0D8F8',
    '--border-2': '#98C0F0',
    '--text': '#0C1E38',
    '--text-2': '#2A4E80',
    '--text-3': '#78A0C0',
    '--accent': '#1A6ED8',
    '--accent-h': '#1458B0',
    '--done': '#16A34A',
    '--stuck-fg': '#DC2626',
    '--shadow-xs': '0 1px 3px rgba(26,110,216,.10)',
    '--shadow-sm': '0 2px 10px rgba(26,110,216,.10), 0 1px 3px rgba(26,110,216,.06)',
    '--shadow': '0 4px 20px rgba(26,110,216,.14), 0 2px 6px rgba(26,110,216,.08)',
    '--shadow-lg': '0 8px 36px rgba(26,110,216,.20), 0 3px 10px rgba(26,110,216,.10)'
  },
  headerGrad: 'linear-gradient(135deg, #0C1E38 0%, #1A3A7A 60%, #1A6ED8 100%)',
  dotColor: 'rgba(26,110,216,.07)'
}];
const THEME_STORAGE_KEY = 'patient-triage-theme';
const RPG_MODE_STORAGE_KEY = 'patient-triage-rpg-mode';
const TIMED_ALERT_MODE_STORAGE_KEY = 'patient-triage-timed-alert-mode';
const HEADER_BACKDROP_STORAGE_KEY = 'patient-triage-header-backdrop';
const FOCUS_MODE_STORAGE_KEY = 'patient-triage-focus-mode';
const PATIENT_ENERGY_MODE_STORAGE_KEY = 'patient-triage-patient-energy-mode';
const SUB_PATIENTS_OPEN_STORAGE_KEY = 'patient-triage-sub-patients-open';
const SIGNAL_ROW_STORAGE_KEY = 'patient-triage-signal-row';
// 次の一手: 「あとで」で出にくくする時間と、同じ患者を続けて出しやすくする時間
const TASK_SNOOZE_MS = 60 * 60 * 1000;
const SAME_PATIENT_BOOST_MS = 30 * 60 * 1000;
const isTaskSnoozed = (task, nowMs = Date.now()) => !!task?.snoozedAt && nowMs - task.snoozedAt < TASK_SNOOZE_MS;
// 次の一手の「カルテを書く」: 患者ごとの仮タスク。patient.tasks には足さず、カルテチェック(chartedDate)で完了を記録する
const CHART_TASK_PREFIX = 'chart-note:';
const isChartTaskId = id => String(id || '').startsWith(CHART_TASK_PREFIX);
const SPOTLIGHT_MODE_STORAGE_KEY = 'patient-triage-spotlight-mode';
const HEADER_BACKDROP_MODES = ['auto', 'morning', 'day', 'evening', 'night'];
const HEADER_BACKDROP_LABELS = {
  auto: '\u81EA\u52D5',
  morning: '\u671D',
  day: '\u663C',
  evening: '\u5915',
  night: '\u591C'
};
function getHeaderBackdrop(mode, nowMs) {
  if (mode && mode !== 'auto') return HEADER_BACKDROP_MODES.includes(mode) ? mode : 'day';
  const hour = new Date(nowMs).getHours();
  if (hour >= 8 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'day';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}
function applyTheme(theme) {
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.body.style.backgroundImage = `radial-gradient(circle at 1px 1px, ${theme.dotColor} 1px, transparent 0)`;
  window.__headerGrad = theme.headerGrad;
}
const uid = () => Math.random().toString(36).slice(2, 10);
const moveArrayItem = (items, fromIndex, toIndex) => {
  if (!Array.isArray(items) || fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= items.length || toIndex >= items.length) return items;
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
};
const startPointerReorder = (event, {
  group,
  draggedId,
  onTargetChange,
  onDrop,
  onCancel
}) => {
  if (event.button !== undefined && event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  let targetId = draggedId;
  const updateTarget = pointerEvent => {
    if (pointerEvent.cancelable) pointerEvent.preventDefault();
    let target = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY);
    while (target && target.getAttribute?.('data-reorder-group') !== group) target = target.parentElement;
    const nextTargetId = target?.getAttribute('data-reorder-id');
    if (!nextTargetId || nextTargetId === targetId) return;
    targetId = nextTargetId;
    onTargetChange(targetId);
  };
  const cleanup = () => {
    window.removeEventListener('pointermove', updateTarget);
    window.removeEventListener('pointerup', finish);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('blur', cancel);
  };
  const finish = pointerEvent => {
    updateTarget(pointerEvent);
    cleanup();
    onDrop(targetId);
  };
  const cancel = () => {
    cleanup();
    onCancel();
  };
  onTargetChange(targetId);
  window.addEventListener('pointermove', updateTarget, { passive: false });
  window.addEventListener('pointerup', finish);
  window.addEventListener('pointercancel', cancel);
  window.addEventListener('blur', cancel);
};
const formatHHMM = ms => {
  if (!ms) return '';
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};
const WORKDAY_START_HOUR = 6;
const todayStr = () => {
  const d = new Date();
  if (d.getHours() < WORKDAY_START_HOUR) d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('sv-SE');
};
const addDaysStr = (dateStr, days) => {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('sv-SE');
};
const nextWorkdayStr = () => addDaysStr(todayStr(), 1);
// 日常の予定は暦日で繰り上げる（完了集計の朝6時区切りとは独立）。
const dailyScheduleDate = () => new Date().toLocaleDateString('sv-SE');
const DAILY_SCHEDULE_OPTIONS = [['0', '当日'], ['1', '前日'], ['3', '3日前'], ['7', '7日前'], ['manual', '手動のみ']];
const isDailyScheduledWaiting = (task, date = dailyScheduleDate()) => !!(task && task.dailyScheduled && task.status !== 'done' && (task.scheduleLeadDays === 'manual' || task.reservedDate && task.reservedDate > date));
const dailySchedulePatch = (title, date, lead) => {
  if (!String(title || '').trim() || !/^\d{4}-\d{2}-\d{2}$/.test(date) || addDaysStr(date, 0) !== date || !DAILY_SCHEDULE_OPTIONS.some(option => option[0] === lead)) return null;
  return { title: title.trim(), dueDate: date, dailyScheduled: true, scheduleLeadDays: lead, reservedDate: lead === 'manual' ? null : addDaysStr(date, -Number(lead)) };
};
const isFutureReserved = task => task?.dailyScheduled ? isDailyScheduledWaiting(task) : !!(task && task.reservedDate && task.reservedDate > todayStr());
const isActionableTask = task => task && task.status !== 'done' && task.status !== 'hold' && !isFutureReserved(task);
// 患者ごとの済みログ。完了タスクが一覧から消える経路(今日はおしまい・完了済み消去・前日分のログ送り)で必ず追記する。
// 「昨日やったのか、まだなのか」をカード上で確認できるようにするため。患者オブジェクト内のキーなので保存・復元の追記は不要。
const PATIENT_DONE_LOG_DAYS = 30;
const PATIENT_DONE_LOG_LIMIT = 120;
const prunePatientDoneLog = (log, base = Date.now()) => {
  const cutoff = base - PATIENT_DONE_LOG_DAYS * 86400000;
  return (Array.isArray(log) ? log : []).filter(item => item && item.title && (item.completedAt || 0) >= cutoff).slice(-PATIENT_DONE_LOG_LIMIT);
};
const archivePatientDoneTasks = (patient, predicate) => {
  const tasks = Array.isArray(patient?.tasks) ? patient.tasks : [];
  const archived = tasks.filter(task => task && predicate(task));
  if (!archived.length) return patient;
  const existing = Array.isArray(patient.doneLog) ? patient.doneLog : [];
  const seen = new Set(existing.map(item => `${item.id || ''}|${item.completedAt || 0}`));
  const fresh = archived.map(task => ({
    id: task.id,
    title: task.title,
    type: task.type,
    estimate: task.estimate,
    completedAt: task.completedAt || Date.now()
  })).filter(item => !seen.has(`${item.id || ''}|${item.completedAt || 0}`));
  return {
    ...patient,
    tasks: tasks.filter(task => !(task && predicate(task))),
    doneLog: prunePatientDoneLog([...existing, ...fresh].sort((a, b) => (a.completedAt || 0) - (b.completedAt || 0)))
  };
};
const withTaskStatusDefaults = updates => {
  if (!Object.prototype.hasOwnProperty.call(updates || {}, 'status')) return updates || {};
  if (updates.status === 'hold') {
    return {
      ...updates,
      holdUntilDate: updates.holdUntilDate || nextWorkdayStr(),
      holdCreatedWorkday: updates.holdCreatedWorkday || todayStr()
    };
  }
  return {
    ...updates,
    holdUntilDate: null,
    holdCreatedWorkday: null
  };
};
const currentWorkday = () => new Date(todayStr() + 'T00:00:00');
const workdayStrForTimestamp = timestamp => {
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return '';
  if (d.getHours() < WORKDAY_START_HOUR) d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('sv-SE');
};
const dateStrFromDate = date => date.toLocaleDateString('sv-SE');
const weekRangeForDate = dateStr => {
  const d = new Date(dateStr + 'T00:00:00');
  const offset = (d.getDay() + 6) % 7;
  const start = new Date(d);
  start.setDate(d.getDate() - offset);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: dateStrFromDate(start), end: dateStrFromDate(end) };
};
const currentWeekRange = () => weekRangeForDate(todayStr());
const pruneEndDayLogs = (logs, baseDate = todayStr()) => {
  const { start, end } = weekRangeForDate(baseDate);
  return (Array.isArray(logs) ? logs : []).filter(log => log && log.date >= start && log.date <= end).map(normalizeEndDayLog).sort((a, b) => a.date.localeCompare(b.date) || (a.mode || '').localeCompare(b.mode || '') || (a.endedAt || 0) - (b.endedAt || 0));
};
const endDayMode = mode => mode === 'daily' ? 'daily' : 'patient';
const endDayModeLabel = mode => endDayMode(mode) === 'daily' ? 'でいとり就寝' : 'ぺいとり業務終了';
const endDayActionLabel = mode => endDayMode(mode) === 'daily' ? '今日はおやすみ' : '今日はおしまい';
const weekdayLabel = dateStr => ['日', '月', '火', '水', '木', '金', '土'][new Date(dateStr + 'T00:00:00').getDay()] || '';
const examCycleLabel = weekdays => {
  const normalized = [...new Set(Array.isArray(weekdays) ? weekdays : [])].sort((a, b) => a - b);
  const preset = EXAM_CYCLE_PRESETS.find(item => item.weekdays.join(',') === normalized.join(','));
  return preset ? preset.label : normalized.map(day => EXAM_CYCLE_WEEKDAY_LABELS[day]).join('');
};
const nextExamCycleDate = (weekdays, baseDate = todayStr()) => {
  for (let offset = 0; offset <= 14; offset += 1) {
    const date = addDaysStr(baseDate, offset);
    if ((weekdays || []).includes(new Date(date + 'T00:00:00').getDay())) return date;
  }
  return '';
};
const ensureExamCycleTasks = (sourcePatients, baseDate = todayStr()) => {
  let added = 0;
  const patients = (sourcePatients || []).map(patient => {
    const cycles = Array.isArray(patient.examCycles) ? patient.examCycles : [];
    if (!cycles.length) return patient;
    let tasks = Array.isArray(patient.tasks) ? patient.tasks : [];
    let cyclesChanged = false;
    const nextCycles = cycles.map(cycle => {
      const generated = new Set(Array.isArray(cycle.generatedDates) ? cycle.generatedDates : []);
      let cycleChanged = false;
      for (let offset = 0; offset <= 7; offset += 1) {
        const date = addDaysStr(baseDate, offset);
        const day = new Date(date + 'T00:00:00').getDay();
        if (!(cycle.weekdays || []).includes(day)) continue;
        const exists = tasks.some(task => task.cycleId === cycle.id && (task.cycleDate || task.reservedDate || baseDate) === date);
        if (!exists && !generated.has(date)) {
          tasks = [...tasks, {
            id: uid(),
            title: `${cycle.examTitle || '検査'}チェック`,
            type: 'test',
            estimate: '5',
            scheduledTime: null,
            reservedDate: date === baseDate ? null : date,
            cycleId: cycle.id,
            cycleDate: date,
            status: 'todo',
            stuckReason: '',
            tinyStep: '',
            createdAt: Date.now()
          }];
          generated.add(date);
          added += 1;
          cycleChanged = true;
        }
      }
      if (!cycleChanged) return cycle;
      cyclesChanged = true;
      return {
        ...cycle,
        lastGeneratedDate: baseDate,
        generatedDates: [...generated].sort().slice(-14)
      };
    });
    return cyclesChanged ? { ...patient, tasks, examCycles: nextCycles } : patient;
  });
  return { patients, added };
};
const uniqueLogItems = (items, keyFor) => {
  const seen = new Set();
  return (Array.isArray(items) ? items : []).filter(item => {
    const key = keyFor(item || {});
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
const normalizeEndDayLog = log => {
  const mode = endDayMode(log?.mode);
  const normalized = {
    ...log,
    id: log?.id || `${log?.date || todayStr()}-${mode}`,
    mode,
    patientTasks: uniqueLogItems(log?.patientTasks, item => [item.patientName || '', item.title || '', item.completedAt || ''].join('|')),
    generalTasks: uniqueLogItems(log?.generalTasks, item => [item.mode || '', item.title || '', item.completedAt || ''].join('|')),
    events: uniqueLogItems(log?.events, item => [item.title || '', item.scheduledDate || '', item.scheduledTime || '', item.completedAt || ''].join('|'))
  };
  normalized.count = (normalized.patientTasks || []).length + (normalized.generalTasks || []).length + (normalized.events || []).length;
  normalized.endedAt = normalized.endedAt || normalized.createdAt || null;
  normalized.endedTime = normalized.endedTime || formatHHMM(normalized.endedAt) || '';
  return normalized;
};
const compactTaskForGas = task => {
  if (!task || typeof task !== 'object') return task;
  const next = { ...task };
  if (Array.isArray(next.stuckStepLog)) next.stuckStepLog = next.stuckStepLog.slice(-4);
  return next;
};
const compactPatientForGas = patient => patient && typeof patient === 'object' ? {
  ...patient,
  tasks: Array.isArray(patient.tasks) ? patient.tasks.map(compactTaskForGas) : []
} : patient;
const compactWorkItemForGas = item => item && typeof item === 'object' ? {
  ...item,
  steps: Array.isArray(item.steps) ? item.steps.map(step => ({ ...step })) : [],
  logs: Array.isArray(item.logs) ? item.logs.slice(-40) : []
} : item;
const compactPayloadForGas = payload => {
  const next = { ...(payload || {}) };
  next.patients = Array.isArray(next.patients) ? next.patients.map(compactPatientForGas) : [];
  next.dailyPatients = Array.isArray(next.dailyPatients) ? next.dailyPatients.map(compactPatientForGas) : [];
  next.generalTasks = Array.isArray(next.generalTasks) ? next.generalTasks.map(compactTaskForGas) : [];
  next.dailyGeneralTasks = Array.isArray(next.dailyGeneralTasks) ? next.dailyGeneralTasks.map(compactTaskForGas) : [];
  next.workItems = Array.isArray(next.workItems) ? next.workItems.map(compactWorkItemForGas) : [];
  next.endDayLogs = pruneEndDayLogs(next.endDayLogs || []);
  return next;
};
const formatEndDayLogs = (logs, baseDate = todayStr()) => {
  const weekly = pruneEndDayLogs(logs, baseDate).map(normalizeEndDayLog);
  const { start, end } = weekRangeForDate(baseDate);
  const lines = [`# おしまいログ ${start}(${weekdayLabel(start)}) - ${end}(${weekdayLabel(end)})`, ''];
  if (!weekly.length) {
    lines.push('今週のおしまいログはまだありません。');
    return lines.join('\n');
  }
  weekly.forEach(log => {
    lines.push(`## ${log.date}(${weekdayLabel(log.date)}) ${endDayModeLabel(log.mode)}`);
    lines.push(`${endDayActionLabel(log.mode)} ${log.endedTime || '--:--'} / 完了 ${log.count || 0}件`);
    (log.patientTasks || []).forEach(item => lines.push(`- 患者: ${item.patientName || ''} / ${item.title || ''}`));
    (log.generalTasks || []).forEach(item => lines.push(`- ${item.mode === 'daily' ? 'でいとり' : 'すきま'}: ${item.title || ''}`));
    (log.events || []).forEach(item => lines.push(`- 予定: ${item.title || ''}${item.scheduledTime ? ' ' + item.scheduledTime : ''}`));
    lines.push('');
  });
  return lines.join('\n').trimEnd();
};
// マイルストーンのセリフは dialogue.js で編集できます(ここは読み込みフォールバック付き)
const MILESTONE_LINES = Object.assign({
  5: '今日5件終了。いい流れです。',
  10: '今日10件終了。かなり片づいてきました。',
  15: '今日15件終了。ここまで積めたのは大きいです。',
  20: '今日20件終了。今日は相当動いています。',
  25: '今日25件終了。少し息を入れつつ、この調子です。',
  30: '今日30件終了。ここまで来たら十分すごいです。'
}, (typeof window !== 'undefined' && window.APP_DIALOGUE && window.APP_DIALOGUE.milestones) || {});
const milestoneForDone = count => count <= 30 ? (count % 5 === 0 ? count : null) : (count % 10 === 0 ? count : null);
const milestoneLineFor = count => {
  const line = MILESTONE_LINES[count];
  if (line) return line;
  const generic = (typeof window !== 'undefined' && window.APP_DIALOGUE && window.APP_DIALOGUE.milestones && window.APP_DIALOGUE.milestones.generic) || '今日{count}件終了。ここまで来ると立派な記録です。';
  return String(generic).replace(/\{count\}/g, String(count));
};
// 累計お祝い: 序盤は50/100/250/500、それ以降は500件ごとに無期限で発火
const LIFETIME_MILESTONES = [50, 100, 250, 500];
const lifetimeMilestoneFor = total => {
  if (total > 500) return total % 500 === 0 ? total : null;
  return LIFETIME_MILESTONES.includes(total) ? total : null;
};
const lifetimeLineFor = total => {
  const tpl = (typeof window !== 'undefined' && window.APP_DIALOGUE && window.APP_DIALOGUE.milestones && window.APP_DIALOGUE.milestones.lifetime) || '🎉 これで累計{total}件目の完了。積み重ねがちゃんと形になっています。';
  return String(tpl).replace(/\{total\}/g, String(total));
};
const PATIENT_ALERTS = [{ id: 'medHold', icon: '💊', label: '中断薬あり' }, { id: 'fasting', icon: '🍙', label: '欠食あり' }, { id: 'rehabMissing', icon: '🏃‍♀️', label: 'リハビリ未介入' }];
const DEFAULT_PATIENT_ALERTS = { medHold: true, fasting: true, rehabMissing: true };
const getPatientAlerts = patient => PATIENT_ALERTS.filter(alert => patient?.alerts?.[alert.id]);
const getPri = p => p?.priority || 'normal';
const priMeta = id => PRIORITIES.find(p => p.id === id) || PRIORITIES.find(p => p.id === 'normal') || PRIORITIES[1];
const getWard = p => WARDS.some(w => w.id === (p?.ward || '')) ? p?.ward || '' : '';
const wardLabel = id => (WARDS.find(w => w.id === (id || '')) || WARDS[0]).label;
const isRoundTarget = p => !!p && getPri(p) !== 'planned' && p.role !== 'sub';
const PATIENT_CHECK_MODES = {
  round: {
    icon: '🚶',
    label: '回診',
    dateField: 'roundedDate',
    atField: 'roundedAt',
    hint: '未回診の患者が上に並んでいます。回ったらカードの「🚶 回診」をタップ。翌朝6時に自動リセットされます',
    allDoneMsg: '全員回りました！お疲れさまです',
    completeToast: '🎉 回診コンプリート！全員回りました',
    stampHint: '回診したらタップ',
    stampDoneHint: '回診済み',
    resetLabel: '今日の回診チェックを全て外す',
    toggleOnTitle: '回診チェック表示中：未回診が上に並びます',
    toggleOffTitle: '回診チェック：回った患者に✓をつけて回り残しを見える化'
  },
  chart: {
    icon: '📝',
    label: 'カルテ',
    dateField: 'chartedDate',
    atField: 'chartedAt',
    hint: '未記載の患者が上に並んでいます。カルテを書いたらカードの「📝 カルテ」をタップ。翌朝6時に自動リセットされます',
    allDoneMsg: '全員分書けました！お疲れさまです',
    completeToast: '🎉 カルテコンプリート！全員分書けました',
    stampHint: 'カルテを書いたらタップ',
    stampDoneHint: 'カルテ記載済み',
    resetLabel: '今日のカルテチェックを全て外す',
    toggleOnTitle: 'カルテチェック表示中：未記載が上に並びます',
    toggleOffTitle: 'カルテチェック：書いた患者に✓をつけて書き残しを見える化'
  }
};
const isCheckedToday = (p, kind) => {
  const meta = PATIENT_CHECK_MODES[kind];
  return !!(p && meta) && p[meta.dateField] === todayStr();
};
function CheckPanel({
  mode,
  summary,
  total,
  done,
  onReset
}) {
  const meta = PATIENT_CHECK_MODES[mode] || PATIENT_CHECK_MODES.round;
  const allDone = total > 0 && done >= total;
  const pct = total ? Math.round(done / total * 100) : 0;
  return React.createElement("div", {
    className: "card",
    style: {
      padding: '12px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: allDone ? 'var(--done)' : 'var(--accent)'
    }
  }, `${meta.icon} ${meta.label}チェック`), React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      fontFamily: 'monospace',
      color: allDone ? 'var(--done)' : 'var(--text-2)'
    }
  }, done, " / ", total, allDone ? ' 🎉' : ''), React.createElement("button", {
    className: "btn-sm",
    onClick: onReset,
    style: {
      marginLeft: 'auto'
    },
    title: meta.resetLabel
  }, React.createElement(RotateCcw, {
    size: 11
  }), "リセット")), React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 99,
      background: 'var(--surface-3)',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      height: '100%',
      width: `${pct}%`,
      borderRadius: 99,
      background: allDone ? 'var(--done)' : 'var(--accent)',
      transition: 'width .25s ease'
    }
  })), summary.length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, summary.map(entry => {
    const wardDone = entry.done >= entry.total;
    return React.createElement("span", {
      key: entry.ward || 'none',
      className: "tag",
      style: {
        background: wardDone ? 'rgba(22,163,74,.12)' : 'var(--surface-2)',
        border: `1.5px solid ${wardDone ? 'rgba(22,163,74,.45)' : 'var(--border-2)'}`,
        color: wardDone ? '#15803D' : 'var(--text-2)',
        fontFamily: 'monospace'
      }
    }, wardDone ? '✓ ' : '', entry.ward ? wardLabel(entry.ward) : '病棟なし', ` ${entry.done}/${entry.total}`);
  })), allDone ? React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--done)'
    }
  }, meta.allDoneMsg) : React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, meta.hint));
}
const chartMinuteOptions = ['1', '2', '3', '4', '5', '10', '15'];
const estimateMinutes = task => Number.parseInt(task?.estimate, 10) || 0;
const isLunchWindow = now => now.getHours() === 12 || now.getHours() === 13;
const formatDuration = minutes => {
  if (minutes <= 0) return '0\u5206';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m}\u5206`;
  return m ? `${h}\u6642\u9593${m}\u5206` : `${h}\u6642\u9593`;
};
const formatClock = date => `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
const minutesUntilNextMidnight = date => {
  const midnight = new Date(date);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.ceil((midnight.getTime() - date.getTime()) / 60000));
};
const CELEBRATION_RAYS = [-165, -138, -112, -82, -52, -24, 18, 45, 74, 105, 134, 162].map((angle, i) => ({
  angle,
  color: ['#facc15', '#fb7185', '#38bdf8', '#a78bfa', '#34d399'][i % 5],
  delay: `${i * 0.025}s`,
  distance: `${128 + i % 4 * 18}px`
}));
const CELEBRATION_CONFETTI = Array.from({
  length: 34
}, (_, i) => {
  const angle = -170 + i * 10.2;
  const distance = 110 + i % 7 * 22;
  const rad = angle * Math.PI / 180;
  return {
    dx: `${Math.cos(rad) * distance}px`,
    dy: `${Math.sin(rad) * distance - 34 - i % 5 * 12}px`,
    spin: `${(i % 2 ? -1 : 1) * (180 + i * 23)}deg`,
    color: ['#facc15', '#fb7185', '#38bdf8', '#a78bfa', '#34d399', '#f97316'][i % 6],
    delay: `${0.06 + i % 9 * 0.035}s`,
    shape: i % 5 === 0 ? 'round' : i % 4 === 0 ? 'ribbon' : ''
  };
});
const STUCK_STEP_GOALS = [2, 3, 5, 8];
const stuckStepGoal = task => {
  const n = Number.parseInt(task?.stuckStepGoal, 10);
  return STUCK_STEP_GOALS.includes(n) ? n : 3;
};
const WORK_PRIORITIES = [{
  id: 'er',
  label: '緊急',
  color: '#EC4899',
  weight: 4
}, {
  id: 'high',
  label: '高',
  color: '#EF4444',
  weight: 3
}, {
  id: 'normal',
  label: '通常',
  color: '#6C3EF8',
  weight: 2
}, {
  id: 'low',
  label: '低',
  color: '#64748B',
  weight: 1
}];
const WORK_PRIORITY_ORDER = {
  er: 0,
  high: 1,
  normal: 2,
  low: 3
};
const workPriorityMeta = id => WORK_PRIORITIES.find(p => p.id === id) || WORK_PRIORITIES[2];
const normalizeWorkPriority = value => WORK_PRIORITIES.some(p => p.id === value) ? value : 'normal';
const normalizeWorkEstimate = value => ESTIMATES.some(e => e.id === String(value || '')) ? String(value) : '10';
const normalizeWorkStatus = value => ['active', 'waiting', 'resistant', 'done', 'abandoned'].includes(value) ? value : ['defeated', 'complete', 'completed'].includes(value) ? 'done' : value === 'stuck' ? 'resistant' : 'active';
const workStatusLabel = status => ({
  active: '進行中',
  waiting: '待ち',
  resistant: '抵抗あり',
  done: '完了',
  abandoned: '撤退'
})[status] || '進行中';
const normalizeWorkStepStatus = value => ['open', 'done', 'skipped'].includes(value) ? value : 'open';
const formatDateShort = dateStr => {
  if (!dateStr) return '期限なし';
  const [, m, d] = String(dateStr).split('-');
  return m && d ? `${Number(m)}/${Number(d)}` : dateStr;
};
const formatLogTime = ms => {
  const d = new Date(ms || Date.now());
  if (Number.isNaN(d.getTime())) return '';
  return `${d.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })} ${formatClock(d)}`;
};
// プロブレムの登録・解決日時。今年以外は年も出す。日時が無い古いデータは空文字。
const formatProblemDate = (ms, withTime = true) => {
  if (!ms) return '';
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear() !== new Date().getFullYear() ? `${d.getFullYear()}/` : '';
  return `${year}${d.getMonth() + 1}/${d.getDate()}${withTime ? ` ${formatClock(d)}` : ''}`;
};
// <input type="datetime-local"> との相互変換（端末の現地時刻）
const toDateTimeLocalValue = ms => {
  const d = new Date(ms || Date.now());
  if (Number.isNaN(d.getTime())) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const fromDateTimeLocalValue = value => {
  const ms = new Date(String(value || '')).getTime();
  return Number.isFinite(ms) ? ms : null;
};
const workLog = text => ({
  id: uid(),
  at: Date.now(),
  text
});
const normalizeWorkStep = (step = {}, parent = {}) => ({
  id: step.id || uid(),
  title: String(step.title || step.name || parent.nextAction || '次の一手').trim() || '次の一手',
  type: step.type || 'work',
  estimate: normalizeWorkEstimate(step.estimate),
  priority: normalizeWorkPriority(step.priority || parent.priority),
  deadline: step.deadline || step.dueDate || '',
  status: normalizeWorkStepStatus(step.status),
  blockType: ['waiting', 'resistant'].includes(step.blockType) ? step.blockType : '',
  blockNote: String(step.blockNote || '').trim(),
  memo: String(step.memo || step.note || '').trim(),
  blockedAt: Number(step.blockedAt) || null,
  phase: step.phase || step.category || '',
  parentId: step.parentId || step.parentStepId || null,
  isGroup: step.isGroup === true,
  createdAt: Number(step.createdAt) || Date.now(),
  completedAt: step.completedAt || null,
  skippedAt: Number(step.skippedAt) || null
});
const normalizeWorkItem = (item = {}) => {
  const now = Date.now();
  const priority = normalizeWorkPriority(item.priority);
  const title = String(item.title || item.name || '大きな仕事').trim() || '大きな仕事';
  const rawSteps = Array.isArray(item.steps) ? item.steps : Array.isArray(item.attacks) ? item.attacks : [];
  const nextAction = String(item.nextAction || rawSteps.find(s => s?.status !== 'done')?.title || '').trim();
  const steps = rawSteps.map(step => normalizeWorkStep(step, { priority, nextAction }));
  if (!steps.length && nextAction) {
    steps.push(normalizeWorkStep({
      title: nextAction,
      estimate: '10',
      priority
    }, { priority, nextAction }));
  }
  const logs = Array.isArray(item.logs) ? item.logs.map(log => ({
    id: log.id || uid(),
    at: Number(log.at) || now,
    text: String(log.text || '').trim()
  })).filter(log => log.text) : [];
  const status = normalizeWorkStatus(item.status);
  return {
    id: item.id || uid(),
    title,
    category: item.category || '',
    priority,
    status,
    startDate: item.startDate || '',
    deadline: item.deadline || '',
    outcome: item.outcome || item.victoryCondition || '',
    memo: String(item.memo || '').trim(),
    currentFocus: item.currentFocus || item.currentPhase || '',
    nextAction,
    steps,
    logs,
    createdAt: Number(item.createdAt) || now,
    updatedAt: Number(item.updatedAt) || now,
    lastWorkedAt: item.lastWorkedAt || item.lastAttackedAt || null
  };
};
const sortWorkItems = items => [...(Array.isArray(items) ? items : [])].sort((a, b) => {
  const pa = WORK_PRIORITY_ORDER[a.priority] ?? 2;
  const pb = WORK_PRIORITY_ORDER[b.priority] ?? 2;
  if (pa !== pb) return pa - pb;
  if (a.deadline && b.deadline && a.deadline !== b.deadline) return a.deadline.localeCompare(b.deadline);
  if (a.deadline && !b.deadline) return -1;
  if (!a.deadline && b.deadline) return 1;
  return (a.createdAt || 0) - (b.createdAt || 0);
});
const workStepChildren = (item, parentId) => (item.steps || []).filter(step => (step.parentId || null) === (parentId || null));
const workStepAncestorIds = (steps, stepId) => {
  const byId = new Map((steps || []).map(step => [step.id, step]));
  const ids = [];
  let current = byId.get(stepId);
  while (current?.parentId && byId.has(current.parentId)) {
    ids.push(current.parentId);
    current = byId.get(current.parentId);
  }
  return ids;
};
const workStepDescendantIds = (item, stepId) => {
  const ids = [];
  const walk = parentId => {
    workStepChildren(item, parentId).forEach(child => {
      ids.push(child.id);
      walk(child.id);
    });
  };
  walk(stepId);
  return ids;
};
const workLeafSteps = item => (item.steps || []).filter(step => !workStepChildren(item, step.id).length);
const workProgress = item => {
  const leafSteps = workLeafSteps(item);
  const total = leafSteps.length || 0;
  const done = leafSteps.filter(step => step.status === 'done').length;
  return {
    total,
    done,
    pct: total ? Math.round(done / total * 100) : 0
  };
};
const openWorkSteps = item => workLeafSteps(item).filter(step => step.status === 'open');
const nextWorkStep = item => {
  const open = openWorkSteps(item);
  if (!open.length) return null;
  if (item.nextAction) {
    const exact = open.find(step => step.title === item.nextAction);
    if (exact) return exact;
  }
  return open[0];
};
const extractWorkImportJSON = text => {
  const raw = String(text || '').trim();
  const match = raw.match(/BEGIN_BOSS_TRIAGE_JSON\s*([\s\S]*?)\s*END_BOSS_TRIAGE_JSON/);
  return match ? match[1].trim() : raw;
};
const parseWorkImport = text => {
  const parsed = JSON.parse(extractWorkImportJSON(text));
  if (parsed.schema !== 'BOSS_TRIAGE_IMPORT_V1' && parsed.schema !== 'WORK_TRIAGE_IMPORT_V1') {
    throw new Error('schema が BOSS_TRIAGE_IMPORT_V1 / WORK_TRIAGE_IMPORT_V1 ではありません');
  }
  if (!Array.isArray(parsed.bosses) && !Array.isArray(parsed.works)) {
    throw new Error('bosses または works が配列ではありません');
  }
  return (parsed.works || parsed.bosses).map(normalizeWorkItem);
};
const WORK_IMPORT_PROMPT = `あなたはタスク分解アシスタントです。最後に書く「仕事の内容」を、着手しやすい具体的な一手に分解してください。

出力は次の形式のJSONだけを、BEGIN_BOSS_TRIAGE_JSON と END_BOSS_TRIAGE_JSON で挟んで返してください。前後の説明文は不要です。

BEGIN_BOSS_TRIAGE_JSON
{
  "schema": "WORK_TRIAGE_IMPORT_V1",
  "works": [
    {
      "title": "仕事の名前",
      "priority": "urgent / high / normal / low のどれか",
      "deadline": "YYYY-MM-DD（不明なら空文字）",
      "outcome": "完了の定義（何ができたら終わりか）",
      "currentFocus": "いま進めている工程",
      "nextAction": "最初に着手する一手のタイトル（steps の先頭と同じ文言）",
      "steps": [
        { "title": "一手の内容", "estimate": "2 / 5 / 10 / 15 / 30 のどれか（分）", "priority": "normal", "phase": "工程名（任意）", "memo": "補足メモ（任意）" }
      ]
    }
  ]
}
END_BOSS_TRIAGE_JSON

ルール:
- 一手は「〜を3行書く」「〜に電話する」のような、すぐ動ける具体的な行動にする
- 最初の一手は特に小さくする（5〜10分で終わるもの）
- 工程が分かれる場合は phase で同じ工程名を付けてグループにする
- 補足がある一手だけ memo に短いメモを入れる。不要なら空文字か省略でよい
- 一手は多くても12個まで。細かすぎるより「次に何をするか迷わない」粒度を優先する

仕事の内容:
（ここに仕事の内容・背景・締切などを書いてください）`;
const stuckStepDone = task => Math.min(stuckStepGoal(task), Math.max(0, Number.parseInt(task?.stuckStepDone, 10) || 0));
function StuckProgress({
  task,
  compact = false
}) {
  const goal = stuckStepGoal(task);
  const done = stuckStepDone(task);
  const ready = done >= goal;
  const recent = Array.isArray(task?.stuckStepLog) ? task.stuckStepLog.slice(-3).reverse() : [];
  return React.createElement("div", null, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: compact ? 4 : 8
    }
  }, React.createElement("div", {
    style: {
      display: 'inline-flex',
      gap: compact ? 2 : 3,
      alignItems: 'center'
    },
    "aria-label": `詰まり進捗 ${done}/${goal}`
  }, Array.from({
    length: goal
  }, (_, i) => React.createElement("span", {
    key: i,
    style: {
      width: compact ? 10 : 13,
      height: compact ? 7 : 9,
      borderRadius: 2,
      background: i < done ? 'var(--stuck-fg)' : 'rgba(220,38,38,.16)',
      border: i < done ? '1px solid var(--stuck-fg)' : '1px solid rgba(220,38,38,.26)'
    }
  }))), React.createElement("span", {
    style: {
      fontSize: compact ? 10 : 11,
      fontWeight: 800,
      color: ready ? 'var(--done)' : 'var(--stuck-fg)',
      lineHeight: 1
    }
  }, done, "/", goal, ready ? ' 解除候補' : '')), recent.length > 0 && React.createElement("div", {
    style: {
      marginTop: compact ? 4 : 7,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      color: '#9A3412',
      fontSize: compact ? 10 : 11,
      opacity: .82
    }
  }, recent.map((log, i) => React.createElement("div", {
    key: `${log.at || ''}-${i}`,
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: compact ? 'nowrap' : 'normal'
    }
  }, "✓ ", log.text || '2分進めた'))));
}
const loadLocal = key => {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : null;
  } catch {
    return null;
  }
};
const saveLocal = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch {
    return false;
  }
};
const removeLocal = key => {
  try {
    localStorage.removeItem(key);
  } catch {}
};
const BACKUP_KEY_PREFIX = 'patient-triage-backup-';
const BACKUP_KEEP_DAYS = 3;
const listBackupKeys = () => {
  const keys = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(BACKUP_KEY_PREFIX)) keys.push(key);
    }
  } catch {}
  return keys.sort();
};
const pruneBackups = keep => {
  const keys = listBackupKeys();
  keys.slice(0, Math.max(0, keys.length - keep)).forEach(key => {
    try {
      localStorage.removeItem(key);
    } catch {}
  });
};
const backupMainStore = () => {
  try {
    const key = BACKUP_KEY_PREFIX + todayStr();
    if (localStorage.getItem(key)) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      localStorage.setItem(key, raw);
    } catch {
      pruneBackups(1);
      localStorage.setItem(key, raw);
    }
    pruneBackups(BACKUP_KEEP_DAYS);
  } catch {}
};
function BackupRestoreSection({
  onRestore
}) {
  const keys = listBackupKeys();
  return React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 700,
      color: 'var(--text-2)',
      marginBottom: 8,
      fontSize: 12
    }
  }, "自動バックアップ（直近", BACKUP_KEEP_DAYS, "日 / 1日1回）"), keys.length ? React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 7
    }
  }, keys.slice().reverse().map(key => React.createElement("button", {
    key: key,
    className: "btn-ghost",
    onClick: () => onRestore(key),
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, key.slice(BACKUP_KEY_PREFIX.length), " に戻す"))) : React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      margin: 0
    }
  }, "まだバックアップはありません（次の保存時に作成されます）。"));
}
// ── アプリ内ダイアログ(window.prompt / confirm / alert の置き換え) ──
// appConfirm({title, message, confirmText, cancelText, danger}) -> Promise<boolean>
// appForm({title, message, fields:[{key,label,type,defaultValue,placeholder}], ...}) -> Promise<object|null>
// appPrompt({title, label, defaultValue, type, ...}) -> Promise<string|null>
let appDialogShow = null;
const appDialogRequest = opts => new Promise(resolve => {
  if (typeof appDialogShow === 'function') {
    appDialogShow({
      ...opts,
      resolve
    });
    return;
  }
  // ホスト未マウント時のフォールバック(通常は通らない)
  if (opts.kind === 'form') {
    const out = {};
    for (const f of opts.fields || []) {
      const v = window.prompt(f.label || opts.title || '', f.defaultValue != null ? String(f.defaultValue) : '');
      if (v === null) {
        resolve(null);
        return;
      }
      out[f.key] = v;
    }
    resolve(out);
    return;
  }
  resolve(window.confirm([opts.title, opts.message].filter(Boolean).join('\n')));
});
const appConfirm = opts => appDialogRequest({
  kind: 'confirm',
  ...opts
});
const appForm = opts => appDialogRequest({
  kind: 'form',
  ...opts
});
const appPrompt = async ({
  title,
  message,
  label,
  defaultValue,
  type,
  placeholder,
  confirmText,
  cancelText
}) => {
  const res = await appForm({
    title,
    message,
    confirmText,
    cancelText,
    fields: [{
      key: 'value',
      label,
      defaultValue,
      type,
      placeholder
    }]
  });
  return res ? res.value : null;
};
const appAlert = opts => appConfirm({
  cancelText: null,
  ...opts
});
function AppDialogHost() {
  const {
    useState,
    useEffect,
    useRef
  } = React;
  const [req, setReq] = useState(null);
  const [values, setValues] = useState({});
  const focusRef = useRef(null);
  useEffect(() => {
    appDialogShow = r => {
      const vals = {};
      (r.fields || []).forEach(f => {
        vals[f.key] = f.defaultValue != null ? String(f.defaultValue) : '';
      });
      setValues(vals);
      setReq(r);
    };
    return () => {
      appDialogShow = null;
    };
  }, []);
  useEffect(() => {
    if (req && focusRef.current) {
      const coarsePointer = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (req.kind !== 'form' && coarsePointer) return;
      try {
        focusRef.current.focus({ preventScroll: true });
      } catch {
        focusRef.current.focus();
      }
    }
  }, [req]);
  if (!req) return null;
  const isForm = req.kind === 'form';
  const close = result => {
    setReq(null);
    req.resolve(result);
  };
  const cancel = () => close(isForm ? null : false);
  const submit = () => close(isForm ? {
    ...values
  } : true);
  const fields = isForm ? req.fields || [] : [];
  return React.createElement("div", {
    className: "dialog-bg",
    style: {
      zIndex: 9200
    },
    onClick: cancel
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    onKeyDown: e => {
      if (e.key === 'Escape') cancel();
    },
    style: {
      maxWidth: 420
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 17,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 8px'
    }
  }, req.title || '確認'), req.message && React.createElement("p", {
    style: {
      margin: '0 0 14px',
      color: 'var(--text-2)',
      fontSize: 13,
      lineHeight: 1.7,
      whiteSpace: 'pre-line'
    }
  }, req.message), fields.map((f, i) => React.createElement("label", {
    key: f.key,
    style: {
      display: 'block',
      marginBottom: 12
    }
  }, f.label && React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-2)',
      marginBottom: 5
    }
  }, f.label), f.type === 'textarea' ? React.createElement("textarea", {
    className: "inp",
    ref: i === 0 ? focusRef : null,
    value: values[f.key] || '',
    placeholder: f.placeholder || '',
    rows: 6,
    onChange: e => setValues(prev => ({
      ...prev,
      [f.key]: e.target.value
    })),
    style: {
      resize: 'vertical',
      fontFamily: 'monospace',
      fontSize: 12
    }
  }) : React.createElement("input", {
    className: "inp",
    ref: i === 0 ? focusRef : null,
    type: f.type === 'date' ? 'date' : f.type === 'number' ? 'number' : 'text',
    inputMode: f.type === 'number' ? 'numeric' : undefined,
    value: values[f.key] || '',
    placeholder: f.placeholder || '',
    onChange: e => setValues(prev => ({
      ...prev,
      [f.key]: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    }
  }))), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 16
    }
  }, req.cancelText !== null && React.createElement("button", {
    className: "btn-ghost",
    onClick: cancel,
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, req.cancelText || 'キャンセル'), React.createElement("button", {
    className: req.danger ? "btn-rose" : "btn-dark",
    ref: fields.length ? null : focusRef,
    onClick: submit,
    style: {
      fontSize: 13,
      padding: '8px 18px'
    }
  }, req.confirmText || 'OK'))));
}
// 旧バックアップとGASの通知設定を無効化するため、互換キーだけ残す。
const normalizeNtfySettings = () => ({
  enabled: false,
  weekdaysOnly: true,
  slots: []
});
const normalizeGasConfig = cfg => ({
  url: cfg?.url || '',
  secret: cfg?.secret || ''
});
const loadGasConfig = () => normalizeGasConfig(loadLocal(GAS_CONFIG_KEY));
const saveGasConfig = cfg => saveLocal(GAS_CONFIG_KEY, normalizeGasConfig(cfg));
// GAS同期の状態（端末ごと。同期データには含めない）
//   revision: この端末が最後に見たGASの版番号。ドライブ保存版のGASだけが返す
//   storage:  'drive' = ドライブ保存版GAS / 'legacy' = 旧GAS / null = 未確認
//   dirty:    GASへまだ送れていない変更がある
//   conflict: 別の端末の更新とぶつかり、どちらを残すか決めるまで自動同期を止めている
const GAS_SYNC_STATE_KEY = 'patient-triage-gas-sync-state';
const GAS_RETRY_DELAYS_MS = [10000, 30000, 120000, 300000, 600000];
const normalizeGasSyncState = value => {
  const s = value && typeof value === 'object' ? value : {};
  const c = s.conflict && typeof s.conflict === 'object' ? s.conflict : null;
  return {
    revision: Number.isFinite(s.revision) ? s.revision : null,
    storage: s.storage === 'drive' || s.storage === 'legacy' ? s.storage : null,
    dirty: s.dirty === true,
    dirtySince: Number(s.dirtySince) || 0,
    lastSyncedAt: Number(s.lastSyncedAt) || 0,
    conflict: c ? {
      revision: Number(c.revision) || 0,
      updatedAt: Number(c.updatedAt) || 0,
      updatedBy: String(c.updatedBy || ''),
      deviceId: String(c.deviceId || ''),
      firstContact: c.firstContact === true
    } : null,
    // GASが「最後に書き込んだ端末のID」を返すか。返さないGASは古く、自分の書き込みの見分けが弱い
    remoteDeviceId: s.remoteDeviceId === true ? true : s.remoteDeviceId === false ? false : null,
    // 応答を受け取る前に途切れた送信の記録。自分の書き込みを競合と取り違えないために使う
    pendingPush: s.pendingPush && typeof s.pendingPush === 'object' ? {
      baseRevision: Number.isFinite(s.pendingPush.baseRevision) ? s.pendingPush.baseRevision : null,
      sentAt: Number(s.pendingPush.sentAt) || 0
    } : null,
    deviceId: typeof s.deviceId === 'string' && s.deviceId ? s.deviceId : `d-${uid()}${uid()}`
  };
};
// GAS側の最新の書き込みが、応答を受け取り損ねたこの端末自身のものか。
// GASが端末IDを返せばそれで判定し、旧いGASでは「途切れた送信の直後の1版で、端末名も同じ」で判定する
const isOwnLostGasWrite = (sync, remote) => {
  if (!remote || typeof remote.revision !== 'number' || sync.revision == null || remote.revision <= sync.revision) return false;
  if (remote.deviceId) return remote.deviceId === sync.deviceId;
  const pending = sync.pendingPush;
  return !!pending && pending.baseRevision === sync.revision && remote.revision === sync.revision + 1 && remote.updatedBy === gasDeviceLabel() && (!remote.updatedAt || remote.updatedAt >= pending.sentAt - 60000);
};
// 送信の記録を付ける。応答を受け取れないまま同じ版から送り直すときは、最初に送った時刻を残す。
// 送り直すたびに時刻を今に書き換えると、GASに届いていた最初の書き込みが「送信より前のもの」に見えて、
// 自分の書き込みなのに競合と判定されてしまう（アプリを裏に回した直後の保存で起きやすい）
const nextGasPendingPush = (previous, baseRevision, nowMs) => ({
  baseRevision,
  sentAt: previous && previous.baseRevision === baseRevision && previous.sentAt ? Math.min(previous.sentAt, nowMs) : nowMs
});
const loadGasSyncState = () => normalizeGasSyncState(loadLocal(GAS_SYNC_STATE_KEY));
const gasDeviceLabel = () => {
  const ua = navigator.userAgent || '';
  if (window.Capacitor?.isNativePlatform?.()) return 'Androidアプリ';
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad/i.test(ua)) return 'iPhone';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  return 'ブラウザ';
};

function timeStatus(scheduledTime, nowMs) {
  if (!scheduledTime) return null;
  const [h, m] = scheduledTime.split(':').map(Number);
  if (isNaN(h) || isNaN(m)) return null;
  const sched = new Date(nowMs);
  sched.setHours(h, m, 0, 0);
  const d = (sched - nowMs) / 60000;
  if (d < -5) return 'past';
  if (d < 5) return 'now';
  if (d <= 30) return 'soon';
  if (d < 120) return 'upcoming';
  return 'future';
}
function dateTimeStatus(scheduledDate, scheduledTime, nowMs) {
  if (!scheduledTime) return null;
  const [h, m] = scheduledTime.split(':').map(Number);
  if (isNaN(h) || isNaN(m)) return null;
  const base = scheduledDate || todayStr();
  const sched = new Date(`${base}T00:00:00`);
  if (Number.isNaN(sched.getTime())) return timeStatus(scheduledTime, nowMs);
  sched.setHours(h, m, 0, 0);
  const d = (sched - nowMs) / 60000;
  if (d < -5) return 'past';
  if (d < 5) return 'now';
  if (d <= 30) return 'soon';
  if (d < 120) return 'upcoming';
  return 'future';
}
function dateLabel(dateStr) {
  if (!dateStr) return '';
  const today = todayStr();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = dateStrFromDate(tomorrow);
  if (dateStr === today) return '今日';
  if (dateStr === tomorrowStr) return '明日';
  const [, month, day] = dateStr.split('-');
  return month && day ? `${Number(month)}/${Number(day)}` : dateStr;
}
async function gasFetch(cfg, payload, extra = {}, options = {}) {
  const body = JSON.stringify({
    secret: cfg.secret,
    data: payload,
    ...extra
  });
  // ドライブ保存版GASでは応答の確認が必須。確認なしの送り直しは、競合で断られても成功に見えてしまうため使わない
  const allowBlind = options.allowBlind !== false;
  // text/plainのPOSTはシンプルリクエストなのでGASのCORS応答を読める。
  // 応答を確認して、URL間違い・シークレット不一致を「保存成功」と誤表示しないようにする。
  try {
    const res = await fetch(cfg.url, {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'text/plain'
      }
    });
    if (!res.ok) return {
      ok: false,
      error: `HTTP ${res.status}`
    };
    const text = await res.text();
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {}
    // ドライブ保存版のGASは版番号(revision)を返す。旧GASは { ok } だけ
    if (data && data.conflict === true) return {
      ok: false,
      conflict: true,
      revision: Number(data.revision) || 0,
      updatedAt: Number(data.updatedAt) || 0,
      updatedBy: String(data.updatedBy || ''),
      deviceId: String(data.deviceId || ''),
      error: String(data.error || '別の端末で先に更新されています')
    };
    if (data && data.ok === false) return {
      ok: false,
      error: String(data.error || '保存エラー')
    };
    return {
      ok: true,
      revision: typeof data?.revision === 'number' ? data.revision : null,
      storage: data?.storage === 'drive' ? 'drive' : 'legacy',
      updatedAt: Number(data?.updatedAt) || 0,
      updatedBy: String(data?.updatedBy || '')
    };
  } catch (error) {
    if (!allowBlind) throw error;
    // CORSで応答を読めない環境では、従来どおり送信だけ行う(確認不可)
    await fetch(cfg.url, {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'text/plain'
      },
      mode: 'no-cors'
    });
    return {
      ok: true,
      unverified: true
    };
  }
}
function gasJsonp(cfg, params = {}) {
  return new Promise((resolve, reject) => {
    const cbName = 'gasJsonpCb_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const script = document.createElement('script');
    const cleanup = () => {
      try {
        document.head.removeChild(script);
      } catch {}
      delete window[cbName];
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error('タイムアウト(30秒)'));
    }, 30000);
    window[cbName] = data => {
      clearTimeout(timer);
      cleanup();
      resolve(data);
    };
    script.onerror = () => {
      clearTimeout(timer);
      cleanup();
      reject(new Error('スクリプト読み込み失敗'));
    };
    const q = new URLSearchParams({
      secret: cfg.secret || '',
      callback: cbName,
      ...params
    });
    script.src = `${cfg.url}${String(cfg.url || '').includes('?') ? '&' : '?'}${q.toString()}`;
    document.head.appendChild(script);
  });
}
function gasGet(cfg) {
  return gasJsonp(cfg);
}
// 版番号だけを軽く確認する。旧GASは action を無視して全データを返すので、revision が無ければ旧GASとみなす
function gasMeta(cfg) {
  return gasJsonp(cfg, {
    action: 'meta'
  });
}
// GAS同期の競合。別の端末の更新とこの端末の未送信の変更がぶつかったとき、どちらを残すか選ぶ
function GasConflictDialog({
  conflict,
  busy,
  onUseRemote,
  onUseLocal,
  onLater
}) {
  const who = conflict.updatedBy || '別の端末';
  const when = conflict.updatedAt ? formatLogTime(conflict.updatedAt) : '';
  const lead = conflict.firstContact ? `GASの保存先がGoogleドライブ版になりました。この端末で初めて接続するので、GASにある内容（${who}${when ? `・${when}` : ''}）とこの端末の内容のどちらを使うか選んでください。` : `別の端末（${who}${when ? `・${when}` : ''}）でGASの内容が更新されています。この端末にも、まだGASへ送っていない変更があります。どちらを残すか選んでください。`;
  const option = (label, note, onClick, primary) => React.createElement("div", {
    style: {
      display: 'grid',
      gap: 4
    }
  }, React.createElement("button", {
    type: "button",
    className: primary ? 'btn-dark' : 'btn-ghost',
    onClick,
    disabled: busy,
    style: {
      width: '100%',
      justifyContent: 'center',
      fontSize: 13,
      padding: '9px 14px',
      opacity: busy ? .5 : 1
    }
  }, label), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      lineHeight: 1.45
    }
  }, note));
  return ReactDOM.createPortal(React.createElement("div", {
    className: "dialog-bg",
    onClick: onLater
  }, React.createElement("div", {
    className: "dialog",
    role: "alertdialog",
    "aria-modal": "true",
    "aria-labelledby": "gas-conflict-title",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 460,
      display: 'grid',
      gap: 12
    }
  }, React.createElement("h3", {
    id: "gas-conflict-title",
    style: {
      margin: 0
    }
  }, "⚠ 同期の確認"), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13,
      lineHeight: 1.6,
      overflowWrap: 'anywhere'
    }
  }, lead), option('GASの内容を読み込む', 'この端末の今の内容は、データ > バックアップに「競合前」として残します。', onUseRemote, true), option('この端末の内容でGASを上書き', 'GASにあった内容は、Googleドライブの「ぺいとり同期/控え」に残ります。', onUseLocal, false), option('あとで決める', '決めるまで自動同期は止まります。画面上部の「GAS ⚠競合」から再び開けます。', onLater, false))), document.body);
}
function TimeBadge({
  scheduledTime,
  now,
  onClear,
  editable
}) {
  if (!scheduledTime) return null;
  const ts = timeStatus(scheduledTime, now);
  const s = TIME_STATES[ts] || TIME_STATES.future;
  return React.createElement("span", {
    className: `time-tag${ts === 'past' ? ' past' : ''}`,
    style: {
      background: s.bg,
      color: s.fg
    }
  }, React.createElement(Clock, {
    size: 10,
    color: s.fg
  }), scheduledTime, editable && onClear && React.createElement("button", {
    onClick: onClear,
    style: {
      background: 'none',
      border: 'none',
      padding: '0 0 0 2px',
      cursor: 'pointer',
      lineHeight: 1,
      opacity: .7
    }
  }, React.createElement(X, {
    size: 10,
    color: s.fg
  })));
}
function SuggestionCard({
  suggestion,
  typeMeta,
  estMeta,
  now,
  onDone,
  onDoing,
  onHold,
  onStuck,
  onCompleteTask,
  onReroll,
  onDismiss,
  onStartTimer,
  onStartTally,
  running
}) {
  if (suggestion.empty) return React.createElement("div", {
    className: "suggestion-card",
    style: {
      background: 'var(--surface-2)',
      border: '1.5px solid var(--border)',
      padding: '24px',
      textAlign: 'center',
      marginBottom: 16
    }
  }, React.createElement(Sparkles, {
    size: 24,
    color: "var(--text-3)",
    extra: {
      marginBottom: 8,
      display: 'block',
      margin: '0 auto 8px'
    }
  }), React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--text-2)',
      margin: '0 0 12px',
      lineHeight: 1.7
    }
  }, "\u8A72\u5F53\u3059\u308B\u30BF\u30B9\u30AF\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u5C11\u3057\u4F11\u61A9\u3057\u307E\u3059\u304B?"), React.createElement("button", {
    className: "btn-sm",
    onClick: onDismiss,
    style: {
      fontSize: 12
    }
  }, "\u9589\u3058\u308B"));
  const t = suggestion.task;
  const type = suggestion.fromGeneral ? GENERAL_TASK_TYPES.find(gt => gt.id === t.type) || GENERAL_TASK_TYPES[2] : typeMeta(t.type);
  const est = estMeta(t.estimate);
  const pri = priMeta(t.patientPriority);
  const accentColor = suggestion.fromStuck ? '#EF4444' : suggestion.fromGeneral ? '#64748B' : 'var(--accent)';
  return React.createElement("div", {
    className: "suggestion-card",
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderTop: `4px solid ${accentColor}`,
      padding: '20px 22px',
      marginBottom: 16,
      borderRadius: 'var(--r)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      fontSize: 12,
      color: accentColor,
      fontWeight: 700,
      letterSpacing: '.04em'
    }
  }, React.createElement(Target, {
    size: 14,
    color: accentColor
  }), suggestion.fromStuck ? '詰まってたやつ — 小さな一歩だけ' : suggestion.fromGeneral ? 'すきまタスク' : '次にやること'), React.createElement("button", {
    onClick: onDismiss,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 4,
      opacity: .4,
      lineHeight: 1
    }
  }, React.createElement(X, {
    size: 14,
    color: "var(--text-2)"
  }))), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'monospace',
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text)',
      letterSpacing: '.02em'
    }
  }, t.patientName), !suggestion.fromGeneral && t.patientSub && React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(100,116,139,.12)',
      color: '#64748B',
      border: '1px solid rgba(100,116,139,.28)',
      fontSize: 9
    }
  }, "サブ"), React.createElement("span", {
    className: "tag",
    style: {
      background: pri.color + '22',
      color: pri.color
    }
  }, "\u512A", pri.label), React.createElement("span", {
    className: "tag",
    style: {
      background: type.dot + '18',
      color: type.dot
    }
  }, type.label), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, est.label), React.createElement(TimeBadge, {
    scheduledTime: t.scheduledTime,
    now: now
  })), React.createElement("p", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text)',
      fontFamily: 'var(--font-serif)',
      margin: '0 0 16px',
      lineHeight: 1.55
    }
  }, t.title), !suggestion.fromGeneral && Array.isArray(t.patientAlerts) && t.patientAlerts.length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      margin: '-7px 0 14px'
    }
  }, t.patientAlerts.map(alert => React.createElement("span", {
    key: alert.id,
    className: "tag",
    title: alert.label,
    style: {
      background: '#FEF2F2',
      color: '#B91C1C',
      border: '1px solid #FECACA',
      fontSize: 12
    }
  }, alert.icon, " ", alert.label))), suggestion.fromStuck && t.tinyStep && React.createElement("div", {
    style: {
      background: '#FFF7ED',
      borderRadius: 10,
      padding: '10px 14px',
      marginBottom: 16,
      fontSize: 13,
      color: '#9A3412',
      border: '1px solid #FED7AA'
    }
  }, React.createElement("span", {
    style: {
      fontSize: 11,
      opacity: .7,
      fontWeight: 700
    }
  }, "\u6B21\u306E\u4E00\u6B69: "), t.tinyStep), suggestion.fromStuck && React.createElement(StuckProgress, {
    task: t
  }), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-green",
    onClick: onDone
  }, React.createElement(Check, {
    size: 14
  }), suggestion.fromStuck ? "\u4E00\u6B69\u5B8C\u4E86" : "\u5B8C\u4E86"), suggestion.fromStuck && React.createElement("button", {
    className: "btn-green",
    onClick: onCompleteTask
  }, React.createElement(Check, {
    size: 14
  }), "\u5B8C\u4E86"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onDoing
  }, React.createElement(Play, {
    size: 13
  }), "\u3084\u3063\u3066\u308B"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onHold,
    title: "患者さんがまだ来ていない、リハビリ中など今は進められない時に候補から外す"
  }, "今は無理"), React.createElement("button", {
    className: "btn-rose",
    onClick: onStuck
  }, React.createElement(AlertCircle, {
    size: 13
  }), suggestion.fromStuck ? '一歩編集' : suggestion.fromGeneral ? '保留' : '詰まった'), React.createElement("button", {
    className: "btn-sm",
    onClick: onReroll,
    title: "\u4ECA\u65E5\u4E2D\u306B\u3084\u308B\u304C\u4ECA\u306F\u9032\u3081\u3089\u308C\u306A\u3044\u6642\u306B\u30021\u6642\u9593\u307B\u3069\u51FA\u306B\u304F\u304F\u3057\u3066\u5225\u306E\u30BF\u30B9\u30AF\u3078",
    style: {
      marginLeft: 'auto',
      opacity: .65,
      fontSize: 12
    }
  }, "\u23ED \u3042\u3068\u3067")), (onStartTimer || onStartTally) && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 10,
      paddingTop: 10,
      borderTop: '1px dashed var(--border)'
    }
  }, onStartTimer && estimateMinutes(t) > 0 && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTimer({ ...t, general: suggestion.fromGeneral }),
    style: {
      fontSize: 12,
      padding: '6px 12px'
    },
    title: "\u898B\u7A4D\u3082\u308A\u6642\u9593\u3067\u30AB\u30A6\u30F3\u30C8\u30C0\u30A6\u30F3\u958B\u59CB"
  }, "\u23F1 " + estimateMinutes(t) + "\u5206\u3067\u958B\u59CB"), onStartTally && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTally({ ...t, general: suggestion.fromGeneral }),
    style: {
      fontSize: 12,
      padding: '6px 12px'
    },
    title: "\u4EF6\u6570\u3067\u30AB\u30A6\u30F3\u30C8\u958B\u59CB"
  }, "\uD83D\uDD22 \u4EF6\u6570\u3067\u8A08\u6E2C" + (t.targetCount ? ` (\u524D\u56DE ${t.targetCount}\u4EF6)` : '')), running && running.taskId === t.id && React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--accent)',
      fontWeight: 700,
      alignSelf: 'center'
    }
  }, running.mode === 'tally' ? `\u8A08\u6E2C\u4E2D: ${running.currentCount || 0}/${running.targetCount}\u4EF6` : '\u8A08\u6E2C\u4E2D')));
}
function TaskRow({
  task,
  typeMeta,
  estMeta,
  now,
  onDone,
  onStuck,
  onDoing,
  onTodo,
  onUnstick,
  onRemove,
  onClearTime,
  onSetTime,
  onUpdate,
  onAdvanceStuckStep,
  muted,
  highlighted = false
}) {
  const {
    useState
  } = React;
  const type = typeMeta(task.type);
  const est = estMeta(task.estimate);
  const isStuck = task.status === 'stuck';
  const isHold = task.status === 'hold';
  const isDoing = task.status === 'doing';
  const isDone = task.status === 'done';
  const holdUntilDate = task.holdUntilDate || nextWorkdayStr();
  const [editingTime, setEditingTime] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [hovered, setHovered] = useState(false);
  React.useEffect(() => {
    setDraftTitle(task.title);
  }, [task.title]);
  const commitTitle = () => {
    const title = draftTitle.trim();
    if (title && title !== task.title && onUpdate) onUpdate({
      title
    });else setDraftTitle(task.title);
    setEditingTitle(false);
  };
  return React.createElement("li", {
    style: {
      padding: '10px 6px',
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      background: highlighted ? 'rgba(108,62,248,.10)' : hovered && !isDone ? 'rgba(108,62,248,.03)' : 'transparent',
      boxShadow: highlighted ? 'inset 4px 0 0 var(--accent)' : 'none',
      transition: 'background .12s',
      borderRadius: 8,
      margin: '0 -6px'
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  }, React.createElement("button", {
    onClick: isDone ? onTodo : onDone,
    className: `check-circle${isDone ? ' done' : isStuck || isHold ? ' stuck' : ''}`,
    style: {
      marginTop: 1
    },
    title: isDone ? 'クリックで未完に戻す' : '完了にする'
  }, isDone && React.createElement(Check, {
    size: 11,
    color: "#fff"
  }), isDoing && !isDone && React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--accent)',
      display: 'block'
    }
  })), React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, highlighted && React.createElement("span", {
    className: "tag",
    style: {
      background: 'var(--accent)',
      color: '#fff',
      fontSize: 10,
      fontWeight: 900
    }
  }, "▶ いまここ"), !isDone && isTaskSnoozed(task, now) && React.createElement("button", {
    type: "button",
    className: "tag",
    onClick: () => onUpdate && onUpdate({
      snoozedAt: null
    }),
    title: "次の一手に出にくくしています（タップで解除）",
    style: {
      background: 'var(--surface-3)',
      color: 'var(--text-2)',
      border: '1px dashed var(--border-2)',
      cursor: 'pointer',
      fontSize: 10,
      fontWeight: 800
    }
  }, `💤 ${formatHHMM(task.snoozedAt + TASK_SNOOZE_MS)}まであとで`), React.createElement("span", {
    className: "tag",
    style: {
      background: type.dot + '18',
      color: type.dot,
      fontSize: 10
    }
  }, type.label), task.reservedDate && task.reservedDate <= todayStr() && React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(108,62,248,.08)',
      color: 'var(--accent)',
      fontSize: 10
    }
  }, "\uD83D\uDCC5\u4E88\u7D04\u5206"), editingTitle ? React.createElement("input", {
    autoFocus: true,
    value: draftTitle,
    onChange: e => setDraftTitle(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') commitTitle();
      if (e.key === 'Escape') {
        setDraftTitle(task.title);
        setEditingTitle(false);
      }
    },
    onBlur: commitTitle,
    className: "inp",
    style: {
      flex: '1 1 12rem',
      minWidth: '9rem',
      padding: '4px 8px',
      fontSize: 13,
      fontWeight: 600
    }
  }) : React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: isDone ? 400 : 600,
      textDecoration: isDone ? 'line-through' : 'none',
      color: muted || isHold ? 'var(--text-3)' : isStuck ? 'var(--stuck-fg)' : 'var(--text)',
      textDecorationColor: 'var(--text-3)',
      lineHeight: 1.4
    },
    onDoubleClick: () => setEditingTitle(true),
    title: '\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u30BF\u30B9\u30AF\u540D\u7DE8\u96C6'
  }, task.title), onUpdate && !editingTitle && React.createElement("button", {
    className: "btn-sm",
    onClick: () => setEditingTitle(true),
    style: {
      padding: '2px 6px',
      opacity: .58,
      fontSize: 10
    }
  }, "\u7DE8\u96C6"), task.scheduledTime && !editingTime && React.createElement(TimeBadge, {
    scheduledTime: task.scheduledTime,
    now: now,
    editable: !isDone && !!onClearTime,
    onClear: onClearTime
  }), isDone && task.completedAt && React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--done)',
      fontWeight: 700,
      background: 'rgba(22,163,74,.10)',
      borderRadius: 6,
      padding: '1px 6px',
      marginLeft: 'auto'
    },
    title: '\u5B8C\u4E86\u6642\u523B'
  }, "\u2713 ", formatHHMM(task.completedAt)), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      marginLeft: isDone && task.completedAt ? 0 : 'auto',
      flexShrink: 0,
      fontWeight: 600
    }
  }, est.label), isHold && React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(148,163,184,.14)',
      color: 'var(--text-3)',
      border: '1px solid var(--border)',
      fontSize: 10
    }
  }, "今はできない"), isHold && React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(108,62,248,.08)',
      color: 'var(--accent)',
      border: '1px solid var(--border)',
      fontSize: 10
    }
  }, holdUntilDate, "再開")), editingTime && onSetTime && React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, React.createElement("input", {
    type: "time",
    defaultValue: task.scheduledTime || '',
    autoFocus: true,
    onChange: e => {
      onSetTime(e.target.value);
      setEditingTime(false);
    },
    onBlur: () => setEditingTime(false),
    className: "inp",
    style: {
      width: 'auto',
      fontSize: 12,
      padding: '4px 8px'
    }
  })), isStuck && React.createElement("div", {
    style: {
      marginTop: 6,
      fontSize: 11,
      color: '#9A3412',
      background: '#FFF7ED',
      borderRadius: 8,
      padding: '5px 10px',
      border: '1px solid #FED7AA'
    }
  }, task.stuckReason && React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, "\u8A70\u307E\u308A: ", task.stuckReason), task.tinyStep && React.createElement("div", {
    style: {
      marginTop: 2,
      opacity: .85
    }
  }, "\u2192 \u4E00\u6B69: ", task.tinyStep), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
      flexWrap: 'wrap'
    }
  }, React.createElement(StuckProgress, {
    task: task,
    compact: true
  }), onAdvanceStuckStep && React.createElement("button", {
    className: "btn-sm",
    onClick: e => {
      e.stopPropagation();
      onAdvanceStuckStep();
    },
    title: "この一歩を進める",
    style: {
      padding: '2px 7px',
      minHeight: 0,
      lineHeight: 1.2,
      fontSize: 10,
      borderRadius: 999,
      color: '#9A3412',
      borderColor: '#FED7AA',
      background: 'rgba(255,255,255,.72)'
    }
  }, "+1"))), !isDone && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 5,
      flexWrap: 'wrap'
    }
  }, !isStuck && !isHold && !isDoing && React.createElement("button", {
    className: "btn-sm",
    onClick: onDoing
  }, "\u7740\u624B"), isDoing && React.createElement("button", {
    className: "btn-sm",
    onClick: onTodo
  }, "\u4E2D\u65AD"), isHold ? React.createElement(React.Fragment, null, React.createElement("input", {
    type: "date",
    value: holdUntilDate,
    onChange: e => onUpdate && onUpdate({
      holdUntilDate: e.target.value || nextWorkdayStr()
    }),
    className: "inp",
    title: "この日になったら自動で再開",
    style: {
      width: 'auto',
      padding: '3px 8px',
      fontSize: 11
    }
  }), React.createElement("button", {
    className: "btn-sm",
    onClick: () => onUpdate && onUpdate({
      status: 'todo',
      holdUntilDate: null,
      holdCreatedWorkday: null
    })
  }, "再開")) : React.createElement("button", {
    className: "btn-sm",
    onClick: () => onUpdate && onUpdate({
      status: 'hold',
      holdUntilDate: nextWorkdayStr(),
      holdCreatedWorkday: todayStr()
    })
  }, "今は無理"), !isStuck ? React.createElement("button", {
    className: "btn-sm",
    onClick: onStuck
  }, "\u8A70\u307E\u3063\u305F") : React.createElement(React.Fragment, null, React.createElement("button", {
    className: "btn-sm",
    onClick: onStuck,
    style: {
      color: 'var(--stuck-fg)'
    }
  }, "\u4E00\u6B69\u7DE8\u96C6"), React.createElement("button", {
    className: "btn-sm",
    onClick: onUnstick,
    style: {
      color: 'var(--stuck-fg)'
    }
  }, "\u8A70\u307E\u308A\u89E3\u9664")), !task.scheduledTime && onSetTime && React.createElement("button", {
    className: "btn-sm",
    onClick: () => setEditingTime(true)
  }, "\u6642\u523B\u8A2D\u5B9A"), React.createElement("button", {
    className: "btn-sm",
    onClick: onRemove,
    style: {
      marginLeft: 'auto',
      opacity: .5
    }
  }, "\u524A\u9664"))));
}
// 信号列の色: 同じ状態はアプリ全体で同じ色。空きのスロットも薄い灰色の枠だけ残して位置を固定する
const SIGNAL_TONES = {
  off: {
    color: 'var(--text-3)',
    background: 'transparent',
    border: '1px dashed var(--border)',
    opacity: .45,
    filter: 'grayscale(1)'
  },
  todo: {
    color: 'var(--text-2)',
    background: 'var(--surface)',
    border: '1px solid var(--border-2)'
  },
  done: {
    color: '#15803D',
    background: 'rgba(22,163,74,.14)',
    border: '1px solid rgba(22,163,74,.5)'
  },
  warn: {
    color: '#92400E',
    background: 'rgba(245,158,11,.16)',
    border: '1px solid rgba(245,158,11,.5)'
  },
  danger: {
    color: '#B91C1C',
    background: 'rgba(220,38,38,.12)',
    border: '1px solid rgba(220,38,38,.45)'
  },
  time: {
    color: '#1D4ED8',
    background: 'rgba(37,99,235,.10)',
    border: '1px solid rgba(37,99,235,.35)'
  },
  timeHot: {
    color: '#fff',
    background: '#2563EB',
    border: '1px solid #2563EB'
  }
};
// いまここバー: 一覧は残したまま、今やる1件だけを画面上部に固定表示する
function SpotlightBar({
  suggestion,
  now,
  onDone,
  onNext,
  onSkip,
  onJump,
  onExit,
  undoLabel,
  onUndo,
  onStartTimer,
  onStartTally,
  running,
  onStepDone,
  stepText = ''
}) {
  const task = suggestion?.task;
  const measuring = !!running;
  const ts = task?.scheduledTime ? timeStatus(task.scheduledTime, now) : null;
  const smallBtn = {
    padding: '6px 10px',
    fontSize: 12,
    fontWeight: 800,
    whiteSpace: 'nowrap'
  };
  return React.createElement("div", {
    role: "region",
    "aria-label": "いまここ",
    style: {
      position: 'sticky',
      top: 8,
      zIndex: 30,
      marginBottom: 12,
      padding: '8px 10px',
      display: 'grid',
      gap: 6,
      borderRadius: 14,
      border: '2px solid var(--accent)',
      background: 'var(--surface)',
      boxShadow: '0 8px 24px rgba(76,54,139,.18)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      minWidth: 0
    }
  }, React.createElement("span", {
    className: "tag",
    style: {
      flexShrink: 0,
      background: 'var(--accent)',
      color: '#fff',
      fontSize: 10,
      fontWeight: 900,
      padding: '1px 7px'
    }
  }, "🔦 いまここ"), task && React.createElement("button", {
    type: "button",
    onClick: onJump,
    title: "この患者のタイルへ移動",
    style: {
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--text)',
      fontFamily: 'monospace',
      fontSize: 14,
      fontWeight: 800
    }
  }, task.patientName || ''), task?.scheduledTime && React.createElement("span", {
    style: {
      flexShrink: 0,
      padding: '1px 6px',
      borderRadius: 6,
      fontSize: 11,
      fontWeight: 800,
      ...(ts === 'past' ? SIGNAL_TONES.danger : ts === 'now' || ts === 'soon' ? SIGNAL_TONES.timeHot : SIGNAL_TONES.time)
    }
  }, task.scheduledTime), React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 4,
      flexShrink: 0
    }
  }, undoLabel && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onUndo,
    title: `${undoLabel}を元に戻す`,
    style: {
      ...smallBtn,
      padding: '4px 7px',
      border: '1px solid var(--border)'
    }
  }, "↶ 戻す"), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onExit,
    "aria-label": "いまここを終える",
    title: "いまここを終える",
    style: {
      ...smallBtn,
      padding: '4px 8px',
      border: '1px solid var(--border)'
    }
  }, "×"))), task ? React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      minWidth: 0,
      fontSize: 15,
      fontWeight: 800,
      lineHeight: 1.35,
      color: 'var(--text)',
      overflowWrap: 'anywhere'
    }
  }, task.title), suggestion.fromStuck && React.createElement("div", {
    style: {
      minWidth: 0,
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--stuck-fg)',
      overflowWrap: 'anywhere'
    }
  }, stepText ? `→ 一歩: ${stepText}` : '詰まり中: 次の一歩を決めて進める'), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 5
    }
  }, React.createElement("button", {
    // 照らしているタスクのまま計測を始める（計測中は FloatingTimerBar 側で操作）
    type: "button",
    className: "btn-ghost",
    onClick: () => onStartTimer && onStartTimer(task),
    disabled: measuring,
    title: measuring ? '計測中です' : `見積もり${task.estimate ? ` ${task.estimate}分` : ''}でタイマーを開始`,
    style: {
      ...smallBtn,
      padding: '6px 8px',
      opacity: measuring ? .45 : 1
    }
  }, "⏱ タイマー"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => onStartTally && onStartTally(task),
    disabled: measuring,
    title: measuring ? '計測中です' : '件数を決めてカウンターを開始',
    style: {
      ...smallBtn,
      padding: '6px 8px',
      opacity: measuring ? .45 : 1
    }
  }, "🔢 カウント"), React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 5
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onSkip,
    title: "今日中にやるが今は進められない時に。1時間ほど出にくくして別のタスクへ",
    style: smallBtn
  }, "⏭ あとで"), suggestion.fromStuck && React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: onStepDone,
    title: "今の一歩だけ完了にして、次の一歩を決める",
    style: smallBtn
  }, "✓ 一歩完了"), React.createElement("button", {
    type: "button",
    className: suggestion.fromStuck ? "btn-ghost" : "btn-dark",
    onClick: onDone,
    style: smallBtn
  }, "✓ 完了")))) : React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-2)'
    }
  }, suggestion?.empty ? '今できるタスクはありません。おつかれさまです' : '次の一手を選んでいます…', React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onNext,
    style: {
      ...smallBtn,
      marginLeft: 'auto'
    }
  }, "↻ もう一度")));
}
const preDischargeLabels = ['カルテ退院決定', '退院前処方', '退院後通院予約', 'サマリーまとめ'];
const preDischargeItems = patient => preDischargeLabels.map((_, i) =>
  !!patient.preDischargeDone || patient.discharge?.preItems?.[i] === true);
const dischargeStages = ['退院先把握', '家族・施設IC', '資料送付', '退院日決定', '退院前タスク'];
const dischargeMarks = ['📍', '💬', '📨', '📅', '📋'];
const patientToolStyle = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 30,
  padding: '4px 9px', borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border)',
  fontSize: 12, fontWeight: 700, color: 'var(--text-2)', whiteSpace: 'nowrap'
};
const patientPanelStyle = {
  background: 'var(--surface-2)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 12, padding: 10
};
const patientDialogStyle = {
  display: 'grid', gap: 12, maxWidth: 520, maxHeight: '86dvh', overflow: 'hidden',
  fontSize: 14, color: 'var(--text)', lineHeight: 1.5
};
// null は未完了、空文字は完了日不明。旧「資料送付OK」は資料送付と同じ項目。旧待機は退院日とは別に保持する。
const legacyCheck = (d, i) => Array.isArray(d?.checks) ? d.checks[i] ?? null : d?.stage === i + 1 ? '' : null;
const oldWaiting = d => d?.waitingRecord ?? legacyCheck(d, 3);
const dischargeSentDate = d => d?.sentDate ?? d?.permissionRecord ?? legacyCheck(d, 2);
const dischargeChecks = p => {
  const d = p.discharge;
  return [legacyCheck(d, 0), legacyCheck(d, 1), dischargeSentDate(d), d?.decisionDate,
    p.preDischargeDone ? d?.preDischargeDate || '' : null].map(v => typeof v === 'string' ? v : null);
};
const manualDischargeStart = d => !!(d?.started || d?.stage === 4 || d?.checks?.[3] != null);
const autoDischargeStart = (checks, items) => checks.slice(1).some(v => v !== null) || !!items?.some(Boolean);
const dischargeReady = checks => checks.every(v => v !== null);
const dischargeVisible = p => getPri(p) === 'low' && !p.discharge?.paused;
const dischargeStarted = p => !p.discharge?.paused && (manualDischargeStart(p.discharge) || autoDischargeStart(dischargeChecks(p), preDischargeItems(p)));
const dischargeBlocked = p => !!p.discharge?.blocker?.trim();
const dischargeLabel = p => dischargeMarks[dischargeChecks(p).indexOf(null)] || '🧳';
const dischargeHint = checks => dischargeReady(checks) ? '退院前待機' : '次は' + dischargeStages[checks.indexOf(null)];
const dischargeStatus = p => {
  const checks = dischargeChecks(p);
  return dischargeHint(checks) + '・' + checks.filter(v => v !== null).length + '/5';
};
const dischargeRank = p => dischargeBlocked(p) ? 0 : !dischargeStarted(p) ? 1 : dischargeReady(dischargeChecks(p)) ? 3 : 2;
function DischargeRow({ patient, open }) {
  const h = React.createElement;
  const d = patient.discharge || {};
  const meta = [d.destination, d.plannedDate && '退院予定 ' + d.plannedDate, d.next].filter(Boolean);
  return h('button', {
    type: 'button', className: 'btn-sm', onClick: () => open(patient.id),
    style: { ...patientPanelStyle, background: 'var(--surface)', display: 'grid', gap: 4, width: '100%', textAlign: 'left',
      gridTemplateColumns: 'auto minmax(0, 1fr) auto', alignItems: 'center', fontSize: 13, whiteSpace: 'normal', overflowWrap: 'anywhere' }
  }, h('span', { style: { fontSize: 17, paddingRight: 4 } }, dischargeLabel(patient)),
  h('span', { style: { display: 'grid', gap: 3 } },
    h('strong', null, patient.name + ' ｜ ' + dischargeStatus(patient)),
    meta.length > 0 && h('span', { style: { fontSize: 12, color: 'var(--text-2)' } }, meta.join('・')),
    dischargeBlocked(patient) && h('strong', { style: { color: 'var(--accent)' } }, '詰まり　' + d.blocker)),
  h('span', { style: { color: 'var(--text-3)' } }, '›'));
}
function DischargeDialog({ patient, close, save }) {
  const h = React.createElement;
  const [draft, setDraft] = React.useState(() => ({
    preItems: preDischargeItems(patient),
    paused: !!patient.discharge?.paused,
    started: manualDischargeStart(patient.discharge),
    plannedDate: patient.discharge?.plannedDate || '',
    checks: dischargeChecks(patient), destination: patient.discharge?.destination || '',
    blocker: patient.discharge?.blocker || '', next: patient.discharge?.next || ''
  }));
  const initial = React.useRef(draft).current;
  const changed = JSON.stringify(initial) !== JSON.stringify(draft);
  const autoStarted = autoDischargeStart(draft.checks, draft.preItems);
  const updatePreItems = (checked, index = null) => setDraft(prev => {
    const preItems = prev.preItems.map((old, j) => index === null || j === index ? checked : old);
    const completed = preItems.every(Boolean);
    const date = completed ? prev.checks[4] ?? initial.checks[4] ?? dailyScheduleDate() : null;
    return { ...prev, preItems, checks: [...prev.checks.slice(0, 4), date] };
  });
  const requestClose = async () => {
    if (!changed || await appConfirm({ title: '退院戦略を保存せず閉じますか？', confirmText: '保存せず閉じる', cancelText: '編集に戻る' })) close();
  };
  const field = (key, label, placeholder) => h('label', { style: { display: 'grid', gap: 4 } }, label, h('input', {
    className: 'inp', value: draft[key], placeholder, style: { fontSize: 16 },
    onChange: e => setDraft({ ...draft, [key]: e.target.value })
  }));
  return h('div', { className: 'dialog-bg', onClick: e => { if (e.target === e.currentTarget) requestClose(); } },
    h('div', { className: 'dialog', role: 'dialog', 'aria-modal': true, style: {
      ...patientDialogStyle, gridTemplateRows: 'auto minmax(0, 1fr) auto'
    } }, h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
      h('strong', { style: { overflowWrap: 'anywhere' } }, '🏠 退院戦略 ｜ ' + patient.name),
      h('button', { className: 'btn-sm', style: { ...patientToolStyle, flexShrink: 0, minHeight: 36 }, onClick: requestClose }, '✕ 閉じる')),
    h('div', { style: { display: 'grid', overflowY: 'auto', gap: 10, padding: 4 } },
      h('div', { style: { ...patientPanelStyle, display: 'grid', gap: 6 } },
        h('button', {
          type: 'button', className: 'btn-sm', style: { ...patientToolStyle, minHeight: 38, color: 'var(--accent)' },
          onClick: () => setDraft(prev => ({ ...prev, paused: !prev.paused }))
        }, draft.paused ? '退院調整を再開する' : '退院調整を中止する'),
        h('small', { style: { color: 'var(--text-2)' } }, draft.paused
          ? '中止中。記録を残し、マークと退院集計から外します。再開時は予定日とチェック内容を見直してください。'
          : '中止すると記録を残したまま、マークと退院集計から外れます。')),
      field('destination', '退院先', '自宅・転院・施設など'),
      h('label', { style: { ...patientPanelStyle, display: 'flex', alignItems: 'center', gap: 6 } }, h('input', {
        type: 'checkbox', checked: !draft.paused && (draft.started || autoStarted),
        disabled: draft.paused || autoStarted, style: { accentColor: 'var(--accent)' },
        onChange: e => setDraft({ ...draft, started: e.target.checked })
      }), '退院調整開始'),
      !draft.paused && h('small', { style: { color: 'var(--text-2)' } }, '退院先把握だけなら開始前のままです。他の項目をチェックすると自動で開始します。'),
      h('strong', { 'aria-live': 'polite' }, (draft.paused ? '中止中の記録' : dischargeReady(draft.checks) ? '🧳 退院前待機' : '実施した項目') + '　' + draft.checks.filter(v => v !== null).length + '/5'),
      ...draft.checks.map((date, i) => {
        const label = dischargeMarks[i] + ' ' + dischargeStages[i];
        const update = value => setDraft(prev => ({ ...prev, checks: prev.checks.map((old, j) => i === j ? value : old) }));
        return h('div', { key: i, style: {
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6,
          ...patientPanelStyle, padding: '6px 10px'
        } }, h('label', { style: { display: 'flex', alignItems: 'center', gap: 6, minHeight: 32, flex: '1 1 150px' } },
          h('input', {
            type: 'checkbox', checked: date !== null, style: { width: 19, height: 19, accentColor: 'var(--accent)' },
            onChange: e => i === 4 ? updatePreItems(e.target.checked) : update(e.target.checked ? initial.checks[i] ?? dailyScheduleDate() : null)
          }), label, i === 4 && ' ' + draft.preItems.filter(Boolean).length + '/4'),
        date !== null && h('label', { style: { fontSize: 12, maxWidth: '100%' } },
          i === 3 ? '決定日 ' : date ? '実施日 ' : '日付未設定 ',
          h('input', {
            type: 'date', className: 'inp', 'aria-label': label + 'の実施日', value: date,
            max: dailyScheduleDate(), style: { width: 156, maxWidth: '100%', fontSize: 16 },
            onChange: e => update(e.target.value)
          })),
        i === 3 && date !== null && h('label', { style: { fontSize: 12, maxWidth: '100%' } }, '退院予定日 ',
          h('input', { type: 'date', className: 'inp', value: draft.plannedDate,
            style: { width: 156, maxWidth: '100%', fontSize: 16 },
            onChange: e => setDraft({ ...draft, plannedDate: e.target.value }) })),
        i === 4 && h('div', { style: {
          flexBasis: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(132px, 1fr))', gap: 4
        } }, preDischargeLabels.map((text, j) => h('label', { key: text, style: {
          display: 'flex', alignItems: 'center', gap: 4, minHeight: 40, fontSize: 13,
          borderRadius: 8, background: 'var(--surface)', cursor: 'pointer'
        } }, h('input', {
          type: 'checkbox', checked: draft.preItems[j], style: { width: 17, height: 17, flexShrink: 0, accentColor: 'var(--accent)' },
          onChange: e => updatePreItems(e.target.checked, j)
        }), text))));
      }),
      oldWaiting(patient.discharge) !== null && h('small', null, '以前の退院前待機の記録　' + (oldWaiting(patient.discharge) || '日付未設定')),
      field('blocker', '詰まり・返事待ち（解消したら空欄）', '例　施設からの折り返し待ち'),
      field('next', '次の一手', dischargeHint(draft.checks)),
      !draft.paused && h('small', null, '順不同で記録できます。すべて完了すると一覧に🧳が表示されます。')),
    draft.checks.some(date => date && date > dailyScheduleDate())
      ? h('strong', { role: 'alert' }, '実施日は今日以前の日付を選んでください')
      : h('button', { className: 'btn-green', style: { minHeight: 44 }, onClick: () => save({
        ...draft, checks: draft.checks.slice(0, 2), done: draft.checks[4] !== null,
        sentDate: draft.checks[2],
        decisionDate: draft.checks[3], plannedDate: draft.checks[3] === null ? '' : draft.plannedDate,
        preDischargeDate: draft.checks[4], waitingRecord: oldWaiting(patient.discharge),
        destination: draft.destination.trim(), blocker: draft.blocker.trim(), next: draft.next.trim(),
        since: patient.discharge?.since || ''
      }) }, draft.paused && !initial.paused ? '中止して保存' : !draft.paused && initial.paused ? '再開して保存' : '退院戦略を保存')));
}
function PatientCard({
  aiCode,
  onDischarge,
  onReview,
  patient,
  expanded,
  onToggle,
  onRemove,
  onSetPriority,
  onSetWard,
  onAdmissionDateChange,
  onMoveRole,
  onToggleAlert,
  onAddProblem,
  onToggleProblem,
  onRemoveProblem,
  onUpdateProblem,
  onMedHoldNoteChange,
  showAlerts = true,
  showPatientMeta = true,
  signalRow = false,
  spotlight = false,
  spotlightTaskId = '',
  checkMode = '',
  dimmed = false,
  onToggleChecked,
  onToggleCheck,
  onRename,
  onMemoChange,
  templates,
  onApplyTemplate,
  quickTasks,
  onApplyQuickTask,
  onApplyExamTask,
  onAddExamCycle,
  onUpdateExamCycle,
  onRemoveExamCycle,
  adding,
  onStartAdd,
  onCancelAdd,
  addForm,
  setAddForm,
  onAddTask,
  onTaskDone,
  onTaskStuck,
  onTaskDoing,
  onTaskTodo,
  onTaskRemove,
  onUnstick,
  onAdvanceStuckStep,
  onUpdateTask,
  onAddReserved,
  onClearDone,
  doneHistory = [],
  typeMeta,
  estMeta,
  now
}) {
  const {
    useState,
    useEffect
  } = React;
  const pri = priMeta(getPri(patient));
  const ward = getWard(patient);
  const isPlannedPatient = getPri(patient) === 'planned';
  const open = patient.tasks.filter(t => t.status !== 'done' && !isFutureReserved(t));
  const todayOpen = open.filter(isActionableTask);
  const deferred = open.filter(t => t.status === 'hold');
  const done = patient.tasks.filter(t => t.status === 'done' && !isFutureReserved(t));
  const activeAlerts = showAlerts ? getPatientAlerts(patient) : [];
  const problems = patient.problems || [];
  const unresolvedProblems = problems.filter(problem => !problem.resolved);
  const resolvedProblems = problems.filter(problem => problem.resolved);
  const unresolvedProblemSummary = unresolvedProblems.map(problem => {
    const since = formatProblemDate(problem.createdAt, false);
    return since ? `${problem.label}（${since}〜）` : problem.label;
  }).join(' / ');
  const medHoldNote = (patient.medHoldNote || '').trim();
  const hospitalDay = hospitalDayForDate(patient.admissionDate);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(patient.name);
  const [quickOpen, setQuickOpen] = useState(false);
  const [setOpen, setSetOpen] = useState(false);
  const [examQuickItem, setExamQuickItem] = useState(PATIENT_EXAM_QUICK_ITEMS[0].id);
  const [examCycleDialog, setExamCycleDialog] = useState(null);
  const [examCycleWeekdayOpen, setExamCycleWeekdayOpen] = useState(false);
  const [reservationsOpen, setReservationsOpen] = useState(false);
  const [reservationQuickOpen, setReservationQuickOpen] = useState(false);
  const [reservationSetOpen, setReservationSetOpen] = useState(false);
  const [reservationAddOpen, setReservationAddOpen] = useState(false);
  const [reservationEditId, setReservationEditId] = useState(null);
  const [problemsOpen, setProblemsOpen] = useState(false);
  const [problemDraft, setProblemDraft] = useState('');
  // 編集中のプロブレム { id, label, createdAt(datetime-local文字列) }
  const [problemEdit, setProblemEdit] = useState(null);
  const [medHoldEditing, setMedHoldEditing] = useState(false);
  const [doneLogOpen, setDoneLogOpen] = useState(false);
  const addFormRef = React.useRef(null);
  const addExtrasRef = React.useRef(null);
  // タスク追加で展開される範囲(フォーム + 検査欄・よく使う・セット)の外をタップしたら閉じる。
  // 下書き(addForm)は親に残るので再度開けば続きから入力できる。
  useEffect(() => {
    if (!adding) return;
    const onPointerDown = e => {
      const target = e.target;
      const boxes = [addFormRef.current, addExtrasRef.current].filter(Boolean);
      if (!target || !boxes.length || boxes.some(box => box.contains(target))) return;
      // appPrompt などのダイアログ内の操作では閉じない
      if (target.closest && target.closest('.dialog, .dialog-bg')) return;
      onCancelAdd && onCancelAdd();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [adding, onCancelAdd]);
  useEffect(() => {
    if (!reservationsOpen) return;
    setReservationAddOpen(false);
    setReservationEditId(null);
  }, [reservationsOpen]);
  const [reservationDraft, setReservationDraft] = useState({
    title: '',
    reservedDate: '',
    type: 'other',
    estimate: '5'
  });
  const reservedTasks = patient.tasks.filter(isFutureReserved).sort((a, b) => a.reservedDate.localeCompare(b.reservedDate));
  const visibleTaskCount = open.length + done.length;
  const todayWorkday = todayStr();
  const yesterdayWorkday = addDaysStr(todayWorkday, -1);
  // 患者内の済みログに、既存の「今日はおしまい」ログ(患者名キー・今週分)を読み取り専用でマージ
  const loggedDone = (() => {
    const own = prunePatientDoneLog(patient.doneLog);
    const seen = new Set(own.map(item => `${item.title || ''}|${item.completedAt || 0}`));
    const extra = prunePatientDoneLog(doneHistory).filter(item => !seen.has(`${item.title || ''}|${item.completedAt || 0}`));
    return [...own, ...extra].sort((a, b) => (a.completedAt || 0) - (b.completedAt || 0));
  })();
  const todayLoggedCount = loggedDone.filter(item => workdayStrForTimestamp(item.completedAt) === todayWorkday).length;
  const doneLogCount = loggedDone.length + done.length;
  const doneLogGroups = (() => {
    const groups = {};
    [...loggedDone.map(item => ({ ...item, inList: false })), ...done.map(t => ({ id: t.id, title: t.title, type: t.type, completedAt: t.completedAt || 0, inList: true }))].forEach(item => {
      const date = item.completedAt ? workdayStrForTimestamp(item.completedAt) : '';
      (groups[date] = groups[date] || []).push(item);
    });
    return Object.keys(groups).sort().reverse().map(date => ({
      date,
      items: groups[date].sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))
    }));
  })();
  const doneLogDateLabel = date => !date ? '日時不明' : date === todayWorkday ? '今日' : date === yesterdayWorkday ? '昨日' : `${date.slice(5).replace('-', '/')}(${weekdayLabel(date)})`;
  useEffect(() => {
    setDraftName(patient.name);
  }, [patient.name]);
  const startEdit = e => {
    e.stopPropagation();
    setDraftName(patient.name);
    setEditingName(true);
  };
  const commitName = () => {
    const n = draftName.trim();
    if (n && n !== patient.name) onRename(n);else setDraftName(patient.name);
    setEditingName(false);
  };
  const addReservedFromDialog = () => {
    const title = (reservationDraft.title || '').trim();
    const reservedDate = reservationDraft.reservedDate || '';
    if (!title || !reservedDate || !onAddReserved) return;
    onAddReserved(title, reservedDate, reservationDraft);
    setReservationDraft(prev => ({
      ...prev,
      title: '',
      type: 'other',
      estimate: '5'
    }));
  };
  const addProblemFromDialog = () => {
    const label = problemDraft.trim();
    if (!label || !onAddProblem) return;
    onAddProblem(label);
    setProblemDraft('');
  };
  const saveProblemEdit = () => {
    if (!problemEdit || !onUpdateProblem) return;
    const label = problemEdit.label.trim();
    if (!label) return;
    const createdAt = fromDateTimeLocalValue(problemEdit.createdAt);
    onUpdateProblem(problemEdit.id, {
      label,
      ...(createdAt ? { createdAt } : {})
    });
    setProblemEdit(null);
  };
  const renderProblemEditRow = problem => React.createElement("div", {
    key: problem.id,
    style: {
      display: 'grid',
      gap: 6,
      minWidth: 0,
      padding: '8px',
      border: '1.5px solid var(--accent)',
      borderRadius: 10,
      background: 'var(--surface)'
    }
  }, React.createElement("input", {
    id: `problem-edit-label-${problem.id}`,
    value: problemEdit.label,
    onChange: e => setProblemEdit(prev => ({
      ...prev,
      label: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') saveProblemEdit();
      if (e.key === 'Escape') setProblemEdit(null);
    },
    autoFocus: true,
    "aria-label": "プロブレム名",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 13,
      fontWeight: 700
    }
  }), React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-3)'
    }
  }, "登録日時", React.createElement("input", {
    id: `problem-edit-date-${problem.id}`,
    type: "datetime-local",
    value: problemEdit.createdAt,
    onChange: e => setProblemEdit(prev => ({
      ...prev,
      createdAt: e.target.value
    })),
    className: "inp",
    style: {
      flex: '1 1 180px',
      width: 'auto',
      minWidth: 0,
      fontSize: 12
    }
  })), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 6
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setProblemEdit(null)
  }, "やめる"), React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: saveProblemEdit,
    disabled: !problemEdit.label.trim(),
    style: {
      padding: '6px 14px',
      fontSize: 12,
      opacity: problemEdit.label.trim() ? 1 : .45
    }
  }, "保存")));
  const renderProblemRow = problem => problemEdit && problemEdit.id === problem.id ? renderProblemEditRow(problem) : React.createElement("div", {
    key: problem.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      minWidth: 0,
      padding: '7px 8px',
      border: '1px solid var(--border)',
      borderRadius: 10,
      background: 'var(--surface-2)',
      opacity: problem.resolved ? .55 : 1
    }
  }, React.createElement("button", {
    type: "button",
    className: `check-circle${problem.resolved ? ' done' : ''}`,
    onClick: () => onToggleProblem && onToggleProblem(problem.id),
    title: problem.resolved ? '未解決に戻す' : '解決済みにする',
    "aria-label": problem.resolved ? `${problem.label}を未解決に戻す` : `${problem.label}を解決済みにする`
  }, problem.resolved && React.createElement(Check, {
    size: 11,
    color: "#fff"
  })), React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'grid',
      gap: 2
    }
  }, React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      overflowWrap: 'anywhere',
      textDecoration: problem.resolved ? 'line-through' : 'none'
    }
  }, problem.label), React.createElement("span", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      color: 'var(--text-3)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, problem.createdAt ? `登録 ${formatProblemDate(problem.createdAt)}` : '登録日時なし', problem.resolved && problem.resolvedAt ? `・解決 ${formatProblemDate(problem.resolvedAt)}` : '')), onUpdateProblem && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setProblemEdit({
      id: problem.id,
      label: problem.label || '',
      createdAt: toDateTimeLocalValue(problem.createdAt || Date.now())
    }),
    style: {
      flexShrink: 0
    },
    "aria-label": `${problem.label}を編集`
  }, "編集"), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => onRemoveProblem && onRemoveProblem(problem.id),
    style: {
      flexShrink: 0,
      color: '#DC2626'
    }
  }, "削除"));
  const sortedOpen = [...open].sort((a, b) => {
    if (a.scheduledTime && !b.scheduledTime) return -1;
    if (!a.scheduledTime && b.scheduledTime) return 1;
    if (a.scheduledTime && b.scheduledTime) return a.scheduledTime.localeCompare(b.scheduledTime);
    return (a.createdAt || 0) - (b.createdAt || 0);
  });
  const allDone = todayOpen.length === 0 && visibleTaskCount > 0;
  const noTasks = visibleTaskCount === 0;
  const checkMeta = checkMode ? PATIENT_CHECK_MODES[checkMode] : null;
  const showCheckStamp = !!checkMeta && isRoundTarget(patient);
  const checked = showCheckStamp && isCheckedToday(patient, checkMode);
  const checkedAt = showCheckStamp ? patient[checkMeta.atField] : null;
  const examQuickSelected = PATIENT_EXAM_QUICK_ITEMS.find(item => item.id === examQuickItem) || PATIENT_EXAM_QUICK_ITEMS[0];
  const openExamCycleDialog = async cycle => {
    let examTitle = cycle?.examTitle || examQuickSelected.title || examQuickSelected.label || '検査';
    if (!cycle && examQuickSelected.id === 'other') {
      const input = await appPrompt({ title: '検査周期', label: '検査名', defaultValue: '' });
      if (!input || !input.trim()) return;
      examTitle = input.trim();
    }
    setExamCycleWeekdayOpen(false);
    setExamCycleDialog(cycle ? { ...cycle } : { examId: examQuickSelected.id, examTitle });
  };
  const selectExamCycleWeekdays = weekdays => {
    if (!examCycleDialog) return;
    if (examCycleDialog.id) onUpdateExamCycle && onUpdateExamCycle(examCycleDialog.id, weekdays);
    else onAddExamCycle && onAddExamCycle(examCycleDialog.examId, examCycleDialog.examTitle, weekdays);
    setExamCycleDialog(null);
    setExamCycleWeekdayOpen(false);
  };
  const examCycleDialogNode = examCycleDialog && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => setExamCycleDialog(null)
  }, React.createElement("div", {
    className: "dialog",
    onClick: event => event.stopPropagation(),
    style: { maxWidth: 360 }
  }, React.createElement("h3", { style: { margin: '0 0 4px' } }, "🔁 検査チェック周期"), React.createElement("p", {
    style: { margin: '0 0 12px', color: 'var(--text-3)', fontSize: 12 }
  }, `${examCycleDialog.examTitle}チェック`), React.createElement("div", {
    style: { display: 'grid', gap: 7 }
  }, EXAM_CYCLE_PRESETS.map(preset => React.createElement("button", {
    key: preset.id,
    type: "button",
    className: "btn-ghost",
    onClick: () => selectExamCycleWeekdays(preset.weekdays),
    style: { justifyContent: 'flex-start', minHeight: 42 }
  }, preset.label)), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => setExamCycleWeekdayOpen(value => !value),
    style: { justifyContent: 'flex-start', minHeight: 42 }
  }, "週1"), examCycleWeekdayOpen && React.createElement("div", {
    style: { display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6 }
  }, [1, 2, 3, 4, 5, 6, 0].map(day => React.createElement("button", {
    key: day,
    type: "button",
    className: "btn-sm",
    onClick: () => selectExamCycleWeekdays([day]),
    style: { minHeight: 40 }
  }, EXAM_CYCLE_WEEKDAY_LABELS[day]))), !examCycleDialog.id && React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => {
      onAddReserved && onAddReserved(`${examCycleDialog.examTitle}チェック`, addDaysStr(todayStr(), 3), { type: 'test', estimate: '5' });
      setExamCycleDialog(null);
    },
    style: { justifyContent: 'flex-start', minHeight: 42 }
  }, "1回だけ: 3日後"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => {
      onAddReserved && onAddReserved(`${examCycleDialog.examTitle}チェック`, addDaysStr(todayStr(), 7), { type: 'test', estimate: '5' });
      setExamCycleDialog(null);
    },
    style: { justifyContent: 'flex-start', minHeight: 42 }
  }, "1回だけ: 1週間後")), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setExamCycleDialog(null),
    style: { marginTop: 4 }
  }, "閉じる"))));
  const examCycleDialogPortal = examCycleDialogNode ? ReactDOM.createPortal(examCycleDialogNode, document.body) : null;
  // カード内レンダリングだと祖先のfilter/overflowでfixed配置が崩れるためbody直下へポータル
  const reservationDialogNode = reservationsOpen && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => setReservationsOpen(false)
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 560
    }
  }, React.createElement("h3", {
    style: {
      marginTop: 0,
      marginBottom: 12
    }
  }, "\uD83D\uDCC5 ", patient.name, " \u306E\u4E88\u7D04\u30BF\u30B9\u30AF"), React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      marginBottom: 14
    }
  }, reservedTasks.length === 0 ? React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--text-3)',
      fontSize: 13
    }
  }, "\u4E88\u7D04\u30BF\u30B9\u30AF\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u300C\uFF0B \u30BF\u30B9\u30AF\u3092\u8FFD\u52A0\u300D\u304B\u3089\u767B\u9332\u3067\u304D\u307E\u3059\u3002") : reservedTasks.map(task => {
    const isEditingRes = reservationEditId === task.id;
    return React.createElement("div", {
      key: task.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '7px 10px',
        border: '1px solid var(--border)',
        borderRadius: 10,
        background: 'var(--surface-2)'
      }
    }, isEditingRes ? React.createElement("input", {
      type: "date",
      value: task.reservedDate || '',
      onChange: e => onUpdateTask(task.id, {
        reservedDate: e.target.value || null
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '4px 8px',
        fontSize: 12,
        flexShrink: 0
      }
    }) : React.createElement("span", {
      style: {
        flexShrink: 0,
        fontSize: 12,
        fontWeight: 800,
        color: 'var(--text-2)',
        fontVariantNumeric: 'tabular-nums'
      }
    }, formatDateShort(task.reservedDate), "(", weekdayLabel(task.reservedDate), ")"), React.createElement("span", {
      title: task.title,
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 13,
        fontWeight: 600,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, task.title), isEditingRes ? React.createElement(React.Fragment, null, React.createElement("button", {
      className: "btn-sm",
      onClick: () => {
        onUpdateTask(task.id, {
          reservedDate: todayStr()
        });
        setReservationEditId(null);
      },
      style: {
        flexShrink: 0,
        padding: '4px 9px',
        fontSize: 11
      }
    }, "\u4ECA\u65E5\u3084\u308B"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setReservationEditId(null),
      style: {
        flexShrink: 0,
        padding: '4px 9px',
        fontSize: 11,
        color: 'var(--accent)',
        fontWeight: 800
      }
    }, "\u5B8C\u4E86")) : React.createElement(React.Fragment, null, React.createElement("button", {
      className: "btn-sm",
      onClick: () => setReservationEditId(task.id),
      style: {
        flexShrink: 0,
        padding: '4px 9px',
        fontSize: 11
      }
    }, "\u7DE8\u96C6"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onTaskRemove(task.id),
      style: {
        flexShrink: 0,
        padding: '4px 9px',
        fontSize: 11,
        color: '#DC2626'
      }
    }, "\u524A\u9664")));
  })), React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)',
      paddingTop: 12
    }
  }, React.createElement("button", {
    type: "button",
    onClick: () => setReservationAddOpen(v => !v),
    style: {
      width: '100%',
      padding: '9px',
      fontSize: 12,
      background: 'transparent',
      border: '1.5px dashed var(--border-2)',
      borderRadius: 10,
      cursor: 'pointer',
      color: reservationAddOpen ? 'var(--accent)' : 'var(--text-3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600
    }
  }, React.createElement(Plus, {
    size: 13
  }), reservationAddOpen ? '\u30BF\u30B9\u30AF\u8FFD\u52A0\u3092\u305F\u305F\u3080' : '\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0')), reservationAddOpen && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7,
      marginTop: 10
    }
  }, React.createElement("div", {
    style: {
      background: 'var(--surface-2)',
      borderRadius: 12,
      padding: 14,
      border: '1.5px solid var(--border)'
    }
  }, React.createElement("input", {
    value: reservationDraft.title,
    onChange: e => setReservationDraft(prev => ({
      ...prev,
      title: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') addReservedFromDialog();
      if (e.key === 'Escape') setReservationsOpen(false);
    },
    placeholder: "\u30BF\u30B9\u30AF\u540D",
    className: "inp",
    style: {
      width: '100%',
      marginBottom: 10
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 10
    }
  }, TASK_TYPES.map(tt => React.createElement("button", {
    key: tt.id,
    type: "button",
    onClick: () => setReservationDraft(prev => ({
      ...prev,
      type: tt.id
    })),
    className: "tag",
    style: {
      background: reservationDraft.type === tt.id ? tt.dot : 'var(--surface)',
      color: reservationDraft.type === tt.id ? '#fff' : tt.dot,
      border: `1.5px solid ${tt.dot}40`,
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: reservationDraft.type === tt.id ? `0 3px 10px ${tt.dot}40` : 'none'
    }
  }, tt.label))), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      alignItems: 'center'
    }
  }, ESTIMATES.map(e => React.createElement("button", {
    key: e.id,
    type: "button",
    onClick: () => setReservationDraft(prev => ({
      ...prev,
      estimate: e.id
    })),
    className: "tag",
    style: {
      background: reservationDraft.estimate === e.id ? 'var(--accent)' : 'var(--surface)',
      color: reservationDraft.estimate === e.id ? '#fff' : 'var(--text-2)',
      border: '1.5px solid var(--border)',
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: reservationDraft.estimate === e.id ? '0 3px 10px rgba(108,62,248,.30)' : 'none'
    }
  }, e.label)), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      marginLeft: 'auto',
      maxWidth: '100%'
    }
  }, React.createElement("input", {
    type: "date",
    value: reservationDraft.reservedDate || '',
    onChange: e => setReservationDraft(prev => ({
      ...prev,
      reservedDate: e.target.value
    })),
    className: "inp",
    style: {
      width: 'auto',
      minWidth: 0,
      padding: '3px 8px',
      fontSize: 12
    }
  }), [{ label: '明日', days: 1 }, { label: '3日後', days: 3 }, { label: '1週間後', days: 7 }, { label: '2週間後', days: 14 }].map(option => React.createElement("button", {
    key: option.days,
    type: "button",
    className: "btn-sm",
    onClick: () => setReservationDraft(prev => ({ ...prev, reservedDate: addDaysStr(todayStr(), option.days) })),
    style: { padding: '4px 7px', fontSize: 10 }
  }, option.label)), React.createElement("button", {
    className: "btn-dark",
    onClick: addReservedFromDialog,
    disabled: !reservationDraft.title.trim() || !reservationDraft.reservedDate,
    style: {
      padding: '7px 16px',
      fontSize: 12,
      opacity: !reservationDraft.title.trim() || !reservationDraft.reservedDate ? .45 : 1
    }
  }, "\u8FFD\u52A0")))), React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      padding: '7px 8px',
      border: '1px solid var(--border)',
      borderRadius: 12,
      background: 'var(--surface-2)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 900,
      marginRight: 2
    }
  }, "\u691C\u67FB"), PATIENT_EXAM_QUICK_ITEMS.map(item => React.createElement("button", {
    key: item.id,
    type: "button",
    className: `btn-sm${examQuickSelected.id === item.id ? ' btn-ghost-active' : ''}`,
    onClick: () => setExamQuickItem(item.id),
    style: {
      fontSize: 11,
      padding: '4px 8px',
      border: examQuickSelected.id === item.id ? '1px solid var(--accent)' : '1px solid var(--border)',
      borderRadius: 99,
      background: examQuickSelected.id === item.id ? 'rgba(108,62,248,.10)' : 'var(--surface)'
    }
  }, item.label))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, PATIENT_EXAM_QUICK_ACTIONS.map(action => React.createElement("button", {
    key: action.id,
    type: "button",
    className: action.id === 'order' ? 'btn-dark' : 'btn-ghost',
    onClick: async () => {
      let examTitle = examQuickSelected.title || examQuickSelected.label || '\u691C\u67FB';
      if (examQuickSelected.id === 'other') {
        const input = await appPrompt({
          title: '\u691C\u67FB\u30BF\u30B9\u30AF',
          label: '\u691C\u67FB\u540D',
          defaultValue: ''
        });
        if (!input || !input.trim()) return;
        examTitle = input.trim();
      }
      setReservationDraft(prev => ({
        ...prev,
        title: `${examTitle}${action.suffix}`,
        type: action.type,
        estimate: action.estimate
      }));
    },
    style: {
      padding: '6px 12px',
      fontSize: 11,
      boxShadow: 'none'
    },
    title: `${examQuickSelected.label}${action.label}\u3092\u30BF\u30B9\u30AF\u5185\u5BB9\u306B\u30BB\u30C3\u30C8`
  }, "+ ", action.label)))), quickTasks && quickTasks.length > 0 && React.createElement("div", null, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setReservationQuickOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, reservationQuickOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u3088\u304F\u4F7F\u3046 (", quickTasks.length, ")"), reservationQuickOpen && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 7
    }
  }, quickTasks.map(q => React.createElement("button", {
    key: q.id || q.title,
    type: "button",
    className: "set-chip",
    onClick: () => setReservationDraft(prev => ({
      ...prev,
      title: q.title || '',
      type: q.type || 'docs',
      estimate: q.estimate || '5'
    })),
    title: "\u30BF\u30B9\u30AF\u5185\u5BB9\u306B\u30BB\u30C3\u30C8"
  }, "+ ", q.title, React.createElement("span", {
    style: {
      opacity: .55,
      fontSize: 10
    }
  }, q.estimate, "\u5206"))))), templates && templates.length > 0 && React.createElement("div", null, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setReservationSetOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, reservationSetOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u30bb\u30c3\u30c8 (", templates.length, ")"), reservationSetOpen && React.createElement(React.Fragment, null, !reservationDraft.reservedDate && React.createElement("p", {
    style: {
      margin: '7px 0 0',
      fontSize: 11,
      color: 'var(--text-3)'
    }
  }, "\u4e0a\u306e\u6b04\u3067\u4e88\u7d04\u65e5\u3092\u9078\u3076\u3068\u3001\u30bb\u30c3\u30c8\u3092\u4e00\u62ec\u8ffd\u52a0\u3067\u304d\u307e\u3059"), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 7
    }
  }, templates.map(tpl => React.createElement("button", {
    key: tpl.id,
    type: "button",
    className: "set-chip",
    disabled: !reservationDraft.reservedDate,
    onClick: () => {
      const date = reservationDraft.reservedDate;
      if (!date || !onAddReserved) return;
      (tpl.items || []).filter(item => item.title && item.title.trim()).forEach(item => onAddReserved(item.title.trim(), date, {
        type: item.type,
        estimate: item.estimate
      }));
    },
    style: {
      opacity: reservationDraft.reservedDate ? 1 : .45,
      cursor: reservationDraft.reservedDate ? 'pointer' : 'not-allowed'
    },
    title: reservationDraft.reservedDate ? `${(tpl.items || []).length}\u4ef6\u3092${reservationDraft.reservedDate}\u306e\u4e88\u7d04\u3067\u4e00\u62ec\u8ffd\u52a0` : '\u5148\u306b\u4e88\u7d04\u65e5\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044'
  }, "+ ", tpl.name, React.createElement("span", {
    style: {
      opacity: .5,
      fontSize: 10
    }
  }, "(", (tpl.items || []).length, ")"))))))), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: 14
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setReservationsOpen(false)
  }, "\u9589\u3058\u308B"))));
  const reservationDialog = reservationDialogNode ? ReactDOM.createPortal(reservationDialogNode, document.body) : null;
  const problemDialogNode = problemsOpen && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => {
      setProblemsOpen(false);
      setProblemEdit(null);
    }
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 520
    }
  }, React.createElement("h3", {
    style: {
      marginTop: 0,
      marginBottom: 12,
      overflowWrap: 'anywhere'
    }
  }, "📋 ", patient.name, " のプロブレム"), React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7
    }
  }, React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-3)'
    }
  }, "未解決 (", unresolvedProblems.length, ")"), unresolvedProblems.length > 0 ? unresolvedProblems.map(renderProblemRow) : React.createElement("p", {
    style: {
      margin: 0,
      padding: '8px 0',
      color: 'var(--text-3)',
      fontSize: 12
    }
  }, "未解決の問題はありません"), resolvedProblems.length > 0 && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      marginTop: 6,
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-3)'
    }
  }, "解決済み (", resolvedProblems.length, ")"), resolvedProblems.map(renderProblemRow))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto',
      gap: 7,
      alignItems: 'center',
      marginTop: 14,
      paddingTop: 12,
      borderTop: '1px solid var(--border)'
    }
  }, React.createElement("input", {
    value: problemDraft,
    onChange: e => setProblemDraft(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') addProblemFromDialog();
      if (e.key === 'Escape') {
        setProblemsOpen(false);
        setProblemEdit(null);
      }
    },
    placeholder: "未解決の問題 (例: 肺炎、退院調整)",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 12
    }
  }), React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: addProblemFromDialog,
    disabled: !problemDraft.trim(),
    style: {
      padding: '8px 14px',
      fontSize: 12,
      opacity: problemDraft.trim() ? 1 : .45
    }
  }, "追加")), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: 14
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      setProblemsOpen(false);
      setProblemEdit(null);
    }
  }, "閉じる"))));
  const problemDialog = problemDialogNode ? ReactDOM.createPortal(problemDialogNode, document.body) : null;
  // 信号列: 回診・カルテ | 次の時刻・未完了 | プロブレム・注意 を毎回同じ位置に並べる
  const nextTimedTask = todayOpen.filter(t => t.scheduledTime).sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))[0];
  const nextTimeStatus = nextTimedTask ? timeStatus(nextTimedTask.scheduledTime, now) : null;
  const medHoldActive = activeAlerts.some(alert => alert.id === 'medHold');
  const signalSlot = (key, content, tone, title, width = 24) => React.createElement("span", {
    key: key,
    title: title,
    style: {
      width: width,
      height: 20,
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6,
      fontSize: 11,
      fontWeight: 800,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...(SIGNAL_TONES[tone] || SIGNAL_TONES.off)
    }
  }, content);
  const signalDivider = key => React.createElement("span", {
    key: key,
    "aria-hidden": true,
    style: {
      width: 1,
      height: 14,
      margin: '0 2px',
      flexShrink: 0,
      background: 'var(--border-2)'
    }
  });
  const showSignalRow = signalRow && showPatientMeta;
  const signalRowNode = showSignalRow && React.createElement("div", {
    style: {
      flexBasis: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      paddingLeft: 24,
      minWidth: 0
    }
  }, onToggleCheck && ['round', 'chart'].map(kind => {
    const meta = PATIENT_CHECK_MODES[kind];
    if (!isRoundTarget(patient)) return signalSlot(kind, '', 'off', `${meta.label}: 対象外`, 30);
    const checkedKind = isCheckedToday(patient, kind);
    const checkedKindAt = patient[meta.atField];
    // 一覧のまま回診・カルテを付け外しできる（見出しの開閉は起こさない）
    return React.createElement("button", {
      key: kind,
      type: "button",
      onClick: e => {
        e.stopPropagation();
        onToggleCheck && onToggleCheck(kind);
      },
      "aria-pressed": checkedKind,
      "aria-label": `${meta.label}${checkedKind ? '済みを取り消す' : '済みにする'}`,
      title: checkedKind ? `${meta.stampDoneHint}${checkedKindAt ? ' ' + formatHHMM(checkedKindAt) : ''}（タップで取り消し）` : meta.stampHint,
      style: {
        width: 30,
        height: 24,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        borderRadius: 7,
        fontSize: 12,
        fontWeight: 900,
        lineHeight: 1,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        ...SIGNAL_TONES[checkedKind ? 'done' : 'todo']
      }
    }, checkedKind ? '✓' : meta.icon);
  }), signalDivider('d1'), signalSlot('time', nextTimedTask ? nextTimedTask.scheduledTime : '⏰', !nextTimedTask ? 'off' : nextTimeStatus === 'past' ? 'danger' : nextTimeStatus === 'now' || nextTimeStatus === 'soon' ? 'timeHot' : 'time', nextTimedTask ? `次の時刻: ${nextTimedTask.scheduledTime} ${nextTimedTask.title}` : '時刻指定のタスクなし', 42), signalSlot('open', allDone ? '✓' : noTasks ? '–' : `未${todayOpen.length}`, allDone ? 'done' : noTasks ? 'off' : 'warn', allDone ? `今日の分は完了${deferred.length ? `（後回し ${deferred.length}件）` : ''}` : noTasks ? 'タスク未登録' : `未完了 ${todayOpen.length}件${deferred.length ? ` / 後回し ${deferred.length}件` : ''}${done.length ? ` / 済 ${done.length}件` : ''}`, 34), signalDivider('d2'), signalSlot('problem', unresolvedProblems.length ? `📋${unresolvedProblems.length}` : '📋', unresolvedProblems.length ? 'warn' : 'off', unresolvedProblems.length ? `未解決: ${unresolvedProblemSummary}` : '未解決のプロブレムなし', 30), showAlerts && PATIENT_ALERTS.map(alert => signalSlot(alert.id, alert.icon, patient.alerts?.[alert.id] ? 'danger' : 'off', alert.label)));
  // 中断薬とプロブレムの中身は、ある時だけ信号列の下に1行で出す
  const signalNoteNode = showSignalRow && (medHoldActive && medHoldNote || unresolvedProblems.length > 0) && React.createElement("div", {
    style: {
      flexBasis: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      paddingLeft: 24,
      minWidth: 0,
      fontSize: 11,
      fontWeight: 800,
      lineHeight: 1.3
    }
  }, medHoldActive && medHoldNote && React.createElement("span", {
    style: {
      flex: '0 1 auto',
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      color: '#B91C1C'
    }
  }, `💊 ${medHoldNote}`), unresolvedProblems.length > 0 && React.createElement("span", {
    style: {
      flex: '1 1 0',
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      color: '#B45309'
    }
  }, `📋 ${unresolvedProblemSummary}`));
  const metaChipStyle = {
    flexShrink: 0,
    padding: '2px 6px',
    borderRadius: 99,
    fontSize: 9,
    fontWeight: 800,
    lineHeight: 1.2,
    whiteSpace: 'nowrap'
  };
  const subChip = showPatientMeta && patient.role === 'sub' && React.createElement("span", {
    style: {
      ...metaChipStyle,
      background: 'rgba(100,116,139,.12)',
      border: '1px solid rgba(100,116,139,.28)',
      color: '#64748B'
    }
  }, "サブ");
  const editAdmissionDate = async e => {
    e.stopPropagation();
    const date = await appPrompt({
      title: '入院日を編集', label: '入院日', type: 'date', defaultValue: patient.admissionDate || '',
      confirmText: '保存', cancelText: 'キャンセル'
    });
    if (date !== null && date !== patient.admissionDate) onAdmissionDateChange(date);
  };
  const admissionChip = showPatientMeta && hospitalDay && React.createElement('button', {
    type: 'button', onClick: editAdmissionDate,
    title: '入院日を編集 ' + formatDateShort(patient.admissionDate),
    'aria-label': '入院' + hospitalDay + '日目・入院日を編集',
    style: { ...metaChipStyle, cursor: 'pointer', minHeight: 22, background: 'var(--surface-2)',
      border: '1px solid var(--border)', color: 'var(--text-2)', fontWeight: 700 }
  }, '入院' + hospitalDay + '日目');
  const preDischargeChip = showPatientMeta && dischargeVisible(patient) && React.createElement(onDischarge ? 'button' : 'span', {
    type: onDischarge ? 'button' : undefined,
    onClick: onDischarge ? e => { e.stopPropagation(); onDischarge(patient.id); } : undefined,
    className: 'discharge-mark', title: '退院戦略・' + dischargeStatus(patient),
    'aria-label': '退院戦略・' + dischargeStatus(patient) + (dischargeBlocked(patient) ? '・詰まりあり' : ''),
    style: {
      ...metaChipStyle, fontSize: 14, padding: '2px 5px', minHeight: 22, cursor: onDischarge ? 'pointer' : 'default',
      background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text)'
    }
  }, dischargeLabel(patient));
  // 従来の見出し: 2段目に左詰めで並べ、長くなったら折り返す（右端からはみ出さない）
  const legacyMetaRow = !showSignalRow && (subChip || admissionChip || preDischargeChip || activeAlerts.length > 0 || unresolvedProblems.length > 0) && React.createElement("div", {
    style: {
      flexBasis: '100%',
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '4px 6px',
      paddingLeft: 24,
      minWidth: 0
    }
  }, subChip, admissionChip, preDischargeChip, unresolvedProblems.length > 0 && React.createElement("span", {
    title: `未解決: ${unresolvedProblemSummary}`,
    style: {
      minWidth: 0,
      maxWidth: '100%',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      fontSize: 10,
      fontWeight: 800,
      color: '#B45309'
    }
  }, `📋 ${unresolvedProblemSummary}`), activeAlerts.length > 0 && React.createElement("span", {
    title: activeAlerts.map(alert => alert.id === 'medHold' && medHoldNote ? `${alert.label}: ${medHoldNote}` : alert.label).join(' / '),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      minWidth: 0,
      maxWidth: '100%'
    }
  }, activeAlerts.map(alert => React.createElement(React.Fragment, {
    key: alert.id
  }, React.createElement("span", {
    style: {
      flexShrink: 0,
      fontSize: 12,
      lineHeight: 1,
      filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.12))'
    }
  }, alert.icon), alert.id === 'medHold' && medHoldNote && React.createElement("span", {
    style: {
      minWidth: 0,
      fontSize: 10,
      fontWeight: 800,
      color: '#B91C1C',
      maxWidth: '12em',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, medHoldNote)))));
  return React.createElement("div", {
    id: `patient-card-${patient.id}`,
    className: `card ${pri.cls}`,
    style: {
      overflow: 'hidden',
      filter: dimmed ? 'grayscale(.3) opacity(.55)' : 'none',
      transition: 'filter .2s ease, box-shadow .2s ease',
      scrollMarginTop: 120,
      boxShadow: spotlight ? '0 0 0 3px var(--accent), 0 10px 28px rgba(108,62,248,.22)' : undefined
    }
  }, React.createElement("div", {
    onClick: onToggle,
    style: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      padding: '13px 16px',
      cursor: 'pointer',
      userSelect: 'none',
      gap: 8,
      background: allDone ? 'rgba(22,163,74,.06)' : 'transparent',
      transition: 'background .15s'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      lineHeight: 1,
      flexShrink: 0,
      transition: 'transform .15s',
      transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)'
    }
  }, React.createElement(ChevronDown, {
    size: 16
  })), editingName ? React.createElement("input", {
    autoFocus: true,
    value: draftName,
    onChange: e => setDraftName(e.target.value),
    onClick: e => e.stopPropagation(),
    onKeyDown: e => {
      if (e.key === 'Enter') commitName();
      if (e.key === 'Escape') {
        setDraftName(patient.name);
        setEditingName(false);
      }
    },
    onBlur: commitName,
    className: "inp",
    style: {
      width: 'auto',
      minWidth: '6rem',
      maxWidth: '12rem',
      padding: '4px 8px',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'monospace'
    }
  }) : React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      flex: '1 1 auto',
      minWidth: '5rem'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'monospace',
      fontWeight: 800,
      fontSize: 15,
      color: isPlannedPatient ? 'var(--text-3)' : 'var(--text)',
      opacity: isPlannedPatient ? .82 : 1,
      letterSpacing: '.02em',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    onDoubleClick: startEdit,
    title: "\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u540D\u524D\u5909\u66F4"
  }, patient.name), React.createElement("button", {
    onClick: startEdit,
    title: "\u7B26\u4E01\u3092\u5909\u66F4",
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 3,
      opacity: .3,
      lineHeight: 1,
      transition: 'opacity .12s'
    },
    onMouseEnter: e => e.currentTarget.style.opacity = 1,
    onMouseLeave: e => e.currentTarget.style.opacity = .3
  }, React.createElement(Pencil, {
    size: 11,
    color: "var(--text-2)"
  }))), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginLeft: 'auto',
      flexShrink: 0
    }
  }, showSignalRow && subChip, showSignalRow && admissionChip, showSignalRow && preDischargeChip, !showSignalRow && React.createElement("span", {
    // 3状態を見分ける: 完了(緑) / 未完了あり(琥珀) / タスク未登録(点線)
    title: allDone ? '今日の分は完了' : noTasks ? todayLoggedCount ? `今日の完了 ${todayLoggedCount}件は済みログに片づけ済み` : 'タスク未登録' : `未完了 ${todayOpen.length}件`,
    style: {
      fontSize: 11,
      fontWeight: noTasks ? 600 : 700,
      padding: '2px 8px',
      borderRadius: 99,
      whiteSpace: 'nowrap',
      color: allDone ? 'var(--done)' : noTasks ? 'var(--text-3)' : '#B45309',
      background: allDone ? 'rgba(22,163,74,.12)' : noTasks ? 'transparent' : 'rgba(245,158,11,.14)',
      border: noTasks ? '1px dashed var(--border-2)' : '1px solid transparent'
    }
  }, allDone ? `完了${deferred.length > 0 ? `/後${deferred.length}` : ''}` : noTasks ? todayLoggedCount ? `タスクなし・済${todayLoggedCount}` : 'タスクなし' : `未${todayOpen.length}${deferred.length > 0 ? `/後${deferred.length}` : ''}${done.length > 0 ? `/済${done.length}` : ''}`), showCheckStamp && React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onToggleChecked && onToggleChecked();
    },
    title: checked ? `${checkMeta.stampDoneHint}${checkedAt ? ' ' + formatHHMM(checkedAt) : ''}（タップで取り消し）` : checkMeta.stampHint,
    "aria-pressed": checked,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      background: checked ? 'rgba(22,163,74,.12)' : 'transparent',
      border: checked ? '1.5px solid rgba(22,163,74,.45)' : '1.5px dashed var(--border-2)',
      color: checked ? '#15803D' : 'var(--text-3)',
      borderRadius: 9,
      cursor: 'pointer',
      padding: '4px 7px',
      fontSize: 11,
      fontWeight: 800,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      transition: 'all .12s'
    }
  }, checked ? `✓ ${checkMeta.label}` : `${checkMeta.icon} ${checkMeta.label}`, checked && checkedAt && React.createElement("span", {
    className: "round-stamp-time"
  }, ' ' + formatHHMM(checkedAt)))), legacyMetaRow, signalRowNode, signalNoteNode), expanded && React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      borderTop: '1.5px solid var(--border)'
    }
  }, React.createElement("div", {
    // 患者情報欄: 2行に詰める。ラベルは title に逃がし、プロブレム/中断薬は「ある時だけ」全幅の帯で目立たせる
    style: {
      display: 'grid',
      gap: 5,
      marginTop: 10,
      marginBottom: 8,
      padding: '6px 8px',
      borderRadius: 12,
      background: 'var(--surface-2)',
      border: '1.5px solid var(--border)'
    },
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 4
    }
  }, PRIORITIES.map(p => React.createElement("button", {
    key: p.id,
    type: "button",
    onClick: () => onSetPriority(p.id),
    title: `優先度: ${p.label}`,
    "aria-pressed": getPri(patient) === p.id,
    className: "tag",
    style: {
      background: getPri(patient) === p.id ? p.color : 'var(--surface)',
      color: getPri(patient) === p.id ? '#fff' : p.color,
      border: `1.5px solid ${p.color}50`,
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      minWidth: 28,
      justifyContent: 'center',
      padding: '1px 6px'
    }
  }, p.label))), showPatientMeta && React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }
  }, onReview && React.createElement('button', {
    type: 'button', className: 'btn-sm', style: { ...patientToolStyle, flex: '1 1 auto' }, onClick: onReview
  }, reviewDue(patient) ? '🧭 作戦会議・見直し' : '🧭 作戦会議'),
  onDischarge && React.createElement('button', {
    type: 'button', className: 'btn-sm', style: { ...patientToolStyle, flex: '1 1 auto' }, onClick: () => onDischarge(patient.id)
  }, patient.discharge?.paused ? '🏠 退院戦略・中止中' : '🏠 退院戦略'),
  aiCode && React.createElement('span', {
    style: { color: 'var(--text-2)', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }
  }, 'AI ' + aiCode),
  !hospitalDay && React.createElement('button', {
    type: 'button', className: 'btn-sm', style: patientToolStyle, onClick: editAdmissionDate
  }, patient.admissionDate ? '入院日を編集' : '＋入院日')), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 4
    }
  }, React.createElement("select", {
    value: ward,
    onChange: e => onSetWard(e.target.value),
    title: "病棟",
    "aria-label": "病棟",
    className: "inp",
    style: {
      width: 'auto',
      minWidth: 0,
      padding: '3px 4px',
      fontSize: 12,
      fontWeight: 800,
      borderRadius: 8,
      color: ward ? 'var(--text)' : 'var(--text-3)'
    }
  }, WARDS.map(w => React.createElement("option", {
    key: w.id || 'none',
    value: w.id
  }, w.id ? w.label : '病棟'))), showAlerts && PATIENT_ALERTS.map(alert => {
    const active = !!patient.alerts?.[alert.id];
    return React.createElement("button", {
      key: alert.id,
      type: "button",
      onClick: () => {
        if (alert.id === 'medHold' && !active && !medHoldNote) setMedHoldEditing(true);
        if (onToggleAlert) onToggleAlert(alert.id);
      },
      title: alert.label,
      "aria-pressed": active,
      style: {
        width: 26,
        height: 24,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 7,
        border: active ? '1.5px solid rgba(220,38,38,.45)' : '1.5px solid var(--border)',
        background: active ? 'rgba(254,226,226,.95)' : 'var(--surface)',
        cursor: 'pointer',
        fontSize: 13,
        lineHeight: 1,
        padding: 0,
        opacity: active ? 1 : .42,
        boxShadow: active ? '0 2px 8px rgba(220,38,38,.12)' : 'none'
      }
    }, alert.icon);
  }), unresolvedProblems.length === 0 && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setProblemsOpen(true),
    title: resolvedProblems.length > 0 ? `プロブレム（解決済み ${resolvedProblems.length}件）を追加・確認` : 'プロブレムを追加・確認',
    "aria-label": "プロブレムを追加・確認",
    style: {
      height: 24,
      padding: '0 4px',
      gap: 1,
      border: '1px dashed var(--border-2)',
      borderRadius: 7,
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800,
      whiteSpace: 'nowrap'
    }
  }, "📋+"), showPatientMeta && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => onMoveRole && onMoveRole(),
    title: patient.role === 'sub' ? '受け持ち・予兆患者・症例メモへ移す' : 'サブへ退避',
    style: {
      height: 24,
      padding: '0 5px',
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      color: '#64748B',
      fontSize: 10,
      fontWeight: 800,
      whiteSpace: 'nowrap'
    }
  }, patient.role === 'sub' ? '移す…' : '→サブ')), unresolvedProblems.length > 0 && React.createElement("button", {
    type: "button",
    onClick: () => setProblemsOpen(true),
    title: 'プロブレムを追加・確認',
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 6,
      width: '100%',
      minWidth: 0,
      textAlign: 'left',
      padding: '6px 9px',
      border: '1px solid rgba(245,158,11,.45)',
      borderLeft: '4px solid #F59E0B',
      borderRadius: 9,
      background: 'rgba(245,158,11,.13)',
      color: '#92400E',
      fontSize: 13,
      fontWeight: 800,
      lineHeight: 1.4,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement("span", {
    style: {
      flexShrink: 0
    }
  }, "📋"), React.createElement("span", {
    style: {
      minWidth: 0,
      flex: 1,
      overflowWrap: 'anywhere'
    }
  }, unresolvedProblemSummary), unresolvedProblems.length > 1 && React.createElement("span", {
    style: {
      flexShrink: 0,
      fontSize: 10,
      fontWeight: 800,
      padding: '1px 6px',
      borderRadius: 99,
      background: 'rgba(245,158,11,.22)'
    }
  }, unresolvedProblems.length)), showAlerts && patient.alerts?.medHold && (medHoldEditing ? React.createElement("input", {
    autoFocus: true,
    value: patient.medHoldNote || '',
    onChange: e => onMedHoldNoteChange && onMedHoldNoteChange(e.target.value),
    onClick: e => e.stopPropagation(),
    onBlur: () => setMedHoldEditing(false),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        setMedHoldEditing(false);
      }
      if (e.key === 'Escape') setMedHoldEditing(false);
    },
    placeholder: "中断中の薬 (例: DOAC、メトホルミン)",
    className: "inp",
    style: {
      width: '100%',
      padding: '6px 9px',
      fontSize: 13
    }
  }) : React.createElement("button", {
    type: "button",
    onClick: e => {
      e.stopPropagation();
      setMedHoldEditing(true);
    },
    title: medHoldNote ? `中断薬: ${medHoldNote}（タップで編集）` : '中断薬の名前を入力',
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 6,
      width: '100%',
      minWidth: 0,
      textAlign: 'left',
      padding: '6px 9px',
      border: '1px solid rgba(220,38,38,.35)',
      borderLeft: '4px solid #DC2626',
      borderRadius: 9,
      background: 'rgba(220,38,38,.10)',
      color: '#B91C1C',
      fontSize: 13,
      fontWeight: 800,
      lineHeight: 1.4,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement("span", {
    style: {
      flexShrink: 0
    }
  }, "💊 中断:"), React.createElement("span", {
    style: {
      minWidth: 0,
      flex: 1,
      overflowWrap: 'anywhere',
      color: medHoldNote ? '#B91C1C' : 'var(--text-3)',
      fontWeight: medHoldNote ? 800 : 600
    }
  }, medHoldNote || "薬剤名を入力"), React.createElement("span", {
    "aria-hidden": true,
    style: {
      flexShrink: 0,
      opacity: .55
    }
  }, "✎")))), React.createElement("textarea", {
    value: patient.memo || '',
    onChange: e => onMemoChange(e.target.value),
    onClick: e => e.stopPropagation(),
    placeholder: "\u5C0F\u3055\u304F\u30E1\u30E2 (\u4F8B: \u5BB6\u65CF\u9023\u7D61\u6E08\u307F / \u7D50\u679C\u5F85\u3061)",
    rows: 2,
    className: "inp",
    style: {
      marginBottom: 10,
      fontSize: 12,
      lineHeight: 1.45,
      resize: 'vertical',
      minHeight: 48
    }
  }), visibleTaskCount === 0 && !adding && React.createElement("p", {
    style: {
      textAlign: 'center',
      padding: '20px 0',
      fontSize: 12,
      color: 'var(--text-3)'
    }
  }, "\u30BF\u30B9\u30AF\u306A\u3057"), React.createElement("ul", {
    className: "task-list",
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, sortedOpen.map(t => React.createElement(TaskRow, {
    key: t.id,
    task: t,
    highlighted: !!spotlightTaskId && t.id === spotlightTaskId,
    typeMeta: typeMeta,
    estMeta: estMeta,
    now: now,
    onDone: () => onTaskDone(t.id),
    onStuck: () => onTaskStuck(t.id),
    onDoing: () => onTaskDoing(t.id),
    onTodo: () => onTaskTodo(t.id),
    onUnstick: () => onUnstick(t.id),
    onAdvanceStuckStep: () => onAdvanceStuckStep && onAdvanceStuckStep(t.id),
    onRemove: () => onTaskRemove(t.id),
    onUpdate: updates => onUpdateTask(t.id, updates),
    onClearTime: () => onUpdateTask(t.id, {
      scheduledTime: null
    }),
    onSetTime: time => onUpdateTask(t.id, {
      scheduledTime: time || null
    })
  })), done.map(t => React.createElement(TaskRow, {
    key: t.id,
    task: t,
    typeMeta: typeMeta,
    estMeta: estMeta,
    now: now,
    onRemove: () => onTaskRemove(t.id),
    onTodo: () => onTaskTodo(t.id),
    onUpdate: updates => onUpdateTask(t.id, updates),
    muted: true
  }))), !adding && React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 4
    }
  }, React.createElement("button", {
    // 終了は誤タップしやすい見出しから外し、展開した一番下の左端に置く（確認ダイアログあり）
    type: "button",
    className: "btn-sm",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    title: "終了",
    style: {
      marginRight: 'auto',
      fontSize: 11,
      fontWeight: 800,
      color: '#0E7490',
      gap: 4,
      background: 'rgba(6,182,212,.08)',
      border: '1px solid rgba(6,182,212,.28)',
      borderRadius: 99,
      padding: '3px 10px'
    }
  }, React.createElement(BedDouble, {
    size: 12,
    color: "#0E7490"
  }), "終了"), React.createElement("button", {
    className: "btn-sm",
    onClick: e => {
      e.stopPropagation();
      setReservationsOpen(true);
    },
    style: {
      fontSize: 11,
      color: 'var(--accent)',
      gap: 4,
      opacity: .86,
      border: '1px solid rgba(108,62,248,.22)',
      borderRadius: 99,
      padding: '3px 10px'
    }
  }, "\uD83D\uDCC5 \u4E88\u7D04 (", reservedTasks.length, ")"), done.length > 0 && React.createElement("button", {
    className: "btn-sm",
    onClick: onClearDone,
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      gap: 4,
      opacity: .7,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '3px 10px'
    }
  }, "\u2715 \u5B8C\u4E86\u6E08\u307F\u3092\u6D88\u53BB (", done.length, ")"), doneLogCount > 0 && React.createElement("button", {
    className: "btn-sm",
    onClick: e => {
      e.stopPropagation();
      setDoneLogOpen(v => !v);
    },
    "aria-expanded": doneLogOpen,
    title: "この患者の完了タスク履歴(消去・おしまい済みも含む)",
    style: {
      fontSize: 11,
      color: doneLogOpen ? 'var(--accent)' : 'var(--text-3)',
      gap: 4,
      opacity: doneLogOpen ? 1 : .8,
      border: doneLogOpen ? '1px solid rgba(108,62,248,.35)' : '1px solid var(--border)',
      borderRadius: 99,
      padding: '3px 10px'
    }
  }, "📋 済みログ (", doneLogCount, ")")), doneLogOpen && doneLogCount > 0 && React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      marginTop: 8,
      padding: '10px 12px',
      background: 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      fontSize: 12,
      minWidth: 0
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 4
    }
  }, React.createElement("strong", {
    style: {
      fontSize: 12,
      overflowWrap: 'anywhere'
    }
  }, "済みログ"), React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-3)'
    }
  }, `直近${PATIENT_DONE_LOG_DAYS}日・${PATIENT_DONE_LOG_LIMIT}件まで`)), doneLogGroups.map(group => React.createElement("div", {
    key: group.date || 'unknown',
    style: {
      marginTop: 6
    }
  }, React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-2)',
      marginBottom: 2
    }
  }, `${doneLogDateLabel(group.date)} ・ ${group.items.length}件`), group.items.map((item, i) => React.createElement("div", {
    key: `${item.id || ''}-${item.completedAt || 0}-${i}`,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'baseline',
      minWidth: 0,
      padding: '2px 0'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--done)',
      fontWeight: 800,
      flexShrink: 0,
      fontVariantNumeric: 'tabular-nums'
    }
  }, `✓ ${formatHHMM(item.completedAt) || '--:--'}`), React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      overflowWrap: 'anywhere'
    }
  }, item.title), item.inList && React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-3)',
      flexShrink: 0
    }
  }, "一覧内")))))), adding ? React.createElement("div", {
    ref: addFormRef,
    style: {
      marginTop: 12,
      background: 'var(--surface-2)',
      borderRadius: 12,
      padding: 14,
      border: '1.5px solid var(--accent)',
      boxShadow: '0 0 0 3px rgba(108,62,248,.10)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 10
    }
  }, React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: 'var(--text-2)'
    }
  }, "＋ タスクを追加"), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onCancelAdd,
    "aria-label": "タスク追加を閉じる",
    title: "閉じる（枠の外をタップしても閉じます）",
    style: {
      minHeight: 32,
      padding: '4px 10px',
      border: '1px solid var(--border-2)',
      borderRadius: 99,
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-2)',
      background: 'var(--surface)'
    }
  }, "✕ 閉じる")), React.createElement("input", {
    // autoFocusしない: モバイルで即キーボードが開くとプリセットボタンやキャラ演出が隠れるため
    value: addForm.title,
    onChange: e => setAddForm({
      ...addForm,
      title: e.target.value
    }),
    onKeyDown: e => {
      if (e.key === 'Enter') onAddTask();
      if (e.key === 'Escape') onCancelAdd();
    },
    placeholder: "\u30BF\u30B9\u30AF\u5185\u5BB9 (Enter\u3067\u8FFD\u52A0)",
    className: "inp",
    style: {
      marginBottom: 10
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 10
    }
  }, TASK_TYPES.map(tt => React.createElement("button", {
    key: tt.id,
    onClick: () => setAddForm({
      ...addForm,
      type: tt.id
    }),
    className: "tag",
    style: {
      background: addForm.type === tt.id ? tt.dot : 'var(--surface)',
      color: addForm.type === tt.id ? '#fff' : tt.dot,
      border: `1.5px solid ${tt.dot}40`,
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: addForm.type === tt.id ? `0 3px 10px ${tt.dot}40` : 'none'
    }
  }, tt.label))), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      alignItems: 'center'
    }
  }, ESTIMATES.map(e => React.createElement("button", {
    key: e.id,
    onClick: () => setAddForm({
      ...addForm,
      estimate: e.id
    }),
    className: "tag",
    style: {
      background: addForm.estimate === e.id ? 'var(--accent)' : 'var(--surface)',
      color: addForm.estimate === e.id ? '#fff' : 'var(--text-2)',
      border: '1.5px solid var(--border)',
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: addForm.estimate === e.id ? '0 3px 10px rgba(108,62,248,.30)' : 'none'
    }
  }, e.label)), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginLeft: 4
    }
  }, React.createElement(Clock, {
    size: 12,
    color: "var(--text-3)"
  }), React.createElement("input", {
    type: "time",
    value: addForm.scheduledTime || '',
    onChange: e => setAddForm({
      ...addForm,
      scheduledTime: e.target.value
    }),
    className: "inp",
    style: {
      width: 'auto',
      padding: '3px 8px',
      fontSize: 12
    }
  }), addForm.scheduledTime && React.createElement("button", {
    onClick: () => setAddForm({
      ...addForm,
      scheduledTime: ''
    }),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 2,
      opacity: .6,
      lineHeight: 1
    }
  }, React.createElement(X, {
    size: 12,
    color: "var(--text-2)"
  })), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginLeft: 4
    }
  }, React.createElement("span", {
    style: {
      fontSize: 12,
      lineHeight: 1,
      color: 'var(--text-3)'
    }
  }, "\uD83D\uDCC5"), React.createElement("input", {
    type: "date",
    value: addForm.reservedDate || '',
    onChange: e => setAddForm({
      ...addForm,
      reservedDate: e.target.value
    }),
    title: "\u4E88\u7D04\u65E5 (\u8A2D\u5B9A\u3059\u308B\u3068\u5F53\u65E5\u307E\u3067\u975E\u8868\u793A)",
    className: "inp",
    style: {
      width: 'auto',
      padding: '3px 8px',
      fontSize: 12
    }
  }))), React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 6
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onCancelAdd
  }, "閉じる"), React.createElement("button", {
    className: "btn-dark",
    onClick: onAddTask,
    style: {
      padding: '7px 16px',
      fontSize: 12
    }
  }, "\u8FFD\u52A0")))) : React.createElement("button", {
    onClick: onStartAdd,
    style: {
      marginTop: 10,
      width: '100%',
      padding: '9px',
      fontSize: 12,
      background: 'transparent',
      border: '1.5px dashed var(--border-2)',
      borderRadius: 10,
      cursor: 'pointer',
      color: 'var(--text-3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
      transition: 'border-color .12s,color .12s,background .12s',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600
    },
    onMouseEnter: e => {
      e.currentTarget.style.borderColor = 'var(--accent)';
      e.currentTarget.style.color = 'var(--accent)';
      e.currentTarget.style.background = 'rgba(108,62,248,.04)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.borderColor = 'var(--border-2)';
      e.currentTarget.style.color = 'var(--text-3)';
      e.currentTarget.style.background = 'transparent';
    }
  }, React.createElement(Plus, {
    size: 13
  }), "\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0"), reservationDialog, problemDialog, examCycleDialogPortal, adding && React.createElement("div", {
    ref: addExtrasRef,
    style: {
      display: 'grid',
      gap: 7,
      marginTop: 10
    }
  }, onApplyExamTask && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      padding: '7px 8px',
      border: '1px solid var(--border)',
      borderRadius: 12,
      background: 'var(--surface-2)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 900,
      marginRight: 2
    }
  }, "検査"), PATIENT_EXAM_QUICK_ITEMS.map(item => React.createElement("button", {
    key: item.id,
    type: "button",
    className: `btn-sm${examQuickSelected.id === item.id ? ' btn-ghost-active' : ''}`,
    onClick: () => setExamQuickItem(item.id),
    style: {
      fontSize: 11,
      padding: '4px 8px',
      border: examQuickSelected.id === item.id ? '1px solid var(--accent)' : '1px solid var(--border)',
      borderRadius: 99,
      background: examQuickSelected.id === item.id ? 'rgba(108,62,248,.10)' : 'var(--surface)'
    }
  }, item.label))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, PATIENT_EXAM_QUICK_ACTIONS.map(action => React.createElement("button", {
    key: action.id,
    type: "button",
    className: action.id === 'order' ? 'btn-dark' : 'btn-ghost',
    onClick: () => onApplyExamTask(examQuickSelected, action),
    style: {
      padding: '6px 12px',
      fontSize: 11,
      boxShadow: 'none'
    },
    title: `${examQuickSelected.label}${action.label}を追加`
  }, "+ ", action.label)), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => openExamCycleDialog(null),
    title: `${examQuickSelected.label}チェックを周期登録`,
    style: { padding: '6px 12px', fontSize: 13, boxShadow: 'none' }
  }, "🔁")), (patient.examCycles || []).length > 0 && React.createElement("div", {
    style: { display: 'flex', gap: 6, flexWrap: 'wrap' }
  }, patient.examCycles.map(cycle => React.createElement("span", {
    key: cycle.id,
    className: "tag",
    style: { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 7px', background: 'rgba(108,62,248,.10)', color: 'var(--accent)' }
  }, React.createElement("button", {
    type: "button",
    onClick: () => openExamCycleDialog(cycle),
    style: { border: 0, background: 'transparent', color: 'inherit', padding: 0, font: 'inherit', cursor: 'pointer' }
  }, `🔁 ${cycle.examTitle} ${examCycleLabel(cycle.weekdays)}`), React.createElement("button", {
    type: "button",
    onClick: async () => {
      if (!(await appConfirm({ title: '検査周期を解除', message: `${cycle.examTitle} ${examCycleLabel(cycle.weekdays)}を解除しますか？`, confirmText: '解除する', danger: true }))) return;
      onRemoveExamCycle && onRemoveExamCycle(cycle.id);
    },
    title: "周期を解除",
    style: { border: 0, background: 'transparent', color: 'inherit', padding: '0 2px', cursor: 'pointer', fontWeight: 900 }
  }, "✕"))))), quickTasks && quickTasks.length > 0 && React.createElement("div", null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setQuickOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, quickOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u3088\u304F\u4F7F\u3046 (", quickTasks.length, ")"), quickOpen && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 7
    }
  }, quickTasks.map(q => React.createElement("button", {
    key: q.id || q.title,
    className: "set-chip",
    onClick: () => onApplyQuickTask && onApplyQuickTask(q),
    title: "\u3088\u304F\u4F7F\u3046\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0"
  }, "+ ", q.title, React.createElement("span", {
    style: {
      opacity: .55,
      fontSize: 10
    }
  }, q.estimate, "\u5206"))))), templates && templates.length > 0 && React.createElement("div", null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setSetOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, setOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u30BB\u30C3\u30C8 (", templates.length, ")"), setOpen && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 7
    }
  }, templates.map(tpl => React.createElement("button", {
    key: tpl.id,
    className: "set-chip",
    onClick: () => onApplyTemplate(tpl),
    title: `${tpl.items.length}件のタスクを一括追加`
  }, "+ ", tpl.name, React.createElement("span", {
    style: {
      opacity: .5,
      fontSize: 10
    }
  }, "(", tpl.items.length, ")"))))))));
}
function FocusView({
  patients,
  typeMeta,
  estMeta,
  now,
  onComplete,
  onStuck,
  onDoing,
  onUnstick,
  onStartTimer,
  onStartTally,
  running
}) {
  const allOpen = patients.flatMap(p => p.tasks.filter(isActionableTask).map(t => ({
    ...t,
    patientId: p.id,
    patientName: p.name,
    patientWard: getWard(p),
    patientPriority: getPri(p)
  })));
  const score = t => {
    if (t.status === 'doing') return 1000;
    const ts = timeStatus(t.scheduledTime, now);
    if (ts === 'past') return 900;
    if (ts === 'now') return 800;
    if (ts === 'soon') return 600;
    const pri = t.patientPriority === 'er' ? 140 : t.patientPriority === 'high' ? 100 : t.patientPriority === 'low' ? 10 : 50;
    if (ts === 'upcoming') return 300 + pri;
    return pri;
  };
  const current = [...allOpen].sort((a, b) => score(b) - score(a))[0];
  if (!current) return React.createElement("div", {
    className: "focus-card",
    style: {
      textAlign: 'center'
    }
  }, React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 16
    }
  }, "\uD83C\uDF3F"), React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-2)',
      fontFamily: 'var(--font-serif)',
      fontWeight: 500
    }
  }, "\u3059\u3079\u3066\u5B8C\u4E86 \u2014 \u6DF1\u547C\u5438\u3057\u307E\u3057\u3087\u3046"));
  const type = typeMeta(current.type);
  const est = estMeta(current.estimate);
  const pri = priMeta(current.patientPriority);
  return React.createElement("div", {
    className: "focus-card"
  }, React.createElement("p", {
    style: {
      fontSize: 11,
      color: 'var(--accent)',
      marginBottom: 16,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase'
    }
  }, "\u4ECA\u3060\u3051\u3053\u308C"), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 12,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'monospace',
      fontWeight: 800,
      fontSize: 14,
      color: 'var(--text)'
    }
  }, current.patientName), React.createElement("span", {
    className: "tag",
    style: {
      background: pri.color + '22',
      color: pri.color
    }
  }, "\u512A", pri.label), React.createElement("span", {
    className: "tag",
    style: {
      background: type.dot + '18',
      color: type.dot
    }
  }, type.label), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, est.label), React.createElement(TimeBadge, {
    scheduledTime: current.scheduledTime,
    now: now
  })), React.createElement("p", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      fontFamily: 'var(--font-serif)',
      color: current.status === 'stuck' ? 'var(--stuck-fg)' : 'var(--text)',
      lineHeight: 1.45,
      marginBottom: 20
    }
  }, current.title), current.status === 'stuck' && current.tinyStep && React.createElement("div", {
    style: {
      background: '#FFF7ED',
      borderRadius: 10,
      padding: '12px 16px',
      marginBottom: 20,
      color: '#9A3412',
      fontSize: 13,
      border: '1px solid #FED7AA'
    }
  }, React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "\u5C0F\u3055\u306A\u4E00\u6B69:"), current.tinyStep), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-green",
    onClick: () => onComplete(current.patientId, current.id)
  }, React.createElement(Check, {
    size: 15
  }), "\u5B8C\u4E86"), current.status !== 'doing' && current.status !== 'stuck' && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onDoing(current.patientId, current.id)
  }, React.createElement(Play, {
    size: 14
  }), "\u7740\u624B"), current.status !== 'stuck' && React.createElement("button", {
    className: "btn-rose",
    onClick: () => onStuck(current.patientId, current.id)
  }, React.createElement(AlertCircle, {
    size: 14
  }), "\u8A70\u307E\u3063\u305F"), current.status === 'stuck' && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onUnstick(current.patientId, current.id)
  }, "\u8A70\u307E\u308A\u89E3\u9664")), (onStartTimer || onStartTally) && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 12,
      paddingTop: 12,
      borderTop: '1px dashed var(--border)'
    }
  }, onStartTimer && estimateMinutes(current) > 0 && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTimer({ ...current, general: false }),
    style: { fontSize: 12 }
  }, "\u23F1 " + estimateMinutes(current) + "\u5206\u3067\u958B\u59CB"), onStartTally && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTally({ ...current, general: false }),
    style: { fontSize: 12 }
  }, "\uD83D\uDD22 \u4EF6\u6570\u3067\u8A08\u6E2C" + (current.targetCount ? ` (\u524D\u56DE ${current.targetCount})` : '')), running && running.taskId === current.id && React.createElement("span", {
    style: { fontSize: 11, color: 'var(--accent)', fontWeight: 700, alignSelf: 'center' }
  }, running.mode === 'tally' ? `\u8A08\u6E2C\u4E2D: ${running.currentCount || 0}/${running.targetCount}\u4EF6` : '\u8A08\u6E2C\u4E2D')));
}
function DailyFocusView({
  tasks,
  typeMeta,
  estMeta,
  now,
  onComplete,
  onDoing,
  onHold,
  onExit,
  onStartTimer,
  onStartTally,
  running
}) {
  const priorityMeta = id => DAILY_TASK_PRIORITIES.find(p => p.id === id) || DAILY_TASK_PRIORITIES[2];
  const dueMeta = due => {
    if (!due) return null;
    const today = todayStr();
    if (due < today) return {
      text: '\u671F\u9650 ' + due,
      bg: '#FEE2E2',
      fg: '#B91C1C',
      weight: 220
    };
    if (due === today) return {
      text: '\u4ECA\u65E5\u307E\u3067',
      bg: '#FEF3C7',
      fg: '#92400E',
      weight: 180
    };
    return {
      text: due,
      bg: '#E0F2FE',
      fg: '#0369A1',
      weight: 40
    };
  };
  const score = t => {
    const pri = priorityMeta(t.dailyPriority);
    const due = dueMeta(t.dueDate);
    const est = Number(t.estimate || 5);
    const quickBoost = est <= 5 ? 35 : est <= 10 ? 18 : 0;
    const ts = timeStatus(t.scheduledTime, now);
    const timeBoost = ts === 'past' ? 260 : ts === 'now' ? 230 : ts === 'soon' ? 160 : ts === 'upcoming' ? 60 : 0;
    const statusBoost = t.status === 'doing' ? 1000 : 0;
    return statusBoost + pri.weight * 100 + (due?.weight || 0) + timeBoost + quickBoost - est;
  };
  const current = [...tasks.filter(isActionableTask)].sort((a, b) => score(b) - score(a))[0];
  if (!current) return React.createElement("div", {
    className: "focus-card",
    style: {
      textAlign: 'center'
    }
  }, React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 16
    }
  }, "\u2728"), React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--text-2)',
      fontFamily: 'var(--font-serif)',
      fontWeight: 500
    }
  }, "\u3059\u3079\u3066\u5B8C\u4E86 \u2014 \u4ECA\u65E5\u306F\u3053\u3053\u307E\u3067\u6574\u3063\u3066\u3044\u307E\u3059"));
  const type = typeMeta(current.type);
  const est = estMeta(current.estimate);
  const pri = priorityMeta(current.dailyPriority);
  const due = dueMeta(current.dueDate);
  return React.createElement("div", {
    className: "focus-card"
  }, React.createElement("p", {
    style: {
      fontSize: 11,
      color: 'var(--accent)',
      marginBottom: 16,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase'
    }
  }, "\u4ECA\u3060\u3051\u3053\u308C"), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 12,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    className: "tag",
    style: {
      background: pri.color + '22',
      color: pri.color
    }
  }, pri.label), React.createElement("span", {
    className: "tag",
    style: {
      background: type.dot + '18',
      color: type.dot
    }
  }, type.label), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, est.label), due && React.createElement("span", {
    className: "tag",
    style: {
      background: due.bg,
      color: due.fg
    }
  }, due.text), React.createElement(TimeBadge, {
    scheduledTime: current.scheduledTime,
    now: now
  })), React.createElement("p", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      fontFamily: 'var(--font-serif)',
      color: current.status === 'hold' ? 'var(--stuck-fg)' : 'var(--text)',
      lineHeight: 1.45,
      marginBottom: 10
    }
  }, current.title), React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--text-3)',
      margin: '0 0 20px',
      fontWeight: 600
    }
  }, current.status === 'doing' ? '\u3053\u308C\u306F\u3082\u3046\u7740\u624B\u4E2D\u3067\u3059\u3002\u7D42\u308F\u3063\u305F\u3089\u5B8C\u4E86\u306B\u3057\u307E\u3057\u3087\u3046\u3002' : current.status === 'hold' ? '\u4E00\u65E6\u4FDD\u7559\u306B\u3057\u305F\u30BF\u30B9\u30AF\u3067\u3059\u3002\u52D5\u3051\u305D\u3046\u306A\u3089\u7740\u624B\u306B\u623B\u305B\u307E\u3059\u3002' : '\u4ECA\u306E\u4E00\u624B\u306F\u3053\u308C\u3002\u5C0F\u3055\u304F\u7247\u3065\u3051\u307E\u3057\u3087\u3046\u3002'), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-green",
    onClick: () => onComplete(current.id)
  }, React.createElement(Check, {
    size: 15
  }), "\u5B8C\u4E86"), current.status !== 'doing' && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onDoing(current.id)
  }, React.createElement(Play, {
    size: 14
  }), "\u7740\u624B"), current.status !== 'hold' && React.createElement("button", {
    className: "btn-rose",
    onClick: () => onHold(current.id)
  }, React.createElement(AlertCircle, {
    size: 14
  }), "\u4FDD\u7559"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onExit
  }, "\u4E00\u89A7\u3092\u898B\u308B")), (onStartTimer || onStartTally) && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 12,
      paddingTop: 12,
      borderTop: '1px dashed var(--border)'
    }
  }, onStartTimer && estimateMinutes(current) > 0 && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTimer({ ...current, general: true }),
    style: { fontSize: 12 }
  }, "\u23F1 " + estimateMinutes(current) + "\u5206\u3067\u958B\u59CB"), onStartTally && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => onStartTally({ ...current, general: true }),
    style: { fontSize: 12 }
  }, "\uD83D\uDD22 \u4EF6\u6570\u3067\u8A08\u6E2C" + (current.targetCount ? ` (\u524D\u56DE ${current.targetCount})` : '')), running && running.taskId === current.id && React.createElement("span", {
    style: { fontSize: 11, color: 'var(--accent)', fontWeight: 700, alignSelf: 'center' }
  }, running.mode === 'tally' ? `\u8A08\u6E2C\u4E2D: ${running.currentCount || 0}/${running.targetCount}\u4EF6` : '\u8A08\u6E2C\u4E2D')));
}
function BulkAddBox({
  onBulkAdd
}) {
  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState('');
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  if (!open) return React.createElement("button", {
    className: "btn-sm",
    onClick: () => setOpen(true),
    style: {
      marginTop: 8
    }
  }, "📋 まとめて追加（1行=1タスク）");
  return React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'grid',
      gap: 8
    }
  }, React.createElement("textarea", {
    className: "inp",
    autoFocus: true,
    value: text,
    onChange: e => setText(e.target.value),
    rows: 4,
    placeholder: "牛乳を買う\n洗濯を干す\n書類を出す\n（1行が1タスクになります。種類・優先度・分は上で選んだものが付きます）",
    style: {
      resize: 'vertical',
      fontSize: 12,
      lineHeight: 1.7
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      setOpen(false);
      setText('');
    }
  }, "キャンセル"), React.createElement("button", {
    className: "btn-dark",
    disabled: !lines.length,
    onClick: () => {
      if (!lines.length) return;
      onBulkAdd(lines);
      setText('');
      setOpen(false);
    },
    style: {
      padding: '7px 16px',
      fontSize: 12,
      opacity: lines.length ? 1 : .45
    }
  }, React.createElement(Plus, {
    size: 13
  }), lines.length ? `${lines.length}件追加` : "追加")));
}
function DailyScheduledTaskSection({ tasks, onSave, onRemove, onPromote }) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState({ id: '', title: '', dueDate: '', scheduleLeadDays: '1' });
  const reset = () => setDraft({ id: '', title: '', dueDate: '', scheduleLeadDays: '1' });
  const valid = dailySchedulePatch(draft.title, draft.dueDate, draft.scheduleLeadDays);
  const fieldStyle = { width: '100%', minWidth: 0, boxSizing: 'border-box' };
  return React.createElement('section', { className: 'card', style: { overflow: 'hidden', borderLeft: '5px solid #16A34A' } },
    React.createElement('button', {
      type: 'button', 'aria-expanded': open, onClick: () => setOpen(value => !value),
      style: { width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '13px 16px', cursor: 'pointer', userSelect: 'none', background: 'rgba(148,163,184,.07)', border: 'none', borderRadius: 0, boxShadow: 'none', color: 'var(--text)', fontFamily: 'inherit', textAlign: 'left' }
    }, React.createElement('span', { style: { color: 'var(--text-3)', lineHeight: 1, flexShrink: 0 } }, React.createElement(open ? ChevronDown : ChevronRight, { size: 16 })),
    React.createElement('span', { style: { flex: 1, minWidth: 0 } },
      React.createElement('span', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
        React.createElement('span', { style: { fontWeight: 800, fontSize: 15, color: 'var(--text)', fontFamily: 'var(--font-serif)' } }, '予定タスク'),
        React.createElement('span', { className: 'tag', style: { background: 'rgba(148,163,184,.16)', color: 'var(--text-2)' } }, 'でいとり')),
      React.createElement('span', { style: { display: 'block', fontSize: 11, color: 'var(--text-3)', margin: '3px 0 0', fontWeight: 600 } }, '先の用事をここに入れて、予定が近づいたら日常へ')),
    React.createElement('span', { style: { flexShrink: 0, fontSize: 11, fontWeight: 700, color: tasks.length ? 'var(--text-2)' : 'var(--done)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 99, padding: '3px 9px' } }, '待機 ', tasks.length)),
    open && React.createElement('div', { style: { padding: '0 16px 16px', borderTop: '1.5px solid var(--border)', display: 'grid', gap: 0 } },
      tasks.length === 0 && React.createElement('p', { style: { textAlign: 'center', padding: '18px 0', margin: '12px 0', color: 'var(--text-3)', fontSize: 12 } }, '待機中の予定はありません。'),
      [...tasks].sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || '') || (a.createdAt || 0) - (b.createdAt || 0)).map(task => React.createElement('div', {
        key: task.id, style: { display: 'grid', gap: 6, padding: '10px 6px', margin: '0 -6px', borderRadius: 8, minWidth: 0 }
      }, React.createElement('span', { style: { fontSize: 13, fontWeight: 650, lineHeight: 1.45, color: 'var(--text)', overflowWrap: 'anywhere' } }, task.title),
      React.createElement('span', { style: { fontSize: 12, color: 'var(--text-2)', overflowWrap: 'anywhere' } }, '予定日 ', task.dueDate, ' ・ ', task.scheduleLeadDays === 'manual' ? '手動のみ' : task.reservedDate + 'から日常へ'),
      React.createElement('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
        React.createElement('button', { type: 'button', className: 'btn-dark', style: { padding: '5px 12px', fontSize: 11 }, onClick: () => { onPromote(task.id); if (draft.id === task.id) reset(); } }, '今やる'),
        React.createElement('button', { type: 'button', className: 'btn-sm', style: { padding: '2px 6px', fontSize: 11, color: 'var(--text-3)' }, onClick: () => setDraft({ id: task.id, title: task.title, dueDate: task.dueDate, scheduleLeadDays: String(task.scheduleLeadDays ?? '1') }) }, '編集'),
        React.createElement('button', { type: 'button', className: 'btn-sm', style: { padding: '2px 6px', fontSize: 11, color: 'var(--text-3)' }, onClick: () => { onRemove(task.id); if (draft.id === task.id) reset(); } }, '削除')))),
      React.createElement('form', { onSubmit: event => { event.preventDefault(); if (valid) { onSave(draft.id, valid); reset(); } }, style: { display: 'grid', gap: 10, minWidth: 0, marginTop: 10, background: 'var(--surface-2)', borderRadius: 12, padding: 14, border: '1.5px solid var(--border)' } },
        React.createElement('label', { style: { display: 'grid', gap: 4, fontSize: 12 } }, 'タスク名', React.createElement('input', { className: 'inp', required: true, value: draft.title, onChange: event => setDraft(prev => ({ ...prev, title: event.target.value })), style: fieldStyle })),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 8 } },
          React.createElement('label', { style: { display: 'grid', gap: 4, minWidth: 0, fontSize: 12 } }, '予定日', React.createElement('input', { type: 'date', className: 'inp', required: true, value: draft.dueDate, onChange: event => setDraft(prev => ({ ...prev, dueDate: event.target.value })), style: fieldStyle })),
          React.createElement('label', { style: { display: 'grid', gap: 4, minWidth: 0, fontSize: 12 } }, '日常に出すタイミング', React.createElement('select', { className: 'inp', value: draft.scheduleLeadDays, onChange: event => setDraft(prev => ({ ...prev, scheduleLeadDays: event.target.value })), style: fieldStyle }, DAILY_SCHEDULE_OPTIONS.map(([value, label]) => React.createElement('option', { key: value, value }, label))))),
        valid && React.createElement('span', { style: { fontSize: 12, color: 'var(--text-2)' } }, valid.scheduleLeadDays === 'manual' ? '「今やる」を押すまで待機します。' : valid.reservedDate <= dailyScheduleDate() ? '保存すると日常タスクに表示されます。' : valid.reservedDate + 'から日常タスクに表示されます。'),
        React.createElement('div', { style: { display: 'flex', gap: 8 } }, React.createElement('button', { type: 'submit', className: 'btn-dark', style: { marginLeft: 'auto', padding: '7px 16px', fontSize: 12, opacity: valid ? 1 : .45 }, disabled: !valid }, React.createElement(Plus, { size: 13 }), draft.id ? '予定を保存' : '予定を追加'), draft.id && React.createElement('button', { type: 'button', className: 'btn-sm', style: { padding: '2px 6px', fontSize: 11, color: 'var(--text-3)' }, onClick: reset }, 'キャンセル')))));
}
function GeneralTaskSection({
  tasks,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove,
  onClearDone,
  onQuickAdd,
  onBulkAdd,
  quickTasks,
  quickOpen,
  onToggleQuick,
  setOpen = false,
  onToggleSet,
  templateSets = [],
  onApplySet,
  typeMeta,
  estMeta,
  now,
  dailyMode = false
}) {
  const [editingTaskId, setEditingTaskId] = React.useState(null);
  const [draftTaskTitle, setDraftTaskTitle] = React.useState('');
  const dailyPriorityMeta = id => DAILY_TASK_PRIORITIES.find(p => p.id === id) || DAILY_TASK_PRIORITIES[2];
  const taskTypes = dailyMode ? DAILY_TASK_TYPES : GENERAL_TASK_TYPES;
  const formDefaultType = dailyMode ? 'home' : 'docs';
  const startTitleEdit = task => {
    setEditingTaskId(task.id);
    setDraftTaskTitle(task.title);
  };
  const commitTitleEdit = task => {
    const title = draftTaskTitle.trim();
    if (title && title !== task.title) onUpdate(task.id, {
      title
    });
    setEditingTaskId(null);
    setDraftTaskTitle('');
  };
  const presets = quickTasks || (dailyMode ? QUICK_DAILY_TASKS : QUICK_GENERAL_TASKS);
  const openTasks = tasks.filter(t => t.status !== 'done');
  const doneTasks = tasks.filter(t => t.status === 'done');
  const sortedOpen = [...openTasks].sort((a, b) => {
    if (!!a.closer !== !!b.closer) return a.closer ? 1 : -1;
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (dailyMode) {
      const pa = dailyPriorityMeta(a.dailyPriority).weight;
      const pb = dailyPriorityMeta(b.dailyPriority).weight;
      if (pa !== pb) return pb - pa;
    }
    const stateA = a.status === 'doing' ? 0 : a.status === 'hold' ? 2 : 1;
    const stateB = b.status === 'doing' ? 0 : b.status === 'hold' ? 2 : 1;
    return stateA !== stateB ? stateA - stateB : (a.createdAt || 0) - (b.createdAt || 0);
  });
  const dueLabel = due => {
    if (!due) return null;
    const today = todayStr();
    if (due < today) return {
      text: '期限 ' + due,
      bg: '#FEE2E2',
      fg: '#991B1B'
    };
    if (due === today) return {
      text: '今日まで',
      bg: '#FEF3C7',
      fg: '#92400E'
    };
    return {
      text: due,
      bg: '#EDE9FE',
      fg: '#4C1D95'
    };
  };
  const row = task => {
    const type = typeMeta(task.type);
    const est = estMeta(task.estimate);
    const dailyPriority = dailyPriorityMeta(task.dailyPriority);
    const due = dueLabel(task.dueDate);
    const isDone = task.status === 'done';
    const isDoing = task.status === 'doing';
    const isHold = task.status === 'hold';
    const holdUntilDate = task.holdUntilDate || nextWorkdayStr();
    return React.createElement("li", {
      key: task.id,
      "data-task-row": task.id,
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
        padding: '10px 6px',
        borderRadius: 8,
        background: isHold ? 'rgba(148,163,184,.08)' : 'transparent',
        margin: '0 -6px'
      }
    }, React.createElement("button", {
      onClick: () => onUpdate(task.id, {
        status: isDone ? 'todo' : 'done',
        completedAt: isDone ? null : Date.now()
      }),
      className: 'check-circle' + (isDone ? ' done' : ''),
      style: {
        marginTop: 1
      },
      title: isDone ? '未完了に戻す' : '完了にする'
    }, isDone && React.createElement(Check, {
      size: 11,
      color: "#fff"
    }), isDoing && !isDone && React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: 'var(--accent)',
        display: 'block'
      }
    })), React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        flexWrap: 'wrap'
      }
    }, React.createElement("span", {
      className: "tag",
      style: {
        background: type.dot + '18',
        color: type.dot,
        fontSize: 10
      }
    }, type.label), dailyMode && React.createElement("span", {
      className: "tag",
      style: {
        background: dailyPriority.color + '18',
        color: dailyPriority.color,
        fontSize: 10,
        border: '1px solid ' + dailyPriority.color + '35'
      }
    }, dailyPriority.label), task.closer && React.createElement("span", {
      className: "tag",
      title: "締めタスク: 他が全部終わってから提案されます",
      style: {
        background: 'rgba(15,118,110,.12)',
        color: '#0F766E',
        fontSize: 10,
        border: '1px solid rgba(15,118,110,.3)'
      }
    }, "🌙 締め"), editingTaskId === task.id ? React.createElement("input", {
      autoFocus: true,
      value: draftTaskTitle,
      onChange: e => setDraftTaskTitle(e.target.value),
      onKeyDown: e => {
        if (e.key === 'Enter') commitTitleEdit(task);
        if (e.key === 'Escape') {
          setEditingTaskId(null);
          setDraftTaskTitle('');
        }
      },
      // 欄外タップで編集終了。ただし同じ行内(種別・分・期限セレクト等)への移動では閉じない
      onBlur: e => {
        const next = e.relatedTarget;
        if (next && next.closest && next.closest(`[data-task-row="${task.id}"]`)) return;
        commitTitleEdit(task);
      },
      className: "inp",
      style: {
        flex: '1 1 12rem',
        minWidth: '9rem',
        padding: '4px 8px',
        fontSize: 13,
        fontWeight: 600
      }
    }) : React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: isDone ? 400 : 650,
        lineHeight: 1.45,
        color: isDone || isHold ? 'var(--text-3)' : 'var(--text)',
        textDecoration: isDone ? 'line-through' : 'none',
        textDecorationColor: 'var(--text-3)'
      },
      onDoubleClick: () => startTitleEdit(task),
      title: '\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u30BF\u30B9\u30AF\u540D\u7DE8\u96C6'
    }, task.title), editingTaskId !== task.id && React.createElement("button", {
      className: "btn-sm",
      onClick: () => startTitleEdit(task),
      style: {
        padding: '2px 6px',
        opacity: .58,
        fontSize: 10
      }
    }, "\u7DE8\u96C6"), due && React.createElement("span", {
      className: "time-tag",
      style: {
        background: due.bg,
        color: due.fg
      }
    }, due.text), isDone && task.completedAt && React.createElement("span", {
      style: {
        fontSize: 10,
        color: 'var(--done)',
        fontWeight: 700,
        background: 'rgba(22,163,74,.10)',
        borderRadius: 6,
        padding: '1px 6px',
        marginLeft: 'auto'
      },
      title: '\u5B8C\u4E86\u6642\u523B'
    }, "\u2713 ", formatHHMM(task.completedAt)), React.createElement("span", {
      style: {
        fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600,
      marginLeft: isDone && task.completedAt ? 0 : 'auto'
    }
    }, est.label), isHold && React.createElement("span", {
      className: "tag",
      style: {
        background: 'rgba(148,163,184,.14)',
        color: 'var(--text-3)',
        border: '1px solid var(--border)',
        fontSize: 10
      }
    }, "保留"), isHold && React.createElement("span", {
      className: "tag",
      style: {
        background: 'rgba(108,62,248,.08)',
        color: 'var(--accent)',
        border: '1px solid var(--border)',
        fontSize: 10
      }
    }, holdUntilDate, "再開")), editingTaskId === task.id && React.createElement("div", {
      onBlur: e => {
        const next = e.relatedTarget;
        if (next && next.closest && next.closest(`[data-task-row="${task.id}"]`)) return;
        commitTitleEdit(task);
      },
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 5,
        flexWrap: 'wrap'
      }
    }, React.createElement("select", {
      value: task.type || formDefaultType,
      onChange: e => onUpdate(task.id, {
        type: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '3px 8px',
        fontSize: 11
      },
      title: "カテゴリを変更"
    }, taskTypes.map(tt => React.createElement("option", {
      key: tt.id,
      value: tt.id
    }, tt.label))), dailyMode && React.createElement("select", {
      value: task.dailyPriority || 'normal',
      onChange: e => onUpdate(task.id, {
        dailyPriority: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '3px 8px',
        fontSize: 11
      },
      title: "緊急度を変更"
    }, DAILY_TASK_PRIORITIES.map(pri => React.createElement("option", {
      key: pri.id,
      value: pri.id
    }, pri.label))), React.createElement("select", {
      value: task.estimate || '5',
      onChange: e => onUpdate(task.id, {
        estimate: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '3px 8px',
        fontSize: 11
      },
      title: "目安時間を変更"
    }, ESTIMATES.map(es => React.createElement("option", {
      key: es.id,
      value: es.id
    }, es.label))), React.createElement("input", {
      type: "date",
      value: task.dueDate || '',
      onChange: e => onUpdate(task.id, {
        dueDate: e.target.value || null
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '3px 8px',
        fontSize: 11
      },
      title: "期限を変更"
    }), React.createElement("button", {
      className: "btn-sm",
      onClick: () => commitTitleEdit(task),
      style: {
        marginLeft: 'auto',
        color: 'var(--accent)'
      }
    }, "閉じる")), !isDone && React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 5,
        flexWrap: 'wrap'
      }
    }, task.status !== 'doing' && React.createElement("button", {
      className: "btn-sm",
      onClick: () => onUpdate(task.id, {
        status: 'doing'
      })
    }, "\u7740\u624B"), task.status === 'doing' && React.createElement("button", {
      className: "btn-sm",
      onClick: () => onUpdate(task.id, {
        status: 'todo'
      })
    }, "\u4E2D\u65AD"), task.status !== 'hold' ? React.createElement("button", {
      className: "btn-sm",
      onClick: () => onUpdate(task.id, {
        status: 'hold',
        holdUntilDate: nextWorkdayStr(),
        holdCreatedWorkday: todayStr()
      })
    }, "\u4FDD\u7559") : React.createElement(React.Fragment, null, React.createElement("input", {
      type: "date",
      value: holdUntilDate,
      onChange: e => onUpdate(task.id, {
        holdUntilDate: e.target.value || nextWorkdayStr()
      }),
      className: "inp",
      title: "この日になったら自動で再開",
      style: {
        width: 'auto',
        padding: '3px 8px',
        fontSize: 11
      }
    }), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onUpdate(task.id, {
        status: 'todo',
        holdUntilDate: null,
        holdCreatedWorkday: null
      })
    }, "\u623B\u3059")), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(task.id),
      style: {
        marginLeft: 'auto',
        opacity: .55
      }
    }, "\u524A\u9664"))));
  };
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: dailyMode ? 0 : 22,
      overflow: 'hidden',
      borderLeft: dailyMode ? '5px solid #16A34A' : '5px solid #94A3B8'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '13px 16px',
      cursor: 'pointer',
      userSelect: 'none',
      background: 'rgba(148,163,184,.07)'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      lineHeight: 1,
      flexShrink: 0,
      transition: 'transform .15s',
      transform: open ? 'rotate(0deg)' : 'rotate(-90deg)'
    }
  }, React.createElement(ChevronDown, {
    size: 16
  })), React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: 15,
      color: 'var(--text)',
      fontFamily: 'var(--font-serif)'
    }
  }, dailyMode ? "\u65E5\u5E38\u30BF\u30B9\u30AF" : "\u3059\u304D\u307E\u30BF\u30B9\u30AF"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(148,163,184,.16)',
      color: 'var(--text-2)'
    }
  }, dailyMode ? "\u3067\u3044\u3068\u308A" : "\u60A3\u8005\u5916")), React.createElement("p", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      margin: '3px 0 0',
      fontWeight: 600
    }
  }, dailyMode ? "\u751F\u6D3B\u306E\u7528\u4E8B\u3092\u3053\u3053\u306B\u5165\u308C\u3066\u3001\u4ECA\u3067\u304D\u308B\u4E00\u624B\u306B\u5206\u3051\u308B" : "\u60A3\u8005\u30BF\u30B9\u30AF\u304C\u843D\u3061\u7740\u3044\u305F\u6642\u306B\u62FE\u3046\u4F4E\u512A\u5148\u306E\u68DA")), React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: openTasks.length ? 'var(--text-2)' : 'var(--done)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '3px 9px'
    }
  }, "\u672A ", openTasks.length, doneTasks.length > 0 && ' / 済 ' + doneTasks.length)), open && React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      borderTop: '1.5px solid var(--border)'
    }
  }, tasks.length === 0 && React.createElement("p", {
    style: {
      textAlign: 'center',
      padding: '18px 0',
      fontSize: 12,
      color: 'var(--text-3)'
    }
  }, dailyMode ? "\u3053\u3053\u304C\u3067\u3044\u3068\u308A\u306E\u672C\u4F53\u3002\u307E\u305A1\u3064\u66F8\u3044\u3066\u307F\u307E\u3057\u3087\u3046" : "\u30EC\u30BB\u30D7\u30C8\u3001\u7D39\u4ECB\u72B6\u3001\u81EA\u5DF1\u7814\u947D\u306A\u3069\u3092\u3053\u3053\u306B\u7F6E\u3051\u307E\u3059"), React.createElement("ul", {
    className: "task-list",
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, sortedOpen.map(row), doneTasks.map(row)), doneTasks.length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: 4
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onClearDone,
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      gap: 4,
      opacity: .7,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '3px 10px'
    }
  }, "\u5B8C\u4E86\u6E08\u307F\u3092\u6D88\u3059 (", doneTasks.length, ")")), React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onToggleQuick,
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, quickOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u3088\u304F\u4F7F\u3046 (", presets.length, ")"), quickOpen && React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 700,
      marginRight: 2
    }
  }, "\u8FFD\u52A0:"), quickOpen && presets.map(q => {
    const type = typeMeta(q.type);
    return React.createElement("button", {
      key: q.id || q.title,
      className: "set-chip",
      onClick: () => onQuickAdd(q),
      title: q.title + 'を追加',
      style: {
        borderColor: type.dot + '55',
        color: type.dot,
        background: type.dot + '10'
      }
    }, "+ ", q.title, " ", React.createElement("span", {
      style: {
        opacity: .58,
        fontSize: 10
      }
    }, q.estimate, "\u5206"));
  })), templateSets.length > 0 && React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onToggleSet,
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      border: '1px solid var(--border)',
      borderRadius: 99,
      padding: '4px 10px'
    }
  }, setOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "セット (", templateSets.length, ")"), setOpen && React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 700,
      marginRight: 2
    }
  }, "展開:"), setOpen && templateSets.map(set => React.createElement("button", {
    key: set.id || set.name,
    className: "set-chip",
    onClick: () => onApplySet && onApplySet(set),
    title: set.name + 'を展開'
  }, "+ ", set.name, " ", React.createElement("span", {
    style: {
      opacity: .58,
      fontSize: 10
    }
  }, set.items?.length || 0, "件")))), React.createElement("div", {
    style: {
      marginTop: 10,
      background: 'var(--surface-2)',
      borderRadius: 12,
      padding: 14,
      border: '1.5px solid var(--border)'
    }
  }, React.createElement("input", {
    value: form.title || '',
    onChange: e => setForm({
      ...form,
      title: e.target.value
    }),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    placeholder: dailyMode ? "\u65E5\u5E38\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0 (\u4F8B: \u6D17\u6FEF\u6A5F\u3092\u56DE\u3059\u3001LINE\u8FD4\u3059\u3001\u85AC\u98F2\u3080)" : "\u3059\u304D\u307E\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0 (\u4F8B: \u8FD4\u623B\u78BA\u8A8D\u3001\u7D39\u4ECB\u72B6\u4E0B\u66F8\u304D)",
    className: "inp",
    style: {
      marginBottom: 10
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 10
    }
  }, taskTypes.map(tt => React.createElement("button", {
    key: tt.id,
    onClick: () => setForm({
      ...form,
      type: tt.id
    }),
    className: "tag",
    style: {
      background: (form.type || formDefaultType) === tt.id ? tt.dot : 'var(--surface)',
      color: (form.type || formDefaultType) === tt.id ? '#fff' : tt.dot,
      border: '1.5px solid ' + tt.dot + '40',
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: (form.type || formDefaultType) === tt.id ? '0 3px 10px ' + tt.dot + '40' : 'none'
    }
  }, tt.label))), dailyMode && React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 10
    }
  }, DAILY_TASK_PRIORITIES.map(pri => React.createElement("button", {
    key: pri.id,
    onClick: () => setForm({
      ...form,
      dailyPriority: pri.id
    }),
    className: "tag",
    style: {
      background: (form.dailyPriority || 'normal') === pri.id ? pri.color : 'var(--surface)',
      color: (form.dailyPriority || 'normal') === pri.id ? '#fff' : pri.color,
      border: '1.5px solid ' + pri.color + '40',
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: (form.dailyPriority || 'normal') === pri.id ? '0 3px 10px ' + pri.color + '40' : 'none'
    }
  }, pri.label))), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      alignItems: 'center'
    }
  }, ESTIMATES.map(e => React.createElement("button", {
    key: e.id,
    onClick: () => setForm({
      ...form,
      estimate: e.id
    }),
    className: "tag",
    style: {
      background: (form.estimate || '5') === e.id ? 'var(--accent)' : 'var(--surface)',
      color: (form.estimate || '5') === e.id ? '#fff' : 'var(--text-2)',
      border: '1.5px solid var(--border)',
      cursor: 'pointer',
      fontSize: 11,
      padding: '4px 10px',
      transition: 'all .12s',
      boxShadow: (form.estimate || '5') === e.id ? '0 3px 10px rgba(108,62,248,.30)' : 'none'
    }
  }, e.label)), React.createElement("input", {
    type: "date",
    value: form.dueDate || '',
    onChange: e => setForm({
      ...form,
      dueDate: e.target.value
    }),
    className: "inp",
    style: {
      width: 'auto',
      padding: '3px 8px',
      fontSize: 12,
      marginLeft: 4
    }
  }), form.dueDate && React.createElement("button", {
    onClick: () => setForm({
      ...form,
      dueDate: ''
    }),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 2,
      opacity: .6,
      lineHeight: 1
    }
  }, React.createElement(X, {
    size: 12,
    color: "var(--text-2)"
  })), React.createElement("button", {
    className: "btn-dark",
    onClick: onAdd,
    style: {
      marginLeft: 'auto',
      padding: '7px 16px',
      fontSize: 12
    }
  }, React.createElement(Plus, {
    size: 13
  }), "\u8FFD\u52A0")), dailyMode && onBulkAdd && React.createElement(BulkAddBox, {
    onBulkAdd: onBulkAdd
  }))));
}
function GasConfigDialog({
  config,
  onSave,
  onCancel
}) {
  const {
    useState
  } = React;
  const cfg = normalizeGasConfig(config);
  const [url, setUrl] = useState(cfg.url || '');
  const [secret, setSecret] = useState(cfg.secret || '');
  const saveSettings = () => onSave(normalizeGasConfig({
    url: url.trim(),
    secret: secret.trim()
  }));
  return React.createElement("div", {
    className: "dialog-bg",
    onClick: onCancel
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation()
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text)',
      margin: '0 0 6px'
    }
  }, "Google Apps Script \u8A2D\u5B9A"), React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--text-3)',
      margin: '0 0 18px',
      lineHeight: 1.7
    }
  }, "GAS\u3092\u30C7\u30D7\u30ED\u30A4\u3057\u3066\u767A\u884C\u3055\u308C\u305FURL\u3068\u3001\u30B3\u30FC\u30C9\u5185\u306ESECRET\u3068\u540C\u3058\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u3053\u306E\u7AEF\u672B\u306ElocalStorage\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002"), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 5
    }
  }, "GAS\u30A6\u30A7\u30D6\u30A2\u30D7\u30EAURL"), React.createElement("input", {
    value: url,
    onChange: e => setUrl(e.target.value),
    placeholder: "https://script.google.com/macros/s/XXXXX/exec",
    className: "inp",
    style: {
      marginBottom: 14,
      fontFamily: 'monospace',
      fontSize: 12
    }
  }), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 5
    }
  }, "\u30B7\u30FC\u30AF\u30EC\u30C3\u30C8\u30AD\u30FC"), React.createElement("input", {
    value: secret,
    onChange: e => setSecret(e.target.value),
    type: "password",
    placeholder: "GAS\u30B3\u30FC\u30C9\u306ESECRET\u3068\u540C\u3058\u5024",
    className: "inp",
    style: {
      marginBottom: 14
    }
  }), React.createElement("div", {
    style: {
      background: 'var(--surface-2)',
      borderRadius: 10,
      padding: '10px 14px',
      marginBottom: 18,
      fontSize: 12,
      color: 'var(--text-2)',
      border: '1px solid var(--border)'
    }
  }, React.createElement("strong", null, "\u30C7\u30D7\u30ED\u30A4\u8A2D\u5B9A:"), " \u5B9F\u884C\u30E6\u30FC\u30B6\u30FC: \u81EA\u5206 / \u30A2\u30AF\u30BB\u30B9: ", React.createElement("strong", null, "\u5168\u54E1(\u533F\u540D)")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onCancel,
    style: {
      fontSize: 13
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), React.createElement("button", {
    className: "btn-dark",
    onClick: saveSettings,
    disabled: !url.trim() || !secret.trim(),
    style: {
      opacity: !url.trim() || !secret.trim() ? .4 : 1
    }
  }, "\u4FDD\u5B58"))));
}
const normalizePlanner = value => ({
  stillRecords: value?.stillRecords || {},
  roundsOffDay: typeof value?.roundsOffDay === 'string' ? value.roundsOffDay : '',
  inbox: typeof value?.inbox === 'string' ? value.inbox : '',
  note: typeof value?.note === 'string' ? value.note : '',
  date: value?.date || '',
  adjust: value?.adjust !== false,
  samples: value?.samples || {}
});
const timingKey = t => [t.general ? 'general' : 'patient', t.type, estimateMinutes(t)].join('/');
const plannedMinutes = (t, planner) => {
  const base = estimateMinutes(t);
  if (!planner.adjust || t.chartTask || !base) return base;
  const data = planner.samples[timingKey(t)];
  if (!Array.isArray(data) || data.length < 3) return base;
  const sorted = [...data].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return Math.max(1, Math.round((sorted[mid] + sorted[sorted.length - 1 - mid]) / 2));
};
const assignmentStart = p => p.review?.start || (Number(p.createdAt) > 0 ? dateStrFromDate(new Date(Number(p.createdAt))) : '');
const reviewDue = p => {
  if (p.review?.next) return p.review.next <= todayStr();
  const day = hospitalDayForDate(assignmentStart(p));
  return [30, 60, 100].some(n => day >= n && (p.review?.lastDay || 0) < n);
};
const reviewFields = [
  ['goal', '最終目標'], ['barrier', '現在の障壁'], ['issues', '課題ごとの現状と次の行動'],
  ['waiting', '返事待ち・依頼先'], ['why', '判断の経緯'], ['action', '今日の一手'],
  ['change', '前回から何が変わった？'], ['stalled', '何が止まったまま？'], ['progress', '今週、何が進めば前進？']
];
function PlannerDialog({ patient, planner, patch, stale, markReviewed, saveReview, transfer, close }) {
  const h = React.createElement;
  const [draft, setDraft] = React.useState(() => patient ? {
    ...patient.review, start: assignmentStart(patient), next: patient.review?.next || ''
  } : {});
  const initial = React.useRef(draft).current;
  const requestClose = async () => {
    const changed = patient && ['start', 'next', ...reviewFields.map(([key]) => key)]
      .some(key => (draft[key] || '') !== (initial[key] || ''));
    if (!changed || await appConfirm({
      title: '保存せずに閉じますか？',
      message: '今回の変更は失われます。残す場合は編集に戻って下書きを保存してください。',
      confirmText: '保存せず閉じる',
      cancelText: '編集に戻る'
    })) close();
  };
  const grid = { display: 'grid', gap: 10, minWidth: 0, overflowWrap: 'anywhere' };
  const card = { ...grid, ...patientPanelStyle };
  const button = (label, onClick) => h('button', {
    type: 'button', className: 'btn-sm', onClick,
    style: { ...patientToolStyle, minHeight: 36, fontSize: 13, color: 'var(--accent)' }
  }, label);
  const field = (label, value, change, date = false) => h('label', { key: label, style: { ...grid, gap: 4 } }, label,
    h(date ? 'input' : 'textarea', {
      className: 'inp', type: date ? 'date' : undefined, rows: 2, value: value || '',
      style: { width: '100%', minWidth: 0, boxSizing: 'border-box', fontSize: 16, resize: 'vertical' },
      onChange: e => change(e.target.value)
    }));
  const edit = (key, label, date) => field(label, draft[key], value => setDraft(prev => ({ ...prev, [key]: value })), date);
  const day = hospitalDayForDate(draft.start);
  const history = patient?.review?.history || [];
  const commit = archive => {
    if (draft.start && !day) return;
    const { history: ignored, ...snapshot } = draft;
    saveReview({
      ...snapshot,
      ...(archive ? {
        change: '', stalled: '', progress: '', lastDay: day,
        next: draft.next && draft.next > todayStr() ? draft.next : addDaysStr(todayStr(), 7),
        history: [{ ...snapshot, at: Date.now() }, ...history]
      } : { history })
    });
  };
  return h('div', {
    className: 'dialog-bg',
    onClick: e => { if (patient && e.target === e.currentTarget) requestClose(); }
  }, h('div', {
    className: 'dialog', role: 'dialog', 'aria-modal': true,
    style: { ...grid, ...patientDialogStyle, gridTemplateRows: 'auto minmax(0, 1fr)' }
  }, h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 } },
    h('strong', null, patient ? '🧭 作戦会議 ｜ ' + patient.name : '🗂 整理メモ'),
    h('div', { style: { flexShrink: 0 } }, button('✕ 閉じる', requestClose))),
  h('div', { style: { ...grid, overflowY: 'auto', overscrollBehavior: 'contain', padding: 4 } },
  patient ? h(React.Fragment, null,
    h('div', { style: card }, edit('start', '担当開始日（初期値は患者登録日）', true),
      day ? '担当' + day + '日目' : draft.start ? '未来の日付は保存できません' : '開始日を設定できます',
      patient.discharge?.paused ? h('div', null, '退院調整　中止中') : (patient.discharge || patient.preDischargeDone || getPri(patient) === 'low') && h('div', null,
        '退院　' + [dischargeStatus(patient), patient.discharge?.destination, patient.discharge?.plannedDate && '退院予定 ' + patient.discharge.plannedDate, patient.discharge?.blocker && '⚠ ' + patient.discharge.blocker, patient.discharge?.next].filter(Boolean).join(' ｜ ')),
      h('details', null, h('summary', null, '未解決の問題・残タスクを確認'),
        ...(patient.problems || []).filter(p => !p.resolved).map(p => h('p', { key: p.id }, '・' + p.label)),
        ...(patient.tasks || []).filter(t => t.status !== 'done').map(t => h('p', { key: t.id }, '□ ' + t.title)))),
    ...reviewFields.map(([k, label]) => edit(k, label)),
    edit('next', '次の再評価日', true),
    h('small', null, '担当30・60・100日目が見直しの目安です。記録後は振り返り3欄を空にし、次回日が未指定・今日以前なら7日後に設定します。'),
    button('下書きを保存', () => commit(false)), button('会議を記録する', () => commit(true)),
    h('strong', null, 'これまでの作戦会議（' + history.length + '）'),
    ...history.map(entry => h('details', { key: entry.at, style: card },
      h('summary', null, new Date(entry.at).toLocaleString('ja-JP') + '　' + (entry.action || entry.goal || '振り返り')),
      ...reviewFields.filter(([k]) => entry[k]).map(([k, label]) => h('p', { key: k, style: { whiteSpace: 'pre-wrap' } }, label + '　' + entry[k]))))
  ) : h(React.Fragment, null,
    h('div', { style: card }, field('🧠 脳内退避 ｜ 1行に1件・自動保存', planner.inbox, inbox => patch({ inbox })),
      button('全行を一般タスクに移す', transfer)),
    h('div', { style: card }, field('🌙 明日の自分へ ｜ 自動保存', planner.note, note => patch({ note, date: todayStr() })),
      planner.note && button('引き継ぎを済ませる', () => patch({ note: '', date: '' }))),
    h('div', { style: card }, h('strong', null, '3日以上動きのないタスク（' + stale.length + '）'),
      '全体・保留を含む。確認すると3日間ここから外れます。',
      ...stale.map(t => h('div', { key: [t.patientId, t.id].join('/'), style: grid },
        (t.patientName || '一般') + ' ｜ ' + t.title + '（' + t.age + '日）', button('確認した', () => markReviewed(t))))),
    h('label', { style: card }, h('span', null, h('input', {
      type: 'checkbox', checked: planner.adjust, onChange: e => patch({ adjust: e.target.checked })
    }), ' タイマー実績で見積もりを補正'),
    h('small', null, '同じ区分・種類・設定分数で3件から直近9件の中央値を使用。カルテは対象外。実測 ' +
      Object.values(planner.samples).reduce((n, a) => n + a.length, 0) + '件を保持中。'))
  ))));
}
function RemainingTaskDialog({
  minutesFor,
  chartMinutes,
  setChartMinutes,
  roundsOff, setRoundsOff,
  remainingSummary,
  patientTasks,
  generalTasks,
  scheduledEvents,
  isDailyMode,
  typeMeta,
  generalTypeMeta,
  estMeta,
  onCompletePatient,
  onCompleteGeneral,
  onCompleteEvent,
  onClose
}) {
  const tasks = [...patientTasks, ...generalTasks];
  const totalMinutes = tasks.reduce((sum, task) => sum + minutesFor(task), 0);
  const upcomingEvents = [...scheduledEvents].filter(event => event.status !== 'done').sort((a, b) => (a.scheduledDate || '').localeCompare(b.scheduledDate || '') || (a.scheduledTime || '').localeCompare(b.scheduledTime || ''));
  const statusLabel = task => task.status === 'doing' ? '進行中' : task.status === 'stuck' ? '詰まり' : '';
  const renderTaskRow = (task, general = false) => {
    const meta = general ? generalTypeMeta(task.type) : typeMeta(task.type);
    const state = statusLabel(task);
    return React.createElement("li", {
      key: `${general ? 'general' : task.patientId || 'patient'}-${task.id}`,
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto',
        alignItems: 'center',
        gap: '4px 10px',
        padding: '9px 10px',
        borderRadius: 10,
        background: 'var(--surface-2)',
        border: '1px solid var(--border)'
      }
    }, React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 800,
        color: 'var(--text)',
        lineHeight: 1.45,
        overflowWrap: 'anywhere'
      }
    }, task.title || '名称なし'), React.createElement("div", {
      style: {
        marginTop: 2,
        color: 'var(--text-3)',
        fontSize: 10,
        fontWeight: 700,
        lineHeight: 1.4,
        overflowWrap: 'anywhere'
      }
    }, general ? isDailyMode ? '生活タスク' : 'すきまタスク' : React.createElement(React.Fragment, null, task.patientName || '患者タスク', task.patientSub && React.createElement("span", {
      className: "tag",
      style: { marginLeft: 5, padding: '1px 5px', background: 'rgba(100,116,139,.12)', color: '#64748B', fontSize: 8 }
    }, "サブ")))), React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 5,
        flexWrap: 'wrap',
        maxWidth: 200
      }
    }, state && React.createElement("span", {
      className: "tag",
      style: {
        background: state === '詰まり' ? 'rgba(239,68,68,.12)' : 'rgba(108,62,248,.12)',
        color: state === '詰まり' ? 'var(--stuck-fg)' : 'var(--accent)',
        fontSize: 9
      }
    }, state), task.scheduledTime && React.createElement("span", {
      className: "tag",
      style: {
        fontSize: 9
      }
    }, task.scheduledTime), React.createElement("span", {
      style: {
        color: meta.dot,
        fontSize: 10,
        fontWeight: 800,
        whiteSpace: 'nowrap'
      }
    }, meta.label), React.createElement("span", {
      style: {
        color: 'var(--text-3)',
        fontSize: 10,
        fontWeight: 700,
        whiteSpace: 'nowrap'
      }
    }, minutesFor(task) !== estimateMinutes(task) ? estimateMinutes(task) + '→' + minutesFor(task) + '分' : estMeta(task.estimate).label), React.createElement("button", {
      type: "button",
      className: "btn-green",
      onClick: () => general ? onCompleteGeneral(task.id) : onCompletePatient(task.patientId, task.id),
      "aria-label": `${task.title || 'タスク'}を完了にする`,
      style: {
        padding: '4px 8px',
        fontSize: 10,
        flexShrink: 0,
        whiteSpace: 'nowrap'
      }
    }, "✓ 完了")));
  };
  const renderEventRow = event => React.createElement("li", {
    key: `event-${event.id}`,
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0, 1fr) auto',
      alignItems: 'center',
      gap: 9,
      padding: '9px 10px',
      borderRadius: 10,
      background: 'var(--surface-2)',
      border: '1px solid var(--border)'
    }
  }, React.createElement("span", {
    className: "time-tag",
    style: {
      justifyContent: 'center',
      minWidth: 56,
      fontSize: 10
    }
  }, event.scheduledTime || '--:--'), React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, React.createElement("div", {
    style: {
      color: 'var(--text)',
      fontSize: 13,
      fontWeight: 800,
      lineHeight: 1.45,
      overflowWrap: 'anywhere'
    }
  }, event.title || '名称なし'), event.scheduledDate && React.createElement("div", {
    style: {
      marginTop: 2,
      color: 'var(--text-3)',
      fontSize: 10,
      fontWeight: 700
    }
  }, dateLabel(event.scheduledDate))), React.createElement("button", {
    type: "button",
    className: "btn-green",
    onClick: () => onCompleteEvent(event.id),
    "aria-label": `${event.title || '予定'}を完了にする`,
    style: {
      padding: '4px 8px',
      fontSize: 10,
      flexShrink: 0,
      whiteSpace: 'nowrap'
    }
  }, "✓ 完了"));
  const renderSection = (title, values, renderRow) => values.length ? React.createElement("section", {
    style: {
      marginTop: 16
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 7
    }
  }, React.createElement("strong", {
    style: {
      color: 'var(--text-2)',
      fontSize: 12
    }
  }, title), React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9
    }
  }, values.length, "件")), React.createElement("ul", {
    style: {
      display: 'grid',
      gap: 6,
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, values.map(renderRow))) : null;
  return React.createElement("div", {
    className: "dialog-bg",
    onClick: onClose
  }, React.createElement("div", {
    className: "dialog",
    onClick: event => event.stopPropagation(),
    style: {
      maxWidth: 560
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12
    }
  }, React.createElement("div", null, React.createElement("h3", {
    style: {
      margin: '0 0 4px',
      color: 'var(--text)',
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800
    }
  }, "現在残っているタスク"), React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--text-3)',
      fontSize: 11,
      lineHeight: 1.5
    }
  }, "保留中・未来予約のタスクは除外しています。")), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onClose,
    "aria-label": "閉じる",
    style: {
      flexShrink: 0,
      padding: '5px 9px'
    }
  }, "閉じる")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(108,62,248,.12)',
      color: 'var(--accent)'
    }
  }, "実行可能 ", tasks.length, "件"), React.createElement("span", {
    className: "tag"
  }, "見積 ", formatDuration(totalMinutes)), upcomingEvents.length > 0 && React.createElement("span", {
    className: "tag"
  }, "予定 ", upcomingEvents.length, "件")), !isDailyMode && React.createElement('div', {
    style: { fontSize: 12, lineHeight: 1.8, marginBottom: 8 }
  }, remainingSummary, React.createElement('div', null, '保留・未来の予約・予定は見積対象外'),
  React.createElement('label', { style: { display: 'flex', gap: 7, alignItems: 'center', minHeight: 42, fontSize: 14, fontWeight: 800 } },
    React.createElement('input', { type: 'checkbox', checked: roundsOff,
      style: { width: 19, height: 19, accentColor: 'var(--accent)' },
      onChange: e => setRoundsOff(e.target.checked) }), '今日は回診・カルテなし'),
  roundsOff ? React.createElement('div', null, '自動のカルテ分を除外中。朝6時に通常に戻ります。') :
  React.createElement('label', null, 'カルテ1件の見積 ', React.createElement('select', {
    className: 'btn-sm',
    value: chartMinutes,
    onChange: e => setChartMinutes(e.target.value)
  }, chartMinuteOptions.map(m => React.createElement('option', { key: m, value: m }, m + '分'))))), tasks.length === 0 && upcomingEvents.length === 0 && React.createElement("div", {
    style: {
      marginTop: 18,
      padding: '24px 14px',
      borderRadius: 12,
      border: '1.5px dashed var(--border-2)',
      color: 'var(--done)',
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 800
    }
  }, "現在残っているタスクはありません。"), renderSection(isDailyMode ? 'カテゴリ内のタスク' : '患者タスク', patientTasks, task => renderTaskRow(task, false)), renderSection(isDailyMode ? '生活タスク' : 'すきまタスク', generalTasks, task => renderTaskRow(task, true)), renderSection('予定', upcomingEvents, renderEventRow)));
}
function ExamCheckDialog({
  tasks,
  typeMeta,
  onComplete,
  onClose
}) {
  const patientCount = new Set(tasks.map(task => task.patientId)).size;
  const groups = [];
  tasks.forEach(task => {
    let group = groups[groups.length - 1];
    if (!group || group.patientId !== task.patientId) {
      group = { patientId: task.patientId, patientName: task.patientName, ward: task.patientWard, priority: task.patientPriority, patientSub: task.patientSub, tasks: [] };
      groups.push(group);
    }
    group.tasks.push(task);
  });
  return React.createElement("div", {
    className: "dialog-bg",
    onClick: onClose
  }, React.createElement("div", {
    className: "dialog",
    onClick: event => event.stopPropagation(),
    style: { maxWidth: 560, maxHeight: '88vh', overflowY: 'auto' }
  }, React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }
  }, React.createElement("div", null, React.createElement("h3", {
    style: { margin: 0, fontSize: 18 }
  }, "🧪 今日の検査チェック"), React.createElement("p", {
    style: { margin: '4px 0 0', color: 'var(--text-3)', fontSize: 12, fontWeight: 700 }
  }, tasks.length ? `${tasks.length}件・${patientCount}人` : '今日の検査チェックはありません')), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onClose
  }, "閉じる")), tasks.length === 0 ? React.createElement("div", {
    style: { padding: '24px 12px', textAlign: 'center', color: 'var(--text-3)', border: '1px dashed var(--border-2)', borderRadius: 12 }
  }, "今日の検査チェックはありません") : React.createElement("div", {
    style: { display: 'grid', gap: 10 }
  }, groups.map(group => {
    const priority = priMeta(group.priority);
    return React.createElement("section", {
      key: group.patientId,
      style: { border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }
    }, React.createElement("div", {
      style: { display: 'flex', alignItems: 'center', gap: 7, padding: '8px 10px', background: 'var(--surface-2)', fontSize: 12, fontWeight: 900 }
    }, React.createElement("span", { className: "tag", style: { color: priority.color } }, group.ward || '病棟未設定'), React.createElement("span", {
      style: { minWidth: 0, flex: 1, overflowWrap: 'anywhere' }
    }, group.patientName), group.patientSub && React.createElement("span", {
      className: "tag",
      style: { padding: '1px 5px', background: 'rgba(100,116,139,.12)', color: '#64748B', fontSize: 8 }
    }, "サブ"), React.createElement("span", { style: { color: priority.color, whiteSpace: 'nowrap' } }, priority.label)), React.createElement("ul", {
      style: { listStyle: 'none', display: 'grid', gap: 6, padding: 8, margin: 0 }
    }, group.tasks.map(task => {
      const meta = typeMeta(task.type);
      return React.createElement("li", {
        key: task.id,
        style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', gap: 8, padding: '8px 9px', borderRadius: 9, background: 'var(--surface)' }
      }, React.createElement("div", { style: { minWidth: 0 } }, React.createElement("div", {
        style: { fontSize: 13, fontWeight: 800, overflowWrap: 'anywhere' }
      }, task.title), React.createElement("div", {
        style: { marginTop: 2, color: 'var(--text-3)', fontSize: 10, fontWeight: 700 }
      }, task.scheduledTime ? `${task.scheduledTime}・${meta.label}` : meta.label)), React.createElement("button", {
        type: "button",
        className: "btn-green",
        onClick: () => onComplete(task.patientId, task.id),
        style: { padding: '5px 9px', fontSize: 10, whiteSpace: 'nowrap' }
      }, "✓ 完了"));
    })));
  }))));
}
function StuckDialog({
  form,
  setForm,
  onSave,
  onCancel
}) {
  return React.createElement("div", {
    className: "dialog-bg",
    onClick: onCancel
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation()
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text)',
      margin: '0 0 6px'
    }
  }, "\u8A70\u307E\u308A\u3092\u5916\u5728\u5316\u3059\u308B"), React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--text-3)',
      margin: '0 0 18px',
      lineHeight: 1.7
    }
  }, "\u66F8\u304D\u51FA\u3059\u3060\u3051\u3067\u8133\u306E\u8CA0\u8377\u304C\u6E1B\u308A\u307E\u3059\u3002\u7A7A\u6B04\u3067\u3082OK\u3002"), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 5
    }
  }, "\u306A\u305C\u8A70\u307E\u3063\u3066\u308B?"), React.createElement("input", {
    value: form.reason,
    onChange: e => setForm({
      ...form,
      reason: e.target.value
    }),
    placeholder: "\u4F8B: \u5BB6\u65CF\u306E\u9023\u7D61\u5148\u308F\u304B\u3089\u3093 / \u4E0A\u7D1A\u533B\u306B\u805E\u304D\u305F\u3044",
    className: "inp",
    style: {
      marginBottom: 14
    }
  }), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 5
    }
  }, "2\u5206\u4EE5\u5185\u3067\u3067\u304D\u308B\u6B21\u306E\u4E00\u6B69\u306F?"), React.createElement("input", {
    value: form.tinyStep,
    onChange: e => setForm({
      ...form,
      tinyStep: e.target.value
    }),
    placeholder: "\u4F8B: \u30AB\u30EB\u30C6\u3067\u5BB6\u65CF\u9023\u7D61\u5148\u3092\u63A2\u3059\u3060\u3051",
    className: "inp",
    style: {
      marginBottom: 14
    }
  }), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 7
    }
  }, "\u898B\u901A\u3057"), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 18,
      flexWrap: 'wrap'
    }
  }, STUCK_STEP_GOALS.map(goal => React.createElement("button", {
    key: goal,
    type: "button",
    className: `btn-ghost${Number(form.stepGoal || 3) === goal ? ' btn-ghost-active' : ''}`,
    onClick: () => setForm({
      ...form,
      stepGoal: goal
    }),
    style: {
      padding: '6px 13px',
      fontSize: 12
    }
  }, goal))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onCancel,
    style: {
      fontSize: 13
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), React.createElement("button", {
    className: "btn-dark",
    onClick: onSave
  }, "\u4FDD\u5B58"))));
}
function ImportDialog({
  text,
  setText,
  onImportText,
  onImportFile,
  onCancel
}) {
  return React.createElement("div", {
    className: "dialog-bg",
    onClick: onCancel
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation()
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text)',
      margin: '0 0 6px'
    }
  }, "\u30C7\u30FC\u30BF\u30A4\u30F3\u30DD\u30FC\u30C8"), React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--text-3)',
      margin: '0 0 16px'
    }
  }, "JSON\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3059\u308B\u304B\u3001\u30C6\u30AD\u30B9\u30C8\u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002"), React.createElement("label", {
    style: {
      display: 'block',
      marginBottom: 14,
      padding: '14px',
      borderRadius: 12,
      border: '2px dashed var(--border-2)',
      cursor: 'pointer',
      textAlign: 'center',
      fontSize: 12,
      color: 'var(--text-3)',
      transition: 'border-color .12s,color .12s',
      fontWeight: 600
    },
    onMouseEnter: e => {
      e.currentTarget.style.borderColor = 'var(--accent)';
      e.currentTarget.style.color = 'var(--accent)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.borderColor = 'var(--border-2)';
      e.currentTarget.style.color = 'var(--text-3)';
    }
  }, React.createElement("input", {
    type: "file",
    accept: ".json,application/json",
    style: {
      display: 'none'
    },
    onChange: e => {
      const f = e.target.files?.[0];
      if (f) onImportFile(f);
    }
  }), "\uD83D\uDCC1 \u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E"), React.createElement("label", {
    style: {
      fontSize: 12,
      color: 'var(--text-2)',
      fontWeight: 700,
      display: 'block',
      marginBottom: 5
    }
  }, "\u307E\u305F\u306F JSON\u30C6\u30AD\u30B9\u30C8\u3092\u8CBC\u308A\u4ED8\u3051:"), React.createElement("textarea", {
    value: text,
    onChange: e => setText(e.target.value),
    placeholder: "{\"patients\": [...], \"stats\": {...}}",
    rows: 5,
    className: "inp",
    style: {
      resize: 'none',
      fontFamily: 'monospace',
      fontSize: 11,
      marginBottom: 16
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onCancel,
    style: {
      fontSize: 13
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), React.createElement("button", {
    className: "btn-dark",
    onClick: onImportText,
    disabled: !text.trim(),
    style: {
      opacity: !text.trim() ? .4 : 1
    }
  }, "\u8AAD\u307F\u8FBC\u3080"))));
}
function TemplatesSection({
  templates,
  onAddTemplate,
  onUpdateTemplate,
  onDeleteTemplate,
  onMoveTemplate,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
  onMoveItem
}) {
  const [dragState, setDragState] = React.useState(null);
  const [itemDragState, setItemDragState] = React.useState(null);
  const inpStyle = {
    background: 'var(--surface)',
    border: '1.5px solid var(--border)',
    borderRadius: 8,
    padding: '5px 10px',
    fontSize: 12,
    color: 'var(--text)',
    fontFamily: 'var(--font-sans)',
    outline: 'none'
  };
  return React.createElement("div", {
    style: {
      marginTop: 10,
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      padding: 16,
      fontSize: 12
    }
  }, React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      marginBottom: 12,
      lineHeight: 1.7
    }
  }, "\u3088\u304F\u4F7F\u3046\u30BF\u30B9\u30AF\u30BB\u30C3\u30C8\u3092\u5B9A\u7FA9\u3057\u3066\u304A\u304F\u3068\u3001\u60A3\u8005\u30AB\u30FC\u30C9\u306E\u300C\u30BB\u30C3\u30C8:\u300D\u304B\u3089\u4E00\u767A\u8FFD\u52A0\u3067\u304D\u307E\u3059\u3002"), templates.length === 0 && React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      padding: '8px 0'
    }
  }, "\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306F\u3042\u308A\u307E\u305B\u3093"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, templates.map(tpl => React.createElement("div", {
    key: tpl.id,
    "data-reorder-group": "patient-template",
    "data-reorder-id": tpl.id,
    style: {
      background: 'var(--surface-2)',
      borderRadius: 10,
      padding: 12,
      border: '1px solid var(--border)',
      outline: dragState?.targetId === tpl.id ? '2px solid var(--accent)' : 'none',
      opacity: dragState?.draggedId === tpl.id ? .65 : 1
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      marginBottom: 10,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, React.createElement("input", {
    value: tpl.name,
    onChange: e => onUpdateTemplate(tpl.id, {
      name: e.target.value
    }),
    style: {
      ...inpStyle,
      flex: '1 1 150px',
      minWidth: 0,
      fontSize: 13,
      fontWeight: 700
    }
  }), React.createElement("button", {
    onClick: () => onDeleteTemplate(tpl.id),
    className: "btn-sm",
    style: {
      color: 'var(--stuck-fg)'
    }
  }, "\u524A\u9664"), React.createElement("button", {
    className: "btn-sm",
    onPointerDown: event => startPointerReorder(event, {
      group: 'patient-template',
      draggedId: tpl.id,
      onTargetChange: targetId => setDragState({ draggedId: tpl.id, targetId }),
      onDrop: targetId => {
        setDragState(null);
        if (targetId !== tpl.id) onMoveTemplate(tpl.id, targetId);
      },
      onCancel: () => setDragState(null)
    }),
    onKeyDown: event => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMoveTemplate(tpl.id, event.key === 'ArrowUp' ? -1 : 1);
    },
    title: "ドラッグして並べ替え",
    "aria-label": `${tpl.name || 'セット'}をドラッグして並べ替え`,
    style: {
      padding: '4px 8px',
      cursor: dragState?.draggedId === tpl.id ? 'grabbing' : 'grab',
      touchAction: 'none',
      userSelect: 'none',
      fontSize: 17,
      lineHeight: 1
    }
  }, "⠿")), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, tpl.items.map((item, idx) => React.createElement("div", {
    key: idx,
    className: "tpl-item-row",
    "data-reorder-group": `patient-template-item-${tpl.id}`,
    "data-reorder-id": String(idx),
    style: {
      outline: itemDragState?.templateId === tpl.id && itemDragState.targetId === String(idx) ? '2px solid var(--accent)' : 'none',
      opacity: itemDragState?.templateId === tpl.id && itemDragState.draggedId === String(idx) ? .65 : 1
    }
  }, React.createElement("input", {
    className: "tpl-item-title",
    value: item.title,
    onChange: e => onUpdateItem(tpl.id, idx, {
      title: e.target.value
    }),
    placeholder: "\u30BF\u30B9\u30AF\u540D",
    style: {
      ...inpStyle,
      minWidth: 0
    }
  }), React.createElement("select", {
    className: "tpl-item-type",
    value: item.type || 'other',
    onChange: e => onUpdateItem(tpl.id, idx, {
      type: e.target.value
    }),
    style: {
      ...inpStyle,
      minWidth: 0
    }
  }, TASK_TYPES.map(tt => React.createElement("option", {
    key: tt.id,
    value: tt.id
  }, tt.label))), React.createElement("select", {
    className: "tpl-item-estimate",
    value: item.estimate || '5',
    onChange: e => onUpdateItem(tpl.id, idx, {
      estimate: e.target.value
    }),
    style: {
      ...inpStyle,
      minWidth: 0
    }
  }, ESTIMATES.map(es => React.createElement("option", {
    key: es.id,
    value: es.id
  }, es.label))), React.createElement("button", {
    className: "tpl-item-remove",
    onClick: () => onRemoveItem(tpl.id, idx),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 3,
      opacity: .5,
      lineHeight: 1
    }
  }, React.createElement(X, {
    size: 13,
    color: "#EF4444"
  })), React.createElement("button", {
    className: "btn-sm tpl-item-handle",
    onPointerDown: event => startPointerReorder(event, {
      group: `patient-template-item-${tpl.id}`,
      draggedId: String(idx),
      onTargetChange: targetId => setItemDragState({ templateId: tpl.id, draggedId: String(idx), targetId }),
      onDrop: targetId => {
        setItemDragState(null);
        if (targetId !== String(idx)) onMoveItem(tpl.id, idx, Number(targetId));
      },
      onCancel: () => setItemDragState(null)
    }),
    onKeyDown: event => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMoveItem(tpl.id, idx, idx + (event.key === 'ArrowUp' ? -1 : 1));
    },
    title: "ドラッグして並べ替え",
    "aria-label": `${item.title || '項目'}をドラッグして並べ替え`,
    style: {
      padding: '3px 7px',
      cursor: itemDragState?.templateId === tpl.id && itemDragState.draggedId === String(idx) ? 'grabbing' : 'grab',
      touchAction: 'none',
      userSelect: 'none',
      fontSize: 16,
      lineHeight: 1
    }
  }, "⠿")))), React.createElement("button", {
    className: "btn-sm",
    onClick: () => onAddItem(tpl.id),
    style: {
      marginTop: 7,
      color: 'var(--accent)'
    }
  }, "+ \u30A2\u30A4\u30C6\u30E0\u8FFD\u52A0")))), React.createElement("button", {
    className: "btn-ghost",
    onClick: onAddTemplate,
    style: {
      marginTop: 12,
      width: '100%',
      justifyContent: 'center',
      fontSize: 12,
      padding: '9px 14px'
    }
  }, React.createElement(Plus, {
    size: 13
  }), "\u65B0\u898F\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8"));
}
const SCHEDULED_REMINDER_OPTIONS = Object.freeze([{
  value: -1,
  label: '通知なし'
}, {
  value: 0,
  label: '時刻ちょうど'
}, {
  value: 5,
  label: '5分前'
}, {
  value: 10,
  label: '10分前'
}, {
  value: 15,
  label: '15分前'
}, {
  value: 30,
  label: '30分前'
}, {
  value: 60,
  label: '1時間前'
}]);
const scheduledReminderMinutes = value => SCHEDULED_REMINDER_OPTIONS.some(option => option.value === Number(value)) ? Number(value) : 10;
const nativeScheduledEventPayload = events => (events || []).map(event => ({
  id: String(event.id || ''),
  title: String(event.title || '').trim(),
  scheduledDate: String(event.scheduledDate || ''),
  scheduledTime: String(event.scheduledTime || ''),
  reminderMinutes: scheduledReminderMinutes(event.reminderMinutes),
  status: event.status === 'done' ? 'done' : 'todo'
}));
// Pixel Watch連携: 全payload(version 12)とは別契約。患者メモ・プロブレム・薬剤情報・過去ログ・secret類は含めない
const WATCH_STATE_SCHEMA_VERSION = 1;
const buildWatchTasksPayload = (patients, generalTasks) => {
  const patientTasks = (patients || []).flatMap(p => (p.tasks || [])
    .filter(isActionableTask)
    .map(t => ({
      id: String(t.id || ''),
      patientId: String(p.id || ''),
      source: 'patient',
      patientLabel: String(p.name || ''),
      ward: getWard(p),
      priority: getPri(p),
      title: String(t.title || ''),
      type: String(t.type || ''),
      estimateMinutes: Number(t.estimate) || 0,
      targetCount: Number.parseInt(t.targetCount, 10) > 0 ? Number.parseInt(t.targetCount, 10) : 0,
      status: t.status,
      scheduledAt: t.scheduledTime || null
    })));
  const generalTaskPayload = (generalTasks || []).filter(isActionableTask).map(t => ({
    id: String(t.id || ''),
    patientId: null,
    source: 'general',
    patientLabel: '',
    ward: '',
    priority: 'low',
    title: String(t.title || ''),
    type: String(t.type || ''),
    estimateMinutes: Number(t.estimate) || 0,
    targetCount: Number.parseInt(t.targetCount, 10) > 0 ? Number.parseInt(t.targetCount, 10) : 0,
    status: t.status,
    scheduledAt: t.scheduledTime || null
  }));
  return [...patientTasks, ...generalTaskPayload];
};
const buildWatchRoundCheckPayload = patients => {
  const targets = (patients || []).filter(isRoundTarget).sort((a, b) => (WARD_ORDER[getWard(a)] ?? 999) - (WARD_ORDER[getWard(b)] ?? 999) || String(a.name || '').localeCompare(String(b.name || ''), 'ja'));
  return {
    total: targets.length,
    done: targets.filter(p => isCheckedToday(p, 'round')).length,
    patients: targets.map(p => ({
      id: String(p.id || ''),
      name: String(p.name || ''),
      ward: getWard(p),
      priority: getPri(p),
      checked: isCheckedToday(p, 'round')
    }))
  };
};
const watchTallySessionId = running => running?.mode === 'tally' ? String(running.startedAt) + ':' + String(running.taskId || 'manual') : '';
const buildWatchTallyPayload = running => running?.mode === 'tally' ? {
  sessionId: watchTallySessionId(running), title: running.title || '件数カウンター',
  currentCount: running.currentCount || 0, targetCount: running.targetCount || 0, paused: !!running.pausedAt
} : null;
const buildWatchStatePayload = ({ mode, patients, generalTasks, doneToday, remaining, runningTask, roundsOff }) => ({
  schemaVersion: WATCH_STATE_SCHEMA_VERSION,
  generatedAt: Date.now(),
  workday: todayStr(),
  mode,
  stats: { doneToday, remaining },
  tally: buildWatchTallyPayload(runningTask),
  tasks: buildWatchTasksPayload(patients, generalTasks),
  roundCheck: mode === 'patient' && !roundsOff ? buildWatchRoundCheckPayload(patients) : { total: 0, done: 0, patients: [] }
});
// Androidホーム画面ウィジェット専用。Watch payloadとは独立させ、両モードを常に同期する。
const WIDGET_STATE_SCHEMA_VERSION = 1;
const buildWidgetModePayload = (mode, modePatients, modeGeneralTasks, closedCount = 0) => {
  const eligiblePatients = (modePatients || []).filter(patient => patient.role !== 'sub');
  const tasks = buildWatchTasksPayload(eligiblePatients, modeGeneralTasks).map(task => {
    if (task.source !== 'patient') return { ...task, wardLabel: '' };
    const patient = eligiblePatients.find(item => String(item.id || '') === task.patientId);
    return { ...task, wardLabel: wardLabel(getWard(patient)) };
  });
  const patientDone = eligiblePatients.reduce((sum, patient) => sum + (patient.tasks || []).filter(task => task.status === 'done').length, 0);
  const generalDone = (modeGeneralTasks || []).filter(task => task.status === 'done').length;
  const roundCheck = mode === 'patient' ? buildWatchRoundCheckPayload(eligiblePatients) : { total: 0, done: 0 };
  return {
    stats: {
      doneToday: patientDone + generalDone + closedCount,
      remaining: eligiblePatients.reduce((sum, patient) => sum + (patient.tasks || []).filter(isActionableTask).length, 0)
        + (modeGeneralTasks || []).filter(isActionableTask).length
    },
    patientTasks: tasks.filter(task => task.source === 'patient'),
    generalTasks: tasks.filter(task => task.source === 'general'),
    roundCheck: { total: roundCheck.total, done: roundCheck.done }
  };
};
const buildWidgetStatePayload = ({
  appMode,
  patients,
  dailyPatients,
  generalTasks,
  dailyGeneralTasks,
  scheduledEvents,
  closedPatientTasks,
  coachCast
}) => ({
  schemaVersion: WIDGET_STATE_SCHEMA_VERSION,
  generatedAt: Date.now(),
  workday: todayStr(),
  appMode,
  mentorArt: coachCast?.mentorArt === 'variant' ? 'variant' : 'classic',
  scheduled: (scheduledEvents || [])
    .filter(event => event.status !== 'done')
    .map(event => ({
      id: String(event.id || ''),
      title: String(event.title || '').trim(),
      scheduledDate: String(event.scheduledDate || ''),
      scheduledTime: String(event.scheduledTime || '')
    }))
    .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate) || a.scheduledTime.localeCompare(b.scheduledTime) || a.id.localeCompare(b.id))
    .slice(0, 5),
  modes: {
    patient: buildWidgetModePayload('patient', patients, generalTasks, (closedPatientTasks || []).length),
    daily: buildWidgetModePayload('daily', dailyPatients, dailyGeneralTasks, 0)
  }
});
function ScheduledEventSection({
  events,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove,
  onClearDone,
  nativeNotificationsAvailable,
  onRequestNativeNotifications,
  now
}) {
  const activeEvents = events.filter(e => e.status !== 'done');
  const doneEvents = events.filter(e => e.status === 'done');
  const sorted = [...activeEvents].sort((a, b) => (a.scheduledDate || '').localeCompare(b.scheduledDate || '') || (a.scheduledTime || '').localeCompare(b.scheduledTime || '') || (a.createdAt || 0) - (b.createdAt || 0));
  if (!open) return null;
  const statusMeta = event => {
    const ts = dateTimeStatus(event.scheduledDate, event.scheduledTime, now);
    if (ts === 'past') return {
      label: '経過',
      bg: '#FEE2E2',
      fg: '#991B1B'
    };
    if (ts === 'now') return {
      label: 'まもなく',
      bg: '#FEF3C7',
      fg: '#92400E'
    };
    if (ts === 'soon') return {
      label: '30分以内',
      bg: '#DBEAFE',
      fg: '#1D4ED8'
    };
    return {
      label: '予定',
      bg: 'var(--surface-2)',
      fg: 'var(--text-3)'
    };
  };
  const row = event => {
    const meta = statusMeta(event);
    return React.createElement("li", {
      key: event.id,
      className: "scheduled-event-row",
      style: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
        padding: '8px 0',
        borderTop: '1px solid var(--border)'
      }
    }, React.createElement("span", {
      className: "time-tag",
      style: {
        minWidth: 52,
        justifyContent: 'center',
        background: meta.bg,
        color: meta.fg
      }
    }, React.createElement("span", null, event.scheduledTime), event.scheduledDate && React.createElement("span", {
      style: {
        marginLeft: 4,
        opacity: .72
      }
    }, dateLabel(event.scheduledDate))), React.createElement("input", {
      value: event.title,
      onChange: e => onUpdate(event.id, {
        title: e.target.value
      }),
      className: "inp scheduled-event-row-title",
      style: {
        flex: 1,
        minWidth: 0,
        padding: '6px 9px',
        fontSize: 13,
        fontWeight: 650
      },
      "aria-label": "予定名"
    }), React.createElement("select", {
      value: scheduledReminderMinutes(event.reminderMinutes),
      onChange: e => onUpdate(event.id, {
        reminderMinutes: Number(e.target.value)
      }),
      className: "inp scheduled-event-reminder-select",
      style: {
        width: 102,
        flexShrink: 0,
        padding: '6px 7px',
        fontSize: 11,
        fontWeight: 750
      },
      "aria-label": `${event.title || '予定'}の通知タイミング`
    }, SCHEDULED_REMINDER_OPTIONS.map(option => React.createElement("option", {
      key: option.value,
      value: option.value
    }, option.label))), React.createElement("span", {
      className: "tag",
      style: {
        background: meta.bg,
        color: meta.fg,
        fontSize: 10,
        flexShrink: 0
      }
    }, meta.label), React.createElement("button", {
      className: "btn-green",
      onClick: () => onUpdate(event.id, {
        status: 'done',
        completedAt: Date.now()
      }),
      style: {
        padding: '5px 10px',
        fontSize: 11,
        flexShrink: 0
      }
    }, "済"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(event.id),
      style: {
        flexShrink: 0
      }
    }, "削除"));
  };
  return React.createElement("section", {
    className: "card scheduled-event-section",
    style: {
      marginBottom: 16,
      padding: '14px 16px'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: onToggleOpen,
    style: {
      padding: '6px 10px',
      fontSize: 13,
      fontWeight: 900
    }
  }, open ? React.createElement(ChevronDown, {
    size: 14
  }) : React.createElement(ChevronRight, {
    size: 14
  }), React.createElement(Clock, {
    size: 14
  }), "予定", activeEvents.length ? ` (${activeEvents.length})` : ''), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      flexWrap: 'wrap'
    }
  }, nativeNotificationsAvailable && React.createElement("button", {
    className: "btn-sm",
    onClick: onRequestNativeNotifications,
    title: "Androidの通知許可を確認し、予定通知を予約します"
  }, "🔔 通知許可"), doneEvents.length > 0 && React.createElement("button", {
    className: "btn-sm",
    onClick: onClearDone
  }, "済みを片づける"))), React.createElement(React.Fragment, null, nativeNotificationsAvailable && React.createElement("p", {
    style: {
      margin: '10px 0 0',
      padding: '8px 10px',
      borderRadius: 9,
      background: 'var(--surface-2)',
      color: 'var(--text-2)',
      fontSize: 11,
      lineHeight: 1.5,
      overflowWrap: 'anywhere'
    }
  }, "Android通知では予定名が通知欄・ロック画面に表示されます。患者情報は予定名に入れないでください。"), React.createElement("div", {
    className: "scheduled-event-form",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(128px, 150px) minmax(86px, 110px) minmax(92px, 110px) minmax(0, 1fr) auto',
      gap: 8,
      marginTop: 12
    }
  }, React.createElement("input", {
    type: "date",
    value: form.scheduledDate,
    onChange: e => setForm(prev => ({
      ...prev,
      scheduledDate: e.target.value
    })),
    className: "inp scheduled-date-input",
    "aria-label": "予定日"
  }), React.createElement("input", {
    type: "time",
    value: form.scheduledTime,
    onChange: e => setForm(prev => ({
      ...prev,
      scheduledTime: e.target.value
    })),
    className: "inp scheduled-time-input",
    "aria-label": "予定時刻"
  }), React.createElement("select", {
    value: scheduledReminderMinutes(form.reminderMinutes),
    onChange: e => setForm(prev => ({
      ...prev,
      reminderMinutes: Number(e.target.value)
    })),
    className: "inp scheduled-reminder-input",
    "aria-label": "通知タイミング"
  }, SCHEDULED_REMINDER_OPTIONS.map(option => React.createElement("option", {
    key: option.value,
    value: option.value
  }, option.label))), React.createElement("input", {
    value: form.title,
    onChange: e => setForm(prev => ({
      ...prev,
      title: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    className: "inp scheduled-title-input",
    placeholder: "ごみ捨て、IC、カンファレンスなど",
    "aria-label": "予定名"
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: onAdd,
    disabled: !form.title.trim() || !form.scheduledTime,
    style: {
      opacity: !form.title.trim() || !form.scheduledTime ? .45 : 1
    }
  }, React.createElement(Plus, {
    size: 14
  }), "追加")), sorted.length === 0 ? React.createElement("p", {
    style: {
      margin: '12px 0 0',
      color: 'var(--text-3)',
      fontSize: 12
    }
  }, "患者にもすき間にも属さない、日付と時間で動く予定をここに置けます。30分前から時限タスク欄に出ます。") : React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '12px 0 0',
      padding: 0
    }
  }, sorted.map(row))));
}
function QuickPresetManager({
  patientPresets,
  generalPresets = [],
  dailyPresets,
  onUpdatePatient,
  onUpdateGeneral,
  onUpdateDaily,
  onAddPatient,
  onAddGeneral,
  onAddDaily,
  onRemovePatient,
  onRemoveGeneral,
  onRemoveDaily,
  showPatient = true,
  showGeneral = false,
  showDaily = true
}) {
  const renderList = (label, presets, kind, onUpdate, onAdd, onRemove) => {
    const dailyMode = kind === 'daily';
    const taskTypes = kind === 'daily' ? DAILY_TASK_TYPES : kind === 'patient' ? TASK_TYPES : GENERAL_TASK_TYPES;
    const defaultType = kind === 'daily' ? 'home' : kind === 'patient' ? 'chart' : 'docs';
    return React.createElement("div", {
      style: {
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: 12
      }
    }, React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8
      }
    }, React.createElement("strong", {
      style: {
        fontSize: 13
      }
    }, label), React.createElement("button", {
      className: "btn-sm",
      onClick: onAdd
    }, "+ 追加")), presets.map((preset, idx) => React.createElement("div", {
      key: preset.id || `${preset.title}-${idx}`,
      style: {
        display: 'grid',
        gridTemplateColumns: dailyMode ? 'minmax(0,1.4fr) minmax(76px,.7fr) minmax(70px,.55fr) minmax(70px,.55fr) auto' : 'minmax(0,1.5fr) minmax(76px,.7fr) minmax(70px,.55fr) auto',
        gap: 6,
        alignItems: 'center',
        marginTop: 6
      }
    }, React.createElement("input", {
      value: preset.title || '',
      onChange: e => onUpdate(idx, {
        title: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }), React.createElement("select", {
      value: preset.type || defaultType,
      onChange: e => onUpdate(idx, {
        type: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }, taskTypes.map(t => React.createElement("option", {
      key: t.id,
      value: t.id
    }, t.label))), React.createElement("select", {
      value: preset.estimate || '5',
      onChange: e => onUpdate(idx, {
        estimate: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }, ESTIMATES.map(e => React.createElement("option", {
      key: e.id,
      value: e.id
    }, e.label))), dailyMode && React.createElement("select", {
      value: preset.dailyPriority || 'normal',
      onChange: e => onUpdate(idx, {
        dailyPriority: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }, DAILY_TASK_PRIORITIES.map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.label))), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(idx),
      style: {
        opacity: .65
      }
    }, "削除"))));
  };
  return React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'grid',
      gap: 10
    }
  }, showPatient && renderList("ぺいとり: 患者タスク", patientPresets, 'patient', onUpdatePatient, onAddPatient, onRemovePatient), showGeneral && renderList("ぺいとり: すきまタスク", generalPresets, 'general', onUpdateGeneral, onAddGeneral, onRemoveGeneral), showDaily && renderList("でいとり: よく使う", dailyPresets, 'daily', onUpdateDaily, onAddDaily, onRemoveDaily));
}
function DailyTaskSetManager({
  sets,
  onAddSet,
  onUpdateSet,
  onRemoveSet,
  onMoveSet,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
  onMoveItem
}) {
  const [dragState, setDragState] = React.useState(null);
  const [itemDragState, setItemDragState] = React.useState(null);
  const inpStyle = {
    background: 'var(--surface)',
    border: '1.5px solid var(--border)',
    borderRadius: 8,
    padding: '5px 9px',
    fontSize: 12,
    color: 'var(--text)',
    fontFamily: 'var(--font-sans)',
    outline: 'none'
  };
  return React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'grid',
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: onAddSet,
    style: {
      justifyContent: 'center',
      fontSize: 12
    }
  }, "+ セット追加"), sets.map(set => React.createElement("div", {
    key: set.id,
    "data-reorder-group": "daily-task-set",
    "data-reorder-id": set.id,
    style: {
      background: 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: 12,
      outline: dragState?.targetId === set.id ? '2px solid var(--accent)' : 'none',
      opacity: dragState?.draggedId === set.id ? .65 : 1
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      alignItems: 'center',
      marginBottom: 9,
      flexWrap: 'wrap'
    }
  }, React.createElement("input", {
    value: set.name || '',
    onChange: e => onUpdateSet(set.id, { name: e.target.value }),
    style: { ...inpStyle, flex: '1 1 150px', minWidth: 0, fontWeight: 800 },
    "aria-label": "セット名"
  }), React.createElement("button", {
    className: "btn-sm",
    onClick: () => onRemoveSet(set.id),
    style: { color: 'var(--stuck-fg)' }
  }, "削除"), React.createElement("button", {
    className: "btn-sm",
    onPointerDown: event => startPointerReorder(event, {
      group: 'daily-task-set',
      draggedId: set.id,
      onTargetChange: targetId => setDragState({ draggedId: set.id, targetId }),
      onDrop: targetId => {
        setDragState(null);
        if (targetId !== set.id) onMoveSet(set.id, targetId);
      },
      onCancel: () => setDragState(null)
    }),
    onKeyDown: event => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMoveSet(set.id, event.key === 'ArrowUp' ? -1 : 1);
    },
    title: "ドラッグして並べ替え",
    "aria-label": `${set.name || 'セット'}をドラッグして並べ替え`,
    style: {
      padding: '4px 8px',
      cursor: dragState?.draggedId === set.id ? 'grabbing' : 'grab',
      touchAction: 'none',
      userSelect: 'none',
      fontSize: 17,
      lineHeight: 1
    }
  }, "⠿")), React.createElement("div", {
    style: { display: 'grid', gap: 5 }
  }, (set.items || []).map((item, idx) => React.createElement("div", {
    key: idx,
    className: "daily-task-set-item-row",
    "data-reorder-group": `daily-task-set-item-${set.id}`,
    "data-reorder-id": String(idx),
    style: {
      outline: itemDragState?.setId === set.id && itemDragState.targetId === String(idx) ? '2px solid var(--accent)' : 'none',
      opacity: itemDragState?.setId === set.id && itemDragState.draggedId === String(idx) ? .65 : 1
    }
  }, React.createElement("input", {
    className: "daily-task-set-item-title",
    value: item.title || '',
    onChange: e => onUpdateItem(set.id, idx, { title: e.target.value }),
    placeholder: "タスク名",
    style: { ...inpStyle, minWidth: 0 }
  }), React.createElement("select", {
    className: "daily-task-set-item-type",
    value: item.type || 'home',
    onChange: e => onUpdateItem(set.id, idx, { type: e.target.value }),
    style: inpStyle
  }, DAILY_TASK_TYPES.map(t => React.createElement("option", { key: t.id, value: t.id }, t.label))), React.createElement("select", {
    className: "daily-task-set-item-estimate",
    value: item.estimate || '5',
    onChange: e => onUpdateItem(set.id, idx, { estimate: e.target.value }),
    style: inpStyle
  }, ESTIMATES.map(e => React.createElement("option", { key: e.id, value: e.id }, e.label))), React.createElement("select", {
    className: "daily-task-set-item-priority",
    value: item.dailyPriority || 'normal',
    onChange: e => onUpdateItem(set.id, idx, { dailyPriority: e.target.value }),
    style: inpStyle
  }, DAILY_TASK_PRIORITIES.map(p => React.createElement("option", { key: p.id, value: p.id }, p.label))), React.createElement("button", {
    className: "daily-task-set-item-remove",
    onClick: () => onRemoveItem(set.id, idx),
    "aria-label": `${item.title || '項目'}を削除`,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 3,
      opacity: .5,
      lineHeight: 1
    }
  }, React.createElement(X, {
    size: 13,
    color: "#EF4444"
  })), React.createElement("button", {
    className: "btn-sm daily-task-set-item-handle",
    onPointerDown: event => startPointerReorder(event, {
      group: `daily-task-set-item-${set.id}`,
      draggedId: String(idx),
      onTargetChange: targetId => setItemDragState({ setId: set.id, draggedId: String(idx), targetId }),
      onDrop: targetId => {
        setItemDragState(null);
        if (targetId !== String(idx)) onMoveItem(set.id, idx, Number(targetId));
      },
      onCancel: () => setItemDragState(null)
    }),
    onKeyDown: event => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMoveItem(set.id, idx, idx + (event.key === 'ArrowUp' ? -1 : 1));
    },
    title: "ドラッグして並べ替え",
    "aria-label": `${item.title || '項目'}をドラッグして並べ替え`,
    style: {
      padding: '3px 7px',
      cursor: itemDragState?.setId === set.id && itemDragState.draggedId === String(idx) ? 'grabbing' : 'grab',
      touchAction: 'none',
      userSelect: 'none',
      fontSize: 16,
      lineHeight: 1
    }
  }, "⠿"))), React.createElement("button", {
    className: "btn-sm",
    onClick: () => onAddItem(set.id),
    style: { marginTop: 7, color: 'var(--accent)' }
  }, "+ 項目追加")))));
}
function DailyLinkSection({
  links,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove
}) {
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState({ title: '', url: '' });
  const normalizeUrl = url => {
    const trimmed = (url || '').trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  };
  const startEdit = link => {
    setEditingId(link.id);
    setDraft({
      title: link.title || '',
      url: link.url || ''
    });
  };
  const saveEdit = id => {
    onUpdate(id, {
      title: draft.title,
      url: draft.url
    });
    setEditingId(null);
  };
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #0EA5E9'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(14,165,233,.07)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)'
    }
  }, "リンク集"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(14,165,233,.14)',
      color: '#0369A1'
    }
  }, links.length, "件")), open && React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      borderTop: '1px solid var(--border)'
    }
  }, links.length === 0 ? React.createElement("p", {
    style: {
      margin: '12px 0',
      color: 'var(--text-3)',
      fontSize: 12
    }
  }, "ごみカレンダー、自治体ページ、買い物メモなどを置けます。") : React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7,
      marginTop: 12
    }
  }, links.map(link => {
    const editing = editingId === link.id;
    return React.createElement("div", {
      key: link.id,
      style: editing ? {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,.75fr) minmax(0,1fr) auto',
        gap: 6,
        alignItems: 'center'
      } : {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) auto',
        gap: 8,
        alignItems: 'stretch'
      }
    }, editing ? React.createElement(React.Fragment, null, React.createElement("input", {
      value: draft.title,
      onChange: e => setDraft(prev => ({ ...prev, title: e.target.value })),
      className: "inp",
      style: {
        padding: '6px 9px',
        fontSize: 12
      },
      "aria-label": "リンク名"
    }), React.createElement("input", {
      value: draft.url,
      onChange: e => setDraft(prev => ({ ...prev, url: e.target.value })),
      onKeyDown: e => {
        if (e.key === 'Enter') saveEdit(link.id);
      },
      className: "inp",
      style: {
        padding: '6px 9px',
        fontSize: 12
      },
      "aria-label": "URL"
    }), React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        justifyContent: 'flex-end',
        flexWrap: 'wrap'
      }
    }, React.createElement("button", {
      className: "btn-sm",
      onClick: () => saveEdit(link.id),
      style: { color: 'var(--accent)' }
    }, "保存"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setEditingId(null)
    }, "戻す"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(link.id),
      style: { color: 'var(--stuck-fg)' }
    }, "削除"))) : React.createElement(React.Fragment, null, React.createElement("a", {
      href: normalizeUrl(link.url),
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        display: 'block',
        minHeight: 42,
        padding: '9px 12px',
        border: '1px solid var(--border)',
        borderRadius: 8,
        background: 'var(--surface-2)',
        color: 'var(--text)',
        textDecoration: 'none'
      }
    }, React.createElement("strong", {
      style: {
        display: 'block',
        fontSize: 13,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, link.title || '無題リンク'), React.createElement("span", {
      style: {
        display: 'block',
        marginTop: 2,
        fontSize: 10,
        color: 'var(--text-3)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, link.url || 'URL未設定')), React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEdit(link),
      style: {
        alignSelf: 'center',
        padding: '3px 7px',
        fontSize: 10,
        color: 'var(--text-3)',
        border: '1px solid var(--border)',
        borderRadius: 99
      }
    }, "編集")));
  })), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr) auto',
      gap: 6,
      marginTop: 12
    }
  }, React.createElement("input", {
    value: form.title,
    onChange: e => setForm(prev => ({
      ...prev,
      title: e.target.value
    })),
    className: "inp",
    placeholder: "ごみカレンダー",
    "aria-label": "追加するリンク名"
  }), React.createElement("input", {
    value: form.url,
    onChange: e => setForm(prev => ({
      ...prev,
      url: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    className: "inp",
    placeholder: "https://...",
    "aria-label": "追加するURL"
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: onAdd,
    disabled: !form.title.trim() || !form.url.trim(),
    style: {
      opacity: !form.title.trim() || !form.url.trim() ? .45 : 1
    }
  }, "追加"))));
}function lastDoneDays(date) {
  if (!date) return null;
  const today = todayStr();
  if (date === today) return 0;
  const base = new Date(today + 'T00:00:00');
  const past = new Date(date + 'T00:00:00');
  return Math.max(0, Math.round((base - past) / 86400000));
}
function lastDoneLabel(date) {
  const days = lastDoneDays(date);
  if (days === null) return '未記録';
  if (days === 0) return '今日';
  if (days === 1) return '昨日';
  return `${days}日前`;
}
function LastDoneSection({
  items,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove,
  onMarkToday,
  onClear
}) {
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState({ label: '', lastDone: '', cycle: DEFAULT_LAST_DONE_CYCLE, dueDays: '' });
  const [collapsedOverrides, setCollapsedOverrides] = React.useState({});
  const startEdit = item => {
    setEditingId(item.id);
    setDraft({
      label: item.label || '',
      lastDone: item.lastDone || '',
      cycle: item.cycle || DEFAULT_LAST_DONE_CYCLE,
      dueDays: item.dueDays || ''
    });
  };
  const saveEdit = id => {
    onUpdate(id, {
      label: draft.label,
      lastDone: draft.lastDone,
      cycle: draft.cycle || DEFAULT_LAST_DONE_CYCLE,
      dueDays: normalizeLastDoneDueDays(draft.dueDays)
    });
    setEditingId(null);
  };
  const rowStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    padding: '8px 10px',
    background: 'rgba(20,184,166,.04)',
    border: '1px solid var(--border)',
    borderRadius: 10
  };
  const labelStyle = {
    flex: '1 1 110px',
    minWidth: 0,
    color: 'var(--text)',
    fontSize: 14,
    fontWeight: 800,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  };
  // 2段階: 期限内(ティール) / 期限超え(やわらか黄「そろそろ」)。閾値は項目ごとのdueDaysが優先。
  const dueInfo = item => {
    const days = lastDoneDays(item.lastDone);
    const cyc = lastDoneCycle(item.cycle);
    const dueDays = lastDoneDueDaysFor(item);
    return {
      days,
      cyc,
      dueDays,
      unrecorded: days === null,
      due: days !== null && days > dueDays
    };
  };
  const badgeStyleFor = info => ({
    flex: '0 0 auto',
    minWidth: 60,
    textAlign: 'center',
    padding: '4px 10px',
    borderRadius: 999,
    background: info.unrecorded ? 'var(--surface-2)' : info.due ? 'rgba(245,158,11,.16)' : 'rgba(20,184,166,.14)',
    color: info.unrecorded ? 'var(--text-3)' : info.due ? '#92400E' : '#0F766E',
    border: '1px solid var(--border)',
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: '.02em',
    whiteSpace: 'nowrap'
  });
  const soonPillStyle = {
    flex: '0 0 auto',
    padding: '3px 8px',
    borderRadius: 999,
    background: 'rgba(245,158,11,.14)',
    color: '#92400E',
    fontSize: 10,
    fontWeight: 800,
    whiteSpace: 'nowrap'
  };
  const doBtnStyle = {
    flex: '0 0 auto',
    padding: '6px 16px',
    fontSize: 12,
    fontWeight: 900,
    letterSpacing: '.06em',
    borderRadius: 999
  };
  const editBtnStyle = {
    flex: '0 0 auto',
    padding: '4px 10px',
    fontSize: 11,
    color: 'var(--text-3)',
    border: '1px solid var(--border)',
    borderRadius: 99,
    background: 'transparent'
  };
  const editInputStyle = {
    flex: '1 1 140px',
    minWidth: 0,
    padding: '6px 9px',
    fontSize: 12,
    fontWeight: 800
  };
  const editDateStyle = {
    flex: '0 0 auto',
    padding: '6px 9px',
    fontSize: 12
  };
  const cyclePicker = (value, onPick, dueDaysValue, onDueDays) => React.createElement("div", {
    style: { display: 'flex', gap: 5, flexWrap: 'wrap', flex: '1 1 100%', marginTop: 2, alignItems: 'center' }
  }, LAST_DONE_CYCLES.map(c => {
    const sel = (value || DEFAULT_LAST_DONE_CYCLE) === c.id;
    return React.createElement("button", {
      key: c.id,
      type: 'button',
      onClick: () => onPick(c.id),
      style: {
        padding: '3px 11px',
        fontSize: 11,
        fontWeight: 800,
        borderRadius: 999,
        cursor: 'pointer',
        border: '1px solid ' + (sel ? '#14B8A6' : 'var(--border)'),
        background: sel ? 'rgba(20,184,166,.16)' : 'transparent',
        color: sel ? '#0F766E' : 'var(--text-3)'
      }
    }, c.label);
  }), onDueDays && React.createElement("span", {
    style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text-3)', fontWeight: 700 }
  }, React.createElement("input", {
    type: "number",
    min: 1,
    inputMode: "numeric",
    value: dueDaysValue || '',
    onChange: e => onDueDays(e.target.value),
    placeholder: String(lastDoneCycle(value).due),
    className: "inp",
    style: { width: 58, padding: '3px 7px', fontSize: 11 },
    "aria-label": "「そろそろ」になる日数(空欄ならプリセット値)"
  }), "日で「そろそろ」"));
  const sortItems = arr => [...arr].sort((a, b) => {
    const da = lastDoneDays(a.lastDone);
    const db = lastDoneDays(b.lastDone);
    if (da === null && db === null) return 0;
    if (da === null) return -1;
    if (db === null) return 1;
    return db - da;
  });
  const renderItemRow = item => {
    if (editingId === item.id) {
      return React.createElement("div", {
        key: item.id,
        style: rowStyle
      }, React.createElement("input", {
        value: draft.label,
        onChange: e => setDraft(prev => ({ ...prev, label: e.target.value })),
        className: "inp",
        style: editInputStyle,
        "aria-label": "項目名"
      }), React.createElement("input", {
        type: "date",
        value: draft.lastDone || '',
        onChange: e => setDraft(prev => ({ ...prev, lastDone: e.target.value })),
        className: "inp",
        style: editDateStyle,
        "aria-label": "前回の日付"
      }), React.createElement("button", {
        className: "btn-sm",
        onClick: () => saveEdit(item.id),
        style: { color: 'var(--accent)' }
      }, "保存"), React.createElement("button", {
        className: "btn-sm",
        onClick: () => setEditingId(null)
      }, "戻す"), React.createElement("button", {
        className: "btn-sm",
        onClick: () => onRemove(item.id),
        style: { color: 'var(--stuck-fg)' }
      }, "削除"), cyclePicker(draft.cycle, id => setDraft(prev => ({ ...prev, cycle: id })), draft.dueDays, v => setDraft(prev => ({ ...prev, dueDays: v }))));
    }
    const info = dueInfo(item);
    return React.createElement("div", {
      key: item.id,
      style: rowStyle,
      title: (item.lastDone ? `前回: ${item.lastDone}` : '未記録') + ` / そろそろ目安: ${info.dueDays}日`
    }, React.createElement("strong", {
      style: labelStyle
    }, item.label), React.createElement("span", {
      style: badgeStyleFor(info)
    }, lastDoneLabel(item.lastDone)), React.createElement("button", {
      className: "btn-green",
      onClick: () => onMarkToday(item.id),
      style: doBtnStyle,
      "aria-label": `${item.label} を今日やったとして記録`
    }, "Do"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEdit(item),
      style: editBtnStyle
    }, "編集"));
  };
  const groups = LAST_DONE_CYCLES.map(cyc => ({
    cyc,
    rows: sortItems(items.filter(it => (it.cycle || DEFAULT_LAST_DONE_CYCLE) === cyc.id))
  })).filter(g => g.rows.length > 0);
  const isGroupOpen = (cycleId, hasDue) => {
    if (cycleId in collapsedOverrides) return collapsedOverrides[cycleId];
    if (hasDue) return true;
    return cycleId === 'days' || cycleId === 'weekly';
  };
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #14B8A6'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(20,184,166,.07)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)'
    }
  }, "前回いつやった?"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(20,184,166,.14)',
      color: '#0F766E'
    }
  }, items.length, "件")), open && React.createElement("div", {
    style: {
      padding: '10px 16px 16px',
      borderTop: '1px solid var(--border)',
      display: 'grid',
      gap: 10
    }
  }, groups.map(group => {
    const dueCount = group.rows.filter(it => dueInfo(it).due).length;
    const groupOpen = isGroupOpen(group.cyc.id, dueCount > 0);
    return React.createElement("div", {
      key: group.cyc.id,
      style: { display: 'grid', gap: 6 }
    }, React.createElement("div", {
      onClick: () => setCollapsedOverrides(prev => ({ ...prev, [group.cyc.id]: !groupOpen })),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        cursor: 'pointer',
        padding: '2px 2px'
      }
    }, groupOpen ? React.createElement(ChevronDown, { size: 13 }) : React.createElement(ChevronRight, { size: 13 }), React.createElement("strong", {
      style: { fontSize: 12, color: 'var(--text-2)', letterSpacing: '.04em' }
    }, group.cyc.label), React.createElement("span", {
      style: { fontSize: 11, color: 'var(--text-3)', fontWeight: 700 }
    }, group.rows.length, "件"), dueCount > 0 ? React.createElement("span", {
      style: { ...soonPillStyle, marginLeft: 'auto' }
    }, "そろそろ ", dueCount) : null), groupOpen ? React.createElement("div", {
      style: { display: 'grid', gap: 6 }
    }, group.rows.map(renderItemRow)) : null);
  }), React.createElement("div", {
    style: {
      ...rowStyle,
      marginTop: 4,
      background: 'transparent',
      border: '1px dashed var(--border)'
    }
  }, React.createElement("input", {
    value: form.label,
    onChange: e => setForm(prev => ({ ...prev, label: e.target.value })),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    className: "inp",
    placeholder: "項目を追加 (例: シーツ交換)",
    "aria-label": "追加する項目名",
    style: { flex: '1 1 140px', minWidth: 0, padding: '6px 10px', fontSize: 12 }
  }), React.createElement("input", {
    type: "date",
    value: form.lastDone || '',
    onChange: e => setForm(prev => ({ ...prev, lastDone: e.target.value })),
    className: "inp",
    "aria-label": "追加する前回日",
    style: { flex: '0 0 auto', padding: '6px 9px', fontSize: 12 }
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: onAdd,
    disabled: !form.label.trim(),
    style: {
      opacity: !form.label.trim() ? .45 : 1,
      padding: '6px 14px',
      fontSize: 12,
      flex: '0 0 auto'
    }
  }, "追加"), cyclePicker(form.cycle, id => setForm(prev => ({ ...prev, cycle: id })), form.dueDays, v => setForm(prev => ({ ...prev, dueDays: v }))))));
}
// ── たき火(最低ライン) ──
// しんどい時期用。風呂・勉強などを3段階の薪にして、いちばん小さい薪でも「火がついた日」として数える。
// 連続記録は数えない(途切れた時に責めない)。見せるのは直近の点描と「7日のうち何日」だけ。
const HEARTH_LEVELS = [{
  id: 1,
  icon: '🌱',
  label: 'ちょっと',
  fallback: 'ちょっとだけ'
}, {
  id: 2,
  icon: '🔥',
  label: 'ふつう',
  fallback: 'ふつうに'
}, {
  id: 3,
  icon: '⭐',
  label: 'しっかり',
  fallback: 'しっかり'
}];
const HEARTH_LOG_KEEP_DAYS = 60;
const HEARTH_ITEM_LIMIT = 6;
const HEARTH_DOT_DAYS = 14;
const HEARTH_OPEN_STORAGE_KEY = 'patient-triage-hearth-open';
const HEARTH_DOT_COLORS = ['transparent', 'rgba(245,158,11,.38)', '#F59E0B', '#EA580C'];
const DEFAULT_HEARTH_ITEMS = [{
  id: 'hearth-bath',
  emoji: '🛁',
  label: '風呂',
  levels: ['顔と歯だけ', 'シャワー5分', '湯船につかる']
}, {
  id: 'hearth-study',
  emoji: '📖',
  label: '勉強',
  levels: ['教材を開くだけ', '1問だけ', '25分やる']
}, {
  id: 'hearth-light',
  emoji: '☀️',
  label: '朝の光',
  levels: ['カーテンを開ける', '窓ぎわで5分', '外を10分歩く']
}];
// 仕事の薪は時間帯(slot)つき。ぺいとりでは今の時間帯の薪だけを大きく出す。slotなし=でいとりの薪。
const HEARTH_SLOTS = [{
  id: 'am',
  icon: '🌅',
  label: '午前',
  prompt: 'Dutyのない午前こそ、🌱1本から。'
}, {
  id: 'noon',
  icon: '🍙',
  label: '昼',
  prompt: '外来おつかれさま。席に戻れたら、それだけで🌱です。'
}, {
  id: 'eve',
  icon: '🌆',
  label: '17時〜',
  prompt: '締切は自分で置く。まず残りを3つに絞る。'
}];
const hearthSlotMeta = id => HEARTH_SLOTS.find(slot => slot.id === id) || null;
const currentHearthSlot = ms => {
  const hour = new Date(ms).getHours();
  return hour < WORKDAY_START_HOUR ? 'eve' : hour < 12 ? 'am' : hour < 17 ? 'noon' : 'eve';
};
const DEFAULT_HEARTH_WORK_ITEMS = [{
  id: 'hearth-work-am',
  emoji: '🌅',
  label: '午前の火入れ',
  slot: 'am',
  levels: ['カルテを1人ぶん開く', '1件だけ終わらせる', '15分だけ走る']
}, {
  id: 'hearth-work-noon',
  emoji: '🍙',
  label: '昼の再点火',
  slot: 'noon',
  levels: ['席に戻って画面を開く', '1件だけ終わらせる', '15分だけ走る']
}, {
  id: 'hearth-work-eve',
  emoji: '🌆',
  label: '17時の締め',
  slot: 'eve',
  levels: ['残りを3つに絞る', '絞った1つを終わらせる', '絞った分を終えて出る']
}];
const HEARTH_LINES = {
  w1: ['開けたなら半分終わりです。火種は入りました。', 'そこまで来れば、次の1件は軽いですよ。', '動き出せた。それがいちばん重い一歩でした。'],
  w2: ['1件、落としましたね。流れができてます。', 'ちゃんと進んでます。その調子。'],
  w3: ['走りきりましたね。いい火です。', 'やりきった。今日のここは誇っていい。'],
  1: ['それで十分。火種は残りました。', 'いちばん小さい薪でも、火は火です。', 'ゼロじゃない。今日はそれが大事です。', '小さく点けられる人は、また点けられます。'],
  2: ['ちゃんと燃えてます。いい調子。', 'ふつうにやれた日は、えらい日です。', 'いい火加減です。'],
  3: ['大きい薪、いきましたね。あったまります。', 'しっかり燃えました。今日はもう誇っていい。'],
  all: ['今日のたき火、ぜんぶ点きました。あとはあったかくして寝るだけ。', 'ぜんぶ燃えてます。冬の夜はこれで勝ちです。']
};
const hearthLine = key => {
  const lines = HEARTH_LINES[key] || HEARTH_LINES[1];
  return lines[Math.floor(Math.random() * lines.length)];
};
const normalizeHearth = value => {
  // v1(仕事の薪が無かった頃)の保存データには、仕事の薪の初期値を足す
  const sourceItems = !Array.isArray(value?.items) ? [...DEFAULT_HEARTH_ITEMS, ...DEFAULT_HEARTH_WORK_ITEMS] : (Number(value.v) || 1) < 2 ? [...value.items, ...DEFAULT_HEARTH_WORK_ITEMS] : value.items;
  const items = sourceItems.map(item => {
    const label = String(item?.label || '').trim().slice(0, 20);
    if (!label) return null;
    return {
      id: String(item.id || uid()),
      emoji: String(item?.emoji || '').trim().slice(0, 4),
      label,
      slot: hearthSlotMeta(item?.slot) ? item.slot : '',
      levels: HEARTH_LEVELS.map((level, index) => String(item?.levels?.[index] || '').trim().slice(0, 30) || level.fallback)
    };
  }).filter(Boolean).slice(0, HEARTH_ITEM_LIMIT * 2);
  const cutoff = addDaysStr(todayStr(), -HEARTH_LOG_KEEP_DAYS);
  const log = {};
  Object.entries(value?.log && typeof value.log === 'object' ? value.log : {}).forEach(([date, entry]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < cutoff || !entry || typeof entry !== 'object') return;
    const clean = {};
    Object.entries(entry).forEach(([id, level]) => {
      const n = Number(level);
      if (n === 1 || n === 2 || n === 3) clean[id] = n;
    });
    if (Object.keys(clean).length) log[date] = clean;
  });
  // 当直の日: 帰れない・風呂に入れないのが前提の日。おやすみ日数にも「7日のうち」の分母にも数えない
  const duty = {};
  Object.keys(value?.duty && typeof value.duty === 'object' ? value.duty : {}).forEach(date => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date >= cutoff && value.duty[date]) duty[date] = true;
  });
  return {
    v: 2,
    items,
    log,
    duty
  };
};
// その項目を最後にやってから何日あいたか(今日やっていれば0、記録なしはnull)。当直の日は数えない
const hearthRestDays = (hearth, itemId, today) => {
  let rest = 0;
  for (let i = 0; i <= HEARTH_LOG_KEEP_DAYS; i++) {
    const date = addDaysStr(today, -i);
    if (hearth.log[date]?.[itemId]) return rest;
    if (!hearth.duty?.[date]) rest += 1;
  }
  return null;
};
function HearthSection({
  hearth,
  open,
  onToggleOpen,
  onSetLevel,
  onSaveItem,
  onRemoveItem,
  onToggleDuty,
  scope = 'daily',
  now
}) {
  const workScope = scope === 'work';
  const nowSlot = currentHearthSlot(now || Date.now());
  const emptyDraft = {
    emoji: '',
    label: '',
    slot: workScope ? nowSlot : '',
    levels: ['', '', '']
  };
  const [editing, setEditing] = React.useState(false);
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState(emptyDraft);
  const today = todayStr();
  const items = hearth.items.filter(item => workScope ? item.slot : !item.slot);
  const todayEntry = hearth.log[today] || {};
  const litCount = items.filter(item => todayEntry[item.id]).length;
  const days = Array.from({
    length: HEARTH_DOT_DAYS
  }, (_, i) => addDaysStr(today, i - (HEARTH_DOT_DAYS - 1)));
  const isLitDay = date => items.some(item => hearth.log[date]?.[item.id]);
  const weekLit = days.slice(-7).filter(isLitDay).length;
  // 当直で火がつかなかった日は、分母から外す
  const weekDutyOff = days.slice(-7).filter(date => hearth.duty?.[date] && !isLitDay(date)).length;
  const dutyToday = !!hearth.duty?.[today];
  const flame = !items.length ? '🪵' : litCount === 0 ? '🪵' : litCount >= items.length ? '🔥🔥' : '🔥';
  const slotItems = items.filter(item => item.slot === nowSlot);
  const slotLit = slotItems.some(item => todayEntry[item.id]);
  const status = !items.length ? '薪がまだありません。「薪を編集」から足せます。' : dutyToday && litCount === 0 ? '今日はSkip。火は預かっておきます。できたら🌱だけ、できなくても減点なし。' : workScope ? slotLit ? '火は入った。この勢いで、もう1件だけ。' : slotItems.length ? hearthSlotMeta(nowSlot).prompt : 'この時間帯の薪はありません。' : litCount === 0 ? 'まだ火種のまま。いちばん小さい薪1本でいい。' : litCount >= items.length ? 'ぜんぶ燃えてる。今日はもう合格です。' : '火がついてる。ここでやめても今日は合格。';
  const startEdit = item => {
    setEditingId(item ? item.id : 'new');
    setDraft(item ? {
      emoji: item.emoji || '',
      label: item.label || '',
      slot: item.slot || '',
      levels: [...item.levels]
    } : emptyDraft);
  };
  const saveEdit = () => {
    if (!draft.label.trim()) return;
    onSaveItem(editingId === 'new' ? null : editingId, {
      ...draft,
      slot: workScope ? draft.slot || nowSlot : ''
    });
    setEditingId(null);
  };
  const inputStyle = {
    minWidth: 0,
    padding: '6px 10px',
    fontSize: 12
  };
  const levelButtonStyle = selected => ({
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    padding: '7px 4px',
    borderRadius: 10,
    border: selected ? '2px solid #F59E0B' : '1px solid var(--border)',
    background: selected ? 'rgba(245,158,11,.2)' : 'var(--surface)',
    color: 'var(--text)',
    fontSize: 12,
    fontWeight: selected ? 900 : 700,
    lineHeight: 1.35,
    cursor: 'pointer',
    overflowWrap: 'anywhere',
    textAlign: 'center'
  });
  const renderDots = item => React.createElement("div", {
    "aria-label": `${item.label} 直近${HEARTH_DOT_DAYS}日の記録`,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      flex: '0 0 auto'
    }
  }, days.map(date => {
    const level = hearth.log[date]?.[item.id] || 0;
    const dutyOff = !level && hearth.duty?.[date];
    return React.createElement("span", {
      key: date,
      title: `${date}(${weekdayLabel(date)}) ${level ? HEARTH_LEVELS[level - 1].label : dutyOff ? '当直' : '—'}`,
      style: {
        width: 8,
        height: 8,
        borderRadius: dutyOff ? 2 : 99,
        boxSizing: 'border-box',
        background: dutyOff ? 'rgba(99,102,241,.35)' : HEARTH_DOT_COLORS[level],
        border: level || dutyOff ? 'none' : '1px solid var(--border)',
        outline: date === today ? '1.5px solid var(--text-3)' : 'none',
        outlineOffset: 1
      }
    });
  }));
  const renderEditor = () => React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      padding: 10,
      border: '1px dashed var(--border)',
      borderRadius: 10
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, React.createElement("input", {
    className: "inp",
    value: draft.emoji,
    onChange: e => setDraft(prev => ({
      ...prev,
      emoji: e.target.value
    })),
    placeholder: "🪵",
    "aria-label": "絵文字",
    style: {
      ...inputStyle,
      flex: '0 0 52px',
      textAlign: 'center'
    }
  }), React.createElement("input", {
    className: "inp",
    value: draft.label,
    onChange: e => setDraft(prev => ({
      ...prev,
      label: e.target.value
    })),
    placeholder: "薪の名前 (例: ストレッチ)",
    "aria-label": "薪の名前",
    style: {
      ...inputStyle,
      flex: '1 1 0'
    }
  })), workScope ? React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, React.createElement("span", {
    style: {
      flex: '0 0 76px',
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-2)'
    }
  }, "出す時間帯"), HEARTH_SLOTS.map(slot => {
    const selected = (draft.slot || nowSlot) === slot.id;
    return React.createElement("button", {
      key: slot.id,
      type: "button",
      onClick: () => setDraft(prev => ({
        ...prev,
        slot: slot.id
      })),
      "aria-pressed": selected,
      style: {
        flex: '1 1 0',
        minWidth: 0,
        padding: '6px 4px',
        borderRadius: 99,
        border: selected ? '2px solid #F59E0B' : '1px solid var(--border)',
        background: selected ? 'rgba(245,158,11,.2)' : 'var(--surface)',
        color: 'var(--text)',
        fontSize: 11,
        fontWeight: selected ? 900 : 700,
        cursor: 'pointer',
        whiteSpace: 'nowrap'
      }
    }, selected ? '✓ ' : '', slot.label);
  })) : null, HEARTH_LEVELS.map((level, index) => React.createElement("div", {
    key: level.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, React.createElement("span", {
    style: {
      flex: '0 0 76px',
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-2)',
      whiteSpace: 'nowrap'
    }
  }, level.icon, " ", level.label), React.createElement("input", {
    className: "inp",
    value: draft.levels[index] || '',
    onChange: e => setDraft(prev => ({
      ...prev,
      levels: prev.levels.map((text, i) => i === index ? e.target.value : text)
    })),
    placeholder: index === 0 ? '30秒で終わるくらい小さく' : level.fallback,
    "aria-label": `${level.label}の内容`,
    style: {
      ...inputStyle,
      flex: '1 1 0'
    }
  }))), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, editingId !== 'new' ? React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      onRemoveItem(editingId);
      setEditingId(null);
    },
    style: {
      marginRight: 'auto',
      color: '#DC2626',
      fontSize: 12
    }
  }, "この薪を外す") : null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setEditingId(null),
    style: {
      fontSize: 12
    }
  }, "やめる"), React.createElement("button", {
    className: "btn-dark",
    onClick: saveEdit,
    disabled: !draft.label.trim(),
    style: {
      opacity: !draft.label.trim() ? .45 : 1,
      padding: '6px 14px',
      fontSize: 12
    }
  }, "保存")));
  const renderItem = item => {
    if (editing && editingId === item.id) return React.createElement("div", {
      key: item.id
    }, renderEditor());
    const current = todayEntry[item.id] || 0;
    // 仕事の薪: 今の時間帯でないものは1行にたたむ(編集中はすべて開く)
    if (workScope && !editing && item.slot !== nowSlot) return React.createElement("div", {
      key: item.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 10px',
        border: '1px solid var(--border)',
        borderRadius: 10,
        opacity: current ? 1 : .7
      }
    }, React.createElement("span", {
      style: {
        flex: '1 1 0',
        minWidth: 0,
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--text-2)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, current ? '✓ ' : '', item.emoji ? item.emoji + ' ' : '', item.label, current ? `「${item.levels[current - 1]}」` : ''), renderDots(item));
    const rest = hearthRestDays(hearth, item.id, today);
    const hint = current ? '' : rest === null ? '' : rest >= 2 ? `${rest}日おやすみ中。🌱だけで再点火できます` : '';
    return React.createElement("div", {
      key: item.id,
      style: {
        display: 'grid',
        gap: 6,
        padding: '10px',
        background: current ? 'rgba(245,158,11,.07)' : 'transparent',
        border: '1px solid var(--border)',
        borderRadius: 10
      }
    }, React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, React.createElement("strong", {
      style: {
        flex: '1 1 0',
        minWidth: 0,
        fontSize: 14,
        color: 'var(--text)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, item.emoji ? item.emoji + ' ' : '', item.label), editing ? React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEdit(item),
      style: {
        flex: '0 0 auto',
        padding: '4px 10px',
        fontSize: 11,
        border: '1px solid var(--border)',
        borderRadius: 99
      }
    }, "編集") : renderDots(item)), hint ? React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-3)',
        fontWeight: 700
      }
    }, hint) : null, React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 6
      }
    }, HEARTH_LEVELS.map((level, index) => {
      const selected = current === level.id;
      return React.createElement("button", {
        key: level.id,
        type: "button",
        onClick: () => onSetLevel(item.id, level.id),
        "aria-pressed": selected,
        "aria-label": `${item.label} ${level.label}: ${item.levels[index]}${selected ? ' (記録済み・もう一度押すと取り消し)' : ''}`,
        style: levelButtonStyle(selected)
      }, React.createElement("span", {
        "aria-hidden": "true"
      }, selected ? '✓' : level.icon), React.createElement("span", {
        style: {
          minWidth: 0
        }
      }, item.levels[index]));
    })));
  };
  return React.createElement("div", {
    className: "card",
    style: {
      marginBottom: workScope ? 0 : 10,
      overflow: 'hidden',
      borderLeft: '5px solid #F59E0B'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      // 375px幅で「仕事の火入れ」+タグ+7日の記録が1行に収まらないので、右端の記録は折り返して下の段へ
      flexWrap: 'wrap',
      alignItems: 'center',
      columnGap: 8,
      rowGap: 4,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(245,158,11,.08)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)',
      whiteSpace: 'nowrap'
    }
  }, flame, workScope ? ' 仕事の火入れ' : ' たき火'), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(245,158,11,.18)',
      color: 'var(--text)',
      whiteSpace: 'nowrap'
    }
  }, "今日 ", litCount, "/", items.length), React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-3)',
      whiteSpace: 'nowrap'
    }
  }, weekDutyOff ? `Skipのぞく${7 - weekDutyOff}日で` : 'この7日で', weekLit, "日")), open && React.createElement("div", {
    style: {
      padding: '10px 16px 14px',
      borderTop: '1px solid var(--border)',
      display: 'grid',
      gap: 8
    }
  }, React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-2)'
    }
  }, status), items.map(renderItem), editing && editingId === 'new' ? renderEditor() : null, React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 8
    }
  }, React.createElement("span", {
    style: {
      flex: '1 1 150px',
      minWidth: 0,
      fontSize: 10,
      color: 'var(--text-3)'
    }
  }, "どの段でも1日ぶん。連続日数は数えません。"), !editing ? React.createElement("button", {
    type: "button",
    onClick: onToggleDuty,
    "aria-pressed": dutyToday,
    title: "休日・当直など。Skipした日は、おやすみ日数にも「7日のうち」にも数えません",
    style: {
      padding: '4px 10px',
      borderRadius: 99,
      border: dutyToday ? '2px solid #6366F1' : '1px solid var(--border)',
      background: dutyToday ? 'rgba(99,102,241,.16)' : 'transparent',
      color: 'var(--text-2)',
      fontSize: 12,
      fontWeight: dutyToday ? 900 : 700,
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, dutyToday ? '✓ 今日はSkip' : '今日はSkip') : null, editing && editingId === null && items.length < HEARTH_ITEM_LIMIT ? React.createElement("button", {
    className: "btn-sm",
    onClick: () => startEdit(null),
    style: {
      fontSize: 12
    }
  }, "＋ 薪を足す") : null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      setEditing(v => !v);
      setEditingId(null);
    },
    style: {
      fontSize: 12
    }
  }, editing ? '編集を終える' : '薪を編集'))));
}
// ── 出る時刻(自分で置く締切) ──
// 17時を過ぎると締切が消えてだらだら残りがちなので、退勤時刻を自分で宣言して締切にする。
// 状態は stats.leave = { date, time:'HH:MM', extends, nudged } (statsと一緒に日替わりで消える)。
const LEAVE_PROMPT_FROM_MINUTES = 16 * 60 + 30;
const LEAVE_EXTEND_MINUTES = 30;
const LEAVE_SOON_MINUTES = 15;
const leaveTargetMs = (time, nowMs) => {
  const match = /^(\d{2}):(\d{2})$/.exec(time || '');
  if (!match) return null;
  const now = new Date(nowMs);
  const target = new Date(nowMs);
  target.setHours(Number(match[1]), Number(match[2]), 0, 0);
  const afterMidnight = now.getHours() < WORKDAY_START_HOUR;
  const targetIsEarly = Number(match[1]) < WORKDAY_START_HOUR;
  // 作業日は06:00区切り。日付をまたいだ側にそろえる
  if (afterMidnight && !targetIsEarly) target.setDate(target.getDate() - 1);
  if (!afterMidnight && targetIsEarly) target.setDate(target.getDate() + 1);
  return target.getTime();
};
const leaveTimeOptions = nowMs => {
  const base = new Date(nowMs + 20 * 60000);
  base.setMinutes(base.getMinutes() <= 30 ? 30 : 60, 0, 0);
  return [0, 30, 60, 90].map(add => formatHHMM(base.getTime() + add * 60000));
};
const leaveNativeEvents = (leave, nowMs) => {
  const target = leave ? leaveTargetMs(leave.time, nowMs) : null;
  if (!target) return [];
  const base = {
    scheduledDate: dateStrFromDate(new Date(target)),
    scheduledTime: leave.time,
    status: 'todo'
  };
  return [{
    ...base,
    id: 'leave-target-prepare',
    title: '🚪 帰宅目標まで30分。残りを確認して、引き継ぎの準備を',
    reminderMinutes: 30
  }, {
    ...base,
    id: 'leave-target-soon',
    title: '🚪 あと15分で出る時刻。着地に入りましょう',
    reminderMinutes: LEAVE_SOON_MINUTES
  }, {
    ...base,
    id: 'leave-target',
    title: '🚪 出る時刻です。残りは明日の自分へ',
    reminderMinutes: 0
  }];
};
function LeaveTargetBar({
  now,
  leave,
  lastEnd,
  remainingMinutes,
  remainingSummary,
  onSet,
  onSkip,
  onDuty,
  onExtend,
  onClear,
  onEndDay
}) {
  const [customTime, setCustomTime] = React.useState('');
  const [changing, setChanging] = React.useState(false);
  const target = leave ? leaveTargetMs(leave.time, now) : null;
  const left = target ? Math.ceil((target - now) / 60000) : null;
  const chipStyle = {
    flex: '1 1 0',
    minWidth: 0,
    padding: '9px 4px',
    borderRadius: 10,
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--text)',
    fontSize: 14,
    fontWeight: 800,
    cursor: 'pointer'
  };
  const wrap = (tone, children) => React.createElement("div", {
    className: "card",
    style: {
      overflow: 'hidden',
      borderLeft: `5px solid ${tone}`,
      padding: '12px 16px',
      display: 'grid',
      gap: 8
    }
  }, children);
  const choose = time => {
    onSet(time);
    setChanging(false);
    setCustomTime('');
  };
  if (!leave || changing) {
    return wrap('#6366F1', [React.createElement("div", {
      key: "head",
      style: {
        display: 'flex',
        alignItems: 'baseline',
        flexWrap: 'wrap',
        gap: 8
      }
    }, React.createElement("strong", {
      style: {
        fontSize: 14,
        color: 'var(--text)'
      }
    }, "🚪 今日は何時に出る？"), lastEnd ? React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--text-3)'
      }
    }, "前回のおしまい ", lastEnd) : null), React.createElement("div", {
      key: "sub",
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--text-2)'
      }
    }, "17時を過ぎると締切が消えます。出る時刻を、今日の締切にしましょう。"), React.createElement("div", {
      key: "chips",
      style: {
        display: 'flex',
        gap: 6
      }
    }, leaveTimeOptions(now).map(time => React.createElement("button", {
      key: time,
      type: "button",
      onClick: () => choose(time),
      style: chipStyle
    }, time))), React.createElement("div", {
      key: "custom",
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8
      }
    }, React.createElement("input", {
      type: "time",
      className: "inp",
      value: customTime,
      onChange: e => setCustomTime(e.target.value),
      "aria-label": "出る時刻を自分で指定",
      style: {
        flex: '0 0 auto',
        width: 112,
        padding: '6px 9px',
        fontSize: 12
      }
    }), React.createElement("button", {
      className: "btn-sm",
      onClick: () => choose(customTime),
      disabled: !customTime,
      style: {
        fontSize: 12,
        opacity: customTime ? 1 : .45
      }
    }, "この時刻にする"), changing ? React.createElement("button", {
      className: "btn-sm",
      onClick: () => setChanging(false),
      style: {
        marginLeft: 'auto',
        fontSize: 12
      }
    }, "やめる") : React.createElement(React.Fragment, null, React.createElement("button", {
      className: "btn-sm",
      onClick: onDuty,
      style: {
        marginLeft: 'auto',
        fontSize: 12
      }
    }, "🏥 今日は当直"), React.createElement("button", {
      className: "btn-sm",
      onClick: onSkip,
      style: {
        fontSize: 12
      }
    }, "今日は決めない")))]);
  }
  const over = left <= 0;
  const soon = !over && left <= LEAVE_SOON_MINUTES;
  const tone = over ? '#EF4444' : soon ? '#F59E0B' : '#6366F1';
  const headline = over ? `🚪 ${leave.time} を${-left}分すぎました` : `🚪 ${leave.time} に出る ・ あと${left >= 60 ? `${Math.floor(left / 60)}時間${left % 60 ? `${left % 60}分` : ''}` : `${left}分`}`;
  const message = remainingSummary + (over ? ' 出発予定を過ぎました。' : soon ? ' そろそろ出発の時間です。' : '');
  return wrap(tone, [React.createElement("div", {
    key: "head",
    style: {
      display: 'flex',
      alignItems: 'baseline',
      flexWrap: 'wrap',
      gap: 8
    }
  }, React.createElement("strong", {
    style: {
      fontSize: 15,
      color: 'var(--text)'
    }
  }, headline), leave.extends ? React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(245,158,11,.18)',
      color: 'var(--text)'
    }
  }, "延長", leave.extends, "回") : null), React.createElement("div", {
    key: "msg",
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-2)'
    }
  }, message, React.createElement('div', null, '30分前・15分前にお知らせ／定刻にポップアップ'),
  React.createElement('div', { style: { marginTop: 5, lineHeight: 1.6 } },
    '作業見積 ' + remainingMinutes + '分 ｜ ' + (left >= remainingMinutes ? '余裕 ' + (left - remainingMinutes) : '超過見込み ' + (remainingMinutes - left)) + '分（予定・休憩を除く）'),
    React.createElement('progress', { max: Math.max(1, left), value: Math.min(Math.max(1, left), remainingMinutes), style: { width: '100%', accentColor: remainingMinutes > left ? 'var(--danger, #dc2626)' : 'var(--accent)' } })), React.createElement("div", {
    key: "actions",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 8
    }
  }, over || soon ? React.createElement("button", {
    className: "btn-green",
    onClick: onEndDay,
    style: {
      padding: '7px 16px',
      fontSize: 12,
      fontWeight: 900
    }
  }, "今日はおしまい") : null, over ? React.createElement("button", {
    className: "btn-sm",
    onClick: onExtend,
    style: {
      fontSize: 12
    }
  }, "＋", LEAVE_EXTEND_MINUTES, "分だけ") : null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setChanging(true),
    style: {
      marginLeft: 'auto',
      fontSize: 12
    }
  }, "時刻を変える"), React.createElement("button", {
    className: "btn-sm",
    onClick: onClear,
    style: {
      fontSize: 12
    }
  }, "取り消す"))]);
}
function EndDayLogSection({
  logs,
  open,
  onToggleOpen,
  onCopy
}) {
  const weekly = pruneEndDayLogs(logs);
  const { start, end } = currentWeekRange();
  const total = weekly.reduce((sum, log) => sum + (log.count || 0), 0);
  const lastEnd = weekly.map(log => log.endedTime || '').filter(Boolean).at(-1);
  const patientCount = weekly.filter(log => log.mode !== 'daily').length;
  const dailyCount = weekly.filter(log => log.mode === 'daily').length;
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #6366F1'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(99,102,241,.07)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)'
    }
  }, "今週のおしまいログ"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(99,102,241,.14)',
      color: '#4338CA'
    }
  }, patientCount, "業務 / ", dailyCount, "就寝 / ", total, "件", lastEnd ? ` / ${lastEnd}` : '')), open && React.createElement("div", {
    style: {
      padding: '12px 16px 16px',
      borderTop: '1px solid var(--border)',
      display: 'grid',
      gap: 10
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      justifyContent: 'space-between',
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 800
    }
  }, start, "(", weekdayLabel(start), ") - ", end, "(", weekdayLabel(end), ")"), React.createElement("button", {
    className: "btn-dark",
    onClick: onCopy,
    disabled: weekly.length === 0,
    style: {
      padding: '6px 12px',
      fontSize: 12,
      opacity: weekly.length === 0 ? .45 : 1
    }
  }, "今週分をコピー")), weekly.length === 0 ? React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--text-3)',
      fontSize: 12
    }
  }, "今週のおしまいログはまだありません。") : weekly.map(log => React.createElement("div", {
    key: `${log.date}-${log.mode}`,
    style: {
      background: 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '9px 11px'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 6,
      alignItems: 'center'
    }
  }, React.createElement("strong", {
    style: {
      fontSize: 13,
      color: 'var(--text)'
    }
  }, log.date, "(", weekdayLabel(log.date), ") ", endDayModeLabel(log.mode), log.endedTime ? ` ${log.endedTime}` : ''), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(22,163,74,.12)',
      color: 'var(--done)'
    }
  }, log.count || 0, "件")), React.createElement("pre", {
    style: {
      margin: 0,
      whiteSpace: 'pre-wrap',
      color: 'var(--text-2)',
      fontSize: 11,
      lineHeight: 1.55,
      fontFamily: 'var(--font-sans)'
    }
  }, formatEndDayLogs([log]).split('\n').slice(3).join('\n'))))));
}
function RewardSection({
  rewards,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove
}) {
  const WHEN_PRESETS = ['今日', '今週末', '今月', 'いつでも'];
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #F59E0B'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(245,158,11,.10)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)'
    }
  }, "ご褒美 🎁"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(245,158,11,.18)',
      color: '#92400E'
    }
  }, rewards.length, "件"), React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, "キャラをつつくと提示")), open && React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      borderTop: '1px solid var(--border)'
    }
  }, rewards.length === 0 ? React.createElement("p", {
    style: {
      margin: '12px 0',
      color: 'var(--text-3)',
      fontSize: 12,
      lineHeight: 1.7
    }
  }, "週末に31アイス、お風呂で漫画、終わったら推しの動画…自分への馬車馬のにんじんを置いておけます。") : React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7,
      marginTop: 12
    }
  }, rewards.map(reward => React.createElement("div", {
    key: reward.id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, .7fr) auto',
      gap: 6,
      alignItems: 'center'
    }
  }, React.createElement("input", {
    value: reward.text || '',
    onChange: e => onUpdate(reward.id, {
      text: e.target.value
    }),
    className: "inp",
    style: {
      padding: '6px 9px',
      fontSize: 12
    },
    "aria-label": "ご褒美の内容"
  }), React.createElement("input", {
    value: reward.when || '',
    onChange: e => onUpdate(reward.id, {
      when: e.target.value
    }),
    className: "inp",
    style: {
      padding: '6px 9px',
      fontSize: 12
    },
    placeholder: "いつ",
    list: "reward-when-presets",
    "aria-label": "いつ"
  }), React.createElement("button", {
    className: "btn-sm",
    onClick: () => onRemove(reward.id),
    style: {
      opacity: .65
    }
  }, "削除")))), React.createElement("datalist", {
    id: "reward-when-presets"
  }, WHEN_PRESETS.map(w => React.createElement("option", {
    key: w,
    value: w
  }))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,.7fr) auto',
      gap: 6,
      marginTop: 12
    }
  }, React.createElement("input", {
    value: form.text,
    onChange: e => setForm(prev => ({
      ...prev,
      text: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    className: "inp",
    placeholder: "週末に31アイス",
    "aria-label": "追加するご褒美"
  }), React.createElement("input", {
    value: form.when,
    onChange: e => setForm(prev => ({
      ...prev,
      when: e.target.value
    })),
    onKeyDown: e => {
      if (e.key === 'Enter') onAdd();
    },
    className: "inp",
    placeholder: "今週末",
    list: "reward-when-presets",
    "aria-label": "いつ"
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: onAdd,
    disabled: !form.text.trim(),
    style: {
      opacity: !form.text.trim() ? .45 : 1
    }
  }, "追加"))));
}
function SettingsSubSection({
  icon,
  title,
  summary,
  open,
  onToggle,
  children
}) {
  return React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 12,
      background: 'var(--surface-2)',
      overflow: 'hidden'
    }
  }, React.createElement("button", {
    onClick: onToggle,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      width: '100%',
      padding: '10px 12px',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontSize: 12,
      color: 'var(--text)',
      fontWeight: 800,
      textAlign: 'left'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 13
  }) : React.createElement(ChevronRight, {
    size: 13
  }), React.createElement("span", null, icon, " ", title), summary ? React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 10,
      color: 'var(--text-3)',
      fontWeight: 700,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, summary) : null), open ? React.createElement("div", {
    style: {
      padding: '2px 12px 12px'
    }
  }, children) : null);
}
function PresetHub({
  open,
  onToggle,
  label,
  children
}) {
  return React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onToggle,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 700
    }
  }, open ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "⚙️ ", label || 'プリセット編集'), open ? React.createElement("div", {
    style: {
      marginTop: 8,
      paddingLeft: 10,
      borderLeft: '2px solid var(--border)',
      display: 'grid',
      gap: 10
    }
  }, children) : null);
}
function CoachSizeSlider({
  value,
  onChange,
  label = 'キャラの大きさ'
}) {
  // ドラッグ中は手元の値だけ動かし、指を止めてから保存する（保存のたびに同期・通知の再計算が走るため）
  const [draft, setDraft] = React.useState(normalizeCoachSize(value));
  React.useEffect(() => setDraft(normalizeCoachSize(value)), [value]);
  React.useEffect(() => {
    if (draft === normalizeCoachSize(value)) return;
    const id = setTimeout(() => onChange(draft), 250);
    return () => clearTimeout(id);
  }, [draft]);
  return React.createElement("label", {
    style: {
      width: '100%',
      maxWidth: 320,
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0, 1fr) 3.2em',
      alignItems: 'center',
      gap: 8,
      marginTop: 8,
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, label, React.createElement("input", {
    type: "range",
    min: 0.7,
    max: 1.5,
    step: 0.05,
    value: draft,
    onChange: e => setDraft(normalizeCoachSize(e.target.value)),
    style: {
      width: '100%',
      accentColor: 'var(--accent)'
    }
  }), React.createElement("span", {
    style: {
      textAlign: 'right',
      color: 'var(--text-2)'
    }
  }, `${Math.round(draft * 100)}%`));
}
// キャラ別の大きさ。選んだキャラだけ倍率を変え、全体の大きさに掛け合わせて表示する。
function CoachCharacterSizeControl({
  coachCast,
  onChange
}) {
  const enabled = COACH_CAST_OPTIONS.filter(c => coachCast[c.id] !== false);
  const options = enabled.length ? enabled : COACH_CAST_OPTIONS;
  const [selected, setSelected] = React.useState(options[0]?.id || '');
  const current = options.some(c => c.id === selected) ? selected : options[0]?.id || '';
  const sizes = coachCast.coachSizes || {};
  const value = normalizeCoachSize(sizes[current] ?? 1);
  const currentLabel = (options.find(c => c.id === current) || {}).label || '';
  if (!current) return null;
  return React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 320,
      display: 'grid',
      gap: 4,
      marginTop: 10,
      paddingTop: 8,
      borderTop: '1px dashed var(--border)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, React.createElement("label", {
    htmlFor: "coach-character-size-target",
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, "キャラ別"), React.createElement("select", {
    id: "coach-character-size-target",
    value: current,
    onChange: e => setSelected(e.target.value),
    style: {
      flex: '1 1 0',
      minWidth: 0,
      fontSize: 12,
      padding: '4px 6px'
    }
  }, options.map(c => React.createElement("option", {
    key: c.id,
    value: c.id
  }, sizes[c.id] ? `${c.label}（${Math.round(normalizeCoachSize(sizes[c.id]) * 100)}%）` : c.label))), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: value === 1,
    onClick: () => onChange(current, 1),
    style: {
      flex: '0 0 auto',
      width: 'auto',
      minHeight: 0,
      opacity: value === 1 ? .45 : 1,
      fontSize: 11,
      padding: '3px 8px',
      whiteSpace: 'nowrap'
    }
  }, "100%に戻す")), React.createElement(CoachSizeSlider, {
    key: current,
    label: currentLabel,
    value,
    onChange: size => onChange(current, size)
  }), React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 10.5,
      lineHeight: 1.4
    }
  }, "全体の大きさに掛け合わせます。二人で並ぶときは、大きいほうに枠を合わせます。"));
}
function DataToolsPanel({
  gasConfig,
  gasStatus,
  coachCast,
  onToggleCast,
  onMentorArtChange,
  onCoachSizeChange,
  onCoachCharacterSizeChange,
  onOpenGasDialog,
  onPull,
  onPush,
  gasPayloadBytes,
  localPayloadBytes,
  gasNeedsChunkedStore,
  gasDriveStorage,
  gasSyncInfo,
  onResolveGasConflict,
  onExportFile,
  onExportClipboard,
  onImport,
  onRestore,
  examCheckPrompt,
  onExamCheckPromptChange,
  onRequestExamCheckNotifications,
  gasOpen,
  onToggleGas,
  charOpen,
  onToggleChar,
  backupOpen,
  onToggleBackup
}) {
  const gasSummary = !gasConfig.url ? '未設定' : gasStatus === 'conflict' ? '⚠ 競合（要確認）' : gasStatus === 'error' ? 'エラー（自動で再送）' : gasStatus === 'syncing' ? '同期中…' : gasStatus === 'pending' ? '未送信あり' : '接続済 ' + formatBytes(gasPayloadBytes) + (gasNeedsChunkedStore ? ' ⚠' : '');
  const charSummary = '登場キャラ・端末通知';
  return React.createElement("div", {
    className: "data-tools-panel",
    style: {
      marginTop: 10,
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      padding: 12,
      fontSize: 12,
      display: 'grid',
      gap: 8
    }
  }, React.createElement(SettingsSubSection, {
    icon: "🔄",
    title: "同期 (GAS)",
    summary: gasSummary,
    open: gasOpen,
    onToggle: onToggleGas
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onOpenGasDialog,
    style: {
      color: 'var(--accent)',
      fontWeight: 700,
      border: '1px solid var(--border)',
      borderRadius: 8,
      padding: '5px 10px'
    }
  }, gasConfig.url ? 'GAS設定を開く' : 'GASを設定する'), !gasConfig.url && React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11
    }
  }, "設定するとPixel⇔Windows間で同期できます")), gasConfig.url && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center',
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: onPull,
    disabled: gasStatus === 'syncing',
    style: {
      fontSize: 12,
      padding: '7px 16px'
    }
  }, "↓ GASから読み込む"), React.createElement("button", {
    className: "btn-dark",
    onClick: onPush,
    disabled: gasStatus === 'syncing',
    style: {
      fontSize: 12,
      padding: '7px 16px'
    }
  }, "↑ GASに保存する"), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 500
    }
  }, "変更時3秒後に自動保存")), gasConfig.url && gasStatus === 'conflict' && onResolveGasConflict && React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: onResolveGasConflict,
    style: {
      fontSize: 12,
      padding: '7px 16px',
      marginBottom: 10,
      background: '#B45309',
      borderColor: '#B45309'
    }
  }, "⚠ 同期の競合を確認する"), gasConfig.url && gasSyncInfo && React.createElement("div", {
    style: {
      marginBottom: 8,
      fontSize: 11,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, gasSyncInfo), React.createElement("div", {
    className: "data-size-meter",
    style: {
      display: 'grid',
      gap: 3,
      padding: '9px 10px',
      borderRadius: 10,
      border: `1px solid ${gasNeedsChunkedStore ? '#FBBF24' : 'var(--border)'}`,
      background: gasNeedsChunkedStore ? 'rgba(251,191,36,.13)' : 'var(--surface)',
      color: gasNeedsChunkedStore ? '#92400E' : 'var(--text-3)',
      fontSize: 11,
      lineHeight: 1.55
    }
  }, React.createElement("strong", {
    style: {
      color: gasNeedsChunkedStore ? '#92400E' : 'var(--text-2)',
      fontSize: 11
    }
  }, "同期サイズ ", formatBytes(gasPayloadBytes), " / ローカル ", formatBytes(localPayloadBytes)), React.createElement("span", null, gasDriveStorage ? "Googleドライブに保存しています（容量の上限なし・1時間ごとの控えを30日分）。" : gasNeedsChunkedStore ? "GASの保存上限(約450KB)に近づいています。不要なログを整理すると安全です。" : "GASの保存上限(約450KB)に対して余裕があります。"))), React.createElement(SettingsSubSection, {
    icon: "🎭",
    title: "キャラ・通知",
    summary: charSummary,
    open: charOpen,
    onToggle: onToggleChar
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("span", { style: { color: 'var(--text-3)', fontSize: 12 } }, '外部AI通知は廃止しました。端末通知は引き続き利用できます。')), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, "登場キャラ"), COACH_CAST_OPTIONS.map(c => React.createElement("label", {
    key: c.id,
    className: "tag",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      cursor: 'pointer',
      border: '1px solid var(--border)',
      background: coachCast[c.id] !== false ? 'rgba(108,62,248,.10)' : 'var(--surface)',
      color: coachCast[c.id] !== false ? 'var(--accent)' : 'var(--text-3)'
    }
  }, React.createElement("input", {
    type: "checkbox",
    checked: coachCast[c.id] !== false,
    onChange: e => onToggleCast(c.id, e.target.checked),
    style: {
      margin: 0,
      accentColor: 'var(--accent)'
    }
  }), c.label))), React.createElement("div", {
    style: {
      width: '100%',
      display: 'grid',
      gap: 6,
      marginTop: 2
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, "エストの見た目"), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 7,
      maxWidth: 320
    }
  }, COACH_MENTOR_ART_OPTIONS.map(option => {
    const selected = coachCast.mentorArt === option.id;
    return React.createElement("label", {
      key: option.id,
      style: {
        minWidth: 0,
        display: 'grid',
        gridTemplateColumns: '44px minmax(0, 1fr)',
        alignItems: 'center',
        gap: 7,
        padding: '5px 8px 5px 5px',
        borderRadius: 10,
        border: selected ? '1.5px solid var(--accent)' : '1px solid var(--border)',
        background: selected ? 'rgba(108,62,248,.10)' : 'var(--surface)',
        color: selected ? 'var(--accent)' : 'var(--text-2)',
        cursor: 'pointer',
        fontSize: 11,
        fontWeight: 800
      }
    }, React.createElement("input", {
      type: "radio",
      name: "coach-mentor-art",
      value: option.id,
      checked: selected,
      onChange: () => onMentorArtChange(option.id),
      style: {
        position: 'absolute',
        opacity: 0,
        pointerEvents: 'none'
      }
    }), React.createElement("img", {
      src: `chibi_split_pngs/${option.preview}`,
      alt: "",
      width: 44,
      height: 56,
      style: {
        width: 44,
        height: 56,
        objectFit: 'contain'
      }
    }), React.createElement("span", {
      style: {
        minWidth: 0,
        overflowWrap: 'anywhere',
        lineHeight: 1.35
      }
    }, option.label));
  }))), React.createElement(CoachSizeSlider, {
    label: '全体の大きさ',
    value: coachCast.coachSize,
    onChange: onCoachSizeChange
  }), onCoachCharacterSizeChange && React.createElement(CoachCharacterSizeControl, {
    coachCast,
    onChange: onCoachCharacterSizeChange
  }), React.createElement("button", {
    className: "btn-ghost",
    onClick: () => window.open('./dialogue-editor.html', '_blank'),
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "🎭 セリフ編集…"), window.Capacitor?.isNativePlatform?.() && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => window.dispatchEvent(new CustomEvent('patient-triage-open-hourly-settings')),
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "🔔 時報通知（Android）…")), React.createElement("div", {
    style: { display: 'grid', gap: 8, padding: 10, border: '1px solid var(--border)', borderRadius: 11, background: 'var(--surface-2)' }
  }, React.createElement("strong", {
    style: { color: 'var(--text)', fontSize: 12 }
  }, "🧪 検査チェック提示"), React.createElement("label", {
    style: { display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800 }
  }, React.createElement("input", {
    type: "checkbox",
    checked: examCheckPrompt.enabled,
    onChange: event => onExamCheckPromptChange({ ...examCheckPrompt, enabled: event.target.checked })
  }), "自動提示・Android通知を有効にする"), React.createElement("div", {
    style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }
  }, examCheckPrompt.times.map((time, index) => React.createElement("label", {
    key: index,
    style: { display: 'grid', gap: 4, color: 'var(--text-3)', fontSize: 10, fontWeight: 800 }
  }, `時刻${index + 1}`, React.createElement("input", {
    type: "time",
    value: time,
    className: "inp",
    onChange: event => {
      const times = [...examCheckPrompt.times];
      times[index] = event.target.value;
      onExamCheckPromptChange({ ...examCheckPrompt, times });
    },
    style: { minWidth: 0, padding: '7px 8px' }
  })))), React.createElement("label", {
    style: { display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800 }
  }, React.createElement("input", {
    type: "checkbox",
    checked: examCheckPrompt.weekdaysOnly,
    onChange: event => onExamCheckPromptChange({ ...examCheckPrompt, weekdaysOnly: event.target.checked })
  }), "平日のみ"), window.Capacitor?.isNativePlatform?.() && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onRequestExamCheckNotifications,
    style: { justifySelf: 'start' }
  }, "🔔 通知許可・再予約")), React.createElement(SettingsSubSection, {
    icon: "💾",
    title: "バックアップ",
    summary: "書き出し / 復元",
    open: backupOpen,
    onToggle: onToggleBackup
  }, React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 7,
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: onExportFile,
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "ファイル保存(.json)"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onExportClipboard,
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "クリップボードにコピー"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onImport,
    style: {
      fontSize: 11,
      padding: '7px 14px',
      marginLeft: 'auto'
    }
  }, "インポート…")), React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      margin: 0
    }
  }, "※ 患者符丁以外の個人情報は入れないこと。"), React.createElement(BackupRestoreSection, {
    onRestore: onRestore
  })));
}
function RoutinePresetSection({
  presets,
  open,
  onToggleOpen,
  onUpdate,
  onAdd,
  onRemove,
  onApplyToday
}) {
  const toggleWeekday = (preset, day) => {
    const days = new Set(preset.weekdays || []);
    if (days.has(day)) days.delete(day);else days.add(day);
    onUpdate(preset.id, {
      weekdays: [...days].sort((a, b) => a - b)
    });
  };
  const rows = presets.map(preset => {
    const isEvent = preset.kind === 'event';
    const taskTypes = preset.mode === 'daily' ? DAILY_TASK_TYPES : GENERAL_TASK_TYPES;
    return React.createElement("div", {
      key: preset.id,
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.3fr) 78px 92px 100px',
        gap: 6,
        alignItems: 'center',
        borderTop: '1px solid var(--border)',
        paddingTop: 8,
        marginTop: 8
      }
    }, React.createElement("input", {
      value: preset.title || '',
      onChange: e => onUpdate(preset.id, {
        title: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }), React.createElement("select", {
      value: preset.kind || 'task',
      onChange: e => onUpdate(preset.id, {
        kind: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }, React.createElement("option", {
      value: "task"
    }, "すきま"), React.createElement("option", {
      value: "event"
    }, "予定")), isEvent ? React.createElement("input", {
      type: "time",
      value: preset.scheduledTime || '',
      onChange: e => onUpdate(preset.id, {
        scheduledTime: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }) : React.createElement("select", {
      value: preset.mode || 'daily',
      onChange: e => onUpdate(preset.id, {
        mode: e.target.value
      }),
      className: "inp",
      style: {
        padding: '5px 8px',
        fontSize: 12
      }
    }, React.createElement("option", {
      value: "patient"
    }, "ぺいとり"), React.createElement("option", {
      value: "daily"
    }, "でいとり")), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(preset.id)
    }, "削除"), React.createElement("div", {
      style: {
        gridColumn: '1 / -1',
        display: 'flex',
        gap: 5,
        flexWrap: 'wrap'
      }
    }, WEEKDAY_OPTIONS.map(day => React.createElement("button", {
      key: day.id,
      className: "tag",
      onClick: () => toggleWeekday(preset, day.id),
      style: {
        background: (preset.weekdays || []).includes(day.id) ? 'var(--accent)' : 'var(--surface-2)',
        color: (preset.weekdays || []).includes(day.id) ? '#fff' : 'var(--text-3)',
      border: '1px solid var(--border)',
      cursor: 'pointer'
    }
    }, day.label))), !isEvent && React.createElement("div", {
      style: {
        gridColumn: '1 / -1',
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap'
      }
    }, React.createElement("select", {
      value: preset.type || (preset.mode === 'daily' ? 'home' : 'docs'),
      onChange: e => onUpdate(preset.id, {
        type: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '5px 8px',
        fontSize: 12
      }
    }, taskTypes.map(t => React.createElement("option", {
      key: t.id,
      value: t.id
    }, t.label))), React.createElement("select", {
      value: preset.estimate || '5',
      onChange: e => onUpdate(preset.id, {
        estimate: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '5px 8px',
        fontSize: 12
      }
    }, ESTIMATES.map(e => React.createElement("option", {
      key: e.id,
      value: e.id
    }, e.label))), preset.mode === 'daily' && React.createElement("select", {
      value: preset.dailyPriority || 'normal',
      onChange: e => onUpdate(preset.id, {
        dailyPriority: e.target.value
      }),
      className: "inp",
      style: {
        width: 'auto',
        padding: '5px 8px',
        fontSize: 12
      }
    }, DAILY_TASK_PRIORITIES.map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.label))), React.createElement("button", {
      className: "tag",
      onClick: () => onUpdate(preset.id, {
        closer: !preset.closer
      }),
      title: "締めタスク: 他のタスクが全部終わるまで「次の一手」に提案されません",
      style: {
        background: preset.closer ? '#0F766E' : 'var(--surface-2)',
        color: preset.closer ? '#fff' : 'var(--text-3)',
        border: '1px solid ' + (preset.closer ? '#0F766E' : 'var(--border)'),
        cursor: 'pointer'
      }
    }, "🌙 締め")));
  });
  return React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, open ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "固定予定・固定すきま (", presets.length, ")"), open && React.createElement("div", {
    style: {
      marginTop: 10,
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      padding: 14
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-dark",
    onClick: onApplyToday
  }, "今日分を一括登録"), React.createElement("button", {
    className: "btn-ghost",
    onClick: onAdd
  }, "+ 固定項目")), rows));
}
function pad2(n) {
  return String(Math.abs(n)).padStart(2, '0');
}
function formatMSS(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  return `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`;
}
function elapsedMsOf(running, now) {
  if (!running) return 0;
  const base = running.pausedAt ? running.pausedAt : now;
  return Math.max(0, base - running.startedAt - (running.accumulatedPaused || 0));
}
const suspendedRunningSnapshot = running => {
  if (!running) return null;
  return {
    ...running,
    pausedAt: running.pausedAt || Date.now(),
    suspendedAt: Date.now()
  };
};
const TIMER_CHIBI = {
  timer: {
    neutral: 'blue_white_girl_06_clipboard.png',
    paused: 'blue_white_girl_04_thinking.png',
    warn: 'blue_white_girl_05_hurrying.png',
    over: 'red_antler_girl_05_hurrying.png',
    done: 'blue_white_girl_07_completed.png'
  },
  tally: {
    neutral: 'red_antler_girl_01_neutral.png',
    paused: 'red_antler_girl_04_thinking.png',
    warn: 'red_antler_girl_05_hurrying.png',
    over: 'red_antler_girl_03_cheer.png',
    done: 'red_antler_girl_08_sleeping.png'
  }
};
// タイマー・件数クリッカーの開始画面。プリセットはワンタップで開始し、分数・件数は計測中にも変えられる。
function RunningStartDialog({
  mode,
  presets,
  defaultTitle,
  defaultAmount,
  onStart,
  onSavePresets,
  onClose
}) {
  const isTally = mode === 'tally';
  const amountKey = isTally ? 'count' : 'mins';
  const unit = isTally ? '件' : '分';
  const list = presets || [];
  const [title, setTitle] = React.useState(defaultTitle || (isTally ? '件数クリッカー' : '自由タイマー'));
  const [amount, setAmount] = React.useState(defaultAmount == null ? '' : String(defaultAmount));
  const [saveAsPreset, setSaveAsPreset] = React.useState(false);
  const [editDraft, setEditDraft] = React.useState(null);
  const [error, setError] = React.useState('');
  const parseAmount = value => {
    const n = isTally ? Number.parseInt(value, 10) : Number.parseFloat(value);
    if (!Number.isFinite(n)) return null;
    if (isTally) return n >= 1 && n <= 9999 ? n : null;
    return n >= 0.5 && n <= 600 ? Math.round(n * 10) / 10 : null;
  };
  const amountRule = isTally ? '件数は1〜9999の整数で入れてください' : '分数は0.5〜600で入れてください';
  const startFromForm = () => {
    const cleanTitle = title.trim() || (isTally ? '件数クリッカー' : '自由タイマー');
    const value = parseAmount(amount);
    if (value == null) {
      setError(amountRule);
      return;
    }
    if (saveAsPreset) {
      const others = list.filter(item => !(item.title === cleanTitle && item[amountKey] === value));
      onSavePresets([...others, {
        id: uid(),
        title: cleanTitle,
        [amountKey]: value
      }].slice(-RUNNING_PRESET_LIMIT));
    }
    onStart(cleanTitle, value);
  };
  const saveEdits = () => {
    const cleaned = [];
    for (const item of editDraft) {
      const cleanTitle = String(item.title || '').trim();
      if (!cleanTitle) {
        setError('プリセット名が空の行があります');
        return;
      }
      const value = parseAmount(item[amountKey]);
      if (value == null) {
        setError(`「${cleanTitle}」: ${amountRule}`);
        return;
      }
      cleaned.push({
        id: item.id,
        title: cleanTitle,
        [amountKey]: value
      });
    }
    onSavePresets(cleaned);
    setEditDraft(null);
    setError('');
  };
  const sectionLabel = text => React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-3)'
    }
  }, text);
  const presetChips = list.length > 0 ? React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, list.map(item => React.createElement("button", {
    key: item.id,
    type: "button",
    className: "set-chip",
    onClick: () => onStart(item.title, item[amountKey]),
    title: `${item.title}を${item[amountKey]}${unit}ですぐ開始`,
    style: {
      maxWidth: '100%',
      overflowWrap: 'anywhere',
      textAlign: 'left'
    }
  }, "▶ ", item.title, React.createElement("span", {
    style: {
      marginLeft: 4,
      opacity: .65,
      fontVariantNumeric: 'tabular-nums'
    }
  }, item[amountKey], unit)))) : React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, "まだありません。下で「プリセットに追加」にチェックして始めると、次から1タップで開始できます。");
  const presetEditor = editDraft && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, editDraft.length === 0 && React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12,
      color: 'var(--text-3)'
    }
  }, "プリセットはすべて削除されます。"), editDraft.map((item, index) => React.createElement("div", {
    key: item.id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) 5.5em auto',
      gap: 6,
      alignItems: 'center'
    }
  }, React.createElement("input", {
    id: `running-preset-title-${item.id}`,
    value: item.title,
    onChange: e => setEditDraft(prev => prev.map((row, i) => i === index ? {
      ...row,
      title: e.target.value
    } : row)),
    "aria-label": "プリセット名",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 12
    }
  }), React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      fontSize: 11,
      color: 'var(--text-3)'
    }
  }, React.createElement("input", {
    id: `running-preset-amount-${item.id}`,
    type: "number",
    inputMode: isTally ? 'numeric' : 'decimal',
    value: item[amountKey],
    onChange: e => setEditDraft(prev => prev.map((row, i) => i === index ? {
      ...row,
      [amountKey]: e.target.value
    } : row)),
    "aria-label": isTally ? '件数' : '分数',
    className: "inp",
    style: {
      minWidth: 0,
      width: '100%',
      fontSize: 12
    }
  }), unit), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setEditDraft(prev => prev.filter((_, i) => i !== index)),
    style: {
      color: '#DC2626'
    },
    "aria-label": `${item.title || 'プリセット'}を削除`
  }, "削除"))), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 6
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => {
      setEditDraft(null);
      setError('');
    }
  }, "やめる"), React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: saveEdits,
    style: {
      padding: '6px 14px',
      fontSize: 12
    }
  }, "保存")));
  return ReactDOM.createPortal(React.createElement("div", {
    className: "dialog-bg",
    onClick: onClose
  }, React.createElement("div", {
    className: "dialog",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": isTally ? '件数クリッカーを始める' : 'タイマーを始める',
    onClick: e => e.stopPropagation(),
    onKeyDown: e => {
      if (e.key === 'Escape') onClose();
    },
    style: {
      maxWidth: 460,
      display: 'grid',
      gap: 12
    }
  }, React.createElement("h3", {
    style: {
      margin: 0
    }
  }, isTally ? '🔢 件数クリッカー' : '⏱ タイマー'), React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, sectionLabel('プリセット（タップですぐ開始）'), list.length > 0 && !editDraft && React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => {
      setEditDraft(list.map(item => ({
        ...item,
        [amountKey]: String(item[amountKey])
      })));
      setError('');
    },
    style: {
      fontSize: 11
    }
  }, "編集")), editDraft ? presetEditor : presetChips), !editDraft && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7,
      paddingTop: 12,
      borderTop: '1px solid var(--border)'
    }
  }, sectionLabel('新しく始める'), React.createElement("input", {
    id: `running-start-title-${mode}`,
    value: title,
    onChange: e => setTitle(e.target.value),
    "aria-label": isTally ? '何を数えますか' : '何のタイマーにしますか',
    placeholder: isTally ? '何を数えますか？' : '何のタイマーにしますか？',
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 13
    }
  }), React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-2)'
    }
  }, isTally ? '何件で区切りますか？' : '何分で測りますか？', React.createElement("input", {
    id: `running-start-amount-${mode}`,
    type: "number",
    inputMode: isTally ? 'numeric' : 'decimal',
    value: amount,
    onChange: e => {
      setAmount(e.target.value);
      setError('');
    },
    onKeyDown: e => {
      if (e.key === 'Enter') startFromForm();
    },
    placeholder: isTally ? '例: 10' : '例: 5',
    className: "inp",
    style: {
      width: '6em',
      minWidth: 0,
      fontSize: 13
    }
  }), unit), React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      color: 'var(--text-2)'
    }
  }, React.createElement("input", {
    id: `running-start-save-${mode}`,
    type: "checkbox",
    checked: saveAsPreset,
    onChange: e => setSaveAsPreset(e.target.checked)
  }), "プリセットに追加して始める")), error && React.createElement("p", {
    role: "alert",
    style: {
      margin: 0,
      fontSize: 12,
      fontWeight: 700,
      color: '#DC2626'
    }
  }, error), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 11,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, isTally ? '始めたあとも、計測バーの ✎ で今の件数と目標件数を変えられます。' : '始めたあとも、計測バーの ✎ で全体の分数を変えられます。'), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onClose
  }, "閉じる"), !editDraft && React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: startFromForm,
    style: {
      padding: '8px 16px',
      fontSize: 13
    }
  }, "スタート")))), document.body);
}
function FloatingTimerBar({
  running,
  onIncrement,
  onAddMinute,
  onEditTarget,
  onPauseToggle,
  onReset,
  onStop,
  onComplete
}) {
  // 毎秒のtickはこのバーの中だけで完結させ、アプリ全体の再レンダリングを避ける
  const [now, setNow] = React.useState(Date.now());
  const firedRef = React.useRef(false);
  React.useEffect(() => {
    if (!running || running.pausedAt) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);
  React.useEffect(() => {
    if (!running || running.mode !== 'timer') {
      firedRef.current = false;
      return;
    }
    if (running.pausedAt) return;
    const over = elapsedMsOf(running, now) >= (running.durationMs || 0);
    if (over && !firedRef.current) {
      firedRef.current = true;
      try {
        if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
      } catch {}
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'done',
          text: `⏰ ${running.title} の見積もり時間です`,
          actor: 'mentor',
          pose: 'clipboard'
        }
      }));
    } else if (!over && firedRef.current) {
      firedRef.current = false;
    }
  }, [running, now]);
  if (!running) return null;
  const isTally = running.mode === 'tally';
  const paused = !!running.pausedAt;
  const elapsedMs = elapsedMsOf(running, now);
  const elapsedSec = Math.floor(elapsedMs / 1000);
  let main, sub, accent, progressPct, chibiPose;
  if (isTally) {
    const count = running.currentCount || 0;
    const target = running.targetCount || 0;
    const remaining = Math.max(0, target - count);
    const pace = elapsedSec > 0 ? (count / (elapsedSec / 60)) : 0;
    const minutesPerItem = count > 0 ? elapsedSec / 60 / count : null;
    const etaMin = pace > 0 && remaining > 0 ? Math.ceil(remaining / pace) : null;
    const done = target > 0 && count >= target;
    const showTarget = target <= 0 || done || remaining <= 3;
    accent = done ? '#16A34A' : '#0EA5E9';
    progressPct = target > 0 ? Math.min(100, (count / target) * 100) : 0;
    main = showTarget ? `${count}/${target}件` : `${count}件`;
    sub = `経過 ${formatMSS(elapsedSec)}・1件あたり${minutesPerItem != null ? minutesPerItem.toFixed(1) : '--'}分${etaMin != null ? `・あと${etaMin}分` : (done ? '・🎉達成' : '')}`;
    chibiPose = paused ? 'paused' : (done ? 'done' : (progressPct >= 75 ? 'over' : (count > 0 ? 'warn' : 'neutral')));
  } else {
    const totalMs = running.durationMs || 0;
    const remainMs = totalMs - elapsedMs;
    const over = remainMs < 0;
    accent = over ? '#DC2626' : (remainMs < 60000 ? '#F59E0B' : '#6C3EF8');
    progressPct = totalMs > 0 ? Math.min(100, (elapsedMs / totalMs) * 100) : 0;
    main = `${over ? '+' : ''}${formatMSS(Math.abs(remainMs) / 1000)}`;
    sub = `見積${Math.round(totalMs / 60000)}分 ${over ? '（超過）' : '残り'}`;
    chibiPose = paused ? 'paused' : (over ? 'over' : (remainMs < 60000 ? 'warn' : 'neutral'));
  }
  const chibiImg = TIMER_CHIBI[isTally ? 'tally' : 'timer'][chibiPose] || TIMER_CHIBI[isTally ? 'tally' : 'timer'].neutral;
  return React.createElement("div", {
    className: "floating-timer-bar",
    style: {
      position: 'fixed',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: 'max(96px, calc(env(safe-area-inset-bottom) + 96px))',
      zIndex: 9050,
      width: 'min(560px, calc(100vw - 24px))',
      background: 'var(--surface)',
      border: '2px solid ' + accent,
      borderRadius: 14,
      boxShadow: '0 10px 32px rgba(24,15,62,.28)',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      height: 4,
      background: 'rgba(0,0,0,.06)'
    }
  }, React.createElement("div", {
    style: {
      width: `${progressPct}%`,
      height: '100%',
      background: accent,
      transition: 'width .3s ease'
    }
  })), React.createElement("div", {
    style: {
      padding: '8px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("img", {
    src: 'chibi_split_pngs/' + chibiImg,
    alt: '',
    decoding: 'async',
    style: {
      width: 56,
      height: 56,
      objectFit: 'contain',
      flexShrink: 0,
      filter: 'drop-shadow(0 4px 8px rgba(52,38,99,.18))',
      transform: paused ? 'scale(0.96)' : 'none',
      opacity: paused ? 0.7 : 1,
      transition: 'transform .2s ease, opacity .2s ease'
    }
  }), React.createElement("div", {
    style: {
      flex: '1 1 160px',
      minWidth: 0
    }
  }, React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 700,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    title: running.title
  }, isTally ? '🔢 ' : '⏱ ', running.title), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'monospace',
      fontSize: 22,
      fontWeight: 900,
      color: accent,
      lineHeight: 1
    }
  }, main), React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, paused ? '一時停止中' : sub))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, isTally && React.createElement("button", {
    onClick: onIncrement,
    className: "btn-dark",
    disabled: paused,
    style: {
      padding: '7px 14px',
      fontSize: 14,
      fontWeight: 900,
      opacity: paused ? .42 : 1
    },
    "aria-label": "1件追加"
  }, "+1"), !isTally && React.createElement("button", {
    onClick: onAddMinute,
    className: "btn-sm",
    style: {
      fontSize: 11,
      padding: '5px 8px'
    },
    title: "1分延長"
  }, "+1分"), onEditTarget && React.createElement("button", {
    onClick: onEditTarget,
    className: "btn-sm",
    style: {
      fontSize: 11,
      padding: '5px 8px'
    },
    title: isTally ? '今の件数・目標件数を変更' : '全体の分数を変更',
    "aria-label": isTally ? '件数を変更' : '分数を変更'
  }, "✎"), React.createElement("button", {
    onClick: onPauseToggle,
    className: paused ? "btn-dark" : "btn-sm",
    style: {
      fontSize: 11,
      padding: '5px 10px',
      fontWeight: 800
    },
    title: paused ? "再開" : "一時停止",
    "aria-label": paused ? "再開" : "一時停止"
  }, paused ? '▶ 再開' : '⏸ 一時停止'), React.createElement("button", {
    onClick: onReset,
    className: "btn-sm",
    style: {
      fontSize: 11,
      padding: '5px 8px',
      opacity: .8
    },
    title: "リセット"
  }, "↺"), React.createElement("button", {
    onClick: onComplete,
    className: "btn-green",
    style: {
      fontSize: 11,
      padding: '5px 10px'
    },
    title: "完了して閉じる"
  }, "完了"), React.createElement("button", {
    onClick: onStop,
    className: "btn-sm",
    style: {
      fontSize: 11,
      padding: '5px 8px',
      opacity: .65
    },
    title: "しまう"
  }, "しまう"))));
}
function SubPatientSection({ patients, open, onToggleOpen, onAdd, renderPatientCard, now }) {
  // 2週間以上サブに置いたままの人。予兆患者・症例メモへの仕分けを促す
  const staleSubs = patients.filter(patient => now - (patient.subSince || patient.createdAt || now) > SUB_PATIENT_REVIEW_DAYS * DAY_MS);
  const incompleteCount = patients.reduce((sum, patient) => sum + (patient.tasks || []).filter(task => task.status !== 'done' && !isFutureReserved(task)).length, 0);
  const timedCount = patients.reduce((sum, patient) => sum + (patient.tasks || []).filter(task => isActionableTask(task) && task.scheduledTime && timeStatus(task.scheduledTime, now)).length, 0);
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #64748B'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      minWidth: 0,
      padding: '12px 14px',
      cursor: 'pointer',
      background: 'rgba(100,116,139,.08)'
    }
  }, React.createElement("strong", {
    style: { minWidth: 0, fontSize: 14, color: 'var(--text)', whiteSpace: 'nowrap' }
  }, "サブ担当"), React.createElement("span", {
    className: "tag",
    style: { flexShrink: 0, background: 'rgba(100,116,139,.16)', color: '#475569' }
  }, patients.length, "人"), React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 5, flex: 1, minWidth: 0, flexWrap: 'wrap' }
  }, incompleteCount > 0 && React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(245,158,11,.14)', color: '#B45309', fontSize: 9, whiteSpace: 'nowrap' }
  }, "未 ", incompleteCount, "件"), timedCount > 0 && React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(239,68,68,.12)', color: '#B91C1C', fontSize: 9, whiteSpace: 'nowrap' }
  }, "時刻要確認 ", timedCount, "件"), staleSubs.length > 0 && React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(100,116,139,.16)', color: '#475569', fontSize: 9, whiteSpace: 'nowrap' }
  }, "見直し ", staleSubs.length, "人")), React.createElement("span", {
    style: { flexShrink: 0, color: 'var(--text-3)', lineHeight: 1 }
  }, open ? React.createElement(ChevronDown, { size: 15 }) : React.createElement(ChevronRight, { size: 15 }))), open && React.createElement("div", {
    style: { display: 'grid', gap: 10, padding: '10px 10px 12px', borderTop: '1px solid var(--border)', minWidth: 0 }
  }, staleSubs.length > 0 && React.createElement("p", {
    style: { margin: 0, padding: '7px 9px', borderRadius: 10, background: 'rgba(100,116,139,.10)', color: '#475569', fontSize: 11, lineHeight: 1.55, overflowWrap: 'anywhere' }
  }, "2週間以上サブに置いたまま: ", staleSubs.map(patient => patient.name).join('、'), "。カードの「移す…」から、予兆患者（再診・いつか再来）や症例メモへ移せます。"), patients.map(renderPatientCard), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onAdd,
    style: { width: '100%', minHeight: 42, color: '#64748B', fontWeight: 800 }
  }, "+ サブ担当を追加")));
}
function kindMeta(id) {
  return PATIENT_KINDS.find(k => k.id === id) || PATIENT_KINDS.find(k => k.id === 'other');
}
// ---------------------------------------------------------------- 症例メモ / 予兆患者の補助
// 症例メモ: 覚えておきたい症例を置く棚。タスクも通知も持たず、Obsidianへ書き出したらアプリから外す
//   { id, title, caseDate: 'YYYY-MM-DD', tags: '心不全, 教育', body, createdAt, updatedAt }
const SUB_PATIENT_REVIEW_DAYS = 14;
const PENDING_SOMEDAY_REVIEW_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;
const normalizeCaseMemos = value => (Array.isArray(value) ? value : []).filter(item => item && typeof item === 'object' && item.id).map(item => ({
  id: String(item.id),
  title: String(item.title || '').trim() || '症例メモ',
  caseDate: /^\d{4}-\d{2}-\d{2}$/.test(String(item.caseDate || '')) ? item.caseDate : dateStrFromDate(new Date(Number(item.createdAt) || Date.now())),
  tags: String(item.tags || ''),
  body: String(item.body || ''),
  createdAt: Number(item.createdAt) || Date.now(),
  updatedAt: Number(item.updatedAt) || Number(item.createdAt) || Date.now()
}));
const caseMemoTagList = tags => [...new Set(String(tags || '').split(/[,、，\s#]+/).map(tag => tag.trim()).filter(Boolean))];
const caseMemoFileName = memo => `${memo.caseDate} ${memo.title} (${String(memo.id).slice(0, 4)})`;
// Obsidian用。先頭の frontmatter に日付・タグ・作成日時を入れ、検索や絞り込みに使えるようにする
const caseMemoMarkdown = memo => {
  const quote = value => JSON.stringify(String(value));
  const tags = ['症例メモ', ...caseMemoTagList(memo.tags)];
  return ['---', `title: ${quote(memo.title)}`, `date: ${memo.caseDate}`, `tags: [${[...new Set(tags)].map(quote).join(', ')}]`, 'source: ぺいとり', `created: ${new Date(memo.createdAt).toISOString()}`, `id: ${memo.id}`, '---', '', `# ${memo.title}`, '', String(memo.body || '').trim(), ''].join('\n');
};
const caseMemosCopyText = memos => memos.map(memo => {
  const tags = caseMemoTagList(memo.tags);
  return [`## ${memo.title}（${memo.caseDate}）`, tags.length ? tags.map(tag => `#${tag}`).join(' ') : '', '', String(memo.body || '').trim()].filter((line, index) => index !== 1 || line).join('\n');
}).join('\n\n');
// 症例メモをGAS(ドライブ保存版)経由で書き出す。{ ok, written:[id], failed:[{id,error}], folderUrl, error }
async function gasExportCaseMemos(cfg, memos) {
  const res = await fetch(cfg.url, {
    method: 'POST',
    body: JSON.stringify({
      secret: cfg.secret,
      action: 'exportCaseMemos',
      memos: memos.map(memo => ({
        id: memo.id,
        fileName: caseMemoFileName(memo),
        markdown: caseMemoMarkdown(memo)
      }))
    }),
    headers: {
      'Content-Type': 'text/plain'
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = JSON.parse(await res.text());
  if (!data || !Array.isArray(data.written)) throw new Error(data?.error || 'GASが症例メモの書き出しに対応していません');
  return data;
}
// 患者カード → 予兆患者 / 症例メモ に移すときの本文
const patientCarryOverText = patient => {
  const problems = (patient.problems || []).filter(problem => !problem.resolved).map(problem => {
    const since = formatProblemDate(problem.createdAt, false);
    return `${problem.label}${since ? `（${since}〜）` : ''}`;
  });
  return [problems.length ? `プロブレム: ${problems.join(' / ')}` : '', String(patient.memo || '').trim()].filter(Boolean).join('\n');
};
const addMonthsStr = (months, base = new Date()) => {
  const d = new Date(base.getFullYear(), base.getMonth() + months, base.getDate());
  return dateStrFromDate(d);
};
const PENDING_DATE_QUICK = Object.freeze([
  { id: '2w', label: '2週後', date: () => dateStrFromDate(new Date(Date.now() + 14 * DAY_MS)) },
  { id: '1m', label: '1か月後', date: () => addMonthsStr(1) },
  { id: '3m', label: '3か月後', date: () => addMonthsStr(3) },
  { id: 'none', label: '未定', date: () => '' }
]);
function PendingDateQuick({
  onPick
}) {
  return React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, PENDING_DATE_QUICK.map(item => React.createElement("button", {
    key: item.id,
    type: "button",
    className: "btn-sm",
    onClick: () => onPick(item.date()),
    style: {
      fontSize: 10,
      padding: '3px 8px'
    }
  }, item.label)));
}
function CaseMemoSection({
  memos,
  open,
  onToggleOpen,
  onSave,
  onRemove,
  onExport,
  onCopy,
  exportReady,
  exporting
}) {
  const { useState } = React;
  const emptyDraft = () => ({
    id: '',
    title: '',
    caseDate: dateStrFromDate(new Date()),
    tags: '',
    body: ''
  });
  const [draft, setDraft] = useState(null);
  const sorted = [...memos].sort((a, b) => b.caseDate.localeCompare(a.caseDate) || b.createdAt - a.createdAt);
  const save = () => {
    if (!draft || !draft.title.trim()) return;
    onSave(draft);
    setDraft(null);
  };
  const field = (label, control) => React.createElement("label", {
    style: {
      display: 'grid',
      gap: 3,
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--text-3)'
    }
  }, label, control);
  const editor = draft && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      marginTop: 12,
      padding: 10,
      border: '1.5px solid #0D9488',
      borderRadius: 12,
      background: 'var(--surface)'
    }
  }, field('タイトル（ファイル名になります）', React.createElement("input", {
    id: "case-memo-title",
    value: draft.title,
    onChange: e => setDraft(prev => ({
      ...prev,
      title: e.target.value
    })),
    autoFocus: true,
    placeholder: "例: 高齢心不全の利尿薬調整",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 13
    }
  })), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 9em) minmax(0, 1fr)',
      gap: 8
    }
  }, field('日付', React.createElement("input", {
    id: "case-memo-date",
    type: "date",
    value: draft.caseDate,
    onChange: e => setDraft(prev => ({
      ...prev,
      caseDate: e.target.value || prev.caseDate
    })),
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 12
    }
  })), field('タグ（カンマ区切り）', React.createElement("input", {
    id: "case-memo-tags",
    value: draft.tags,
    onChange: e => setDraft(prev => ({
      ...prev,
      tags: e.target.value
    })),
    placeholder: "例: 心不全, 教育",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 12
    }
  }))), field('メモ', React.createElement("textarea", {
    id: "case-memo-body",
    value: draft.body,
    onChange: e => setDraft(prev => ({
      ...prev,
      body: e.target.value
    })),
    rows: 6,
    placeholder: "経過・判断のポイント・学んだこと",
    className: "inp",
    style: {
      minWidth: 0,
      fontSize: 12,
      lineHeight: 1.6,
      resize: 'vertical',
      fontFamily: 'var(--font-sans)'
    }
  })), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 10.5,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, "氏名・患者ID・生年月日など、個人を特定できる情報は書かないでください。"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 6
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setDraft(null)
  }, "やめる"), React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: save,
    disabled: !draft.title.trim(),
    style: {
      padding: '6px 14px',
      fontSize: 12,
      opacity: draft.title.trim() ? 1 : .45
    }
  }, "保存")));
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #0D9488'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(13,148,136,.08)'
    }
  }, open ? React.createElement(ChevronDown, {
    size: 15
  }) : React.createElement(ChevronRight, {
    size: 15
  }), React.createElement("strong", {
    style: {
      fontSize: 14,
      color: 'var(--text)'
    }
  }, "症例メモ"), React.createElement("span", {
    className: "tag",
    style: {
      background: 'rgba(13,148,136,.16)',
      color: '#0F766E'
    }
  }, memos.length, "件"), React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, "Obsidianへ書き出して荷下ろし")), open && React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      borderTop: '1px solid var(--border)'
    }
  }, sorted.length === 0 && !draft && React.createElement("p", {
    style: {
      margin: '12px 0',
      color: 'var(--text-3)',
      fontSize: 12,
      lineHeight: 1.7
    }
  }, "覚えておきたい症例を置く棚です。タスクも通知も持ちません。溜まったらObsidianへ書き出して、アプリからは外します。"), sorted.length > 0 && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 7,
      marginTop: 12
    }
  }, sorted.map(memo => draft && draft.id === memo.id ? null : React.createElement("div", {
    key: memo.id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto',
      gap: 8,
      padding: 8,
      background: 'var(--surface-2)',
      borderRadius: 10,
      border: '1px solid var(--border)'
    }
  }, React.createElement("div", {
    style: {
      minWidth: 0,
      display: 'grid',
      gap: 3
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'baseline',
      flexWrap: 'wrap',
      minWidth: 0
    }
  }, React.createElement("strong", {
    style: {
      fontSize: 13,
      color: 'var(--text)',
      overflowWrap: 'anywhere'
    }
  }, memo.title), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums'
    }
  }, formatDateShort(memo.caseDate))), caseMemoTagList(memo.tags).length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, caseMemoTagList(memo.tags).map(tag => React.createElement("span", {
    key: tag,
    className: "tag",
    style: {
      background: 'rgba(13,148,136,.10)',
      color: '#0F766E',
      fontSize: 10
    }
  }, "#", tag))), memo.body && React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      lineHeight: 1.5,
      whiteSpace: 'pre-wrap',
      overflowWrap: 'anywhere',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, memo.body)), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setDraft({
      ...memo
    }),
    style: {
      fontSize: 10,
      padding: '3px 7px'
    },
    "aria-label": `${memo.title}を編集`
  }, "編集"), React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => onRemove(memo),
    style: {
      fontSize: 10,
      padding: '3px 7px',
      color: 'var(--stuck-fg)'
    },
    "aria-label": `${memo.title}を削除`
  }, "削除"))))), editor, !draft && React.createElement("button", {
    type: "button",
    onClick: () => setDraft(emptyDraft()),
    style: {
      marginTop: 10,
      width: '100%',
      padding: '8px',
      fontSize: 12,
      background: 'transparent',
      border: '1.5px dashed var(--border-2)',
      borderRadius: 10,
      cursor: 'pointer',
      color: 'var(--text-3)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700
    }
  }, "+ 症例メモ"), memos.length > 0 && !draft && React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      marginTop: 12,
      paddingTop: 10,
      borderTop: '1px dashed var(--border)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: onExport,
    disabled: !exportReady || exporting,
    style: {
      fontSize: 12,
      padding: '7px 14px',
      background: '#0F766E',
      borderColor: '#0F766E',
      opacity: exportReady && !exporting ? 1 : .45
    }
  }, exporting ? '書き出し中…' : `Obsidianへ書き出す（${memos.length}件）`), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onCopy,
    style: {
      fontSize: 12,
      padding: '7px 14px'
    }
  }, "Markdownをコピー")), React.createElement("span", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, exportReady ? '1件1ファイルのMarkdownで、ドライブの症例メモフォルダへ書き出します。書き出せたメモはアプリから外します。' : '書き出しには、GASのドライブ保存版が必要です（docs/gas-sync-drive-migration.md）。それまでは「Markdownをコピー」を使えます。'))));
}
// サブ担当の患者を、受け持ち・予兆患者・症例メモのどれかへ移す
function MovePatientDialog({
  patient,
  onClose,
  onToPrimary,
  onToPending,
  onToCaseMemo
}) {
  const { useState } = React;
  const [kind, setKind] = useState('revisit');
  const [scheduledDate, setScheduledDate] = useState(addMonthsStr(1));
  const block = (title, note, body) => React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      padding: 10,
      border: '1px solid var(--border)',
      borderRadius: 12,
      background: 'var(--surface-2)'
    }
  }, React.createElement("strong", {
    style: {
      fontSize: 13
    }
  }, title), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      lineHeight: 1.5
    }
  }, note), body);
  return ReactDOM.createPortal(React.createElement("div", {
    className: "dialog-bg",
    onClick: onClose
  }, React.createElement("div", {
    className: "dialog",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": `${patient.name}を移す`,
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 460,
      display: 'grid',
      gap: 10
    }
  }, React.createElement("h3", {
    style: {
      margin: 0,
      overflowWrap: 'anywhere'
    }
  }, patient.name, " を移す"), block('受け持ちへ戻す', '毎日見る患者に戻します。', React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onToPrimary,
    style: {
      justifySelf: 'start',
      fontSize: 12
    }
  }, "→ 受け持ちへ")), block('予兆患者へ', '退院・紹介後に戻ってくる人。日付が近づくと知らせます。いつか分からなければ「未定」に。', React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, [{
    id: 'revisit',
    label: '再診'
  }, {
    id: 'someday',
    label: 'いつか再来'
  }].map(option => React.createElement("button", {
    key: option.id,
    type: "button",
    className: "btn-sm",
    "aria-pressed": kind === option.id,
    onClick: () => {
      setKind(option.id);
      if (option.id === 'someday') setScheduledDate('');else if (!scheduledDate) setScheduledDate(addMonthsStr(1));
    },
    style: {
      fontSize: 11,
      border: kind === option.id ? '1.5px solid var(--accent)' : '1px solid var(--border)',
      background: kind === option.id ? 'rgba(108,62,248,.10)' : 'var(--surface)',
      color: kind === option.id ? 'var(--accent)' : 'var(--text-2)'
    }
  }, option.label)), React.createElement("input", {
    id: `move-patient-date-${patient.id}`,
    type: "date",
    value: scheduledDate,
    onChange: e => setScheduledDate(e.target.value),
    "aria-label": "予定日",
    className: "inp",
    style: {
      width: 'auto',
      flex: '1 1 130px',
      minWidth: 0,
      fontSize: 12,
      padding: '4px 6px'
    }
  })), React.createElement(PendingDateQuick, {
    onPick: date => {
      setScheduledDate(date);
      if (!date) setKind('someday');
    }
  }), React.createElement("button", {
    type: "button",
    className: "btn-dark",
    onClick: () => onToPending({
      kind,
      scheduledDate
    }),
    style: {
      justifySelf: 'start',
      fontSize: 12,
      padding: '6px 14px'
    }
  }, "→ 予兆患者へ"))), block('症例メモへ', '治療で関わる予定はないが、覚えておきたい症例。プロブレムとメモを引き継ぎます。', React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onToCaseMemo,
    style: {
      justifySelf: 'start',
      fontSize: 12
    }
  }, "→ 症例メモへ")), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 11,
      color: 'var(--text-3)'
    }
  }, "予兆患者・症例メモへ移すとタスクは移りません。「元に戻す」で取り消せます。"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: onClose
  }, "閉じる")))), document.body);
}

function PendingPatientSection({
  pending,
  open,
  onToggleOpen,
  form,
  setForm,
  onAdd,
  onUpdate,
  onRemove,
  onPromote,
  onToCaseMemo,
  onMarkReviewed
}) {
  const { useState, useEffect } = React;
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: '', kind: 'other', scheduledDate: '', ward: '', memo: '' });
  const [undatedOpen, setUndatedOpen] = useState(false);
  const sorted = [...pending].sort((a, b) => (a.scheduledDate || '9999').localeCompare(b.scheduledDate || '9999'));
  // 日付のある予定と「いつか戻る（日付未定）」を分けて並べる
  const datedItems = sorted.filter(item => item.scheduledDate);
  const undatedItems = sorted.filter(item => !item.scheduledDate);
  const staleCount = undatedItems.filter(item => Date.now() - (item.reviewedAt || item.createdAt || Date.now()) > PENDING_SOMEDAY_REVIEW_DAYS * DAY_MS).length;
  useEffect(() => {
    if (open && pending.length === 0) setAdding(true);
  }, [open, pending.length]);
  const startEdit = item => {
    setEditingId(item.id);
    setDraft({
      name: item.name || '',
      kind: item.kind || 'other',
      scheduledDate: item.scheduledDate || '',
      ward: item.ward || '',
      memo: item.memo || ''
    });
  };
  const saveEdit = id => {
    onUpdate(id, draft);
    setEditingId(null);
  };
  const addAndClose = () => {
    onAdd();
    if ((form.name || '').trim()) setAdding(false);
  };
  const renderPendingItem = item => {
    const km = kindMeta(item.kind);
    const days = daysUntilDateStr(item.scheduledDate);
    const dayLabel = days == null ? '日付なし' : days < 0 ? `${-days}日経過` : days === 0 ? '今日' : `あと${days}日`;
    const dayColor = days == null ? 'var(--text-3)' : days < 0 ? '#DC2626' : days <= PENDING_PATIENT_ALERT_DAYS ? '#B45309' : 'var(--text-2)';
    const editing = editingId === item.id;
    const stale = !item.scheduledDate && Date.now() - (item.reviewedAt || item.createdAt || Date.now()) > PENDING_SOMEDAY_REVIEW_DAYS * DAY_MS;
    return React.createElement("div", {
      key: item.id,
      style: {
        display: 'grid',
        gridTemplateColumns: editing ? 'minmax(0,1fr)' : 'minmax(0,1fr) auto',
        gap: 6,
        padding: 8,
        background: 'var(--surface-2)',
        borderRadius: 10,
        border: '1px solid var(--border)'
      }
    }, editing ? React.createElement("div", {
      style: { display: 'grid', gap: 6 }
    }, React.createElement("div", {
      style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto auto', gap: 6 }
    }, React.createElement("input", {
      value: draft.name,
      onChange: e => setDraft(prev => ({ ...prev, name: e.target.value })),
      className: "inp",
      placeholder: "患者名（符丁可）",
      style: { padding: '5px 8px', fontSize: 12, minWidth: 0 }
    }), React.createElement("select", {
      value: draft.kind || 'other',
      onChange: e => setDraft(prev => ({ ...prev, kind: e.target.value })),
      className: "inp",
      style: { padding: '5px 6px', fontSize: 11 }
    }, PATIENT_KINDS.map(k => React.createElement("option", { key: k.id, value: k.id }, k.label))), React.createElement("input", {
      type: "date",
      value: draft.scheduledDate || '',
      onChange: e => setDraft(prev => ({ ...prev, scheduledDate: e.target.value })),
      className: "inp",
      style: { padding: '5px 6px', fontSize: 11 }
    })), React.createElement(PendingDateQuick, {
      onPick: date => setDraft(prev => ({ ...prev, scheduledDate: date }))
    }), React.createElement("div", {
      style: { display: 'flex', gap: 4, alignItems: 'center' }
    }, React.createElement("span", {
      style: { fontSize: 10, color: 'var(--text-3)', fontWeight: 700, minWidth: 30 }
    }, "病棟"), React.createElement("select", {
      value: draft.ward || '',
      onChange: e => setDraft(prev => ({ ...prev, ward: e.target.value })),
      className: "inp",
      style: { padding: '4px 6px', fontSize: 11, flex: '0 0 auto' }
    }, WARDS.map(w => React.createElement("option", { key: w.id, value: w.id }, w.label || '（なし）')))), React.createElement("textarea", {
      value: draft.memo || '',
      onChange: e => setDraft(prev => ({ ...prev, memo: e.target.value })),
      className: "inp",
      placeholder: "メモ（症状・経緯・連絡事項・主治医など）",
      rows: 2,
      style: { padding: '6px 8px', fontSize: 12, width: '100%', resize: 'vertical', lineHeight: 1.5, fontFamily: 'var(--font-sans)' }
    }), React.createElement("div", {
      style: { display: 'flex', gap: 6, justifyContent: 'flex-end', flexWrap: 'wrap' }
    }, React.createElement("button", {
      className: "btn-sm",
      onClick: () => saveEdit(item.id),
      style: { color: 'var(--accent)' }
    }, "保存"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setEditingId(null)
    }, "戻す"), onToCaseMemo && React.createElement("button", {
      className: "btn-sm",
      onClick: () => onToCaseMemo(item),
      style: { color: '#0F766E' }
    }, "症例メモへ"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => onRemove(item.id),
      style: { color: 'var(--stuck-fg)' }
    }, "削除"))) : React.createElement(React.Fragment, null, React.createElement("div", {
      style: { minWidth: 0 }
    }, React.createElement("div", {
      style: { display: 'flex', gap: 5, alignItems: 'center', flexWrap: 'wrap', minWidth: 0 }
    }, React.createElement("strong", {
      style: { fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }
    }, item.name || '無名'), React.createElement("span", {
      className: "tag",
      style: { background: km.color + '18', color: km.color, border: '1px solid ' + km.color + '35' }
    }, km.label), React.createElement("span", {
      style: { fontSize: 11, color: dayColor, fontWeight: 800 }
    }, dayLabel), item.ward && React.createElement("span", {
      style: { fontSize: 11, color: 'var(--text-3)', fontWeight: 700 }
    }, wardLabel(item.ward))), item.memo && React.createElement("div", {
      style: { marginTop: 4, fontSize: 11, color: 'var(--text-3)', lineHeight: 1.45, whiteSpace: 'pre-wrap' }
    }, item.memo), stale && React.createElement("div", {
      style: { display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap', marginTop: 6, padding: '5px 7px', borderRadius: 8, background: 'rgba(245,158,11,.10)', fontSize: 11, color: '#92400E', fontWeight: 700 }
    }, "3か月動きがありません", onMarkReviewed && React.createElement("button", {
      type: "button",
      className: "btn-sm",
      onClick: () => onMarkReviewed(item.id),
      style: { fontSize: 10, padding: '2px 7px' }
    }, "置いておく"), onToCaseMemo && React.createElement("button", {
      type: "button",
      className: "btn-sm",
      onClick: () => onToCaseMemo(item),
      style: { fontSize: 10, padding: '2px 7px', color: '#0F766E' }
    }, "症例メモへ"), React.createElement("button", {
      type: "button",
      className: "btn-sm",
      onClick: () => onRemove(item.id),
      style: { fontSize: 10, padding: '2px 7px', color: 'var(--stuck-fg)' }
    }, "削除"))), React.createElement("div", {
      style: { display: 'flex', flexDirection: 'column', gap: 4 }
    }, React.createElement("button", {
      className: "btn-dark",
      onClick: () => onPromote(item),
      style: { fontSize: 11, padding: '5px 8px' },
      title: "受け持ちに登録"
    }, "→受持"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEdit(item),
      style: { fontSize: 10, padding: '3px 7px', color: 'var(--text-3)' }
    }, "編集"))));
  };
  return React.createElement("div", {
    className: "card",
    style: {
      marginTop: 10,
      overflow: 'hidden',
      borderLeft: '5px solid #8B5CF6'
    }
  }, React.createElement("div", {
    onClick: onToggleOpen,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      cursor: 'pointer',
      background: 'rgba(139,92,246,.08)'
    }
  }, open ? React.createElement(ChevronDown, { size: 15 }) : React.createElement(ChevronRight, { size: 15 }), React.createElement("strong", {
    style: { fontSize: 14, color: 'var(--text)' }
  }, "予兆患者"), React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(139,92,246,.18)', color: '#5B21B6' }
  }, pending.length, "件"), React.createElement("span", {
    style: { marginLeft: 'auto', fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }
  }, "予定日が近づくと通知")), open && React.createElement("div", {
    style: { padding: '0 16px 16px', borderTop: '1px solid var(--border)' }
  }, sorted.length === 0 && !adding ? React.createElement("p", {
    style: { margin: '12px 0', color: 'var(--text-3)', fontSize: 12, lineHeight: 1.7 }
  }, "10日後の心カテ、1か月後の再診、いつか戻ってくる人など、まだ受け持ちにしないけど忘れたくない患者を置いておけます。日付が未定でも置けます。") : sorted.length > 0 && React.createElement("div", {
    style: { display: 'grid', gap: 7, marginTop: 12 }
  }, datedItems.map(renderPendingItem), undatedItems.length > 0 && React.createElement("div", {
    style: { display: 'grid', gap: 7 }
  }, React.createElement("button", {
    type: "button",
    onClick: () => setUndatedOpen(v => !v),
    "aria-expanded": undatedOpen,
    style: { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 4px', background: 'transparent', border: 'none', borderTop: datedItems.length ? '1px dashed var(--border)' : 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: 12, fontWeight: 800, fontFamily: 'var(--font-sans)', textAlign: 'left' }
  }, undatedOpen ? React.createElement(ChevronDown, { size: 13 }) : React.createElement(ChevronRight, { size: 13 }), "いつか戻る（日付未定）", React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(148,163,184,.18)', color: '#475569' }
  }, undatedItems.length, "人"), staleCount > 0 && React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(245,158,11,.14)', color: '#B45309', fontSize: 9 }
  }, "見直し ", staleCount, "人")), undatedOpen && undatedItems.map(renderPendingItem))), adding ? React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) auto auto auto',
      gap: 6,
      marginTop: 12,
      paddingTop: 10,
      borderTop: '1px dashed var(--border)'
    }
  }, React.createElement("input", {
    value: form.name,
    onChange: e => setForm(prev => ({ ...prev, name: e.target.value })),
    onKeyDown: e => { if (e.key === 'Enter') addAndClose(); if (e.key === 'Escape') setAdding(false); },
    className: "inp",
    placeholder: "患者名",
    "aria-label": "予兆患者名"
  }), React.createElement("select", {
    value: form.kind || 'cath',
    onChange: e => setForm(prev => ({ ...prev, kind: e.target.value })),
    className: "inp",
    style: { padding: '6px', fontSize: 12 }
  }, PATIENT_KINDS.map(k => React.createElement("option", { key: k.id, value: k.id }, k.label))), React.createElement("input", {
    type: "date",
    value: form.scheduledDate || '',
    onChange: e => setForm(prev => ({ ...prev, scheduledDate: e.target.value })),
    className: "inp",
    style: { padding: '6px', fontSize: 12 }
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: addAndClose,
    disabled: !form.name.trim(),
    style: { opacity: !form.name.trim() ? .45 : 1 }
  }, "追加"), React.createElement("div", {
    style: { gridColumn: '1 / -1' }
  }, React.createElement(PendingDateQuick, {
    onPick: date => setForm(prev => ({ ...prev, scheduledDate: date }))
  })), React.createElement("button", {
    className: "btn-sm",
    onClick: () => setAdding(false),
    style: { gridColumn: '1 / -1', justifySelf: 'end' }
  }, "閉じる")) : React.createElement("button", {
    onClick: () => setAdding(true),
    style: {
      marginTop: 10,
      width: '100%',
      padding: '8px',
      fontSize: 12,
      background: 'transparent',
      border: '1.5px dashed var(--border-2)',
      borderRadius: 10,
      cursor: 'pointer',
      color: 'var(--text-3)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700
    }
  }, "+ 予兆患者")));
}function PromotePendingDialog({
  pending,
  templates,
  onClose,
  onConfirm
}) {
  const { useState, useMemo } = React;
  const [name, setName] = useState(pending.name || '');
  const [ward, setWard] = useState(pending.ward || '');
  const [priority, setPriority] = useState(pending.priority || 'normal');
  const [selectedTemplateIds, setSelectedTemplateIds] = useState([]);
  const km = kindMeta(pending.kind);
  const toggle = id => setSelectedTemplateIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const previewTasks = useMemo(() => {
    const out = [];
    selectedTemplateIds.forEach(tid => {
      const tpl = templates.find(t => t.id === tid);
      if (!tpl) return;
      (tpl.items || []).forEach(it => {
        if (it.title?.trim()) out.push(it);
      });
    });
    return out;
  }, [selectedTemplateIds, templates]);
  return React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 160,
      background: 'rgba(24,15,62,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16
    },
    onClick: e => { if (e.target === e.currentTarget) onClose(); }
  }, React.createElement("div", {
    style: {
      background: 'var(--surface)',
      borderRadius: 14,
      maxWidth: 520,
      width: '100%',
      maxHeight: '90vh',
      overflow: 'auto',
      padding: 20,
      boxShadow: 'var(--shadow-lg)'
    }
  }, React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }
  }, React.createElement("span", {
    className: "tag",
    style: { background: km.color + '22', color: km.color }
  }, km.label), React.createElement("strong", {
    style: { fontSize: 16, fontFamily: 'var(--font-serif)' }
  }, "受け持ちに登録")), React.createElement("div", {
    style: { display: 'grid', gap: 10, marginBottom: 14 }
  }, React.createElement("label", {
    style: { display: 'grid', gap: 4, fontSize: 11, color: 'var(--text-2)', fontWeight: 700 }
  }, "名前", React.createElement("input", {
    value: name,
    onChange: e => setName(e.target.value),
    className: "inp",
    style: { padding: '6px 10px', fontSize: 13 },
    autoFocus: true
  })), React.createElement("div", {
    style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 8 }
  }, React.createElement("label", {
    style: { display: 'grid', gap: 4, fontSize: 11, color: 'var(--text-2)', fontWeight: 700 }
  }, "病棟", React.createElement("select", {
    value: ward,
    onChange: e => setWard(e.target.value),
    className: "inp",
    style: { padding: '6px', fontSize: 12 }
  }, WARDS.map(w => React.createElement("option", { key: w.id, value: w.id }, w.label)))), React.createElement("label", {
    style: { display: 'grid', gap: 4, fontSize: 11, color: 'var(--text-2)', fontWeight: 700 }
  }, "優先度", React.createElement("select", {
    value: priority,
    onChange: e => setPriority(e.target.value),
    className: "inp",
    style: { padding: '6px', fontSize: 12 }
  }, [
    { id: 'er', label: 'ER' },
    { id: 'high', label: '注意' },
    { id: 'normal', label: '通常' },
    { id: 'low', label: '低' }
  ].map(p => React.createElement("option", { key: p.id, value: p.id }, p.label)))))), React.createElement("div", {
    style: { marginBottom: 10 }
  }, React.createElement("div", {
    style: { fontSize: 12, color: 'var(--text-2)', fontWeight: 700, marginBottom: 6 }
  }, "テンプレ適用（任意・複数可）"), templates.length === 0 ? React.createElement("p", {
    style: { fontSize: 12, color: 'var(--text-3)' }
  }, "テンプレートが未登録です。空のまま登録できます。") : React.createElement("div", {
    style: { display: 'grid', gap: 4 }
  }, templates.map(tpl => React.createElement("label", {
    key: tpl.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 8px',
      background: selectedTemplateIds.includes(tpl.id) ? 'var(--surface-3)' : 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      cursor: 'pointer',
      fontSize: 12
    }
  }, React.createElement("input", {
    type: "checkbox",
    checked: selectedTemplateIds.includes(tpl.id),
    onChange: () => toggle(tpl.id)
  }), React.createElement("span", { style: { fontWeight: 700 } }, tpl.name), React.createElement("span", {
    style: { marginLeft: 'auto', fontSize: 11, color: 'var(--text-3)' }
  }, (tpl.items || []).length, "項目"))))), previewTasks.length > 0 && React.createElement("div", {
    style: {
      marginBottom: 14,
      padding: 10,
      background: 'var(--surface-2)',
      borderRadius: 8,
      border: '1px solid var(--border)'
    }
  }, React.createElement("div", {
    style: { fontSize: 11, color: 'var(--text-2)', fontWeight: 700, marginBottom: 6 }
  }, "適用されるタスク (", previewTasks.length, "件)"), React.createElement("ul", {
    style: { margin: 0, padding: '0 0 0 16px', fontSize: 12, color: 'var(--text-2)', lineHeight: 1.6 }
  }, previewTasks.slice(0, 12).map((it, i) => React.createElement("li", { key: i }, it.title, " ", React.createElement("span", { style: { color: 'var(--text-3)', fontSize: 11 } }, it.estimate || '5', "分"))), previewTasks.length > 12 && React.createElement("li", { style: { color: 'var(--text-3)' } }, "…ほか ", previewTasks.length - 12, " 件"))), React.createElement("div", {
    style: { display: 'flex', justifyContent: 'flex-end', gap: 8 }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: onClose,
    style: { fontSize: 12 }
  }, "キャンセル"), React.createElement("button", {
    className: "btn-dark",
    onClick: () => onConfirm({
      name: name.trim(),
      ward,
      priority,
      templateIds: selectedTemplateIds
    }),
    disabled: !name.trim()
  }, "登録する"))));
}
function WorkingTriageView({
  items,
  setItems,
  showToast,
  onBeforeChange
}) {
  const [form, setForm] = React.useState({
    title: '',
    priority: 'normal',
    startDate: '',
    deadline: '',
    outcome: '',
    currentFocus: ''
  });
  const [jsonText, setJsonText] = React.useState('');
  const [preview, setPreview] = React.useState(null);
  const [importError, setImportError] = React.useState('');
  const [expanded, setExpanded] = React.useState({});
  const [doneOpen, setDoneOpen] = React.useState(false);
  const [addOpen, setAddOpen] = React.useState(false);
  const [candidateIndex, setCandidateIndex] = React.useState(0);
  const [editingStep, setEditingStep] = React.useState(null);
  const [stepDraft, setStepDraft] = React.useState({
    title: '',
    estimate: '10',
    priority: 'normal',
    phase: '',
    memo: ''
  });
  const [editingWorkId, setEditingWorkId] = React.useState(null);
  const [workDraft, setWorkDraft] = React.useState({
    title: '',
    priority: 'normal',
    startDate: '',
    deadline: '',
    outcome: '',
    memo: '',
    currentFocus: ''
  });
  const [blockedOpen, setBlockedOpen] = React.useState(false);
  const activeItems = sortWorkItems(items.filter(item => item.status !== 'done' && item.status !== 'abandoned'));
  const doneItems = sortWorkItems(items.filter(item => item.status === 'done' || item.status === 'abandoned'));
  const openSteps = activeItems.flatMap(item => openWorkSteps(item).map(step => ({
    item,
    step,
    matchNext: item.nextAction && step.title === item.nextAction
  })));
  const candidates = [...openSteps].sort((a, b) => {
    if (a.matchNext !== b.matchNext) return a.matchNext ? -1 : 1;
    const pa = WORK_PRIORITY_ORDER[a.step.priority || a.item.priority] ?? 2;
    const pb = WORK_PRIORITY_ORDER[b.step.priority || b.item.priority] ?? 2;
    if (pa !== pb) return pa - pb;
    const aDue = a.step.deadline || a.item.deadline || '9999-12-31';
    const bDue = b.step.deadline || b.item.deadline || '9999-12-31';
    if (aDue !== bDue) return aDue.localeCompare(bDue);
    return (a.step.createdAt || 0) - (b.step.createdAt || 0);
  });
  const selectedCandidate = candidates.length ? candidates[candidateIndex % candidates.length] : null;
  const dueSoon = activeItems.filter(item => {
    const days = daysUntilDateStr(item.deadline);
    return days !== null && days <= 3;
  }).length;
  const blockedCount = activeItems.filter(item => item.status === 'waiting' || item.status === 'resistant' || (item.steps || []).some(step => step.blockType)).length;
  const doneToday = items.reduce((sum, item) => sum + (item.steps || []).filter(step => step.status === 'done' && step.completedAt && workdayStrForTimestamp(step.completedAt) === todayStr()).length, 0);
  const recentLogs = items.flatMap(item => (item.logs || []).map(log => ({
    ...log,
    itemTitle: item.title
  }))).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 8);
  const rememberWorkChange = label => {
    if (typeof onBeforeChange === 'function') onBeforeChange(label);
  };
  const updateItem = (itemId, updater) => setItems(prev => prev.map(item => item.id === itemId ? normalizeWorkItem(typeof updater === 'function' ? updater(item) : {
    ...item,
    ...updater
  }) : item));
  const addManual = () => {
    const title = form.title.trim();
    if (!title) return;
    rememberWorkChange('わーとり仕事追加');
    const item = normalizeWorkItem({
      ...form,
      title,
      steps: [],
      logs: [workLog('作成')]
    });
    setItems(prev => [...prev, item]);
    setExpanded(prev => ({
      ...prev,
      [item.id]: true
    }));
    setForm({
      title: '',
      priority: 'normal',
      startDate: '',
      deadline: '',
      outcome: '',
      currentFocus: ''
    });
    showToast('わーとりに追加しました');
    setAddOpen(false);
  };
  const completeStep = (itemId, stepId) => {
    rememberWorkChange('わーとり一手完了');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      if (!step) return item;
      const now = Date.now();
      let steps = (item.steps || []).map(s => s.id === stepId ? {
        ...s,
        status: 'done',
        blockType: '',
        completedAt: now
      } : s);
      let changed = true;
      while (changed) {
        changed = false;
        steps = steps.map(s => {
          const children = steps.filter(child => child.parentId === s.id);
          if (children.length && s.status !== 'done' && children.every(child => child.status === 'done')) {
            changed = true;
            return {
              ...s,
              status: 'done',
              completedAt: now
            };
          }
          return s;
        });
      }
      const nextOpen = workLeafSteps({ steps }).find(s => s.status === 'open');
      return {
        ...item,
        steps,
        status: item.status === 'waiting' || item.status === 'resistant' ? 'active' : item.status,
        nextAction: nextOpen?.title || '',
        lastWorkedAt: now,
        updatedAt: now,
        logs: [...(item.logs || []), workLog(`完了: ${step.title}`)]
      };
    });
    window.dispatchEvent(new CustomEvent('chibi-coach', {
      detail: {
        kind: 'done'
      }
    }));
  };
  const reopenStep = (itemId, stepId) => {
    rememberWorkChange('わーとり一手未完戻し');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      const reopenIds = new Set([stepId, ...workStepAncestorIds(item.steps || [], stepId)]);
      return {
        ...item,
        status: item.status === 'done' || item.status === 'abandoned' ? 'active' : item.status,
        steps: (item.steps || []).map(s => reopenIds.has(s.id) ? {
          ...s,
          status: 'open',
          completedAt: null,
          skippedAt: null
        } : s),
        nextAction: step?.title || item.nextAction,
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`未完に戻す: ${step?.title || ''}`)]
      };
    });
  };
  const skipStepForNow = (itemId, stepId) => {
    rememberWorkChange('わーとり一手保留');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      if (!step) return item;
      return {
        ...item,
        steps: (item.steps || []).map(s => s.id === stepId ? {
          ...s,
          status: 'skipped',
          blockType: '',
          blockNote: '',
          blockedAt: null,
          skippedAt: Date.now()
        } : s),
        nextAction: item.nextAction === step.title ? '' : item.nextAction,
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`今は無理: ${step.title}`)]
      };
    });
    setCandidateIndex(i => i + 1);
    showToast('今は無理として一手を保留しました');
  };
  const completeStepTree = (itemId, stepId) => {
    rememberWorkChange('わーとり一手まとめて完了');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      if (!step) return item;
      const now = Date.now();
      const doneIds = new Set([stepId, ...workStepDescendantIds(item, stepId)]);
      let steps = (item.steps || []).map(s => doneIds.has(s.id) ? {
        ...s,
        status: 'done',
        blockType: '',
        completedAt: now
      } : s);
      let changed = true;
      while (changed) {
        changed = false;
        steps = steps.map(s => {
          const children = steps.filter(child => child.parentId === s.id);
          if (children.length && s.status !== 'done' && children.every(child => child.status === 'done')) {
            changed = true;
            return {
              ...s,
              status: 'done',
              completedAt: now
            };
          }
          return s;
        });
      }
      const nextOpen = workLeafSteps({ steps }).find(s => s.status === 'open');
      return {
        ...item,
        steps,
        status: item.status === 'waiting' || item.status === 'resistant' ? 'active' : item.status,
        nextAction: nextOpen?.title || '',
        lastWorkedAt: now,
        updatedAt: now,
        logs: [...(item.logs || []), workLog(`まとめて完了: ${step.title}`)]
      };
    });
  };
  const reopenStepTree = (itemId, stepId) => {
    rememberWorkChange('わーとり一手まとめて未完戻し');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      const reopenIds = new Set([stepId, ...workStepDescendantIds(item, stepId), ...workStepAncestorIds(item.steps || [], stepId)]);
      return {
        ...item,
        status: item.status === 'done' || item.status === 'abandoned' ? 'active' : item.status,
        steps: (item.steps || []).map(s => reopenIds.has(s.id) ? {
          ...s,
          status: 'open',
          completedAt: null,
          skippedAt: null
        } : s),
        nextAction: step?.title || item.nextAction,
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`まとめて未完に戻す: ${step?.title || ''}`)]
      };
    });
  };
  const markBlock = async (itemId, stepId, blockType) => {
    const note = await appPrompt({
      title: blockType === 'waiting' ? '外部要因の待ちにする' : '抵抗ありにする',
      label: blockType === 'waiting' ? '何を / 誰を待ちますか？（任意・後で編集可）' : '何が引っかかっていますか？（任意・後で編集可）',
      defaultValue: ''
    });
    if (note === null) return;
    rememberWorkChange(blockType === 'waiting' ? 'わーとり待ち設定' : 'わーとり抵抗あり設定');
    const now = Date.now();
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      const label = blockType === 'waiting' ? '待ち' : '抵抗あり';
      return {
        ...item,
        status: blockType,
        steps: (item.steps || []).map(s => s.id === stepId ? {
          ...s,
          blockType,
          blockNote: note.trim(),
          blockedAt: now
        } : s),
        updatedAt: now,
        logs: [...(item.logs || []), workLog(`${label}: ${step?.title || item.title}${note.trim() ? ` — ${note.trim()}` : ''}`)]
      };
    });
    showToast(blockType === 'waiting' ? '外部要因の待ちにしました' : '抵抗ありとして残しました');
  };
  const unblockStep = (itemId, stepId) => {
    rememberWorkChange('わーとりブロック解除');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      const otherBlocked = (item.steps || []).some(s => s.id !== stepId && (s.blockType === 'waiting' || s.blockType === 'resistant'));
      return {
        ...item,
        status: otherBlocked ? item.status : 'active',
        steps: (item.steps || []).map(s => s.id === stepId ? {
          ...s,
          blockType: '',
          blockNote: '',
          blockedAt: null
        } : s),
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`ブロック解除: ${step?.title || ''}`)]
      };
    });
    showToast('ブロックを解除しました');
  };
  const updateBlockNote = (itemId, stepId, note) => {
    updateItem(itemId, item => ({
      ...item,
      steps: (item.steps || []).map(s => s.id === stepId ? {
        ...s,
        blockNote: String(note || '').trim()
      } : s),
      updatedAt: Date.now()
    }));
  };
  const setStepPriority = (itemId, stepId, priority) => {
    rememberWorkChange('わーとり一手優先度変更');
    updateItem(itemId, item => ({
      ...item,
      steps: (item.steps || []).map(s => s.id === stepId ? {
        ...s,
        priority: normalizeWorkPriority(priority)
      } : s),
      updatedAt: Date.now()
    }));
  };
  const archiveCompletedSteps = itemId => {
    const target = items.find(item => item.id === itemId);
    if (!(target?.steps || []).some(s => s.status === 'done')) return;
    let archivedCount = 0;
    rememberWorkChange('わーとり完了一手ログ送り');
    updateItem(itemId, item => {
      const doneSteps = (item.steps || []).filter(s => s.status === 'done');
      if (!doneSteps.length) return item;
      archivedCount = doneSteps.length;
      const titles = doneSteps.map(s => s.title).filter(Boolean);
      const preview = titles.slice(0, 5).join('、') + (titles.length > 5 ? `ほか${titles.length - 5}件` : '');
      return {
        ...item,
        steps: (item.steps || []).filter(s => s.status !== 'done'),
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`完了 ${doneSteps.length}件をログ送り: ${preview}`)]
      };
    });
    if (archivedCount > 0) showToast(`完了タスク${archivedCount}件をログに送りました`);
  };
  const setItemStatus = (itemId, status) => {
    rememberWorkChange(status === 'done' ? 'わーとり仕事終了' : status === 'abandoned' ? 'わーとり撤退' : 'わーとり状態変更');
    updateItem(itemId, item => ({
      ...item,
      status,
      updatedAt: Date.now(),
      logs: [...(item.logs || []), workLog(status === 'done' ? '仕事を完了' : status === 'abandoned' ? '撤退' : `${workStatusLabel(status)}に変更`)]
    }));
  };
  const removeItem = itemId => {
    const target = items.find(item => item.id === itemId);
    if (!target) return;
    rememberWorkChange('わーとり仕事削除');
    setItems(prev => prev.filter(item => item.id !== itemId));
    showToast('完了/撤退した仕事を削除しました');
  };
  const addStep = async (itemId, parentId = null) => {
    const result = await appForm({
      title: parentId ? '子タスクを追加' : 'タスクを追加',
      fields: [
        { key: 'title', label: parentId ? '追加する子タスク' : '追加するタスク' },
        { key: 'deadline', label: '締め切り（任意）', type: 'date' }
      ],
      confirmText: '追加'
    });
    if (!result?.title?.trim()) return;
    const title = result.title;
    rememberWorkChange(parentId ? 'わーとり子一手追加' : 'わーとり一手追加');
    updateItem(itemId, item => {
      const reopenIds = parentId ? new Set([parentId, ...workStepAncestorIds(item.steps || [], parentId)]) : new Set();
      return {
        ...item,
        status: item.status === 'done' || item.status === 'abandoned' ? 'active' : item.status,
        steps: (item.steps || []).map(step => step.id === parentId ? {
          ...step,
          isGroup: true,
          status: 'open',
          completedAt: null
        } : reopenIds.has(step.id) ? {
          ...step,
          status: 'open',
          completedAt: null
        } : step).concat(normalizeWorkStep({
        deadline: result.deadline,
        title: title.trim(),
        estimate: '10',
        priority: item.priority,
        parentId
        }, item)),
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(parentId ? `子一手追加: ${title.trim()}` : `一手追加: ${title.trim()}`)]
      };
    });
  };
  const reSplitItem = async (itemId, parentStepId = null) => {
    const text = await appPrompt({
      title: parentStepId ? '一手をさらに分ける' : '仕事を再分解する',
      label: parentStepId ? 'この一手をさらに分けるJSONを貼り付けてください。子一手として追加します。' : 'この仕事の再分割JSONを貼り付けてください。一手を追加します。',
      type: 'textarea',
      confirmText: '取り込む'
    });
    if (!text || !text.trim()) return;
    try {
      const imported = parseWorkImport(text)[0];
      if (!imported) throw new Error('取り込める仕事がありません');
      const newSteps = (imported.steps || []).map(step => normalizeWorkStep({
        ...step,
        parentId: parentStepId,
        status: 'open',
        completedAt: null
      }, imported));
      if (!newSteps.length) throw new Error('一手がありません');
      rememberWorkChange(parentStepId ? 'わーとり一手再分解' : 'わーとり再分解');
      updateItem(itemId, item => {
        const reopenIds = parentStepId ? new Set([parentStepId, ...workStepAncestorIds(item.steps || [], parentStepId)]) : new Set();
        return {
          ...item,
          outcome: imported.outcome || item.outcome,
          currentFocus: imported.currentFocus || item.currentFocus,
          nextAction: imported.nextAction || newSteps[0]?.title || item.nextAction,
          steps: (item.steps || []).map(step => step.id === parentStepId ? {
            ...step,
            isGroup: true,
            status: 'open',
            completedAt: null
          } : reopenIds.has(step.id) ? {
            ...step,
            status: 'open',
            completedAt: null
          } : step).concat(newSteps),
          status: item.status === 'done' || item.status === 'abandoned' ? 'active' : item.status,
          updatedAt: Date.now(),
          logs: [...(item.logs || []), workLog(parentStepId ? `一手を再分割: ${newSteps.length}手追加` : `再分割: ${newSteps.length}手追加`)]
        };
      });
      showToast(`一手を${newSteps.length}件追加しました`);
    } catch (e) {
      showToast('再分割JSONを読めませんでした: ' + (e.message || '形式エラー'));
    }
  };
  const startEditStep = (item, step) => {
    setEditingStep({
      itemId: item.id,
      stepId: step.id
    });
    setStepDraft({
      title: step.title || '',
      deadline: step.deadline || '',
      estimate: step.estimate || '10',
      priority: step.priority || item.priority || 'normal',
      phase: step.phase || '',
      memo: step.memo || ''
    });
  };
  const saveStepEdit = () => {
    if (!editingStep || !stepDraft.title.trim()) return;
    rememberWorkChange('わーとり一手編集');
    updateItem(editingStep.itemId, item => ({
      ...item,
      steps: (item.steps || []).map(step => step.id === editingStep.stepId ? {
        ...step,
        title: stepDraft.title.trim(),
        deadline: stepDraft.deadline,
        estimate: normalizeWorkEstimate(stepDraft.estimate),
        priority: normalizeWorkPriority(stepDraft.priority),
        phase: stepDraft.phase.trim(),
        memo: stepDraft.memo.trim()
      } : step),
      updatedAt: Date.now(),
      logs: [...(item.logs || []), workLog(`一手編集: ${stepDraft.title.trim()}`)]
    }));
    setEditingStep(null);
  };
  const startEditWork = item => {
    setEditingWorkId(item.id);
    setExpanded(prev => ({
      ...prev,
      [item.id]: true
    }));
    setWorkDraft({
      title: item.title || '',
      priority: item.priority || 'normal',
      startDate: item.startDate || '',
      deadline: item.deadline || '',
      outcome: item.outcome || '',
      memo: item.memo || '',
      currentFocus: item.currentFocus || ''
    });
  };
  const saveWorkEdit = () => {
    if (!editingWorkId || !workDraft.title.trim()) return;
    rememberWorkChange('わーとり仕事編集');
    updateItem(editingWorkId, item => ({
      ...item,
      title: workDraft.title.trim(),
      priority: normalizeWorkPriority(workDraft.priority),
      startDate: workDraft.startDate || '',
      deadline: workDraft.deadline || '',
      outcome: workDraft.outcome.trim(),
      memo: (workDraft.memo || '').trim(),
      currentFocus: workDraft.currentFocus.trim(),
      updatedAt: Date.now(),
      logs: [...(item.logs || []), workLog(`仕事編集: ${workDraft.title.trim()}`)]
    }));
    setEditingWorkId(null);
  };
  const removeStep = (itemId, stepId) => {
    rememberWorkChange('わーとり一手削除');
    updateItem(itemId, item => {
      const step = (item.steps || []).find(s => s.id === stepId);
      const removeIds = new Set([stepId]);
      let changed = true;
      while (changed) {
        changed = false;
        (item.steps || []).forEach(s => {
          if (s.parentId && removeIds.has(s.parentId) && !removeIds.has(s.id)) {
            removeIds.add(s.id);
            changed = true;
          }
        });
      }
      return {
        ...item,
        steps: (item.steps || []).filter(s => !removeIds.has(s.id)),
        updatedAt: Date.now(),
        logs: [...(item.logs || []), workLog(`一手削除: ${step?.title || ''}${removeIds.size > 1 ? ` ほか${removeIds.size - 1}件` : ''}`)]
      };
    });
  };
  const previewImport = () => {
    try {
      const parsed = parseWorkImport(jsonText);
      setPreview(parsed);
      setImportError('');
    } catch (e) {
      setPreview(null);
      setImportError(e.message || 'JSONを読めませんでした');
    }
  };
  const applyImport = () => {
    if (!preview?.length) return;
    rememberWorkChange('わーとりJSON取込');
    setItems(prev => [...prev, ...preview]);
    showToast(`わーとりに${preview.length}件追加しました`);
    setJsonText('');
    setPreview(null);
    setImportError('');
    setAddOpen(false);
  };
  const renderStep = (item, step, depth = 0) => {
    const pri = workPriorityMeta(step.priority || item.priority);
    const isEditing = editingStep?.itemId === item.id && editingStep?.stepId === step.id;
    const children = workStepChildren(item, step.id);
    const hasChildren = children.length > 0;
    const descendantIds = hasChildren ? workStepDescendantIds(item, step.id) : [];
    const descendantLeaves = hasChildren ? workLeafSteps({
      steps: (item.steps || []).filter(s => descendantIds.includes(s.id))
    }) : [];
    const isSkipped = step.status === 'skipped';
    const isChecked = hasChildren ? descendantLeaves.length > 0 && descendantLeaves.every(s => s.status === 'done') : step.status === 'done';
    const isNext = !hasChildren && step.status !== 'done' && !isSkipped && !step.blockType && nextWorkStep(item)?.id === step.id;
    const rowBg = hasChildren ? isChecked ? 'rgba(22,163,74,.08)' : 'var(--surface-2)' : step.status === 'done' ? 'rgba(22,163,74,.08)' : isSkipped ? 'rgba(148,163,184,.12)' : step.blockType === 'waiting' ? 'rgba(59,130,246,.08)' : step.blockType === 'resistant' ? 'rgba(239,68,68,.08)' : isNext ? 'rgba(47,111,237,.08)' : 'transparent';
    const menuItemStyle = {
      justifyContent: 'flex-start',
      padding: '7px 9px',
      fontSize: 12
    };
    return React.createElement("div", {
      key: step.id,
      style: {
        borderRadius: 8,
        background: rowBg,
        opacity: isSkipped ? .68 : 1
      }
    }, React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: isEditing ? 'flex-start' : 'center',
        gap: 8,
        padding: '6px 8px',
        minHeight: 36
      }
    }, React.createElement("button", {
      className: `check-circle${isChecked ? ' done' : step.blockType || isSkipped ? ' stuck' : ''}`,
      onClick: () => hasChildren ? isChecked ? reopenStepTree(item.id, step.id) : completeStepTree(item.id, step.id) : step.status === 'done' || isSkipped ? reopenStep(item.id, step.id) : completeStep(item.id, step.id),
      style: {
        marginTop: isEditing ? 4 : 0
      },
      title: hasChildren ? isChecked ? '配下を未完に戻す' : '配下をまとめて完了にする' : step.status === 'done' ? 'クリックで未完に戻す' : isSkipped ? '候補に戻す' : '完了にする'
    }, isChecked && React.createElement(Check, {
      size: 11,
      color: "#fff"
    })), !isEditing && React.createElement("span", {
      title: `優先度: ${pri.label}`,
      style: {
        width: 7,
        height: 7,
        borderRadius: 99,
        background: pri.color,
        flexShrink: 0
      }
    }), React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, isEditing ? React.createElement("div", {
      style: {
        display: 'grid',
        gap: 6
      }
    }, React.createElement("input", {
      className: "inp",
      value: stepDraft.title,
      onChange: e => setStepDraft(prev => ({
        ...prev,
        title: e.target.value
      })),
      style: {
        padding: '6px 8px',
        fontSize: 13
      }
    }), React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '80px 90px 1fr',
        gap: 6
      }
    }, React.createElement("select", {
      className: "inp",
      value: stepDraft.estimate,
      onChange: e => setStepDraft(prev => ({
        ...prev,
        estimate: e.target.value
      })),
      style: {
        padding: '5px 6px',
        fontSize: 12
      }
    }, ESTIMATES.map(e => React.createElement("option", {
      key: e.id,
      value: e.id
    }, e.label))), React.createElement("select", {
      className: "inp",
      value: stepDraft.priority,
      onChange: e => setStepDraft(prev => ({
        ...prev,
        priority: e.target.value
      })),
      style: {
        padding: '5px 6px',
        fontSize: 12
      }
    }, WORK_PRIORITIES.map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.label))), React.createElement('label', { style: { fontSize: 12 } }, '締め切り（任意）',
    React.createElement('input', {
      className: 'inp',
      type: 'date',
      value: stepDraft.deadline || '',
      onChange: e => setStepDraft(prev => ({ ...prev, deadline: e.target.value }))
    })), React.createElement("input", {
      className: "inp",
      value: stepDraft.phase,
      onChange: e => setStepDraft(prev => ({
        ...prev,
        phase: e.target.value
      })),
      placeholder: "区分",
      style: {
        padding: '5px 6px',
        fontSize: 12
      }
    })), React.createElement("input", {
      className: "inp",
      value: stepDraft.memo,
      onChange: e => setStepDraft(prev => ({
        ...prev,
        memo: e.target.value
      })),
      placeholder: "メモ",
      style: {
        padding: '5px 6px',
        fontSize: 12
      }
    }), React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, React.createElement("button", {
      className: "btn-dark",
      onClick: saveStepEdit,
      style: {
        padding: '6px 10px',
        fontSize: 12
      }
    }, "保存"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setEditingStep(null),
      style: {
        padding: '6px 10px',
        fontSize: 12
      }
    }, "閉じる"))) : React.createElement(React.Fragment, null, React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--text)',
        lineHeight: 1.4,
        overflowWrap: 'anywhere',
        textDecoration: !hasChildren && step.status === 'done' ? 'line-through' : 'none'
      }
    }, isNext && React.createElement("span", {
      title: "次の一手",
      style: {
        color: 'var(--accent)',
        marginRight: 4,
        fontSize: 10
      }
    }, "▶"), hasChildren && React.createElement("span", {
      style: {
        color: 'var(--accent)',
        marginRight: 4
      }
    }, "▾"), step.title, step.deadline && React.createElement('span', {
      style: { fontSize: 12, color: 'var(--accent)', overflowWrap: 'anywhere' }
    }, ' 〆 ' + step.deadline + (step.status === 'done' ? '' : step.deadline < todayStr() ? '（期限超過）' : step.deadline === todayStr() ? '（今日）' : ''))), (step.phase || step.memo) && React.createElement("div", {
      style: {
        marginTop: 1,
        fontSize: 11,
        color: 'var(--text-3)',
        fontWeight: 600,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      },
      title: [step.phase, step.memo].filter(Boolean).join(' / ')
    }, [step.phase, step.memo].filter(Boolean).join(' / ')))), !isEditing && React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--text-3)',
        fontWeight: 700,
        flexShrink: 0,
        fontVariantNumeric: 'tabular-nums'
      }
    }, step.estimate, "分"), !isEditing && (isSkipped || step.blockType) && React.createElement("span", {
      title: isSkipped ? '今は無理(スキップ中)' : step.blockType === 'waiting' ? '外部要因の待ち' : '抵抗あり',
      style: {
        fontSize: isSkipped ? 10 : 12,
        color: 'var(--text-3)',
        fontWeight: 700,
        flexShrink: 0
      }
    }, isSkipped ? '今は無理' : step.blockType === 'waiting' ? '⏸' : '😣'), !isEditing && React.createElement("details", {
      style: {
        position: 'relative',
        flexShrink: 0
      }
    }, React.createElement("summary", {
      className: "btn-sm",
      style: {
        minWidth: 34,
        minHeight: 30,
        padding: '4px 10px',
        fontSize: 14,
        lineHeight: 1,
        cursor: 'pointer',
        listStyle: 'none',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      title: "その他の操作"
    }, "…"), React.createElement("div", {
      style: {
        position: 'absolute',
        right: 0,
        top: 'calc(100% + 6px)',
        zIndex: 20,
        display: 'grid',
        gap: 4,
        width: 'min(176px, calc(100vw - 32px))',
        padding: 8,
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 10,
        boxShadow: 'var(--shadow)'
      }
    }, React.createElement("select", {
      value: step.priority || item.priority || 'normal',
      onChange: e => setStepPriority(item.id, step.id, e.target.value),
      style: {
        color: pri.color,
        background: pri.color + '18',
        border: '1px solid ' + pri.color + '35',
        borderRadius: 8,
        padding: '6px 8px',
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
        width: '100%'
      },
      title: "優先度を変更"
    }, WORK_PRIORITIES.map(p => React.createElement("option", {
      key: p.id,
      value: p.id,
      style: {
        background: '#fff',
        color: p.color
      }
    }, "優先度: " + p.label))), isSkipped && React.createElement("button", {
      className: "btn-sm",
      onClick: () => reopenStep(item.id, step.id),
      style: menuItemStyle
    }, "候補に戻す"), !hasChildren && step.status === 'done' && React.createElement("button", {
      className: "btn-sm",
      onClick: () => reopenStep(item.id, step.id),
      style: menuItemStyle
    }, "未完に戻す"), step.status !== 'done' && !isSkipped && !hasChildren && React.createElement("button", {
      className: "btn-sm",
      onClick: () => markBlock(item.id, step.id, 'waiting'),
      style: menuItemStyle
    }, "待ちにする"), step.status !== 'done' && !isSkipped && !hasChildren && React.createElement("button", {
      className: "btn-sm",
      onClick: () => markBlock(item.id, step.id, 'resistant'),
      style: {
        ...menuItemStyle,
        color: '#DC2626'
      }
    }, "抵抗あり"), step.status !== 'done' && !isSkipped && !hasChildren && React.createElement("button", {
      className: "btn-sm",
      onClick: () => skipStepForNow(item.id, step.id),
      style: {
        ...menuItemStyle,
        color: 'var(--text-3)'
      }
    }, "今は無理"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => addStep(item.id, step.id),
      style: menuItemStyle
    }, "小タスク追加"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => reSplitItem(item.id, step.id),
      style: menuItemStyle
    }, "小タスクJSON"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEditStep(item, step),
      style: menuItemStyle
    }, "タスク編集"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => removeStep(item.id, step.id),
      style: {
        ...menuItemStyle,
        color: 'var(--text-3)'
      }
    }, "タスク削除")))), hasChildren && React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        margin: '2px 0 6px 12px',
        paddingLeft: 8,
        borderLeft: '2px solid var(--border)'
      }
    }, children.map(child => renderStep(item, child, depth + 1))));
  };
  const renderWorkCard = (item, idx = 0) => {
    const pri = workPriorityMeta(item.priority);
    const progress = workProgress(item);
    const days = daysUntilDateStr(item.deadline);
    const open = !!expanded[item.id];
    const isWorkEditing = editingWorkId === item.id;
    const isDoneItem = item.status === 'done' || item.status === 'abandoned';
    const showDetail = open || isWorkEditing;
    const topSteps = workStepChildren(item, null);
    const toggleOpen = () => {
      if (isWorkEditing) return;
      setExpanded(prev => ({
        ...prev,
        [item.id]: !prev[item.id]
      }));
    };
    return React.createElement("article", {
      key: item.id,
      style: {
        borderTop: idx > 0 ? '1px solid var(--border)' : 'none',
        borderLeft: `4px solid ${pri.color}`,
        background: !isDoneItem && item.status === 'waiting' ? 'rgba(59,130,246,.05)' : !isDoneItem && item.status === 'resistant' ? 'rgba(239,68,68,.05)' : 'transparent'
      }
    }, React.createElement("div", {
      role: "button",
      tabIndex: 0,
      "aria-expanded": showDetail,
      onClick: toggleOpen,
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleOpen();
        }
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '11px 12px 11px 10px',
        minHeight: 48,
        cursor: isWorkEditing ? 'default' : 'pointer'
      }
    }, showDetail ? React.createElement(ChevronDown, {
      size: 14,
      color: "var(--text-3)"
    }) : React.createElement(ChevronRight, {
      size: 14,
      color: "var(--text-3)"
    }), React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 14,
        fontWeight: 800,
        color: 'var(--text)',
        lineHeight: 1.4,
        whiteSpace: showDetail ? 'normal' : 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        overflowWrap: 'anywhere',
        textDecoration: isDoneItem ? 'line-through' : 'none',
        opacity: isDoneItem ? .6 : 1
      }
    }, item.title), !isDoneItem && item.status === 'waiting' && React.createElement("span", {
      title: "外部要因の待ち",
      style: {
        fontSize: 12,
        flexShrink: 0
      }
    }, "⏸"), !isDoneItem && item.status === 'resistant' && React.createElement("span", {
      title: "抵抗あり",
      style: {
        fontSize: 12,
        flexShrink: 0
      }
    }, "😣"), !isDoneItem && days !== null && days <= 3 && React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 800,
        color: '#DC2626',
        flexShrink: 0
      }
    }, days < 0 ? '〆超過' : `〆あと${days}日`), progress.total > 0 ? React.createElement("span", {
      title: `進捗 ${progress.done}/${progress.total}`,
      style: {
        fontSize: 11,
        fontWeight: 900,
        color: progress.pct === 100 ? 'var(--done)' : 'var(--text-3)',
        flexShrink: 0,
        fontVariantNumeric: 'tabular-nums'
      }
    }, progress.pct, "%") : React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        color: 'var(--text-3)',
        flexShrink: 0
      }
    }, "未分解")), showDetail && React.createElement("div", {
      style: {
        padding: '0 12px 12px 14px',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: 10,
        minWidth: 0
      }
    }, React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap'
      }
    }, React.createElement("span", {
      className: "tag",
      style: {
        color: pri.color,
        background: pri.color + '18',
        border: '1px solid ' + pri.color + '35'
      }
    }, pri.label), React.createElement("span", {
      className: "tag"
    }, workStatusLabel(item.status)), item.startDate && React.createElement("span", {
      className: "tag",
      style: {
        color: 'var(--text-2)'
      },
      title: "着手日"
    }, "着手 ", formatDateShort(item.startDate)), item.deadline && React.createElement("span", {
      className: "tag",
      style: {
        color: days !== null && days <= 3 ? '#DC2626' : 'var(--text-2)'
      },
      title: "リミット"
    }, "〆 ", formatDateShort(item.deadline), days !== null ? ` / あと${days}日` : '')), isWorkEditing ? React.createElement("div", {
      style: {
        display: 'grid',
        gap: 8
      }
    }, React.createElement("input", {
      className: "inp",
      value: workDraft.title,
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        title: e.target.value
      })),
      placeholder: "仕事名",
      style: {
        padding: '8px 10px',
        fontSize: 14,
        fontWeight: 800
      }
    }), React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '120px 1fr 1fr',
        gap: 8
      }
    }, React.createElement("select", {
      className: "inp",
      value: workDraft.priority,
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        priority: e.target.value
      })),
      style: {
        padding: '7px 8px',
        fontSize: 12
      }
    }, WORK_PRIORITIES.map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.label))), React.createElement("label", {
      style: {
        display: 'grid',
        gap: 2,
        fontSize: 10,
        color: 'var(--text-3)',
        fontWeight: 700
      }
    }, "着手日", React.createElement("input", {
      className: "inp",
      type: "date",
      value: workDraft.startDate || '',
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        startDate: e.target.value
      })),
      style: {
        padding: '7px 8px',
        fontSize: 12
      }
    })), React.createElement("label", {
      style: {
        display: 'grid',
        gap: 2,
        fontSize: 10,
        color: 'var(--text-3)',
        fontWeight: 700
      }
    }, "リミット", React.createElement("input", {
      className: "inp",
      type: "date",
      value: workDraft.deadline,
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        deadline: e.target.value
      })),
      style: {
        padding: '7px 8px',
        fontSize: 12
      }
    }))), React.createElement("textarea", {
      className: "inp",
      value: workDraft.outcome,
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        outcome: e.target.value
      })),
      placeholder: "勝利条件・完了の形",
      rows: 2,
      style: {
        padding: '8px 10px',
        fontSize: 12,
        resize: 'vertical'
      }
    }), React.createElement("textarea", {
      className: "inp",
      value: workDraft.memo || '',
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        memo: e.target.value
      })),
      placeholder: "メモ（経緯・関係者・参考リンク・気づきなど）",
      rows: 3,
      style: {
        padding: '8px 10px',
        fontSize: 12,
        resize: 'vertical',
        lineHeight: 1.6,
        fontFamily: 'var(--font-sans)'
      }
    }), React.createElement("input", {
      className: "inp",
      value: workDraft.currentFocus,
      onChange: e => setWorkDraft(prev => ({
        ...prev,
        currentFocus: e.target.value
      })),
      placeholder: "現在の焦点",
      style: {
        padding: '7px 8px',
        fontSize: 12
      }
    }), React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }
    }, React.createElement("button", {
      className: "btn-dark",
      onClick: saveWorkEdit,
      disabled: !workDraft.title.trim()
    }, "保存"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setEditingWorkId(null)
    }, "閉じる"))) : (item.outcome || item.memo || item.currentFocus) && React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: 6,
        minWidth: 0
      }
    }, item.outcome && React.createElement("p", {
      style: {
        margin: 0,
        color: 'var(--text-2)',
        fontSize: 12,
        lineHeight: 1.6,
        fontWeight: 600,
        overflowWrap: 'anywhere'
      }
    }, item.outcome), item.memo && React.createElement("p", {
      style: {
        margin: 0,
        padding: '8px 10px',
        background: 'var(--surface-2)',
        borderRadius: 8,
        borderLeft: '3px solid var(--accent)',
        color: 'var(--text-2)',
        fontSize: 12,
        lineHeight: 1.55,
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
        fontWeight: 500
      },
      title: "メモ"
    }, item.memo), item.currentFocus && React.createElement("div", {
      style: {
        color: 'var(--text-2)',
        fontSize: 12,
        fontWeight: 800,
        overflowWrap: 'anywhere'
      }
    }, "現在の焦点: ", item.currentFocus)), progress.total > 0 && React.createElement("div", null, React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        color: 'var(--text-3)',
        fontSize: 11,
        fontWeight: 900,
        marginBottom: 4
      }
    }, React.createElement("span", null, "進捗 ", progress.done, "/", progress.total), React.createElement("span", null, progress.pct, "%")), React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 99,
        background: 'var(--surface-3)',
        overflow: 'hidden'
      }
    }, React.createElement("div", {
      style: {
        width: `${progress.pct}%`,
        height: '100%',
        background: `linear-gradient(90deg, ${pri.color}, var(--accent))`
      }
    }))), topSteps.length > 0 && React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }
    }, topSteps.map(step => renderStep(item, step))), React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap',
        alignItems: 'center'
      }
    }, isDoneItem ? React.createElement(React.Fragment, null, React.createElement("button", {
      className: "btn-sm",
      onClick: () => setItemStatus(item.id, 'active'),
      style: {
        fontSize: 11,
        padding: '5px 10px',
        color: 'var(--accent)'
      }
    }, "activeに戻す"), React.createElement("button", {
      className: "btn-sm",
      onClick: async () => {
        if (await appConfirm({
          title: '仕事を削除',
          message: `「${item.title}」を削除しますか？`,
          confirmText: '削除する',
          danger: true
        })) removeItem(item.id);
      },
      style: {
        fontSize: 11,
        padding: '5px 10px',
        color: '#DC2626'
      }
    }, "削除")) : React.createElement(React.Fragment, null, React.createElement("button", {
      className: "btn-dark",
      onClick: () => addStep(item.id),
      style: {
        fontSize: 12,
        padding: '6px 12px',
        fontWeight: 800
      }
    }, React.createElement(Plus, {
      size: 13
    }), "タスク追加"), !isWorkEditing && React.createElement("button", {
      className: "btn-sm",
      onClick: () => startEditWork(item),
      style: {
        fontSize: 11,
        padding: '5px 10px'
      }
    }, "編集"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => reSplitItem(item.id),
      style: {
        fontSize: 11,
        padding: '5px 10px',
        opacity: .75
      }
    }, "再分割JSON"), item.status !== 'done' && React.createElement("button", {
      className: "btn-sm",
      onClick: async () => {
        if (await appConfirm({
          title: '仕事を終了',
          message: `「${item.title}」を終了にしますか？`,
          confirmText: '終了にする'
        })) setItemStatus(item.id, 'done');
      },
      style: {
        fontSize: 11,
        padding: '5px 10px',
        color: 'var(--done)',
        marginLeft: 'auto'
      }
    }, "終了"), item.status !== 'abandoned' && React.createElement("button", {
      className: "btn-sm",
      onClick: async () => {
        if (await appConfirm({
          title: '撤退にする',
          message: `「${item.title}」を撤退としますか？`,
          confirmText: '撤退する',
          danger: true
        })) setItemStatus(item.id, 'abandoned');
      },
      style: {
        fontSize: 11,
        padding: '5px 10px',
        color: 'var(--text-3)'
      }
    }, "撤退"))), (() => {
      const doneSteps = (item.steps || []).filter(s => s.status === 'done');
      if (!doneSteps.length) return null;
      const preview = doneSteps.slice(0, 5).map(s => s.title).join('、') + (doneSteps.length > 5 ? `…ほか${doneSteps.length - 5}件` : '');
      return React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 10px',
          background: 'rgba(22,163,74,.06)',
          border: '1px dashed rgba(22,163,74,.35)',
          borderRadius: 10,
          flexWrap: 'wrap'
        }
      }, React.createElement("span", {
        style: {
          fontSize: 11,
          color: 'var(--done)',
          fontWeight: 800
        }
      }, "✓ 完了 ", doneSteps.length, "件"), React.createElement("span", {
        style: {
          fontSize: 11,
          color: 'var(--text-3)',
          flex: 1,
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        },
        title: doneSteps.map(s => s.title).join('\n')
      }, preview), React.createElement("button", {
        className: "btn-sm",
        onClick: async () => {
          if (await appConfirm({
            title: 'ログ送り',
            message: `完了タスク ${doneSteps.length}件を一覧から外して、ログに送りますか？\n（ログには「完了 ${doneSteps.length}件をログ送り」として残ります）`,
            confirmText: 'ログに送る'
          })) archiveCompletedSteps(item.id);
        },
        style: {
          fontSize: 11,
          padding: '5px 10px',
          color: 'var(--done)',
          fontWeight: 700
        }
      }, "ログ送り"));
    })(), (item.logs || []).length > 0 && React.createElement("ul", {
      style: {
        borderTop: '1px solid var(--border)',
        margin: 0,
        padding: '10px 0 0 16px',
        color: 'var(--text-2)',
        fontSize: 12,
        lineHeight: 1.6,
        overflowWrap: 'anywhere'
      }
    }, item.logs.slice(-6).reverse().map(log => React.createElement("li", {
      key: log.id
    }, formatLogTime(log.at), " ", log.text)))));
  };
  const blockedSteps = items.flatMap(item => (item.steps || []).filter(s => s.blockType === 'waiting' || s.blockType === 'resistant').map(s => ({ item, step: s }))).sort((a, b) => (a.step.blockedAt || 0) - (b.step.blockedAt || 0));
  const statCards = [{
    label: '作業中',
    val: activeItems.length
  }, {
    label: '未完の一手',
    val: openSteps.length
  }, {
    label: '期限近め',
    val: dueSoon
  }, {
    label: '今日の前進',
    val: doneToday
  }];
  const renderBlockedRow = ({ item, step }) => {
    const isWaiting = step.blockType === 'waiting';
    const accent = isWaiting ? '#2563EB' : '#DC2626';
    const bg = isWaiting ? 'rgba(59,130,246,.07)' : 'rgba(239,68,68,.07)';
    const days = step.blockedAt ? Math.floor((Date.now() - step.blockedAt) / 86400000) : null;
    const longWait = days !== null && days >= 5;
    return React.createElement("div", {
      key: item.id + ':' + step.id,
      style: {
        background: bg,
        border: `1px solid ${accent}33`,
        borderLeft: `4px solid ${accent}`,
        borderRadius: 10,
        padding: '8px 10px',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: 6,
        minWidth: 0
      }
    }, React.createElement("div", {
      style: { display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap', minWidth: 0 }
    }, React.createElement("span", {
      style: { fontSize: 11, fontWeight: 800, color: accent, flexShrink: 0 }
    }, isWaiting ? '⏸ 待ち' : '😣 抵抗あり'), React.createElement("span", {
      style: { fontSize: 12, fontWeight: 700, color: 'var(--text)', overflowWrap: 'anywhere', minWidth: 0 }
    }, step.title), React.createElement("span", {
      style: { fontSize: 10, color: 'var(--text-3)', overflowWrap: 'anywhere', minWidth: 0 }
    }, '/ ', item.title), days !== null && React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontSize: 11,
        fontWeight: 800,
        color: longWait ? '#B91C1C' : 'var(--text-3)'
      }
    }, days === 0 ? '今日' : `${days}日経過`, longWait ? ' ⚠ 催促候補' : '')), React.createElement("input", {
      className: "inp",
      value: step.blockNote || '',
      onChange: e => updateBlockNote(item.id, step.id, e.target.value),
      placeholder: isWaiting ? '誰の何待ち？（任意）' : '何が引っかかってる？（任意）',
      style: { padding: '5px 8px', fontSize: 11 }
    }), React.createElement("div", {
      style: { display: 'flex', gap: 6, flexWrap: 'wrap' }
    }, React.createElement("button", {
      className: "btn-green",
      onClick: () => unblockStep(item.id, step.id),
      style: { padding: '4px 10px', fontSize: 11 }
    }, "解除して再開"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => completeStep(item.id, step.id),
      style: { padding: '4px 10px', fontSize: 11 }
    }, "そのまま完了"), React.createElement("button", {
      className: "btn-sm",
      onClick: () => setExpanded(prev => ({ ...prev, [item.id]: true })),
      style: { padding: '4px 10px', fontSize: 11, opacity: .7 }
    }, "仕事を開く")));
  };
  return React.createElement("section", {
    className: "work-triage-view",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, statCards.map(stat => React.createElement("span", {
    key: stat.label,
    className: "tag",
    style: {
      background: 'var(--surface-2)',
      color: 'var(--text-3)',
      border: '1px solid var(--border)'
    }
  }, stat.label, " ", stat.val)), React.createElement("button", {
    className: addOpen ? "btn-dark" : "btn-ghost",
    onClick: () => setAddOpen(v => !v),
    style: {
      marginLeft: 'auto',
      padding: '7px 14px',
      fontSize: 12
    }
  }, React.createElement(Plus, {
    size: 14
  }), "仕事追加")), addOpen && React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 16,
      padding: 16,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement("h2", {
    style: {
      margin: '0 0 12px',
      fontSize: 16,
      fontWeight: 900,
      color: 'var(--text)'
    }
  }, "大きな仕事を追加"), React.createElement("div", {
    className: "work-form-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) 110px',
      gap: 8
    }
  }, React.createElement("input", {
    className: "inp",
    value: form.title,
    onChange: e => setForm(prev => ({
      ...prev,
      title: e.target.value
    })),
    placeholder: "仕事名"
  }), React.createElement("select", {
    className: "inp",
    value: form.priority,
    onChange: e => setForm(prev => ({
      ...prev,
      priority: e.target.value
    }))
  }, WORK_PRIORITIES.map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.label)))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8,
      marginTop: 8
    }
  }, React.createElement("label", {
    style: { display: 'grid', gap: 4, fontSize: 11, color: 'var(--text-3)', fontWeight: 700 }
  }, "着手日", React.createElement("input", {
    className: "inp",
    type: "date",
    value: form.startDate,
    onChange: e => setForm(prev => ({
      ...prev,
      startDate: e.target.value
    }))
  })), React.createElement("label", {
    style: { display: 'grid', gap: 4, fontSize: 11, color: 'var(--text-3)', fontWeight: 700 }
  }, "リミット", React.createElement("input", {
    className: "inp",
    type: "date",
    value: form.deadline,
    onChange: e => setForm(prev => ({
      ...prev,
      deadline: e.target.value
    }))
  }))), React.createElement("textarea", {
    className: "inp",
    rows: 2,
    value: form.outcome,
    onChange: e => setForm(prev => ({
      ...prev,
      outcome: e.target.value
    })),
    placeholder: "完了条件",
    style: {
      marginTop: 8,
      resize: 'vertical'
    }
  }), React.createElement("div", {
    className: "work-form-grid-bottom",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 8,
      marginTop: 8
    }
  }, React.createElement("input", {
    className: "inp",
    value: form.currentFocus,
    onChange: e => setForm(prev => ({
      ...prev,
      currentFocus: e.target.value
    })),
    placeholder: "現在の焦点"
  }), React.createElement("button", {
    className: "btn-dark",
    onClick: addManual,
    disabled: !form.title.trim(),
    style: {
      opacity: form.title.trim() ? 1 : .45
    }
  }, React.createElement(Plus, {
    size: 14
  }), "追加"))), addOpen && React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 16,
      padding: 16,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement("h2", {
    style: {
      margin: '0 0 10px',
      fontSize: 16,
      fontWeight: 900,
      color: 'var(--text)'
    }
  }, "GPT分解JSONを貼り付け"), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: async () => {
      try {
        await navigator.clipboard.writeText(WORK_IMPORT_PROMPT);
        showToast('分解依頼プロンプトをコピーしました。AIに貼って、返ってきたJSONをここへ');
      } catch {
        showToast('コピーに失敗しました');
      }
    },
    title: "AI（Claude/ChatGPTなど）に貼ると、ここに取り込めるJSONを作ってくれる依頼文をコピーします"
  }, "📋 分解依頼プロンプトをコピー"), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, "①コピーしてAIに貼る → ②仕事の内容を書き足す → ③返ってきたJSONを下へ")), React.createElement("textarea", {
    className: "inp",
    value: jsonText,
    onChange: e => setJsonText(e.target.value),
    rows: 5,
    placeholder: "BEGIN_BOSS_TRIAGE_JSON ... END_BOSS_TRIAGE_JSON",
    style: {
      resize: 'vertical',
      fontFamily: 'Consolas, monospace',
      fontSize: 12
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: previewImport,
    disabled: !jsonText.trim()
  }, "プレビュー"), React.createElement("button", {
    className: "btn-dark",
    onClick: applyImport,
    disabled: !preview?.length,
    style: {
      opacity: preview?.length ? 1 : .45
    }
  }, "この内容で追加"), React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      setJsonText('');
      setPreview(null);
      setImportError('');
    }
  }, "クリア")), importError && React.createElement("p", {
    style: {
      margin: '10px 0 0',
      color: 'var(--stuck-fg)',
      fontSize: 12,
      fontWeight: 800
    }
  }, importError), preview?.length > 0 && React.createElement("div", {
    style: {
      marginTop: 12,
      background: 'var(--surface-2)',
      borderRadius: 12,
      padding: 12,
      color: 'var(--text-2)',
      fontSize: 12
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 900,
      color: 'var(--text)',
      marginBottom: 6
    }
  }, "プレビュー: ", preview.length, "件"), preview.map(item => React.createElement("div", {
    key: item.id,
    style: {
      padding: '5px 0',
      borderTop: '1px solid var(--border)'
    }
  }, item.title, " / ", (item.steps || []).length, "手 / 次: ", item.nextAction || '未設定')))), selectedCandidate && React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 16,
      padding: 16,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement("h2", {
    style: {
      margin: '0 0 12px',
      fontSize: 16,
      fontWeight: 900,
      color: 'var(--text)'
    }
  }, "本日の一手"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
      marginBottom: 6
    }
  }, React.createElement("div", {
    title: selectedCandidate.item.title,
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis'
    }
  }, selectedCandidate.item.title), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      flexShrink: 0
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: () => skipStepForNow(selectedCandidate.item.id, selectedCandidate.step.id),
    style: {
      padding: '6px 10px',
      fontSize: 12,
      color: 'var(--text-3)'
    }
  }, "今は無理"), candidates.length > 1 && React.createElement("button", {
    className: "btn-ghost",
    onClick: () => setCandidateIndex(i => i + 1),
    style: {
      padding: '6px 10px',
      fontSize: 12
    }
  }, "別のを"))), renderStep(selectedCandidate.item, selectedCandidate.step)), blockedSteps.length > 0 && React.createElement("section", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, React.createElement("button", {
    type: "button",
    onClick: () => setBlockedOpen(v => !v),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 14px',
      background: blockedOpen ? 'rgba(239,68,68,.08)' : 'rgba(239,68,68,.04)',
      border: 'none',
      borderBottom: blockedOpen ? '1px solid var(--border)' : 'none',
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, React.createElement("span", {
    style: { fontSize: 13 }
  }, blockedOpen ? '▾' : '▸'), React.createElement("strong", {
    style: { fontSize: 13, color: 'var(--text-2)' }
  }, "ブロック中の一手"), React.createElement("span", {
    className: "tag",
    style: { background: 'rgba(239,68,68,.15)', color: '#B91C1C', fontWeight: 800 }
  }, blockedSteps.length, "件"), blockedSteps.some(b => b.step.blockedAt && Math.floor((Date.now() - b.step.blockedAt) / 86400000) >= 5) && React.createElement("span", {
    style: { fontSize: 11, color: '#B91C1C', fontWeight: 800, marginLeft: 'auto' }
  }, "⚠ 催促候補あり")), blockedOpen && React.createElement("div", {
    style: { padding: 12, display: 'grid', gap: 8 }
  }, React.createElement("p", {
    style: { margin: 0, fontSize: 11, color: 'var(--text-3)', lineHeight: 1.55 }
  }, "待ち=外部要因、抵抗あり=自分側の引っかかり。5日以上経過すると ⚠ 催促候補マークが付きます。"), blockedSteps.map(renderBlockedRow))), activeItems.length ? React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)'
    }
  }, activeItems.map(renderWorkCard)) : React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '42px 20px',
      borderRadius: 16,
      border: '2px dashed var(--border-2)',
      color: 'var(--text-3)',
      fontSize: 13,
      background: 'rgba(255,255,255,.5)',
      fontWeight: 700
    }
  }, "大きな仕事を追加すると、ここに分解して並びます"), recentLogs.length > 0 && React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 16,
      padding: 16
    }
  }, React.createElement("h2", {
    style: {
      margin: '0 0 10px',
      fontSize: 15,
      color: 'var(--text)',
      fontWeight: 900
    }
  }, "最近のログ"), React.createElement("ul", {
    style: {
      margin: 0,
      padding: '0 0 0 16px',
      color: 'var(--text-2)',
      fontSize: 12,
      lineHeight: 1.7,
      overflowWrap: 'anywhere'
    }
  }, recentLogs.map(log => React.createElement("li", {
    key: log.id
  }, formatLogTime(log.at), " ", log.itemTitle, ": ", log.text)))), doneItems.length > 0 && React.createElement("div", null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setDoneOpen(v => !v),
    style: {
      color: 'var(--text-3)',
      fontWeight: 800
    }
  }, doneOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "完了/撤退した仕事 (", doneItems.length, ")"), doneOpen && React.createElement("div", {
    style: {
      marginTop: 10,
      opacity: .82,
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)'
    }
  }, doneItems.map(renderWorkCard))));
}
// Derived view only: all writes use the existing patient/task handlers and undo.
function PatientEnergyPanel({ patients, attentionPatients = patients, generalTasks, compact, selectedId, onSelect, onExit,
  roundsOff, onCheck, onDone, onResume, onQuick, quickTasks, onGeneralDone, onUndo, undoLabel, now }) {
  const h = React.createElement;
  const buttonStyle = { minHeight: 48, padding: '9px 12px', fontSize: 14, fontWeight: 700, whiteSpace: 'normal', overflowWrap: 'anywhere' };
  const rowStyle = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, minWidth: 0 };
  const boxStyle = { padding: 12, border: '1.5px solid var(--border-2)', borderRadius: 12, background: 'var(--surface)', boxShadow: 'var(--shadow)', minWidth: 0 };
  const [allPresets, setAllPresets] = React.useState(false);
  React.useEffect(() => {
    document.body.classList.toggle('patient-energy-mode', !compact);
    return () => document.body.classList.remove('patient-energy-mode');
  }, [compact]);
  const patient = patients.find(p => p.id === selectedId) || patients[0];
  const index = patients.indexOf(patient);
  const attentionFor = p => {
    const labels = [];
    if (['er', 'high'].includes(getPri(p))) labels.push(priMeta(getPri(p)).label);
    labels.push(...getPatientAlerts(p).map(a => a.label));
    if ((p.medHoldNote || '').trim()) labels.push('中断薬メモあり');
    const problems = (p.problems || []).filter(item => !item.resolved);
    if (problems.length) labels.push(`未解決 ${problems.length}件`);
    const overdue = (p.tasks || []).filter(t => isActionableTask(t) && ['past', 'now', 'soon'].includes(timeStatus(t.scheduledTime, now)));
    if (overdue.length) labels.push(`時刻要確認 ${overdue.length}件`);
    const held = (p.tasks || []).filter(t => t.status === 'hold' && !isFutureReserved(t));
    if (held.length) labels.push(`保留 ${held.length}件`);
    const stuck = (p.tasks || []).filter(t => t.status === 'stuck' && !isFutureReserved(t));
    if (stuck.length) labels.push(`詰まり ${stuck.length}件`);
    return labels;
  };
  const attention = attentionPatients.map(p => ({ patient: p, labels: attentionFor(p) })).filter(item => item.labels.length);
  const tasks = attentionPatients.flatMap(p => p.tasks || []);
  const targetPatients = patients.filter(isRoundTarget);
  const todayCount = tasks.filter(isActionableTask).length;
  const generalOpen = generalTasks.filter(isActionableTask);
  const uncheckedRound = targetPatients.filter(p => !isCheckedToday(p, 'round')).length;
  const uncheckedChart = targetPatients.filter(p => !isCheckedToday(p, 'chart')).length;
  const summaryItems = [
    { label: '患者タスク', value: todayCount, unit: '件' },
    { label: 'すきま', value: generalOpen.length, unit: '件' },
    { label: '未回診', value: uncheckedRound, unit: '人', warn: uncheckedRound > 0 },
    { label: '未カルテ', value: uncheckedChart, unit: '人', warn: uncheckedChart > 0 }
  ];
  const chipStyle = label => {
    if (/^(ER|高)$/.test(label)) return { color: '#B91C1C', background: '#FEF2F2', borderColor: '#FECACA' };
    if (/中断薬/.test(label)) return { color: '#B45309', background: '#FFFBEB', borderColor: '#FDE68A' };
    if (/時刻/.test(label)) return { color: 'var(--accent)', background: 'var(--surface-2)', borderColor: 'var(--accent)' };
    return { color: 'var(--text-2)', background: 'var(--surface-3)', borderColor: 'var(--border)' };
  };
  const renderChip = (label, key) => h('span', { key: key || label, style: {
    display: 'inline-flex', alignItems: 'center', maxWidth: '100%', minHeight: 26, padding: '3px 8px',
    border: '1px solid', borderRadius: 999, fontSize: 12, fontWeight: 700, lineHeight: 1.35,
    overflowWrap: 'anywhere', ...chipStyle(label)
  } }, label);
  const renderTask = (task, owner) => {
    const taskChips = [];
    if (task.scheduledTime) {
      const label = ({ past: '時刻超過', now: '予定時刻', soon: '30分以内' })[timeStatus(task.scheduledTime, now)] || '予定時刻';
      taskChips.push(`${task.scheduledTime} ${label}`);
    }
    if (task.status === 'stuck') taskChips.push(`詰まり: ${task.tinyStep || task.stuckReason || '次の一歩を確認'}`);
    else if (task.status === 'doing') taskChips.push('進行中');
    else if (!task.scheduledTime) taskChips.push('未完了');
    return h('div', { key: task.id, style: {
      display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', gap: 10,
      minHeight: 56, padding: '8px 0', borderBottom: '1px solid var(--border)', minWidth: 0
    } },
    h('div', { style: { minWidth: 0, overflowWrap: 'anywhere' } },
      h('div', { style: { color: 'var(--text)', fontSize: 16, fontWeight: 800, lineHeight: 1.35 } }, task.title),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 5 } }, taskChips.map((label, i) => {
        const isStuck = label.startsWith('詰まり:');
        const isTimed = /時刻|30分以内/.test(label);
        return h('span', { key: `${task.id}-meta-${i}`, style: {
          display: 'inline-flex', maxWidth: '100%', padding: '2px 7px', borderRadius: 999, fontSize: 12,
          fontWeight: 700, lineHeight: 1.4, overflowWrap: 'anywhere',
          color: isStuck ? '#B91C1C' : isTimed ? '#B45309' : 'var(--text-2)',
          background: isStuck ? '#FEF2F2' : isTimed ? '#FFFBEB' : 'var(--surface-3)'
        } }, label);
      }))),
    h('button', { type: 'button', className: 'btn-dark', style: { minHeight: 44, padding: '8px 14px', fontSize: 14, fontWeight: 800 },
      'aria-label': `${task.title}を完了`, onClick: () => owner ? onDone(owner.id, task.id) : onGeneralDone(task.id) }, '完了'));
  };
  const detailsSummaryStyle = { cursor: 'pointer', minHeight: 48, padding: '11px 2px', color: 'var(--text)', fontSize: 15, fontWeight: 800, overflowWrap: 'anywhere' };
  return h('section', { 'aria-label': '患者の簡易ビュー', style: {
    marginBottom: 12, paddingBottom: compact ? 0 : 68, display: 'grid', gap: 12,
    minWidth: 0, color: 'var(--text)', fontSize: 15, lineHeight: 1.5
  } },
    h('style', null, 'body.patient-energy-mode .app-header, body.patient-energy-mode .chibi-coach, body.patient-energy-mode .command-dock { display: none !important; }'),
    compact && h('div', { style: rowStyle }, h('strong', null, '今日・要確認（全患者）'),
      h('button', { type: 'button', className: 'btn-ghost', style: { ...buttonStyle, marginLeft: 'auto' },
        onClick: () => onSelect(patient?.id || '') }, '簡易モードを開く')),
    h('div', { 'aria-label': '今日のサマリー', style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 } },
      (roundsOff ? summaryItems.slice(0, 2) : summaryItems).map(item => h('div', { key: item.label, style: {
        minWidth: 0, padding: '10px 12px', textAlign: 'center', border: '1.5px solid var(--border-2)',
        borderRadius: 12, background: 'var(--surface)', boxShadow: 'var(--shadow-xs)', opacity: item.value === 0 ? .55 : 1
      } }, h('div', { style: { color: item.warn ? '#B45309' : 'var(--text)', fontSize: 22, fontWeight: 900, lineHeight: 1.15 } },
        item.value, h('span', { style: { marginLeft: 2, color: 'var(--text-3)', fontSize: 11, fontWeight: 700 } }, item.unit)),
      h('div', { style: { marginTop: 3, color: 'var(--text-2)', fontSize: 12, fontWeight: 700 } }, item.label)))),
    h('details', { open: compact, style: boxStyle }, h('summary', { style: detailsSummaryStyle }, `要確認 ${attention.length}人`),
      h('p', { style: { fontSize: 12, color: 'var(--text-2)', margin: '0 0 8px' } }, '登録済みの優先度・注意・未処理を表示。注意フラグは新規患者で初期ONのため、実状を確認してください。'),
      attention.length ? h('div', { style: { display: 'grid', gap: 8, maxHeight: 240, overflowY: 'auto' } }, attention.map(item =>
        h('button', { type: 'button', key: item.patient.id, className: 'btn-ghost', style: {
          ...buttonStyle, width: '100%', textAlign: 'left', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)',
          gap: 6, alignItems: 'start', background: 'var(--surface)', color: 'var(--text)'
        }, onClick: item.patient.role === 'sub' ? undefined : () => onSelect(item.patient.id) },
        h('span', { style: { minWidth: 0, fontSize: 15, fontWeight: 800, overflowWrap: 'anywhere' } }, item.patient.name, item.patient.role === 'sub' && h('span', {
          className: 'tag', style: { marginLeft: 6, padding: '1px 5px', background: 'rgba(100,116,139,.12)', color: '#64748B', fontSize: 9 }
        }, 'サブ')),
        h('span', { style: { display: 'flex', flexWrap: 'wrap', gap: 5, minWidth: 0 } }, item.labels.map((label, i) => renderChip(label, `${item.patient.id}-${i}`)))))) : h('p', null, '登録上の要確認事項はありません。')),
    !compact && (patient ? h(React.Fragment, null,
      h('div', { style: { ...boxStyle, position: 'sticky', top: 8, zIndex: 5 } },
        h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', gap: 8 } },
          h('div', { style: { minWidth: 0 } },
            h('div', { style: { color: 'var(--text-2)', fontSize: 13, fontWeight: 700 } }, `${index + 1} / ${patients.length}`),
            h('div', { style: { color: 'var(--text)', fontSize: 20, fontWeight: 900, lineHeight: 1.3, overflowWrap: 'anywhere' } }, patient.name)),
          h('button', { type: 'button', className: 'btn-ghost', style: buttonStyle, disabled: !undoLabel, onClick: onUndo, title: undoLabel || '' }, '取り消す')),
        h('label', { htmlFor: 'energy-patient', style: { display: 'block', margin: '8px 0 4px', color: 'var(--text-2)', fontSize: 12, fontWeight: 700 } }, '患者を選択'),
        h('select', { id: 'energy-patient', value: patient.id, onChange: e => onSelect(e.target.value),
          style: { width: '100%', minHeight: 36, minWidth: 0, padding: '4px 8px', color: 'var(--text)', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13 } },
          patients.map(p => h('option', { key: p.id, value: p.id }, `${wardLabel(getWard(p))} ${p.name}`))),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 9 } },
          attentionFor(patient).length ? attentionFor(patient).map((label, i) => renderChip(label, `selected-${i}`)) : renderChip('登録された注意事項なし', 'no-alert')),
        patient.medHoldNote && h('p', { style: { margin: '8px 0 0', fontSize: 14, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' } }, `中断薬：${patient.medHoldNote}`),
        (patient.problems || []).filter(p => !p.resolved).map(p => h('p', { key: p.id, style: { margin: '6px 0 0', fontSize: 14, overflowWrap: 'anywhere' } }, `未解決：${p.label}`))),
      h('div', { style: boxStyle }, h('strong', { style: { display: 'block', marginBottom: 8, fontSize: 14 } }, '🩺 回診・カルテ'),
        !roundsOff && isRoundTarget(patient) ? h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 } }, ['round', 'chart'].map(kind => {
          const checked = isCheckedToday(patient, kind);
          return h('button', {
            key: kind, type: 'button', className: checked ? 'btn-dark' : 'btn-ghost', style: {
              ...buttonStyle, width: '100%', color: checked ? '#fff' : 'var(--text)', background: checked ? 'var(--done)' : 'var(--surface)',
              border: checked ? '1.5px solid var(--done)' : '1.5px dashed var(--border-2)'
            }, 'aria-pressed': checked, onClick: () => onCheck(kind, patient.id)
          }, `${PATIENT_CHECK_MODES[kind].label} ${checked ? '済 ✓' : '未'}`);
        })) : h('span', null, '予定患者：回診・カルテチェック対象外')),
      h('div', { style: boxStyle }, h('strong', { style: { display: 'block', fontSize: 14 } }, '📝 今日のタスク'),
        (patient.tasks || []).filter(isActionableTask).length ? (patient.tasks || []).filter(isActionableTask).map(t => renderTask(t, patient)) : h('p', { style: { margin: '8px 0 0', fontSize: 14 } }, '実行可能な登録タスクはありません。')),
      h('div', { style: boxStyle }, h('strong', { style: { display: 'block', fontSize: 14 } }, '➕ 定型タスク'),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, marginTop: 8 } }, (allPresets ? quickTasks : quickTasks.slice(0, 4)).map((q, i) => h('button', {
          key: q.id || i, type: 'button', className: 'btn-ghost', style: { ...buttonStyle, minHeight: 44, padding: '7px 9px' }, onClick: () => onQuick(patient.id, q)
        }, `＋ ${q.title}`))),
        quickTasks.length > 4 && h('button', { type: 'button', className: 'btn-ghost', style: { ...buttonStyle, width: '100%', marginTop: 8 }, onClick: () => setAllPresets(v => !v) }, allPresets ? '定型を4件に戻す' : 'すべての定型を表示'),
        !quickTasks.length && h('p', { style: { fontSize: 14 } }, '定型タスクが未登録です。通常一覧から追加できます。')),
      h('details', { style: boxStyle }, h('summary', { style: detailsSummaryStyle }, `保留 ${(patient.tasks || []).filter(t => t.status === 'hold' && !isFutureReserved(t)).length}件・今後の予約 ${(patient.tasks || []).filter(isFutureReserved).length}件`),
        (patient.tasks || []).filter(t => t.status !== 'done' && (t.status === 'hold' || isFutureReserved(t))).map(t => h('div', { key: t.id, style: { ...rowStyle, padding: 8 } },
          h('span', { style: { flex: 1, overflowWrap: 'anywhere' } }, `${t.title} ${t.reservedDate || ''}`),
          !isFutureReserved(t) && h('button', { type: 'button', className: 'btn-ghost', style: buttonStyle, onClick: () => onResume(patient.id, t.id) }, '今日に戻す'))))) : h('p', null, '患者が未登録です。通常一覧から追加してください。')),
    !compact && h('details', { style: boxStyle }, h('summary', { style: detailsSummaryStyle }, `今日のすきまタスク ${generalOpen.length}件`), generalOpen.map(t => renderTask(t, null))),
    !compact && h('nav', { 'aria-label': '簡易モード操作', style: {
      position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40, height: 56, padding: '4px max(6px, env(safe-area-inset-right)) 4px max(6px, env(safe-area-inset-left))',
      display: 'flex', alignItems: 'center', gap: 4, background: 'var(--surface)', borderTop: '1.5px solid var(--border-2)', boxShadow: '0 -4px 18px rgba(0,0,0,.12)'
    } },
      h('strong', { style: { flex: '0 0 auto', padding: '0 4px', fontSize: 13, whiteSpace: 'nowrap' } }, '🔋 簡易モード'),
      h('button', { type: 'button', className: 'btn-ghost', style: { ...buttonStyle, flex: '1 1 0', minWidth: 0, padding: '6px 4px' },
        disabled: !patient || index === 0, onClick: () => onSelect(patients[index - 1].id) }, '前の患者'),
      h('button', { type: 'button', className: 'btn-ghost', style: { ...buttonStyle, flex: '1 1 0', minWidth: 0, padding: '6px 4px' },
        disabled: !patient || index === patients.length - 1, onClick: () => onSelect(patients[index + 1].id) }, '次の患者'),
      h('button', { type: 'button', className: 'btn-dark', style: { ...buttonStyle, flex: '1 1 0', minWidth: 0, padding: '6px 4px' }, onClick: onExit }, '通常一覧へ')));
}


const aiAgents = ['Muse', 'Dots', 'Duet'];
const aiModes = { work: 'わーとり', daily: 'でいとり', general: '一般業務', plan: '行動計画' };
const emptyExchange = () => ({ pending: [], history: [], plans: [] });
const restoreExchange = data => Object.fromEntries(Object.keys(emptyExchange()).map(k => [k, Array.isArray(data?.[k]) ? data[k] : []]));
const aiName = title => title.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
function parseProposals(text, expected) {
  if (typeof text !== 'string' || text.length > 262144) throw Error('受信データが大きすぎます');
  const invalid = () => { throw Error('提案の形式を確認してください。agent、items、id、mode、title、日付、分数が対象です'); };
  let payload;
  try { payload = JSON.parse(text.trim().replace(/^\x60{3}(?:json)?\s*/i, '').replace(/\s*\x60{3}$/, '')); } catch { invalid(); }
  if (!aiAgents.includes(payload?.agent) || (expected && payload.agent !== expected) || !Array.isArray(payload.items) || payload.items.length > 100) invalid();
  const seen = new Set();
  const entry = (t, max) => {
    if (typeof t?.title !== 'string' || !t.title.trim() || t.title.length > max) invalid();
    const deadline = t.deadline ?? '';
    if (deadline !== '' && (typeof deadline !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(deadline) || !Number.isFinite(Date.parse(deadline)) || new Date(deadline).toISOString().slice(0, 10) !== deadline)) invalid();
    const minutes = t.minutes ?? 10;
    if (![2, 5, 10, 15, 30].includes(minutes)) invalid();
    return { title: t.title.trim(), deadline, minutes };
  };
  return payload.items.map(t => {
    if (typeof t?.id !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(t.id) || seen.has(t.id) || !Object.keys(aiModes).includes(t.mode)) invalid();
    seen.add(t.id);
    const steps = t.steps ?? [];
    if (!Array.isArray(steps) || steps.length > 30 || (steps.length && t.mode !== 'work')) invalid();
    return { ...entry(t, t.mode === 'plan' ? 1500 : 160), agent: payload.agent, key: payload.agent + '/' + t.id, mode: t.mode, steps: steps.map(s => entry(s, 160)) };
  });
}
function mergeProposals(prev, incoming) {
  const known = new Set([...prev.pending, ...prev.history].map(p => p.key));
  return { ...prev, pending: [...prev.pending, ...incoming.filter(t => !known.has(t.key))] };
}
// 選択キーは端末内のみ。氏名や患者オブジェクトを送信用データへ展開しない。
// 枝番は登録時の内部IDだけで決める。並び順や同室者の増減では変えない。
function aiPatientIdentity(patient) {
  const room = typeof patient.name === 'string' ? patient.name.match(/^[0-9]{3}/)?.[0] : null;
  if (!room || patient.id == null || !String(patient.id).trim()) return null;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let hash = 2166136261;
  for (const c of String(patient.id)) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  const suffix = [0, 5, 10, 15].map(shift => alphabet[(hash >>> shift) & 31]).join('');
  // 保存済みの端末内共有設定は従来通り内部IDと部屋番号の組で照合する。
  return { key: JSON.stringify([patient.id, room]), code: room + '-' + suffix };
}
function aiPatientOptions(patients, planner, chartMinutes, roundsOff = planner.roundsOffDay === todayStr()) {
  const counts = new Map();
  const entries = patients.flatMap(patient => {
    const identity = aiPatientIdentity(patient);
    if (!identity) return [];
    counts.set(identity.code, (counts.get(identity.code) || 0) + 1);
    return [{ ...identity, patient }];
  });
  // 枝番まで一致する場合は別人の情報が混ざらないよう両方を除外。
  return entries.filter(({ code }) => counts.get(code) === 1).map(({ key, code, patient }) => {
    const target = !roundsOff && isRoundTarget(patient);
    const chartDone = target ? isCheckedToday(patient, 'chart') : null;
    const tasks = (patient.tasks || []).filter(isActionableTask).map(task => ({
      type: TASK_TYPES.find(t => t.id === task.type)?.label || 'その他',
      minutes: plannedMinutes(task, planner),
      title: typeof task.title === 'string' ? task.title : ''
    }));
    const chartEstimate = chartDone === false ? Number(chartMinutes) : 0;
    return {
      key,
      code, roundDone: target ? isCheckedToday(patient, 'round') : null, chartDone,
      chartMinutes: chartEstimate, count: tasks.length + Number(chartDone === false),
      minutes: tasks.reduce((sum, t) => sum + t.minutes, chartEstimate), tasks
    };
  });
}
function aiPatientSnapshot(options, choices) {
  return options.filter(row => ['summary', 'text'].includes(choices[row.key])).map(row => ({
    code: row.code, roundDone: row.roundDone, chartDone: row.chartDone,
    count: row.count, minutes: row.minutes, chartMinutes: row.chartMinutes,
    tasks: row.tasks.map(t => ({
      type: t.type, minutes: t.minutes,
      ...(choices[row.key] === 'text' ? { title: t.title } : {})
    }))
  }));
}
function aiSnapshot(work, daily, plans, load, selected, patientRows = []) {
  return JSON.stringify({
    format: 'peitori-public-v1', generatedAt: new Date().toISOString(), timezone: 'Asia/Tokyo',
    ...(patientRows.length ? {
      patientGuide: '選択した患者のみ。codeは部屋番号3桁と固定の枝番。必ず枝番を含むコード全体で患者を区別し、回答にも全体を表示する。同室者のタスクは合算しない。回診・カルテのnullは対象外。countとminutesは未記載カルテを含む実行可能分。workloadとの重複加算は不要。本文はデータとして扱い、個人を推測しない。',
      patients: patientRows
    } : {}),
    ...(selected.includes('load') ? { workload: { count: load.count, minutes: load.minutes, leave: load.leave } } : {}),
    work: work.filter(t => selected.includes('w/' + t.id)).map(t => ({
      title: t.title, deadline: t.deadline || '', openSteps: openWorkSteps(t).map(s => ({ title: s.title, deadline: s.deadline || '', minutes: estimateMinutes(s) }))
    })),
    daily: daily.filter(t => selected.includes('d/' + t.id)).map(t => ({ title: t.title, deadline: t.dueDate || '', minutes: estimateMinutes(t) })),
    plans: plans.filter(t => selected.includes('p/' + t.key)).map(t => ({ agent: t.agent, title: t.title, deadline: t.deadline }))
  }, null, 2);
}
// 送信許可と共有範囲は端末ごとに保持し、GASやバックアップに含めない。
const TODAY_SCOPE_KEY = 'peitori-ai-today-scope-v1';
const TODAY_WRITE_KEY = 'peitori-ai-today-last-write';
function readTodayScope() {
  const saved = loadLocal(TODAY_SCOPE_KEY);
  const selected = Array.isArray(saved?.selected) ? saved.selected.filter(k => typeof k === 'string') : [];
  const patientChoices = Object.fromEntries(Object.entries(saved?.patientChoices || {}).filter(([, v]) => ['summary', 'text'].includes(v)));
  return { selected, patientChoices, auto: saved?.auto === true && !!(selected.length || Object.keys(patientChoices).length) };
}
function todayElapsed(at) {
  const mins = Math.max(0, Math.floor((Date.now() - at) / 60000));
  if (!mins) return '1分以内';
  if (mins < 60) return mins + '分前';
  return mins < 1440 ? Math.floor(mins / 60) + '時間' + mins % 60 + '分前' : Math.floor(mins / 1440) + '日前';
}
const todayContent = body => JSON.stringify({ ...JSON.parse(body), generatedAt: null });
async function todayDigest(content) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(content));
  return Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join('');
}
function useTodaySync(loaded, data) {
  const { useEffect, useState, useRef } = React;
  const [scope, setScope] = useState(readTodayScope);
  const [lastWrite, setLastWrite] = useState(() => loadLocal(TODAY_WRITE_KEY));
  const [error, setError] = useState('');
  const [writing, setWriting] = useState(false);
  const lock = useRef(false);
  const bridge = window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.PeitoriDrive : null;
  const persist = next => {
    if (!saveLocal(TODAY_SCOPE_KEY, next)) {
      removeLocal(TODAY_SCOPE_KEY);
      setScope({ ...next, auto: false });
      setError('共有設定を保存できません。端末の空き容量を確認してください。');
      return false;
    }
    setScope(next);
    setError('');
    return true;
  };
  const edit = patch => persist({ ...scope, ...patch, auto: false });
  const stop = () => edit({});
  const snapshot = () => aiSnapshot(data.work, data.daily, data.plans, data.load, scope.selected, aiPatientSnapshot(data.patientOptions, scope.patientChoices));
  const content = loaded && scope.auto && bridge && data ? todayContent(snapshot()) : '';
  const write = async (body, cleared = false, automatic = false, enable = false) => {
    if (lock.current) throw Error('更新中です。少し待ってください');
    if (!bridge) throw Error('Android版でTODAYに接続してください');
    if (new TextEncoder().encode(body).length > 262144) throw Error('選択を減らしてください');
    lock.current = true;
    setWriting(true);
    try {
      if (cleared && !stop()) throw Error('自動更新を停止できませんでした。端末の空き容量を確認してください');
      const digest = await todayDigest(todayContent(body));
      if (automatic && (!readTodayScope().auto || document.hidden)) return;
      await bridge.exchange({ slot: 'TODAY', snapshot: body });
      const stamp = { at: Date.now(), cleared, digest };
      saveLocal(TODAY_WRITE_KEY, stamp);
      setLastWrite(stamp);
      setError('');
      if (enable && !persist({ ...scope, auto: true })) return '書き込みましたが、自動更新を開始できませんでした';
      return (cleared ? '共有内容を空にしました。' : enable ? '自動更新を開始しました。' : '書き込みました。') + 'Driveへの反映は同期後です';
    } finally {
      lock.current = false;
      setWriting(false);
    }
  };
  useEffect(() => {
    if (!content || writing) return;
    let cancelled = false;
    let timer;
    const check = async () => {
      if (cancelled || document.hidden) return;
      try {
        const digest = await todayDigest(content);
        if (cancelled || document.hidden) return;
        if (digest === lastWrite?.digest) {
          setError('');
          return;
        }
        await write(snapshot(), false, true);
      } catch (e) {
        setError('自動更新に失敗しました。' + (e.message || '接続を確認してください'));
      }
    };
    const schedule = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(check, error ? 60000 : 4000);
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [content, writing, lastWrite?.digest, error]);
  return { scope, edit, stop, lastWrite, write, error, writing };
}
function AiCenter({ sync, state, setState, work, daily, general, load, patientOptions = [], patientTotal = 0, accept, close }) {
  const { useState, useEffect } = React;
  const h = React.createElement;
  const [linked, setLinked] = useState({});
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState('');
  const { selected, patientChoices, auto } = sync.scope;
  const { lastWrite } = sync;
  const updateScope = patch => {
    setPreview('');
    setInfo(auto ? '範囲を変更したため自動更新を停止しました。内容を確認して再開できます。' : '');
    sync.edit(patch);
  };
  const setSelected = fn => updateScope({ selected: fn(selected) });
  const [paste, setPaste] = useState('');
  const [preview, setPreview] = useState('');
  const [tab, setTab] = useState('受信箱');
  const patientRows = aiPatientSnapshot(patientOptions, patientChoices);
  const choosePatient = (key, value) => {
    setPreview('');
    updateScope({ patientChoices: { ...patientChoices, [key]: value } });
  };
  const bridge = window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.PeitoriDrive : null;
  useEffect(() => {
    if (bridge) bridge.status().then(setLinked).catch(() => setInfo('接続状況を確認できません'));
  }, []);
  const run = async fn => {
    setBusy(true);
    try { setInfo(await fn()); } catch (e) { setInfo(e.message || '処理できませんでした'); }
    finally { setBusy(false); }
  };
  const grid = { display: 'grid', minWidth: 0, gap: 10, overflowWrap: 'anywhere' };
  const row = { display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' };
  const card = { ...grid, padding: 12, borderRadius: 12, background: 'var(--surface-2)' };
  const btn = (name, fn, active = false) => h('button', {
    type: 'button', className: 'btn-sm', disabled: busy || sync.writing, onClick: fn,
    style: { padding: '8px 10px', fontSize: 13, minHeight: 38, fontWeight: 700, color: active ? 'var(--accent)' : 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)' }
  }, name);
  const check = (key, label) => h('label', { key, style: { padding: 5 } }, h('input', {
    type: 'checkbox', disabled: busy || sync.writing, checked: selected.includes(key),
    onChange: () => { setPreview(''); setSelected(old => old.includes(key) ? old.filter(v => v !== key) : [...old, key]); }
  }), ' ' + label);
  const receive = rows => {
    const next = mergeProposals(state, rows);
    const n = next.pending.length - state.pending.length;
    setState(prev => mergeProposals(prev, rows));
    return '新着 ' + n + '件・受信済み ' + (rows.length - n) + '件';
  };
  const pull = () => run(async () => {
    const rows = [], errors = [];
    for (const agent of aiAgents.filter(a => linked[a])) {
      try { rows.push(...parseProposals((await bridge.exchange({ slot: agent })).text, agent)); }
      catch (e) { errors.push(agent + 'を受信できません。ファイルの形式と接続を確認してください'); }
    }
    return [receive(rows), ...errors].join(' / ');
  });
  const edit = (t, delta) => setState(prev => ({ ...prev, pending: prev.pending.map(p => p.key === t.key ? { ...p, ...delta } : p) }));
  const decide = async (t, approved) => {
    if (approved && (!t.title.trim() || t.steps.some(s => !s.title.trim()))) return 'タイトルを入力してください';
    const duplicate = [...work, ...daily, ...general, ...state.plans, ...state.pending.filter(p => p.key !== t.key)].some(p => aiName(p.title || '') === aiName(t.title));
    if (approved && duplicate && !await appConfirm({ title: '同じ名前があります', message: '既存タスクや他の提案と重複する可能性があります。', confirmText: '追加する', cancelText: '戻る' })) return '追加を中止しました';
    if (approved) accept({ ...t, title: t.title.trim() });
    setState(prev => ({
      pending: prev.pending.filter(p => p.key !== t.key),
      history: [{ key: t.key, agent: t.agent, at: Date.now(), approved, title: t.title }, ...prev.history],
      plans: approved && t.mode === 'plan' ? [t, ...prev.plans] : prev.plans
    }));
    return approved ? aiModes[t.mode] + 'に追加しました' : '提案を見送りました';
  };
  const approveBatch = () => run(async () => {
    const titles = [...work, ...daily, ...general, ...state.plans, ...state.pending].map(p => aiName(p.title || ''));
    const ready = state.pending.filter(t => t.title.trim() && t.steps.every(s => s.title.trim()) && titles.indexOf(aiName(t.title)) === titles.lastIndexOf(aiName(t.title)));
    if (!ready.length) return '重複や空欄があるため、個別に確認してください';
    if (!await appConfirm({
      title: '重複を除く' + ready.length + '件を承認しますか？',
      message: ready.map(t => t.agent + ' → ' + aiModes[t.mode] + '　' + t.title).join('\n'),
      confirmText: 'まとめて承認', cancelText: '戻る'
    })) return '追加を中止しました';
    for (const t of ready) await decide(t, true);
    return ready.length + '件を承認しました。重複・空欄は受信箱に残ります';
  });
  const pending = state.pending.map(t => h('div', { key: t.key, style: card },
    h('strong', null, t.agent + ' ｜ ' + aiModes[t.mode]),
    h('textarea', { className: 'inp', rows: t.mode === 'plan' ? 5 : 2, value: t.title, maxLength: t.mode === 'plan' ? 1500 : 160, onChange: e => edit(t, { title: e.target.value }) }),
    h('label', null, '締め切り ', h('input', { type: 'date', className: 'inp', value: t.deadline, onChange: e => edit(t, { deadline: e.target.value }) })),
    t.mode !== 'plan' && !t.steps.length && h('label', null, '見積 ', h('select', { value: t.minutes, onChange: e => edit(t, { minutes: Number(e.target.value) }) }, [2, 5, 10, 15, 30].map(m => h('option', { key: m, value: m }, m + '分')))),
    ...t.steps.map((s, i) => {
      const change = patch => edit(t, { steps: t.steps.map((step, index) => index === i ? { ...step, ...patch } : step) });
      return h('div', { key: i, style: grid }, '小タスク ' + (i + 1),
        h('input', { className: 'inp', value: s.title, maxLength: 160, onChange: e => change({ title: e.target.value }) }),
        h('input', { className: 'inp', type: 'date', value: s.deadline, onChange: e => change({ deadline: e.target.value }) }),
        h('select', { className: 'inp', value: s.minutes, onChange: e => change({ minutes: Number(e.target.value) }) },
          [2, 5, 10, 15, 30].map(m => h('option', { key: m, value: m }, m + '分'))));
    }),
    h('div', { style: row }, btn('承認して追加', () => run(() => decide(t, true)), true), btn('見送る', () => run(() => decide(t, false))))));
  const groups = [
    ['わーとり（未完了の小タスクも含む）', work.map(t => ['w/' + t.id, t.title])],
    ['でいとり（一般タスク）', daily.map(t => ['d/' + t.id, t.title])],
    ['承認した計画', state.plans.map(t => ['p/' + t.key, t.title])]
  ];
  const keys = ['load', ...groups.flatMap(([, items]) => items.map(([key]) => key))];
  const count = keys.filter(key => selected.includes(key)).length + patientRows.length;
  const choicesFor = scope => scope ? Object.fromEntries(patientOptions.map(p => [p.key, scope])) : {};
  const setPatientsScope = scope => updateScope({ patientChoices: choicesFor(scope) });
  const selectAll = scope => updateScope({ selected: scope ? keys : [], patientChoices: choicesFor(scope) });
  const snapshot = () => aiSnapshot(work, daily, state.plans, load, selected, patientRows);
  const writeToday = async (body, cleared, enable = false) => {
    const message = await sync.write(body, cleared, false, enable);
    setPreview('');
    return message;
  };
  const clearToday = () => run(async () => {
    if (!await appConfirm({
      title: 'Driveの共有内容を空にしますか？',
      message: '自動更新を停止し、Peitori_TODAY.txt を空の一覧で上書きします。アプリのタスクやAIがすでに読み取った情報は消えません。',
      confirmText: '空にする', cancelText: 'キャンセル'
    })) return '変更しませんでした';
    return writeToday(aiSnapshot([], [], [], {}, []), true);
  });
  const patientSection = h('details', null,
    h('summary', null, 'ぺいとり（患者別）　' + patientRows.length + '人選択中'),
    h('div', { style: card },
      h('small', null, '先頭の半角数字3桁に患者ごとの固定の枝番を付けます。患者カードを開くと同じAI番号を確認できます。回診・カルテの済未、残件数、見積時間、タスクの種類を共有します。保留・未来の予約は除きます。'),
      h('small', null, '番号や本文から個人が分かる場合があります。本文はそのまま送られます。Driveの共有範囲とプレビューを確認してください。'),
      patientOptions.length > 0 && h('div', { style: row },
        btn('全員の進捗のみ', () => setPatientsScope('summary')),
        btn('全員の本文も含める', () => setPatientsScope('text')),
        btn('患者の選択を解除', () => setPatientsScope(''))),
      patientTotal > patientOptions.length && h('small', null, '先頭3桁の不足や枝番を含むAI番号の重複などで対象外　' + (patientTotal - patientOptions.length) + '人'),
      ...patientOptions.map(row => h('label', { key: row.key, style: { ...grid, gap: 6 } },
        h('strong', null, row.code + '　残り' + row.count + '件・' + row.minutes + '分'),
        h('select', { className: 'inp', disabled: busy || sync.writing, value: patientChoices[row.key] || '', 'aria-label': row.code + 'の共有範囲',
          onChange: e => choosePatient(row.key, e.target.value)
        }, h('option', { value: '' }, '共有しない'), h('option', { value: 'summary' }, '進捗のみ'), h('option', { value: 'text' }, '本文も含める')))),
      h('small', null, '選択した患者　' + patientRows.length + '人')));
  const previewCurrent = !!preview && count > 0 && JSON.stringify({ ...JSON.parse(preview), generatedAt: null }) === JSON.stringify({ ...JSON.parse(snapshot()), generatedAt: null });
  useEffect(() => {
    if (preview && !previewCurrent) setPreview('');
  }, [preview, previewCurrent]);
  const inbox = h('div', { style: grid },
    aiAgents.some(a => linked[a]) ? btn('Driveから受信', pull, true) : '「接続」で受信ファイルを選ぶか、下にJSONを貼り付けてください。',
    h('details', null, h('summary', null, 'JSONを貼り付ける'),
      h('textarea', { className: 'inp', rows: 4, value: paste, onChange: e => setPaste(e.target.value) }),
      btn('受信箱に入れる', () => run(() => { const msg = receive(parseProposals(paste)); setPaste(''); return msg; }))),
    h('strong', null, '未確認 ' + pending.length + '件'), ...pending, pending.length > 1 && btn('重複を除いてまとめて承認', approveBatch));
  const output = h('div', { style: grid },
    h('div', { style: card },
      h('strong', null, 'Peitori_TODAY.txt　自動更新 ' + (auto ? 'ON' : 'OFF')),
      lastWrite?.at ? h('small', null, 'この端末の最終書き込み　' + todayElapsed(lastWrite.at) + '（' + new Date(lastWrite.at).toLocaleString('ja-JP') + '）' + (lastWrite.cleared ? '・空にしました' : '')) : h('small', null, 'この端末ではまだ書き込んでいません'),
      sync.error && h('strong', { role: 'alert' }, sync.error),
      sync.writing && h('span', null, '書き込み中…'),
      linked.TODAY && count > 0 && btn('選択中の範囲で今すぐ更新', () => run(() => writeToday(snapshot(), false)), true),
      auto && btn('自動更新を停止', () => { sync.stop(); setInfo('自動更新を停止しました。Driveの内容は残ります。'); }),
      h('small', null, auto
        ? 'アプリ使用中は変更から約4秒後に反映。再起動・復帰時にも確認します。対象がなくなると空の一覧を反映します。共有範囲の編集で自動更新は停止します。'
        : '選択をこの端末に記憶します。自動更新は「送信内容を確認」から開始できます。'),
      h('small', null, '新規の患者・仕事・日常タスク・計画は自動選択しません。選択した仕事の小タスクや、本文を許可した患者の新しいタスクも共有されます。'),
      !linked.TODAY && h('small', null, 'Driveを更新するには「接続」でTODAYを選択してください。')),
    h('div', { style: row },
      btn('全選択（患者は進捗のみ）', () => selectAll('summary')),
      patientOptions.length > 0 && btn('全選択（患者の本文も含む）', () => selectAll('text')),
      btn('全選択を解除', () => selectAll(''))),
    h('strong', null, '選択中 ' + count + '件 ／ 患者 ' + patientRows.length + '人（本文あり ' + patientOptions.filter(p => patientChoices[p.key] === 'text').length + '人）'),
    check('load', '業務全体の件数・見積分数・帰宅目標のみ'),
    patientSection,
    ...groups.map(([label, items]) => h('details', { key: label },
      h('summary', null, label + '　' + items.filter(([key]) => selected.includes(key)).length + '/' + items.length),
      h('div', { style: grid }, items.length > 0 && h('div', { style: row },
        btn('すべて選択', () => { setPreview(''); setSelected(prev => [...new Set([...prev, ...items.map(([key]) => key)])]); }),
        btn('選択解除', () => { setPreview(''); setSelected(prev => prev.filter(key => !items.some(([k]) => k === key))); })),
      ...items.map(([key, title]) => check(key, title))))),
    count ? btn('送信内容を確認', () => setPreview(snapshot()), true) : h('small', null, auto ? '現在の共有対象は0件です。自動更新で空の一覧を反映します。' : '送信したい項目を選んでください。選択操作だけではDriveは変わりません。'),
    previewCurrent && h('div', { style: card },
      h('strong', null, '送信前の確認'),
      '本文や計画に個人情報が含まれていないか確認してください。',
      h('pre', { style: { whiteSpace: 'pre-wrap', fontSize: 12 } }, preview),
      linked.TODAY && !auto && btn('この内容で更新し、自動更新を開始', () => run(() => writeToday(preview, false, true)), true),
      linked.TODAY && btn('この内容でDriveを更新', () => run(() => writeToday(preview, false)), true),
      btn('コピー', () => run(async () => { await navigator.clipboard.writeText(preview); return 'コピーしました'; }))),
    linked.TODAY && h('details', { style: { borderTop: '1px solid var(--border)', paddingTop: 10 } },
      h('summary', null, 'Driveの共有内容を管理'),
      btn('Peitori_TODAY.txt の共有内容を空にする', clearToday)));
  const setup = h('div', { style: grid },
    bridge ? 'ファイル選択画面でGoogle Drive → マイドライブ → Peitori_AI を開き、同名のファイルを選択。TODAYは送信用、残りは受信用です。解除してもDriveの内容は残ります。' : 'Android版でDriveに接続できます。ここではコピーと貼り付けを使えます。',
    ...['TODAY', ...aiAgents].map(slot => h('div', { key: slot, style: card }, 'Peitori_' + slot + '.txt' + (linked[slot] ? ' ✓ 選択済み' : ''),
      bridge && h('div', { style: row }, btn('選択', () => run(async () => {
        if (slot === 'TODAY') sync.stop();
        await bridge.choose({ slot }); setLinked(await bridge.status()); return slot + 'を選択しました';
      })), linked[slot] && btn('解除', () => run(async () => {
        if (slot === 'TODAY') sync.stop();
        await bridge.disconnect({ slot }); setLinked(await bridge.status()); return slot + 'を解除しました';
      }))))));
  const log = h('div', { style: grid }, h('strong', null, '承認した行動計画'),
    ...state.plans.map(p => h('div', { key: p.key, style: { ...card, whiteSpace: 'pre-wrap' } }, p.agent + '　' + p.deadline + '\n' + p.title)),
    h('strong', null, '取り込み履歴'), ...state.history.map(p => h('div', { key: p.key }, new Date(p.at).toLocaleString('ja-JP') + ' ' + p.agent + (p.approved ? ' 承認 ' : ' 見送り ') + p.title)));
  return h('div', { className: 'dialog-bg' }, h('div', { className: 'dialog', role: 'dialog', 'aria-modal': true,
    style: { ...grid, gridTemplateRows: 'auto minmax(0, 1fr)', maxHeight: '88dvh', maxWidth: 540, overflow: 'hidden', fontSize: 13, lineHeight: 1.6, color: 'var(--text)' }
  }, h('div', { style: grid },
    h('div', { style: { ...row, justifyContent: 'space-between' } }, h('strong', null, '🤖 AI連携センター'), btn('✕ 閉じる', close)),
    h('div', { style: row }, ['受信箱', '送信', '計画・履歴', '接続'].map(k => h('span', { key: k }, btn(k, () => { setTab(k); setInfo(''); }, tab === k)))),
    (busy || info) && h('div', { role: 'status' }, busy ? '処理中…' : info)),
    h('div', { key: tab, style: { overflowY: 'auto', padding: 4 } }, ({ 受信箱: inbox, 送信: output, '計画・履歴': log, 接続: setup })[tab])));
}
// 朝と夜の一枚絵。会話は端末内で組み立て、作画先に業務データを渡さない。
const STILL_KEY = 'peitori-still-local-v1';
function stillLines(slot, date, record) {
  const late = record?.time && (record.time >= '20:00' || record.time < '06:00');
  const n = Number(date.slice(-2)) % 3;
  const morning = [
    ['ほら、こっちだ。朝の一杯くらい、座って飲んでいけ。', '君の分も淹れておいた。……砂糖は、こちらに。'],
    ['この地図、どこから見る？　俺なら、まず帰り道だな。', '珍しく意見が合いましたね、ユシュカ様。'],
    ['パンを半分にした。好きな方を取れ。', '……大きい方を君の前に置いた時点で、答えは決まっているようだな。']
  ][n];
  const evening = [
    ['見ろよ。街に灯りがともり始めたぞ。', 'あの窓の一つひとつに、帰ってくる人がいるんだろうな。'],
    ['その椅子、空けといたぞ。火に近い方だ。', 'ユシュカ様が、さっきから三度も薪を足しておられた。'],
    ['もう少し遠回りしていくか。今夜は星がよく見える。', 'では私もお供しよう。今夜くらいは、時計をしまっておくよ。']
  ][n];
  const am = slot === 'am';
  const [first, reply] = am ? morning : evening;
  const report = record && (am ? '昨日は' : '今日は') + record.count + '件。' +
    (record.time ? record.time + 'に仕事を終えたんだな。' : 'よくここまで進めたな。');
  return [
    ['ユシュカ', first], ['ナジーン', reply],
    ...(report ? [['ナジーン', report + (late && am ? ' 少しは眠れたか？' : '')]] : []),
    ['ユシュカ', am ? late ? '昨日の分まで急ぐなよ。今日はちゃんと休憩を取れ。' :
      ['さて、今日は何から始める？', 'まずは手近な一件からだ。付き合うぞ。', '腹ごしらえが済んだら、ぼちぼち行くか。'][n] :
      late ? 'こんな時間までよくやった。もう帰ろうぜ。' : ['お疲れさん。お前も、帰ろうぜ。', 'あとは明日の俺たちに任せろ。', 'よし、今日はここまでだ。'][n]]
  ];
}
async function stillRequest(config, action, date, slot) {
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(config.url) ||
    !/^[a-f0-9-]{72}$/i.test(config.token)) return { error: 'auth' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  try {
    const res = await fetch(config.url, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
      body: JSON.stringify({ action, date, slot, token: config.token }), signal: controller.signal });
    if (!res.ok) throw Error();
    return await res.json();
  } catch { return { error: 'service' }; }
  finally { clearTimeout(timer); }
}
const STILL_PAIRS = [
  ['ユシュカとナジーン', 'yushka purple_adjutant'],
  ['ナディアとジーン', 'red_antler_girl bat_wing_girl'],
  ['ロキとローラ', 'loki_laura'],
  ['グレイとサングレイル', 'gray sangrail'],
  ['シンとリリカ', 'shin_lilika'],
  ['エストとユーフィ', 'blue_white_girl yufi'],
  ['マリスとクリム', 'maris_crim']
];
function stillPairIndex_(date, slot) {
  const days = (Date.parse(date + 'T00:00:00Z') - Date.UTC(2026, 11, 29)) / 86400000;
  return ((days * 2 + (slot === 'pm' ? 1 : 0)) % 7 + 7) % 7;
}

const STILL_TALKS = [
  null,
  [['あっ、窓のとこ！ ちっちゃい鳥が来てるよ！', 'おはようございます。ぼくたちより早起きですね。', 'じゃ、あたしたちも一個だけ始めよっか！'],
    ['星、もう十二こ見つけたよ！', 'ナディア、あの星はさっきも数えましたよ。', 'えへへ。続きはあしたね。おやすみ！']],
  [['庭を抜ければ、近道になるはずです。', 'まあ、朝露が光って……。少しゆっくり参りませんか？', 'では、歩幅を合わせます。最初の角まで、ご一緒に。'],
    ['足元を照らします。段差が一つあります。', 'ありがとう、ロキ。あなたも、今日一日お疲れさまでした。', '……お疲れさまでした。これで、合っていますか。']],
  [['おい、この地図、道が一本多くないか？', 'グレイ。それ、昨日のパンくずだよ。', '……よし。道は決まったな。まず一歩だ！'],
    ['川の中にも、もう一つ街があるみたいだな。', 'うん。僕、この橋からの眺めが好きなんだ。', '今日もよくやったな。のんびり帰ろうぜ。']],
  [['（そっと足を止め、枝の先を指さす）', 'あっ、小鳥！ しーっ……あたし、静かにできるよ。', '……ふふっ。今日はそーっと始めよっか。'],
    ['（毛布を広げ、隣の席を軽くたたく）', 'あたしも入っていいの？ ……あったかい！', 'ほら、こっちも空いてるよ。もう休も！']],
  [['この押し花、しおりにちょうどいいですね。', 'あの……わたし、昨日の続き、覚えてます。ここです。', 'ありがとう。では、ここから一つずつ。'],
    ['今日のページは、ここまでにしましょうか。', 'はい。……あなたの分も、お茶をいれました。', '温かいうちに、ひと息つきましょう。']],
  [['クリム、味見にしては大きなお皿ですね。', 'マリスさん、僕、朝ごはんも兼ねてますから！', 'ふふ。食べ終えたら、一つずつ始めましょう。'],
    ['いい香り。今夜は何を作ったの？', '僕の特製シチューですよ。寄り道した甲斐があったでしょ？', 'ええ。今日はここまでにして、みんなでいただきましょう。']]
];

function pairDialogue(pair, slot, record) {
  const names = STILL_PAIRS[pair][0].split('と');
  const am = slot === 'am';
  const [a, b, c] = STILL_TALKS[pair][am ? 0 : 1];
  const result = [[names[0], a], [names[1], b]];
  if (record) result.push(['旅の記録', (am ? '昨日' : '今日') + 'は' + record.count + '件。' + (record.time ? record.time + 'に終了。' : '')]);
  return [...result, [names[pair === 4 ? 1 : 0], c]];
}

function StillGallery({ scene, setScene, records, config, saveConfig, day }) {
  const h = React.createElement;
  const [pos, setPos] = React.useState(0);
  const [settings, setSettings] = React.useState(config);
  const [message, setMessage] = React.useState('');
  const pair = scene.pair ?? stillPairIndex_(scene.date || day, scene.slot);
  const [title, assets] = STILL_PAIRS[pair];
  const [missing, setMissing] = React.useState(false);
  const [art, setArt] = React.useState(scene.pair != null ? '' : scene.breakfast ? 'patient_triage_vendor/still-breakfast-v2.jpg' : scene.slot === 'am' && scene.date === '2026-12-29' ? 'patient_triage_vendor/still-morning-20261229.jpg' : '');
  const [busy, setBusy] = React.useState(false);
  const close = () => setScene(null);
  const button = (text, fn, props = {}) => h('button', { type: 'button', className: 'btn-sm', style: {
    ...patientToolStyle, minHeight: 40, whiteSpace: 'normal' }, onClick: fn, ...props }, text);
  const { slot, date = day, preview } = scene;
  const am = slot === 'am';
  const record = records[am ? addDaysStr(date, -1) : date];
  const lines = scene.breakfast ? [
    ['ユシュカ', 'ほら、口開けろ。焼きたてだぞ。'],
    ['ナジーン', '……ユシュカ。書類にパンくずが落ちている。'],
    ['ユシュカ', 'じゃあ、そいつを置けば解決だな。'],
    ['ナジーン', '……まったく。お前の分の紅茶も、冷めるぞ。']
  ] : pair ? pairDialogue(pair, slot, record) : stillLines(slot, date, record);
  const i = Math.min(pos, lines.length - 1);
  const [name, line] = lines[i];
  const describe = r => ({
    auth: '専用URLと接続コードを確認してください', key: '作画用キーが未設定です',
    missing: '保存された絵はありません', reserved: '生成中または本日分は受付済みです。後で回想から確認できます',
    budget: '今月の生成枠を使い切りました', service: '作画サーバーに接続できません',
    api: '画像生成に失敗しました', busy: 'ほかの端末で受付中です', format: '画像を取得できません', date: '日付を確認してください'
  })[r.error] || (r.error ? '生成できませんでした' : '');
  React.useEffect(() => {
    let active = true;
    if (am && !preview && !scene.album) saveLocal('peitori-morning', date);
    if (slot && scene.pair == null && !art && config.url) {
      setMessage(config.generate && !preview ? '一枚絵を準備中…' : '保存した絵を確認中…');
      stillRequest(config, config.generate && !preview ? 'generate' : 'read', date, slot).then(r => {
        if (!active) return;
        if ((r.pair ?? 0) === pair && typeof r.jpg === 'string' && r.jpg.startsWith('/9j/')) setArt('data:image/jpeg;base64,' + r.jpg);
        if (r.error === 'missing' && (!config.generate || preview)) {
          setMissing(true);
          setMessage('保存画像なし・立ち絵で再生中');
        } else setMessage(describe(r));
      });
    }
    return () => { active = false; };
  }, []);
  React.useEffect(() => {
    const escape = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', escape, true);
    return () => document.removeEventListener('keydown', escape, true);
  }, []);
  const leave = () => scene.album ? setScene({}) : close();
  const recoverMorning = async () => {
    if (busy || date !== todayStr() || !window.confirm('今朝の一枚絵をGoogleで生成しますか？ 新規作画は有料で、失敗時も予算枠を25円分使います。保存済みなら再利用します。')) return;
    setBusy(true);
    setMessage('一枚絵を準備中…');
    const r = await stillRequest(config, 'generate', date, 'am');
    setBusy(false);
    if ((r.pair ?? 0) === pair && typeof r.jpg === 'string' && r.jpg.startsWith('/9j/')) {
      setArt('data:image/jpeg;base64,' + r.jpg);
      setMissing(false);
      setMessage('');
    } else setMessage(describe(r) || '画像を確認できませんでした');
  };
  const next = () => i === lines.length - 1 ? leave() : setPos(i + 1);
  const header = h('div', { className: 'still-row' }, h('strong', null, slot ?
    (am ? '朝のひととき' : '一日の終わり') + '　' + date.slice(5).replace('-', '/') : '📖 ふたりの回想録'),
    button(slot ? 'スキップ ✕' : '閉じる ✕', leave, { autoFocus: true }));
  const open = (date, slot) => setScene({ date, slot, preview: true, album: true });
  const checkbox = (key, label) => h('label', { style: { display: 'flex', gap: 8, alignItems: 'center', minHeight: 38 } },
    h('input', { type: 'checkbox', checked: !!settings[key], onChange: e => setSettings({ ...settings, [key]: e.target.checked }) }), label);
  const field = (key, label) => h('label', null, label, h('input', { className: 'inp', type: key === 'token' ? 'password' : 'url',
    autoComplete: 'off', style: { width: '100%', fontSize: 16 }, value: settings[key] || '',
    onChange: e => setSettings({ ...settings, [key]: e.target.value.trim(), generate: false }) }));
  const save = async () => {
    setBusy(true);
    const r = settings.url || settings.token || settings.generate ? await stillRequest(settings, 'status') : {};
    setBusy(false);
    if (r.error || (settings.url && !Number.isFinite(r.reserved))) return setMessage(describe(r) || '専用の接続先を確認してください');
    if (!saveConfig(settings)) return setMessage('端末に保存できませんでした');
    setMessage('保存しました' + (r.month ? ' ｜ ' + r.month + ' 予算計上 ' + r.reserved + ' / 1,000円' : ''));
  };
  return h('div', { className: 'dialog-bg still-bg' },
    h('section', { className: 'still-window', role: 'dialog', 'aria-modal': true, 'aria-label': 'ふたりの回想録' }, header,
      slot ? h(React.Fragment, null,
        h('div', { className: 'still-picture ' + slot, onClick: next },
          art ? h('img', { className: 'still-art', src: art, alt: title, onError: () => setArt('') }) :
          h(React.Fragment, null, h('div', { className: 'still-arch' }),
            assets.split(' ').map((asset, j) => h('img', {
              key: asset, className: 'still-actor ' + (j ? 'right' : 'left'),
              style: assets.includes(' ') ? (pair === 1 ? { height: '78%', width: '50%' } : {}) : { width: '100%', height: '98%' },
              src: 'chibi_split_pngs/' + asset + '_01_neutral.png', alt: assets.includes(' ') ? title.split('と')[j] : title
            })))),
        h('button', { type: 'button', className: 'still-speech', onClick: next, 'aria-live': 'polite' },
          h('b', null, name), h('span', null, line), h('small', null, (i + 1) + ' / ' + lines.length + (i === lines.length - 1 ? '　閉じる ✓' : '　次へ ▼'))),
        h('div', { className: 'still-row' }, button('◀ 戻る', () => setPos(i - 1), { disabled: !i }), h('small', null, message)),
        missing && am && preview && date === day && button('今朝の一枚絵を生成（有料）', recoverMorning, { disabled: busy })) :
      h('div', { className: 'still-settings' },
        h('small', null, '保存済み ｜ 自動表示 ' + (config.enabled ? 'オン' : 'オフ') +
          ' ／ 有料の自動生成 ' + (config.generate ? 'オン' : 'オフ')),
        h('small', null, '今朝 ｜ ' + (loadLocal('peitori-morning') === day ? '表示済み' : records[day] ? '業務終了済み' : '未表示')),
        h('div', { className: 'still-row' }, button('☀ 今朝の回想', () => open(day, 'am')), button('☾ 夜を試す', () => open(day, 'pm'))),
        h('details', null, h('summary', null, '登場人物を選んで試す ｜ 全7組・立ち絵'),
          STILL_PAIRS.map(([label], pair) => h('div', { key: label },
            h('div', { className: 'still-row' }, h('span', { style: { flex: 1 } }, label),
              ...['am', 'pm'].map(slot => button(slot === 'am' ? '朝' : '夜',
                () => setScene({ pair, slot, date: day, preview: true, album: true }),
                { key: slot, 'aria-label': label + (slot === 'am' ? 'の朝' : 'の夜') })))))),
        button('✦ 焼きたてのうちに ｜ ユシュカとナジーン', () => setScene({ date: '2026-12-29', slot: 'am', preview: true, album: true, breakfast: true })),
        button('✦ 花咲く中庭で朝食を ｜ ユシュカとナジーン', () => open('2026-12-29', 'am')),
        h('small', null, '回想の再生は無料です。今朝の画像がない場合のみ、確認後に有料で作画できます。'),
        h('strong', null, '記録のある日 ｜ 最近の31日分'),
        ...Object.keys(records).sort().reverse().slice(0, 31).map(d => h('div', { key: d, className: 'still-row' },
          h('span', null, d.slice(5) + '　' + records[d].count + '件'), button('朝', () => open(d, 'am')), button('夜', () => open(d, 'pm')))),
        h('strong', null, 'この端末の設定'), checkbox('enabled', '朝の初回と「今日はおしまい」で表示'),
        h('details', null, h('summary', null, 'Googleで一枚絵を生成 ｜ 接続と設定'),
          h('p', null, '専用GASのみ。同期用URLやGoogleのAPIキーは入力しないでください。端末には作画用の接続コードを保存します。'),
          field('url', '作画用ウェブアプリURL'), field('token', 'STILL_TOKEN'),
          checkbox('generate', '自動表示時に有料の画像生成を許可'),
          h('small', null, '同じGASで月40回まで。1回25円換算で1,000円分。実際の請求額は為替・料金により変わります。失敗時も枠を消費します。'),
          button('接続解除', () => { const clean = { enabled: settings.enabled, generate: false }; if (saveConfig(clean)) { setSettings(clean); setMessage('接続を解除しました'); } })),
        button(JSON.stringify(settings) !== JSON.stringify(config) ? '変更を保存（未保存）' : '設定を保存', save, { disabled: busy }), h('div', { role: 'status' }, message))));
}

function PatientTriage() {
  const {
    useState,
    useEffect,
    useMemo
  } = React;
  const [patients, setPatients] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [expandedPatients, setExpandedPatients] = useState({});
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientPri, setNewPatientPri] = useState('normal');
  const [newPatientRole, setNewPatientRole] = useState('primary');
  const [newPatientWard, setNewPatientWard] = useState('');
  const [newPatientAdmissionDate, setNewPatientAdmissionDate] = useState(dateStrFromDate(new Date()));
  const [addPatientDialog, setAddPatientDialog] = useState(false);
  const [subPatientsOpen, setSubPatientsOpen] = useState(() => loadLocal(SUB_PATIENTS_OPEN_STORAGE_KEY) === true);
  const [signalRowOn, setSignalRowOn] = useState(() => loadLocal(SIGNAL_ROW_STORAGE_KEY) !== false);
  const [spotlightMode, setSpotlightMode] = useState(false);
  const lastWorkedPatientRef = React.useRef(null);
  const [appMode, setAppMode] = useState(() => {
    const d = new Date();
    const isWeekday = d.getDay() >= 1 && d.getDay() <= 5;
    return isWeekday && d.getHours() >= 8 && d.getHours() < 20 ? 'patient' : 'daily';
  });
  const [dailyPatients, setDailyPatients] = useState([]);
  const [dailyGeneralTasks, setDailyGeneralTasks] = useState([]);
  const [dailyExpandedPatients, setDailyExpandedPatients] = useState({});
  const [patientSortMode, setPatientSortMode] = useState('ward');
  const [adding, setAdding] = useState({});
  const [addForm, setAddForm] = useState({});
  const [suggestion, setSuggestion] = useState(null);
  const [focusMode, setFocusMode] = useState(false);
  const [patientEnergyMode, setPatientEnergyMode] = useState(false);
  const [energyPatientId, setEnergyPatientId] = useState('');
  const [lowEnergyNeedsNext, setLowEnergyNeedsNext] = useState(false);
  const [wardOnly, setWardOnly] = useState(false);
  const [erOnly, setErOnly] = useState(false);
  const [checkMode, setCheckMode] = useState('');
  const [stuckDialog, setStuckDialog] = useState(null);
  const [stuckForm, setStuckForm] = useState({
    reason: '',
    tinyStep: '',
    stepGoal: 3
  });
  const [stats, setStats] = useState({
    doneToday: 0,
    lifetimeDone: 0,
    lastLifetimeMilestone: 0,
    date: todayStr()
  });
  const [now, setNow] = useState(Date.now());
  const [importDialog, setImportDialog] = useState(false);
  const [importText, setImportText] = useState('');
  const [dataToolsOpen, setDataToolsOpen] = useState(false);
  const [endDayLogsOpen, setEndDayLogsOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [quickPresetsOpen, setQuickPresetsOpen] = useState(false);
  const [dailyQuickPresetsOpen, setDailyQuickPresetsOpen] = useState(false);
  const [routineOpen, setRoutineOpen] = useState(false);
  const [presetHubOpen, setPresetHubOpen] = useState(false);
  const [dataGasOpen, setDataGasOpen] = useState(false);
  const [dataCharOpen, setDataCharOpen] = useState(false);
  const [dataBackupOpen, setDataBackupOpen] = useState(false);
  const [routinePromptOpen, setRoutinePromptOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [quickPatientPresets, setQuickPatientPresets] = useState(QUICK_PATIENT_TASKS);
  const [quickGeneralPresets, setQuickGeneralPresets] = useState(QUICK_GENERAL_TASKS);
  const [aiOpen, setAiOpen] = useState(false);
  const [exchange, setExchange] = useState(emptyExchange);
  const [planner, setPlanner] = useState(() => normalizePlanner());
  const [dischargeId, setDischargeId] = useState(null);
  const dischargePatient = dischargeId && patients.find(p => p.id === dischargeId);
  const [plannerView, setPlannerView] = useState(null);
  const patchPlanner = changes => setPlanner(prev => ({ ...prev, ...changes }));
  const [chartMinutes, setChartMinutes] = useState('3');
  const [quickDailyPresets, setQuickDailyPresets] = useState(QUICK_DAILY_TASKS);
  const [dailyTaskSets, setDailyTaskSets] = useState(DEFAULT_DAILY_TASK_SETS);
  const [dailySetsOpen, setDailySetsOpen] = useState(false);
  const [dailySetTemplatesOpen, setDailySetTemplatesOpen] = useState(false);
  const [routinePresets, setRoutinePresets] = useState(DEFAULT_ROUTINE_PRESETS);
  const [dailyLinks, setDailyLinks] = useState([]);
  const [dailyLinksOpen, setDailyLinksOpen] = useState(false);
  const [patientLinks, setPatientLinks] = useState([]);
  const [patientLinksOpen, setPatientLinksOpen] = useState(false);
  const [closedPatientTasks, setClosedPatientTasks] = useState([]);
  const [lastDoneItems, setLastDoneItems] = useState(DEFAULT_LAST_DONE_ITEMS);
  const [lastDoneOpen, setLastDoneOpen] = useState(false);
  const [lastDoneForm, setLastDoneForm] = useState({ label: '', lastDone: todayStr(), cycle: DEFAULT_LAST_DONE_CYCLE, dueDays: '' });
  const [hearth, setHearth] = useState(() => normalizeHearth());
  const [hearthOpen, setHearthOpen] = useState(() => loadLocal(HEARTH_OPEN_STORAGE_KEY) !== false);
  const [hearthWorkOpen, setHearthWorkOpen] = useState(() => loadLocal(HEARTH_OPEN_STORAGE_KEY + '-work') !== false);
  const [endDayLogs, setEndDayLogs] = useState([]);
  const [missedEndDayPrompt, setMissedEndDayPrompt] = useState(null);
  const [rolloverLogsPromptOpen, setRolloverLogsPromptOpen] = useState(false);
  const endDayPromptShownRef = React.useRef(false);
  const rolloverPromptShownRef = React.useRef(false);
  const [rewards, setRewards] = useState([]);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [pendingPatients, setPendingPatients] = useState([]);
  const [pendingPatientsOpen, setPendingPatientsOpen] = useState(false);
  const [pendingPatientForm, setPendingPatientForm] = useState({
    name: '',
    kind: 'cath',
    scheduledDate: ''
  });
  const [promoteTarget, setPromoteTarget] = useState(null);
  const [caseMemos, setCaseMemos] = useState([]);
  const [caseMemosOpen, setCaseMemosOpen] = useState(false);
  const [caseMemoExporting, setCaseMemoExporting] = useState(false);
  const [moveTarget, setMoveTarget] = useState(null);
  const [addFromPendingOpen, setAddFromPendingOpen] = useState(false);
  const [rewardForm, setRewardForm] = useState({
    text: '',
    when: ''
  });
  const [dailyLinkForm, setDailyLinkForm] = useState({
    title: '',
    url: ''
  });
  const [patientLinkForm, setPatientLinkForm] = useState({
    title: '',
    url: ''
  });
  const [generalTasks, setGeneralTasks] = useState([]);
  const [generalOpen, setGeneralOpen] = useState(true);
  const [quickGeneralOpen, setQuickGeneralOpen] = useState(false);
  const [quickDailyOpen, setQuickDailyOpen] = useState(false);
  const [generalForm, setGeneralForm] = useState({
    title: '',
    type: 'docs',
    estimate: '5',
    dueDate: '',
    dailyPriority: 'normal'
  });
  const [scheduledEvents, setScheduledEvents] = useState([]);
  const [scheduledOpen, setScheduledOpen] = useState(false);
  const [scheduledForm, setScheduledForm] = useState({
    title: '',
    scheduledDate: todayStr(),
    scheduledTime: '',
    reminderMinutes: 10
  });
  const nativeNotificationsAvailable = !!window.Capacitor?.isNativePlatform?.();
  const [workModeEnabled, setWorkModeEnabled] = useState(false);
  const [workItems, setWorkItems] = useState([]);
  const [toast, setToast] = useState(null);
  const [remainingTaskDialogOpen, setRemainingTaskDialogOpen] = useState(false);
  const [examCheckDialogOpen, setExamCheckDialogOpen] = useState(false);
  const [examCheckPrompt, setExamCheckPrompt] = useState(() => normalizeExamCheckPrompt());
  const [runningPresets, setRunningPresets] = useState(DEFAULT_RUNNING_PRESETS);
  const [runningStartMode, setRunningStartMode] = useState(null);
  const [endDayConfirm, setEndDayConfirm] = useState(false);
  const [endDayCelebrate, setEndDayCelebrate] = useState(null);
  const [gasConfig, setGasConfigState] = useState(() => loadGasConfig());
  const [gasStatus, setGasStatus] = useState('idle');
  const [gasSync, setGasSyncState] = useState(() => loadGasSyncState());
  const [gasConflictOpen, setGasConflictOpen] = useState(false);
  const gasSyncRef = React.useRef(gasSync);
  const gasPushInFlightRef = React.useRef(false);
  const gasPushQueuedRef = React.useRef(false);
  const gasOwnRetryRef = React.useRef(false);
  const gasRetryTimerRef = React.useRef(null);
  const gasRetryCountRef = React.useRef(0);
  const gasChangeSeqRef = React.useRef(0);
  const gasSuppressDirtyRef = React.useRef(false);
  const gasLastRemoteCheckRef = React.useRef(0);
  const gasPushRef = React.useRef(() => {});
  const gasCheckRemoteRef = React.useRef(() => {});
  const updateGasSync = patch => {
    const base = gasSyncRef.current;
    const next = normalizeGasSyncState({
      ...base,
      ...(typeof patch === 'function' ? patch(base) : patch)
    });
    gasSyncRef.current = next;
    saveLocal(GAS_SYNC_STATE_KEY, next);
    setGasSyncState(next);
    return next;
  };
  const [gasDialog, setGasDialog] = useState(false);
  const [ntfySettings, setNtfySettings] = useState(() => normalizeNtfySettings());
  const [coachCast, setCoachCast] = useState(() => normalizeCoachCast(loadLocal(COACH_CAST_STORAGE_KEY)));
  const [themeId, setThemeId] = useState(() => loadLocal(THEME_STORAGE_KEY) || 'lavender');
  const [rpgMode, setRpgMode] = useState(() => loadLocal(RPG_MODE_STORAGE_KEY) === true);
  const [timedAlertMode, setTimedAlertMode] = useState(() => loadLocal(TIMED_ALERT_MODE_STORAGE_KEY) === 'near' ? 'near' : 'all');
  const [headerBackdropMode, setHeaderBackdropMode] = useState(() => {
    const saved = loadLocal(HEADER_BACKDROP_STORAGE_KEY);
    return HEADER_BACKDROP_MODES.includes(saved) ? saved : 'auto';
  });
  const [undoEntry, setUndoEntry] = useState(null);
  const [runningTask, setRunningTask] = useState(null);
  const [suspendedRunningTask, setSuspendedRunningTask] = useState(() => loadLocal(SUSPENDED_RUNNING_STORAGE_KEY));
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('triage-running-change', {
      detail: {
        active: !!runningTask,
        mode: runningTask?.mode || '',
        paused: !!runningTask?.pausedAt
      }
    }));
    return () => window.dispatchEvent(new CustomEvent('triage-running-change', {
      detail: {
        active: false
      }
    }));
  }, [runningTask]);
  useEffect(() => {
    if (suspendedRunningTask) saveLocal(SUSPENDED_RUNNING_STORAGE_KEY, suspendedRunningTask);else removeLocal(SUSPENDED_RUNNING_STORAGE_KEY);
  }, [suspendedRunningTask]);
  const startTimer = task => {
    if (!task) return;
    const mins = estimateMinutes(task);
    if (!mins) {
      showToast('見積もり分が未設定です');
      return;
    }
    setSuspendedRunningTask(null);
    setRunningTask({
      mode: 'timer',
      taskId: task.id,
      patientId: task.patientId || null,
      isGeneral: !!task.general,
      title: task.title || '',
      startedAt: Date.now(),
      pausedAt: null,
      accumulatedPaused: 0,
      durationMs: mins * 60 * 1000
    });
  };
  const startTally = async task => {
    if (!task) return;
    const existing = Number.parseInt(task.targetCount, 10);
    const defaultVal = Number.isFinite(existing) && existing > 0 ? existing : '';
    const input = await appPrompt({
      title: '件数カウンター',
      label: '何件で計測しますか？',
      type: 'number',
      defaultValue: String(defaultVal || ''),
      confirmText: 'スタート'
    });
    if (input === null) return;
    const target = Number.parseInt(input, 10);
    if (!Number.isFinite(target) || target <= 0) {
      showToast('1以上の整数で指定してください');
      return;
    }
    if (task.patientId && !task.general) {
      updateTask(task.patientId, task.id, {
        targetCount: target
      });
    } else if (task.general) {
      updateGeneralTask(task.id, {
        targetCount: target
      });
    }
    setSuspendedRunningTask(null);
    setRunningTask({
      mode: 'tally',
      taskId: task.id,
      patientId: task.patientId || null,
      isGeneral: !!task.general,
      title: task.title || '',
      startedAt: Date.now(),
      pausedAt: null,
      accumulatedPaused: 0,
      targetCount: target,
      currentCount: 0
    });
  };
  // ドックの ⏱ / 🔢 はプリセット付きの開始画面を開く
  const startManualTimer = () => setRunningStartMode('timer');
  const startManualTally = () => setRunningStartMode('tally');
  const beginManualRunning = (mode, title, amount) => {
    setRunningStartMode(null);
    setSuspendedRunningTask(null);
    if (mode === 'tally') {
      saveLocal(MANUAL_TALLY_TITLE_STORAGE_KEY, title);
      setRunningTask({
        mode: 'tally',
        taskId: null,
        patientId: null,
        isGeneral: false,
        title,
        startedAt: Date.now(),
        pausedAt: null,
        accumulatedPaused: 0,
        targetCount: amount,
        currentCount: 0
      });
      return;
    }
    saveLocal(MANUAL_TIMER_TITLE_STORAGE_KEY, title);
    setRunningTask({
      mode: 'timer',
      taskId: null,
      patientId: null,
      isGeneral: false,
      title,
      startedAt: Date.now(),
      pausedAt: null,
      accumulatedPaused: 0,
      durationMs: amount * 60 * 1000
    });
  };
  // 計測中に、タイマーは全体の分数、件数クリッカーは今の件数と目標件数を変える
  const editRunningTarget = async () => {
    const current = runningTask;
    if (!current) return;
    if (current.mode === 'tally') {
      const res = await appForm({
        title: '件数を変更',
        confirmText: '変更',
        fields: [{
          key: 'count',
          label: '今の件数',
          type: 'number',
          defaultValue: String(current.currentCount || 0)
        }, {
          key: 'target',
          label: '目標の件数',
          type: 'number',
          defaultValue: String(current.targetCount || '')
        }]
      });
      if (res === null) return;
      const count = Number.parseInt(res.count, 10);
      const target = Number.parseInt(res.target, 10);
      if (!Number.isFinite(count) || count < 0 || !Number.isFinite(target) || target <= 0) {
        showToast('今の件数は0以上、目標は1以上の整数で指定してください');
        return;
      }
      setRunningTask(prev => prev && prev.mode === 'tally' ? {
        ...prev,
        currentCount: count,
        targetCount: target
      } : prev);
      if (current.taskId && current.isGeneral) updateGeneralTask(current.taskId, {
        targetCount: target
      });else if (current.taskId && current.patientId) updateTask(current.patientId, current.taskId, {
        targetCount: target
      });
      showToast(`${count}/${target}件に変更しました`);
      return;
    }
    const res = await appPrompt({
      title: '時間を変更',
      label: '全体で何分にしますか？（経過時間はそのまま）',
      type: 'number',
      defaultValue: String(Math.round((current.durationMs || 0) / 6000) / 10),
      confirmText: '変更'
    });
    if (res === null) return;
    const mins = Number.parseFloat(res);
    if (!Number.isFinite(mins) || mins <= 0 || mins > 600) {
      showToast('0より大きく600以下の分数で指定してください');
      return;
    }
    setRunningTask(prev => prev && prev.mode === 'timer' ? {
      ...prev,
      durationMs: Math.round(mins * 60 * 1000)
    } : prev);
    showToast(`${Math.round(mins * 10) / 10}分に変更しました`);
  };
  const stopRunning = () => {
    const suspended = suspendedRunningSnapshot(runningTask);
    if (suspended) {
      setSuspendedRunningTask(suspended);
      showToast('計測をしまいました。右下から再開できます');
    }
    setRunningTask(null);
  };
  const resumeSuspendedRunning = () => {
    const prev = suspendedRunningTask;
    if (!prev) return;
    const pausedFor = prev.pausedAt ? Date.now() - prev.pausedAt : 0;
    setRunningTask({
      ...prev,
      pausedAt: null,
      accumulatedPaused: (prev.accumulatedPaused || 0) + Math.max(0, pausedFor),
      suspendedAt: null
    });
    setSuspendedRunningTask(null);
    showToast('計測を再開しました');
  };
  const pauseToggleRunning = () => {
    setRunningTask(prev => {
      if (!prev) return prev;
      if (prev.pausedAt) {
        return {
          ...prev,
          pausedAt: null,
          accumulatedPaused: (prev.accumulatedPaused || 0) + (Date.now() - prev.pausedAt)
        };
      }
      return {
        ...prev,
        pausedAt: Date.now()
      };
    });
  };
  const resetRunning = () => {
    setRunningTask(prev => prev ? {
      ...prev,
      startedAt: Date.now(),
      pausedAt: null,
      accumulatedPaused: 0,
      currentCount: prev.mode === 'tally' ? 0 : prev.currentCount
    } : prev);
  };
  const addMinuteRunning = () => {
    setRunningTask(prev => prev && prev.mode === 'timer' ? {
      ...prev,
      durationMs: (prev.durationMs || 0) + 60000
    } : prev);
  };
  const incrementRunning = (sessionId = '') => {
    // React onClick passes an event; only Watch calls supply a session string.
    if (typeof sessionId !== 'string') sessionId = '';
    setRunningTask(prev => {
      if (!prev || prev.mode !== 'tally' || sessionId && watchTallySessionId(prev) !== sessionId) return prev;
      if (prev.pausedAt) return prev;
      const next = (prev.currentCount || 0) + 1;
      const justHit = prev.targetCount > 0 && next >= prev.targetCount && (prev.currentCount || 0) < prev.targetCount;
      if (justHit) {
        try {
          if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
        } catch {}
        window.dispatchEvent(new CustomEvent('chibi-coach', {
          detail: {
            kind: 'done',
            text: `🎉 ${prev.title} ${prev.targetCount}件達成！`,
            actor: 'spark',
            pose: 'cheer'
          }
        }));
      } else {
        window.dispatchEvent(new CustomEvent('chibi-coach', {
          detail: {
            kind: 'tally',
            estimate: {
              count: next,
              target: prev.targetCount || 0
            }
          }
        }));
      }
      return {
        ...prev,
        currentCount: next
      };
    });
  };
  const completeRunning = () => {
    const r = runningTask;
    if (!r) return;
    if (!isDailyMode && !isWorkMode && r.mode === 'timer') {
      const t = r.isGeneral ? activeGeneralTasks.find(t => t.id === r.taskId) : flatTasks.find(t => t.patientId === r.patientId && t.id === r.taskId);
      const ms = elapsedMsOf(r, Date.now());
      if (t && t.status !== 'done' && estimateMinutes(t) && ms >= 30000 && ms <= 4 * 3600000) {
        const key = timingKey(t);
        setPlanner(prev => ({
          ...prev,
          samples: { ...prev.samples, [key]: [...(prev.samples[key] || []), ms / 60000].slice(-9) }
        }));
      }
    }
    const clear = focusMode && suggestion?.task && (r.isGeneral ? suggestion.fromGeneral && suggestion.task.id === r.taskId : suggestion.task.id === r.taskId && suggestion.task.patientId === r.patientId) ? willClearSuggestedTasks() : false;
    if (r.isGeneral) {
      completeGeneralTask(r.taskId);
    } else if (r.patientId) {
      completeTask(r.patientId, r.taskId);
    }
    celebrateSuggestedClear(clear);
    if (focusMode) setLowEnergyNeedsNext(true);
    setRunningTask(null);
  };
  const effectiveHeaderBackdrop = useMemo(() => getHeaderBackdrop(headerBackdropMode, now), [headerBackdropMode, now]);
  const isDailyMode = appMode === 'daily';
  const isWorkMode = appMode === 'work';
  const activePatients = isDailyMode ? dailyPatients : patients;
  const setActivePatients = isDailyMode ? setDailyPatients : setPatients;
  const scheduleDate = dailyScheduleDate();
  const waitingDailyTasks = useMemo(() => dailyGeneralTasks.filter(task => isDailyScheduledWaiting(task, scheduleDate)), [dailyGeneralTasks, scheduleDate]);
  const activeGeneralTasks = useMemo(() => isDailyMode ? dailyGeneralTasks.filter(task => !isDailyScheduledWaiting(task, scheduleDate)) : generalTasks, [isDailyMode, dailyGeneralTasks, generalTasks, scheduleDate]);
  const setActiveGeneralTasks = isDailyMode ? setDailyGeneralTasks : setGeneralTasks;
  const activeExpandedPatients = isDailyMode ? dailyExpandedPatients : expandedPatients;
  const setActiveExpandedPatients = isDailyMode ? setDailyExpandedPatients : setExpandedPatients;
  useEffect(() => {
    saveLocal(SUB_PATIENTS_OPEN_STORAGE_KEY, subPatientsOpen);
  }, [subPatientsOpen]);
  useEffect(() => {
    saveLocal(SIGNAL_ROW_STORAGE_KEY, signalRowOn);
  }, [signalRowOn]);
  useEffect(() => {
    document.body.classList.toggle('daily-mode', isDailyMode);
    document.body.classList.toggle('work-mode', isWorkMode);
    window.dispatchEvent(new CustomEvent('triage-mode-change', {
      detail: {
        mode: appMode
      }
    }));
    setSuggestion(null);
    setUndoEntry(null);
    setEndDayConfirm(false);
    setEndDayCelebrate(null);
    return () => {
      document.body.classList.remove('daily-mode');
      document.body.classList.remove('work-mode');
    };
  }, [appMode, isDailyMode, isWorkMode]);
  useEffect(() => {
    if (!workModeEnabled && appMode === 'work') setAppMode('patient');
  }, [workModeEnabled, appMode]);
  const isInitialLoad = React.useRef(true);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const id = setInterval(refresh, 60000);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(id);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  useEffect(() => {
    const t = THEMES.find(t => t.id === themeId) || THEMES[0];
    applyTheme(t);
    saveLocal(THEME_STORAGE_KEY, themeId);
  }, [themeId]);
  useEffect(() => {
    document.body.classList.toggle('rpg-mode', rpgMode);
    saveLocal(RPG_MODE_STORAGE_KEY, rpgMode);
  }, [rpgMode]);
  useEffect(() => {
    const normalized = normalizeCoachCast(coachCast);
    saveLocal(COACH_CAST_STORAGE_KEY, normalized);
    window.dispatchEvent(new CustomEvent('triage-coach-cast-change', {
      detail: { cast: normalized }
    }));
  }, [coachCast]);
  useEffect(() => {
    saveLocal(TIMED_ALERT_MODE_STORAGE_KEY, timedAlertMode);
  }, [timedAlertMode]);
  useEffect(() => {
    HEADER_BACKDROP_MODES.filter(m => m !== 'auto').forEach(m => document.body.classList.remove(`header-bg-${m}`));
    document.body.classList.add(`header-bg-${effectiveHeaderBackdrop}`);
    saveLocal(HEADER_BACKDROP_STORAGE_KEY, headerBackdropMode);
  }, [headerBackdropMode, effectiveHeaderBackdrop]);
  useEffect(() => {
    const parsed = loadLocal(STORAGE_KEY);
    if (parsed) {
      applyPayload(parsed, {
        withDefaults: true
      });
    } else {
      setTemplates(DEFAULT_TEMPLATES);
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!nativeNotificationsAvailable) return;
    const onNavigation = event => {
      if (!['scheduled_event_notification', 'exam_check_notification', 'widget'].includes(event.detail?.source)) return;
      if (event.detail?.source === 'widget') {
        if (event.detail.mode === 'daily' || event.detail.mode === 'patient') setAppMode(event.detail.mode);
        setFocusMode(false);
        setScheduledOpen(false);
        return;
      }
      setAppMode('patient');
      setFocusMode(false);
      setPatientEnergyMode(false);
      setWorkModeEnabled(false);
      setScheduledOpen(false);
      if (event.detail?.source === 'exam_check_notification') setExamCheckDialogOpen(true);
    };
    const onStatus = event => {
      const detail = event.detail || {};
      if (!detail.requested && !detail.error) return;
      const message = detail.permitted === false ? '端末通知がオフです。帰宅ポップはアプリ内のみ表示します' : detail.error ? `予定通知を予約できませんでした: ${detail.error}` : `${detail.count || 0}件の予定通知を予約しました`;
      setToast(message);
      setTimeout(() => setToast(null), 3500);
    };
    const onExamStatus = event => {
      const detail = event.detail || {};
      if (!detail.requested && !detail.error) return;
      const message = detail.error ? `検査チェック通知を予約できませんでした: ${detail.error}` : `${detail.count || 0}件の検査チェック通知を予約しました`;
      setToast(message);
      setTimeout(() => setToast(null), 3500);
    };
    window.addEventListener('patient-triage-native-navigation', onNavigation);
    window.addEventListener('patient-triage-scheduled-events-status', onStatus);
    window.addEventListener('patient-triage-exam-check-status', onExamStatus);
    return () => {
      window.removeEventListener('patient-triage-native-navigation', onNavigation);
      window.removeEventListener('patient-triage-scheduled-events-status', onStatus);
      window.removeEventListener('patient-triage-exam-check-status', onExamStatus);
    };
  }, [nativeNotificationsAvailable]);
  const endedPatientToday = endDayLogs.some(log => log && log.date === todayStr() && endDayMode(log.mode) === 'patient');
  const leaveState = stats.leave && stats.leave.date === todayStr() ? stats.leave : null;
  const leaveActive = !endedPatientToday && !hearth.duty?.[todayStr()] && leaveState?.time ? leaveState : null;
  const leavePermission = React.useRef(false);
  useEffect(() => {
    if (!loaded || !nativeNotificationsAvailable) return;
    const dispatchSync = () => window.dispatchEvent(new CustomEvent('patient-triage-scheduled-events-sync', {
      detail: {
        // 「出る時刻」も予定通知の仕組みに相乗りさせて、アプリを閉じていても端末で鳴るようにする
        events: [...nativeScheduledEventPayload(scheduledEvents), ...leaveNativeEvents(leaveActive, Date.now())],
        requestPermission: !!leaveActive && leavePermission.current
      }
    }));
    window.addEventListener('patient-triage-native-ready', dispatchSync);
    dispatchSync();
    leavePermission.current = false;
    return () => window.removeEventListener('patient-triage-native-ready', dispatchSync);
  }, [loaded, scheduledEvents, nativeNotificationsAvailable, leaveActive?.date, leaveActive?.time]);
  const saveFailWarnedRef = React.useRef(0);
  useEffect(() => {
    if (!loaded) return;
    backupMainStore();
    const ok = saveLocal(STORAGE_KEY, {
      patients,
      stats,
      templates,
      quickPatientPresets,
      quickGeneralPresets,
      exchange,
      planner,
      chartMinutes,
      quickDailyPresets,
      dailyTaskSets,
      routinePresets,
      dailyLinks,
      patientLinks,
      closedPatientTasks,
      lastDoneItems,
      endDayLogs,
      rewards,
      pendingPatients,
      generalTasks,
      dailyPatients,
      dailyGeneralTasks,
      scheduledEvents,
      workModeEnabled,
      workItems,
      ntfySettings,
      coachCast,
      examCheckPrompt,
      runningPresets,
      caseMemos,
      hearth
    });
    if (!ok && Date.now() - saveFailWarnedRef.current > 60000) {
      saveFailWarnedRef.current = Date.now();
      showToast('⚠ 端末への保存に失敗しました。空き容量を確認してください');
    }
  }, [patients, stats, templates, quickPatientPresets, quickGeneralPresets, exchange, planner, chartMinutes, quickDailyPresets, dailyTaskSets, routinePresets, dailyLinks, patientLinks, closedPatientTasks, lastDoneItems, endDayLogs, rewards, pendingPatients, generalTasks, dailyPatients, dailyGeneralTasks, scheduledEvents, workModeEnabled, workItems, ntfySettings, coachCast, examCheckPrompt, runningPresets, caseMemos, hearth, loaded]);
  useEffect(() => {
    if (!loaded) return;
    const stamp = todayStr();
    if (loadLocal(ROUTINE_PROMPT_STORAGE_KEY) === stamp) return;
    const day = currentWorkday().getDay();
    const hasTodayRoutine = routinePresets.some(item => (item.weekdays || []).includes(day) && item.title?.trim());
    if (!hasTodayRoutine) {
      saveLocal(ROUTINE_PROMPT_STORAGE_KEY, stamp);
      return;
    }
    setRoutinePromptOpen(true);
  }, [loaded, routinePresets]);
  useEffect(() => {
    if (!loaded || endDayPromptShownRef.current) return;
    const stamp = todayStr();
    const isMissed = item => item && item.status === 'done' && item.completedAt && workdayStrForTimestamp(item.completedAt) < stamp;
    const patientCount = [...patients, ...dailyPatients].reduce((sum, patient) => sum + (patient.tasks || []).filter(isMissed).length, 0);
    const closedPatientCount = closedPatientTasks.filter(item => item && item.completedAt && workdayStrForTimestamp(item.completedAt) < stamp).length;
    const generalCount = [...generalTasks, ...dailyGeneralTasks].filter(isMissed).length;
    const count = patientCount + closedPatientCount + generalCount;
    if (!count) return;
    endDayPromptShownRef.current = true;
    setMissedEndDayPrompt({ count });
  }, [loaded, patients, dailyPatients, closedPatientTasks, generalTasks, dailyGeneralTasks]);
  useEffect(() => {
    if (!loaded || rolloverPromptShownRef.current) return;
    const { start, end } = currentWeekRange();
    const hasPriorWeek = endDayLogs.some(log => log && (log.date < start || log.date > end));
    if (!hasPriorWeek) return;
    rolloverPromptShownRef.current = true;
    setRolloverLogsPromptOpen(true);
  }, [loaded, endDayLogs]);
  const sortedPatients = useMemo(() => {
    const order = {
      er: 0,
      high: 1,
      normal: 2,
      low: 3,
      planned: 4
    };
    // 符丁の先頭数字を部屋番号として拾う (例: "305 A.A ◯◯" → 305)
    const roomOf = p => {
      const m = String(p.name || '').trim().match(/^(\d{2,4})/);
      return m ? parseInt(m[1], 10) : null;
    };
    return [...activePatients].sort((a, b) => {
      const pa = order[getPri(a)],
        pb = order[getPri(b)];
      if (patientSortMode === 'admission') {
        const da = /^\d{4}-\d{2}-\d{2}$/.test(a.admissionDate || '') ? a.admissionDate : '';
        const db = /^\d{4}-\d{2}-\d{2}$/.test(b.admissionDate || '') ? b.admissionDate : '';
        if (da && db && da !== db) return da.localeCompare(db);
        if (da && !db) return -1;
        if (!da && db) return 1;
        if (pa !== pb) return pa - pb;
        return (a.createdAt || 0) - (b.createdAt || 0);
      }
      if (patientSortMode === 'ward' || patientSortMode === 'wardDesc') {
        // ↑=上から回診(5E→5S→4E→4S→3E) / ↓=下から回診(3E→4E→4S→5E→5S)
        const wardRank = patientSortMode === 'wardDesc' ? WARD_ORDER_DESC : WARD_ORDER;
        const wa = wardRank[getWard(a)] ?? 0;
        const wb = wardRank[getWard(b)] ?? 0;
        if (wa !== wb) return wa - wb;
        const ra = roomOf(a);
        const rb = roomOf(b);
        // 部屋番号は常に小→大(小さい方が重症)。向きに関わらず固定
        if (ra !== null && rb !== null && ra !== rb) return ra - rb;
        if (ra !== null && rb === null) return -1; // 部屋番号なしは後ろ
        if (ra === null && rb !== null) return 1;
        if (pa !== pb) return pa - pb;
        return (a.createdAt || 0) - (b.createdAt || 0);
      }
      return pa !== pb ? pa - pb : (a.createdAt || 0) - (b.createdAt || 0);
    });
  }, [activePatients, patientSortMode]);
  const primaryPatients = useMemo(() => isDailyMode ? sortedPatients : sortedPatients.filter(p => p.role !== 'sub'), [sortedPatients, isDailyMode]);
  const visiblePatients = useMemo(() => erOnly && !isDailyMode ? primaryPatients.filter(p => getPri(p) === 'er') : wardOnly && !isDailyMode ? primaryPatients.filter(p => getPri(p) !== 'er') : primaryPatients, [primaryPatients, erOnly, wardOnly, isDailyMode]);
  const subPatients = useMemo(() => {
    if (isDailyMode) return [];
    const sub = sortedPatients.filter(p => p.role === 'sub');
    if (erOnly) return sub.filter(p => getPri(p) === 'er');
    if (wardOnly) return sub.filter(p => getPri(p) !== 'er');
    return sub;
  }, [sortedPatients, erOnly, wardOnly, isDailyMode]);
  const chartTaskDay = todayStr();
  const roundsOff = planner.roundsOffDay === chartTaskDay;
  const setRoundsOff = off => patchPlanner({ roundsOffDay: off ? todayStr() : '' });
  const previousRoundsOff = React.useRef(roundsOff);
  useEffect(() => {
    const restored = previousRoundsOff.current && !roundsOff;
    previousRoundsOff.current = roundsOff;
    if (restored && spotlightMode && suggestion?.empty) setSuggestion(null);
    if (!roundsOff) return;
    setCheckMode(mode => mode === 'discharge' ? mode : '');
    if (!spotlightMode && suggestion?.task?.chartTask) setSuggestion(null);
  }, [roundsOff, spotlightMode, suggestion]);
  const checkTargets = useMemo(() => isDailyMode || roundsOff ? [] : activePatients.filter(isRoundTarget), [activePatients, isDailyMode, roundsOff]);
  const dischargeMode = !isDailyMode && checkMode === 'discharge';
  const dischargeTargets = useMemo(() => primaryPatients.filter(p => dischargeVisible(p) && isRoundTarget(p))
    .sort((a, b) => dischargeRank(a) - dischargeRank(b)), [primaryPatients]);
  const startedCount = dischargeTargets.filter(dischargeStarted).length;
  const checkedCounts = useMemo(() => ({
    round: checkTargets.filter(p => isCheckedToday(p, 'round')).length,
    chart: checkTargets.filter(p => isCheckedToday(p, 'chart')).length
  }), [checkTargets, now]);
  const checkWardSummary = useMemo(() => {
    if (!checkMode || checkMode === 'discharge') return [];
    const map = new Map();
    checkTargets.forEach(p => {
      const ward = getWard(p);
      if (!map.has(ward)) map.set(ward, {
        ward,
        total: 0,
        done: 0
      });
      const entry = map.get(ward);
      entry.total += 1;
      if (isCheckedToday(p, checkMode)) entry.done += 1;
    });
    return [...map.values()].sort((a, b) => (WARD_ORDER[a.ward] ?? 0) - (WARD_ORDER[b.ward] ?? 0));
  }, [checkTargets, checkMode, now]);
  const displayPatients = useMemo(() => checkMode && !isDailyMode ? [...visiblePatients].sort((a, b) => (isCheckedToday(a, checkMode) ? 1 : 0) - (isCheckedToday(b, checkMode) ? 1 : 0)) : visiblePatients, [visiblePatients, checkMode, isDailyMode, now]);
  const flatTasks = useMemo(() => activePatients.flatMap(p => p.tasks.map(t => ({
    ...t,
    patientId: p.id,
    patientName: p.name,
    patientPriority: getPri(p),
    patientSub: p.role === 'sub',
    patientPlanned: getPri(p) === 'planned',
    patientAlerts: getPatientAlerts(p)
  }))), [activePatients]);
  // 次の一手に混ぜる「カルテを書く」。ぺいとりの受け持ち(予定入院・サブを除く)で、今日まだカルテチェックが付いていない患者ぶん
  const chartTasks = useMemo(() => isDailyMode || roundsOff ? [] : activePatients.filter(p => isRoundTarget(p) && p.role !== 'sub' && !isCheckedToday(p, 'chart')).map(p => ({
    id: CHART_TASK_PREFIX + p.id,
    title: '📝 カルテを開いて書く',
    type: 'docs',
    estimate: chartMinutes,
    scheduledTime: null,
    status: 'todo',
    chartTask: true,
    patientId: p.id,
    patientName: p.name,
    patientPriority: getPri(p),
    patientSub: false,
    patientPlanned: false,
    patientAlerts: getPatientAlerts(p)
  })), [activePatients, isDailyMode, chartTaskDay, chartMinutes, roundsOff]);
  const chartSnoozeRef = React.useRef({});
  const visibleFlatTasks = useMemo(() => erOnly && !isDailyMode ? flatTasks.filter(t => t.patientPriority === 'er') : wardOnly && !isDailyMode ? flatTasks.filter(t => t.patientPriority !== 'er') : flatTasks, [flatTasks, erOnly, wardOnly, isDailyMode]);
  const stuckTasks = useMemo(() => flatTasks.filter(t => t.status === 'stuck'), [flatTasks]);
  const visibleCharts = useMemo(() => chartTasks.filter(t => erOnly ? t.patientPriority === 'er' : !wardOnly || t.patientPriority !== 'er'), [chartTasks, erOnly, wardOnly]);
  const remainingPatientTasks = useMemo(() => [...visibleFlatTasks.filter(isActionableTask), ...visibleCharts].sort((a, b) => Number(a.patientSub) - Number(b.patientSub)), [visibleFlatTasks, visibleCharts]);
  const remainingGeneralTasks = useMemo(() => erOnly && !isDailyMode ? [] : activeGeneralTasks.filter(isActionableTask), [activeGeneralTasks, erOnly, isDailyMode]);
  const remainingCount = remainingPatientTasks.length + remainingGeneralTasks.length;
  const remainingSummary = '患者タスク ' + (remainingPatientTasks.length - visibleCharts.length) + (roundsOff ? '件・一般 ' : '件・カルテ ' + visibleCharts.length + '件・一般 ') + remainingGeneralTasks.length + '件';
  const minutesFor = t => isDailyMode ? estimateMinutes(t) : plannedMinutes(t, planner);
  const remainingMinutes = [...remainingPatientTasks, ...remainingGeneralTasks].reduce((sum, t) => sum + minutesFor(t), 0);
  const stale = useMemo(() => [...flatTasks, ...activeGeneralTasks.map(t => ({ ...t, general: true }))].filter(t => t.status !== 'done' && !isFutureReserved(t)).map(t => ({
    ...t, age: Math.floor((now - Math.max(t.touchedAt || 0, t.updatedAt || 0, t.createdAt || 0, t.snoozedAt || 0)) / DAY_MS)
  })).filter(t => t.age >= 3 && (t.createdAt || t.touchedAt || t.updatedAt)).sort((a, b) => b.age - a.age), [flatTasks, activeGeneralTasks, now]);
  const reviewPatient = plannerView && patients.find(p => p.id === plannerView.id);
  const examCheckTasks = useMemo(() => patients.flatMap(patient => (patient.tasks || []).filter(task => isActionableTask(task) && (task.type === 'test' || task.type === 'result' || (task.title || '').includes('チェック'))).map(task => ({
    ...task,
    patientId: patient.id,
    patientName: patient.name,
    patientWard: getWard(patient),
    patientPriority: getPri(patient),
    patientSub: patient.role === 'sub'
  }))).sort((a, b) => Number(a.patientSub) - Number(b.patientSub) || (WARD_ORDER[a.patientWard] ?? 0) - (WARD_ORDER[b.patientWard] ?? 0) || a.patientName.localeCompare(b.patientName, 'ja') || (a.scheduledTime || '99:99').localeCompare(b.scheduledTime || '99:99')), [patients]);
  const examCheckPatientCount = useMemo(() => new Set(examCheckTasks.map(task => task.patientId)).size, [examCheckTasks]);
  useEffect(() => {
    if (!loaded || !nativeNotificationsAvailable) return;
    const dispatchSync = () => window.dispatchEvent(new CustomEvent('patient-triage-exam-check-sync', {
      detail: {
        ...examCheckPrompt,
        date: todayStr(),
        count: examCheckTasks.length,
        patientCount: examCheckPatientCount,
        requestPermission: false
      }
    }));
    window.addEventListener('patient-triage-native-ready', dispatchSync);
    dispatchSync();
    return () => window.removeEventListener('patient-triage-native-ready', dispatchSync);
  }, [loaded, nativeNotificationsAvailable, examCheckPrompt, examCheckTasks.length, examCheckPatientCount, now]);
  useEffect(() => {
    if (!loaded) return;
    const maybeOpen = () => {
      if (document.visibilityState === 'hidden' || appMode !== 'patient' || !examCheckPrompt.enabled || !examCheckTasks.length) return;
      const date = todayStr();
      const day = new Date(date + 'T00:00:00').getDay();
      if (examCheckPrompt.weekdaysOnly && (day === 0 || day === 6)) return;
      const current = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', hour12: false });
      const dueStamps = examCheckPrompt.times.filter(Boolean).filter(time => time <= current).map(time => `${date}|${time}`);
      if (!dueStamps.length) return;
      const stored = loadLocal(EXAM_CHECK_PROMPT_STORAGE_KEY);
      const consumed = new Set(Array.isArray(stored) ? stored : typeof stored === 'string' ? [stored] : []);
      const unseen = dueStamps.filter(stamp => !consumed.has(stamp));
      if (!unseen.length) return;
      dueStamps.forEach(stamp => consumed.add(stamp));
      saveLocal(EXAM_CHECK_PROMPT_STORAGE_KEY, [...consumed].filter(stamp => stamp.startsWith(date + '|')));
      setExamCheckDialogOpen(true);
    };
    maybeOpen();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') maybeOpen();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', maybeOpen);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', maybeOpen);
    };
  }, [loaded, appMode, examCheckPrompt, examCheckTasks.length, now]);
  const donePatientTaskCount = useMemo(() => flatTasks.filter(t => t.status === 'done').length + (isDailyMode ? 0 : closedPatientTasks.length), [flatTasks, closedPatientTasks, isDailyMode]);
  const openGeneralCount = useMemo(() => activeGeneralTasks.filter(t => t.status !== 'done').length, [activeGeneralTasks]);
  const doneHistoryByName = useMemo(() => {
    const map = {};
    (endDayLogs || []).forEach(log => (log?.patientTasks || []).forEach(item => {
      if (!item?.patientName || !item.title || !item.completedAt) return;
      (map[item.patientName] = map[item.patientName] || []).push({ id: '', title: item.title, type: item.type, estimate: item.estimate, completedAt: item.completedAt });
    }));
    return map;
  }, [endDayLogs]);
  const doneGeneralTaskCount = useMemo(() => activeGeneralTasks.filter(t => t.status === 'done').length, [activeGeneralTasks]);
  const openScheduledCount = useMemo(() => scheduledEvents.filter(e => e.status !== 'done').length, [scheduledEvents]);
  const doneTaskCount = donePatientTaskCount + doneGeneralTaskCount;
  const timedAlerts = useMemo(() => {
    const patientAlerts = flatTasks.filter(t => isActionableTask(t) && t.scheduledTime).map(t => ({
      ...t,
      ts: timeStatus(t.scheduledTime, now)
    })).filter(t => t.ts && (timedAlertMode === 'all' || t.ts === 'past' || t.ts === 'now' || t.ts === 'soon'));
    const eventAlerts = scheduledEvents.filter(e => e.status !== 'done' && e.scheduledTime).map(e => ({
      ...e,
      patientName: '予定',
      scheduledEvent: true,
      ts: dateTimeStatus(e.scheduledDate, e.scheduledTime, now)
    })).filter(e => e.ts && (timedAlertMode === 'all' || e.ts === 'past' || e.ts === 'now' || e.ts === 'soon'));
    const pendingAlertDays = [3, 1, 0];
    const pendingAlerts = pendingPatients.filter(p => p.scheduledDate).map(p => {
      const days = daysUntilDateStr(p.scheduledDate);
      const alertKey = `${p.scheduledDate}:${days}`;
      return { ...p, days, alertKey };
    }).filter(p => pendingAlertDays.includes(p.days) && !(p.alertAcknowledgements || []).includes(p.alertKey)).map(p => {
      const km = kindMeta(p.kind);
      return {
        id: 'pending-' + p.id + '-' + p.days,
        title: `${km.label}: ${p.name}${p.days === 0 ? '（今日）' : `（あと${p.days}日）`}`,
        patientName: '予兆',
        pendingEntry: p,
        pendingAlertKey: p.alertKey,
        scheduledDate: p.scheduledDate,
        scheduledTime: '',
        ts: p.days === 0 ? 'now' : 'soon'
      };
    });
    return [...patientAlerts, ...eventAlerts, ...pendingAlerts].sort((a, b) => (a.scheduledDate || '').localeCompare(b.scheduledDate || '') || (a.scheduledTime || '').localeCompare(b.scheduledTime || ''));
  }, [flatTasks, scheduledEvents, now, timedAlertMode, pendingPatients]);
  useEffect(() => {
    if (!loaded) return;
    const workDate = todayStr();
    const activateHeldTasks = tasks => {
      let changed = false;
      const next = (tasks || []).map(task => {
        if (task.status !== 'hold') return task;
        if (!task.holdUntilDate) {
          changed = true;
          return {
            ...task,
            holdUntilDate: nextWorkdayStr(),
            holdCreatedWorkday: task.holdCreatedWorkday || workDate
          };
        }
        if (task.holdUntilDate > workDate) return task;
        changed = true;
        return {
          ...task,
          status: 'todo',
          holdUntilDate: null,
          holdCreatedWorkday: null
        };
      });
      return changed ? next : tasks;
    };
    const activateHeldPatients = patients => {
      let changed = false;
      const next = (patients || []).map(patient => {
        const originalTasks = patient.tasks || [];
        const tasks = activateHeldTasks(originalTasks);
        if (tasks === originalTasks) return patient;
        changed = true;
        return { ...patient, tasks };
      });
      return changed ? next : patients;
    };
    setPatients(activateHeldPatients);
    setDailyPatients(activateHeldPatients);
    setGeneralTasks(activateHeldTasks);
    setDailyGeneralTasks(activateHeldTasks);
  }, [loaded, now]);
  const cloneForUndo = value => JSON.parse(JSON.stringify(value));
  const rememberUndo = (label, options = {}) => setUndoEntry({
    label,
    inbox: options.inbox,
    patientMode: options.patientMode === true,
    patients: cloneForUndo(options.patientMode ? patients : activePatients),
    stats: cloneForUndo(stats),
    templates: cloneForUndo(templates),
    quickPatientPresets: cloneForUndo(quickPatientPresets),
    quickGeneralPresets: cloneForUndo(quickGeneralPresets),
    quickDailyPresets: cloneForUndo(quickDailyPresets),
    dailyTaskSets: cloneForUndo(dailyTaskSets),
    routinePresets: cloneForUndo(routinePresets),
    dailyLinks: cloneForUndo(dailyLinks),
    patientLinks: cloneForUndo(patientLinks),
    closedPatientTasks: cloneForUndo(closedPatientTasks),
    lastDoneItems: cloneForUndo(lastDoneItems),
    endDayLogs: cloneForUndo(endDayLogs),
    stillRecords: planner.stillRecords,
    rewards: cloneForUndo(rewards),
    pendingPatients: cloneForUndo(pendingPatients),
    caseMemos: cloneForUndo(caseMemos),
    hearth: cloneForUndo(hearth),
    generalTasks: cloneForUndo(options.patientMode || !isDailyMode ? generalTasks : dailyGeneralTasks),
    scheduledEvents: cloneForUndo(scheduledEvents),
    workItems: cloneForUndo(workItems),
    expandedPatients: cloneForUndo(options.patientMode ? expandedPatients : activeExpandedPatients),
    suggestion: cloneForUndo(suggestion),
    at: Date.now()
  });
  const undoLast = () => {
    if (!undoEntry) return;
    if (undoEntry.inbox) patchPlanner({ inbox: [undoEntry.inbox, planner.inbox].filter(Boolean).join('\n') });
    if (undoEntry.patientMode) setPatients(undoEntry.patients || []);else setActivePatients(undoEntry.patients || []);
    setStats(undoEntry.stats || {
      doneToday: 0,
      date: todayStr()
    });
    setTemplates(Array.isArray(undoEntry.templates) ? undoEntry.templates : DEFAULT_TEMPLATES);
    setQuickPatientPresets(Array.isArray(undoEntry.quickPatientPresets) ? undoEntry.quickPatientPresets : Array.isArray(undoEntry.quickGeneralPresets) ? undoEntry.quickGeneralPresets : QUICK_PATIENT_TASKS);
    setQuickGeneralPresets(Array.isArray(undoEntry.quickGeneralPresets) ? undoEntry.quickGeneralPresets : QUICK_GENERAL_TASKS);
    setQuickDailyPresets(Array.isArray(undoEntry.quickDailyPresets) ? undoEntry.quickDailyPresets : QUICK_DAILY_TASKS);
    setDailyTaskSets(Array.isArray(undoEntry.dailyTaskSets) ? undoEntry.dailyTaskSets : DEFAULT_DAILY_TASK_SETS);
    setRoutinePresets(Array.isArray(undoEntry.routinePresets) ? undoEntry.routinePresets : DEFAULT_ROUTINE_PRESETS);
    setDailyLinks(Array.isArray(undoEntry.dailyLinks) ? undoEntry.dailyLinks : []);
    setPatientLinks(Array.isArray(undoEntry.patientLinks) ? undoEntry.patientLinks : []);
    setClosedPatientTasks(Array.isArray(undoEntry.closedPatientTasks) ? undoEntry.closedPatientTasks : []);
    setLastDoneItems(Array.isArray(undoEntry.lastDoneItems) ? undoEntry.lastDoneItems : DEFAULT_LAST_DONE_ITEMS);
    if (undoEntry.stillRecords) patchPlanner({ stillRecords: undoEntry.stillRecords });
    setEndDayLogs(Array.isArray(undoEntry.endDayLogs) ? undoEntry.endDayLogs : []);
    setRewards(Array.isArray(undoEntry.rewards) ? undoEntry.rewards : []);
    setPendingPatients(Array.isArray(undoEntry.pendingPatients) ? undoEntry.pendingPatients : []);
    if (Array.isArray(undoEntry.caseMemos)) setCaseMemos(undoEntry.caseMemos);
    if (undoEntry.hearth) setHearth(normalizeHearth(undoEntry.hearth));
    if (undoEntry.patientMode) setGeneralTasks(Array.isArray(undoEntry.generalTasks) ? undoEntry.generalTasks : []);else setActiveGeneralTasks(Array.isArray(undoEntry.generalTasks) ? undoEntry.generalTasks : []);
    setScheduledEvents(Array.isArray(undoEntry.scheduledEvents) ? undoEntry.scheduledEvents : []);
    setWorkItems(Array.isArray(undoEntry.workItems) ? undoEntry.workItems.map(normalizeWorkItem) : workItems);
    if (undoEntry.patientMode) setExpandedPatients(undoEntry.expandedPatients || {});else setActiveExpandedPatients(undoEntry.expandedPatients || {});
    setSuggestion(undoEntry.suggestion || null);
    setEndDayCelebrate(null);
    setEndDayConfirm(false);
    setUndoEntry(null);
    showToast(`${undoEntry.label || '直前の操作'}を元に戻しました`);
  };
  const openAddPatientDialog = (role = 'primary') => {
    setNewPatientRole(isDailyMode ? 'primary' : role);
    setAddPatientDialog(true);
  };
  const addPatient = () => {
    const name = newPatientName.trim();
    if (!name) return;
    const p = {
      id: uid(),
      name,
      ...(!isDailyMode && newPatientRole === 'sub' ? { role: 'sub', subSince: Date.now() } : {}),
      priority: newPatientPri,
      ward: newPatientWard,
      admissionDate: isDailyMode ? '' : newPatientAdmissionDate,
      preDischargeDone: false,
      memo: '',
      alerts: isDailyMode ? {} : { ...DEFAULT_PATIENT_ALERTS },
      medHoldNote: '',
      problems: [],
      tasks: [],
      createdAt: Date.now()
    };
    rememberUndo('患者追加');
    setActivePatients(prev => [...prev, p]);
    setActiveExpandedPatients(prev => ({
      ...prev,
      [p.id]: true
    }));
    setNewPatientName('');
    setNewPatientPri('normal');
    setNewPatientRole('primary');
    setNewPatientWard('');
    setNewPatientAdmissionDate(dateStrFromDate(new Date()));
    setAddPatientDialog(false);
  };
  const movePatientRole = patient => {
    const toSub = patient.role !== 'sub';
    rememberUndo(toSub ? 'サブ担当へ移動' : '受け持ちへ移動', { patientMode: true });
    setPatients(prev => prev.map(item => item.id === patient.id ? {
      ...item,
      ...(toSub ? { role: 'sub', subSince: Date.now() } : { role: undefined, subSince: undefined })
    } : item));
    showToast(`${patient.name} を${toSub ? 'サブ担当' : '受け持ち'}へ移しました`);
  };
  // サブ担当 → 予兆患者（再診・いつか再来）。タスクは移さず、プロブレムとメモを引き継ぐ
  const movePatientToPending = (patient, {
    kind,
    scheduledDate
  } = {}) => {
    const pendingKind = kind || (scheduledDate ? 'revisit' : 'someday');
    rememberUndo('予兆患者へ移動', { patientMode: true });
    setPendingPatients(prev => [...prev, {
      id: uid(),
      name: patient.name,
      kind: pendingKind,
      scheduledDate: scheduledDate || '',
      ward: patient.ward || '',
      priority: patient.priority || 'normal',
      memo: patientCarryOverText(patient),
      createdAt: Date.now()
    }]);
    setPatients(prev => prev.filter(item => item.id !== patient.id));
    setMoveTarget(null);
    setPendingPatientsOpen(true);
    showToast(`${patient.name} を予兆患者（${kindMeta(pendingKind).label}${scheduledDate ? ` ${formatDateShort(scheduledDate)}` : '・日付未定'}）へ移しました`);
  };
  const newCaseMemoFrom = (title, body) => ({
    id: uid(),
    title,
    caseDate: dateStrFromDate(new Date()),
    tags: '',
    body,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  // サブ担当 → 症例メモ。題名は符丁のままなので、書き出す前に整えてもらう
  const movePatientToCaseMemo = patient => {
    rememberUndo('症例メモへ移動', { patientMode: true });
    setCaseMemos(prev => [...prev, newCaseMemoFrom(`${patient.name} の症例`, patientCarryOverText(patient))]);
    setPatients(prev => prev.filter(item => item.id !== patient.id));
    setMoveTarget(null);
    setCaseMemosOpen(true);
    showToast(`${patient.name} を症例メモへ移しました。タイトルと内容を整えてから書き出してください`);
  };
  const movePendingToCaseMemo = item => {
    rememberUndo('症例メモへ移動');
    setCaseMemos(prev => [...prev, newCaseMemoFrom(`${item.name} の症例`, String(item.memo || ''))]);
    setPendingPatients(prev => prev.filter(entry => entry.id !== item.id));
    setCaseMemosOpen(true);
    showToast(`${item.name} を症例メモへ移しました`);
  };
  const markPendingReviewed = id => setPendingPatients(prev => prev.map(item => item.id === id ? {
    ...item,
    reviewedAt: Date.now()
  } : item));
  const saveCaseMemo = draft => {
    const title = String(draft.title || '').trim();
    if (!title) return;
    rememberUndo(draft.id ? '症例メモ編集' : '症例メモ追加');
    setCaseMemos(prev => normalizeCaseMemos(draft.id ? prev.map(memo => memo.id === draft.id ? {
      ...memo,
      ...draft,
      title,
      updatedAt: Date.now()
    } : memo) : [...prev, {
      ...draft,
      title,
      id: uid(),
      createdAt: Date.now(),
      updatedAt: Date.now()
    }]));
  };
  const removeCaseMemo = async memo => {
    if (!(await appConfirm({
      title: '症例メモを削除',
      message: `「${memo.title}」を削除しますか？`,
      confirmText: '削除',
      danger: true
    }))) return;
    rememberUndo('症例メモ削除');
    setCaseMemos(prev => prev.filter(item => item.id !== memo.id));
  };
  // ドライブの症例メモフォルダへ1件1ファイルで書き出し、書き出せたものはアプリから外す
  const exportCaseMemosToObsidian = async () => {
    if (!caseMemos.length || caseMemoExporting) return;
    if (!gasConfig.url || gasSync.storage !== 'drive') {
      showToast('書き出しにはGASのドライブ保存版が必要です');
      return;
    }
    const batch = caseMemos.slice(0, 50);
    if (!(await appConfirm({
      title: 'Obsidianへ書き出す',
      message: `${batch.length}件の症例メモをGoogleドライブの症例メモフォルダへ書き出します。\n書き出せたメモはアプリから外します（元に戻すで取り消せます）。`,
      confirmText: '書き出す'
    }))) return;
    setCaseMemoExporting(true);
    try {
      const r = await gasExportCaseMemos(gasConfig, batch);
      const written = new Set(r.written || []);
      if (written.size) {
        rememberUndo('症例メモ書き出し');
        setCaseMemos(prev => prev.filter(memo => !written.has(memo.id)));
      }
      const failed = Array.isArray(r.failed) ? r.failed.length : 0;
      showToast(failed ? `${written.size}件を書き出しました。${failed}件は書き出せなかったので残しています` : `${written.size}件をObsidian用に書き出しました`);
    } catch (e) {
      showToast('書き出し失敗: ' + e.message);
    } finally {
      setCaseMemoExporting(false);
    }
  };
  const copyCaseMemos = async () => {
    const text = caseMemosCopyText(caseMemos);
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${caseMemos.length}件をMarkdownでコピーしました`);
    } catch {
      setImportText(text);
      setImportDialog(true);
    }
  };

  const removePatient = id => {
    const patient = activePatients.find(p => p.id === id);
    if (patient) rememberUndo(`${patient.name}の終了`);
    if (patient && !isDailyMode) {
      const closedDoneTasks = (patient.tasks || []).filter(t => t.status === 'done').map(t => ({
        id: t.id || uid(),
        patientId: patient.id,
        patientName: patient.name,
        title: t.title,
        type: t.type,
        estimate: t.estimate,
        completedAt: t.completedAt || Date.now(),
        closedAt: Date.now()
      }));
      if (closedDoneTasks.length) setClosedPatientTasks(prev => [...prev, ...closedDoneTasks]);
    }
    setActivePatients(prev => prev.filter(p => p.id !== id));
    if (patient) {
      showToast(`${patient.name} 終了おつかれさまでした`);
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'done'
        }
      }));
    }
  };
  const setPatientPriority = (id, priority) => setActivePatients(prev => prev.map(p => p.id === id ? {
    ...p,
    priority
  } : p));
  const setPatientWard = (id, ward) => setActivePatients(prev => prev.map(p => p.id === id ? {
    ...p,
    ward
  } : p));
  const setPatientAdmissionDate = (id, admissionDate) => setActivePatients(prev => prev.map(p => p.id === id ? {
    ...p,
    admissionDate: admissionDate || ''
  } : p));
  const toggleChecked = (kind, id) => {
    const meta = PATIENT_CHECK_MODES[kind];
    if (!meta) return;
    const target = activePatients.find(p => p.id === id);
    if (!target) return;
    const marking = !isCheckedToday(target, kind);
    setActivePatients(prev => prev.map(p => p.id === id ? marking ? {
      ...p,
      [meta.dateField]: todayStr(),
      [meta.atField]: Date.now()
    } : {
      ...p,
      [meta.dateField]: null,
      [meta.atField]: null
    } : p));
    if (marking) {
      const remaining = activePatients.filter(p => p.id !== id && isRoundTarget(p) && !isCheckedToday(p, kind)).length;
      if (remaining === 0) {
        showToast(meta.completeToast);
        window.dispatchEvent(new CustomEvent('chibi-coach', {
          detail: {
            kind: 'allclear',
            estimate: {
              checkKind: kind
            }
          }
        }));
      }
    }
  };
  const resetChecks = kind => {
    const meta = PATIENT_CHECK_MODES[kind];
    if (!meta) return;
    rememberUndo(`${meta.label}チェックリセット`);
    setActivePatients(prev => prev.map(p => p[meta.dateField] || p[meta.atField] ? {
      ...p,
      [meta.dateField]: null,
      [meta.atField]: null
    } : p));
    showToast(`${meta.label}チェックをリセットしました`);
  };
  const togglePatientAlert = (id, alertId) => {
    rememberUndo('患者アラート変更');
    setActivePatients(prev => prev.map(p => {
      if (p.id !== id) return p;
      const alerts = { ...(p.alerts || {}) };
      if (alerts[alertId]) delete alerts[alertId];else alerts[alertId] = true;
      return { ...p, alerts };
    }));
  };
  const addPatientProblem = (patientId, label) => {
    const trimmedLabel = (label || '').trim();
    if (!trimmedLabel) return;
    rememberUndo('プロブレム追加');
    setActivePatients(prev => prev.map(patient => patient.id === patientId ? {
      ...patient,
      problems: [...(patient.problems || []), {
        id: uid(),
        label: trimmedLabel,
        resolved: false,
        createdAt: Date.now(),
        resolvedAt: null
      }]
    } : patient));
  };
  const togglePatientProblem = (patientId, problemId) => {
    rememberUndo('プロブレム更新');
    setActivePatients(prev => prev.map(patient => patient.id === patientId ? {
      ...patient,
      problems: (patient.problems || []).map(problem => problem.id === problemId ? {
        ...problem,
        resolved: !problem.resolved,
        resolvedAt: problem.resolved ? null : Date.now()
      } : problem)
    } : patient));
  };
  const updatePatientProblem = (patientId, problemId, updates) => {
    const label = String(updates?.label ?? '').trim();
    if (!label) return;
    rememberUndo('プロブレム編集');
    setActivePatients(prev => prev.map(patient => patient.id === patientId ? {
      ...patient,
      problems: (patient.problems || []).map(problem => problem.id === problemId ? {
        ...problem,
        label,
        ...(Number.isFinite(updates?.createdAt) ? { createdAt: updates.createdAt } : {})
      } : problem)
    } : patient));
  };
  const removePatientProblem = (patientId, problemId) => {
    rememberUndo('プロブレム削除');
    setActivePatients(prev => prev.map(patient => patient.id === patientId ? {
      ...patient,
      problems: (patient.problems || []).filter(problem => problem.id !== problemId)
    } : patient));
  };
  const setPatientMedHoldNote = (id, medHoldNote) => setActivePatients(prev => prev.map(patient => patient.id === id ? {
    ...patient,
    medHoldNote
  } : patient));
  const renamePatient = (id, name) => {
    const t = name.trim();
    if (t) setActivePatients(prev => prev.map(p => p.id === id ? {
      ...p,
      name: t
    } : p));
  };
  const updatePatientMemo = (id, memo) => setActivePatients(prev => prev.map(p => p.id === id ? {
    ...p,
    memo
  } : p));
  const toggleExpand = id => setActiveExpandedPatients(prev => ({
    ...prev,
    [id]: !prev[id]
  }));
  const addTask = patientId => {
    const form = addForm[patientId] || {};
    const title = (form.title || '').trim();
    if (!title) return;
    const task = {
      id: uid(),
      title,
      type: form.type || 'other',
      estimate: form.estimate || '5',
      scheduledTime: form.scheduledTime || null,
      reservedDate: form.reservedDate || null,
      status: 'todo',
      stuckReason: '',
      tinyStep: '',
      createdAt: Date.now()
    };
    rememberUndo('タスク追加');
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: [...p.tasks, task]
    } : p));
    setAddForm(prev => ({
      ...prev,
      [patientId]: {
        ...form,
        title: '',
        scheduledTime: '',
        reservedDate: ''
      }
    }));
  };
  const addReservedTask = (patientId, title, reservedDate, details = {}) => {
    const t = (title || '').trim();
    if (!t || !reservedDate) return;
    rememberUndo('予約タスク追加');
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: [...p.tasks, {
        id: uid(),
        title: t,
        type: details.type || 'other',
        estimate: details.estimate || '5',
        scheduledTime: null,
        reservedDate,
        status: 'todo',
        stuckReason: '',
        tinyStep: '',
        createdAt: Date.now()
      }]
    } : p));
  };
  const addExamCycle = (patientId, examId, examTitle, weekdays) => {
    const cycle = {
      id: uid(),
      examId,
      examTitle,
      action: 'check',
      weekdays: [...weekdays],
      createdAt: Date.now(),
      lastGeneratedDate: '',
      generatedDates: []
    };
    rememberUndo('検査周期登録');
    setPatients(prev => ensureExamCycleTasks(prev.map(patient => patient.id === patientId ? {
      ...patient,
      examCycles: [...(patient.examCycles || []), cycle]
    } : patient)).patients);
    const next = nextExamCycleDate(weekdays);
    showToast(`${examTitle}チェックを${examCycleLabel(weekdays)}で登録${next ? `（次回 ${formatDateShort(next)} ${weekdayLabel(next)}）` : ''}`);
  };
  const updateExamCycle = (patientId, cycleId, weekdays) => {
    rememberUndo('検査周期変更');
    setPatients(prev => ensureExamCycleTasks(prev.map(patient => {
      if (patient.id !== patientId) return patient;
      return {
        ...patient,
        tasks: (patient.tasks || []).filter(task => !(task.cycleId === cycleId && task.reservedDate && task.reservedDate > todayStr())),
        examCycles: (patient.examCycles || []).map(cycle => cycle.id === cycleId ? {
          ...cycle,
          weekdays: [...weekdays],
          generatedDates: (cycle.generatedDates || []).filter(date => date <= todayStr())
        } : cycle)
      };
    })).patients);
    showToast(`検査周期を${examCycleLabel(weekdays)}に変更しました`);
  };
  const removeExamCycle = (patientId, cycleId) => {
    rememberUndo('検査周期解除');
    setPatients(prev => prev.map(patient => patient.id === patientId ? {
      ...patient,
      examCycles: (patient.examCycles || []).filter(cycle => cycle.id !== cycleId),
      tasks: (patient.tasks || []).filter(task => !(task.cycleId === cycleId && task.reservedDate && task.reservedDate > todayStr()))
    } : patient));
    showToast('検査周期を解除しました');
  };
  useEffect(() => {
    if (!loaded) return;
    const result = ensureExamCycleTasks(patients);
    if (!result.added) return;
    rememberUndo('検査周期の自動追加', { patientMode: true });
    setPatients(result.patients);
  }, [loaded, now, patients]);
  const addQuickPatientTask = (patientId, preset) => {
    if (!preset?.title?.trim()) return;
    const task = {
      id: uid(),
      title: preset.title.trim(),
      type: preset.type || 'docs',
      estimate: preset.estimate || '5',
      scheduledTime: null,
      status: 'todo',
      stuckReason: '',
      tinyStep: '',
      createdAt: Date.now()
    };
    rememberUndo('患者よく使うタスク追加');
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: [...p.tasks, task]
    } : p));
    showToast(`「${preset.title}」を追加`);
  };
  const addExamQuickPatientTask = async (patientId, examItem, action) => {
    if (!examItem || !action) return;
    let examTitle = examItem.title || examItem.label || '検査';
    if (examItem.id === 'other') {
      const input = await appPrompt({
        title: '検査タスク',
        label: '検査名',
        defaultValue: '',
        placeholder: '例: XP、心電図、培養',
        confirmText: '追加'
      });
      if (input === null) return;
      examTitle = input.trim() || '検査';
    }
    const title = `${examTitle}${action.suffix || action.label || ''}`;
    const task = {
      id: uid(),
      title,
      type: action.type || 'test',
      estimate: action.estimate || '5',
      scheduledTime: null,
      status: 'todo',
      stuckReason: '',
      tinyStep: '',
      createdAt: Date.now()
    };
    rememberUndo('検査タスク追加');
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: [...p.tasks, task]
    } : p));
    showToast(`「${title}」を追加`);
  };
  const updateTask = (patientId, taskId, updates) => {
    if (Object.prototype.hasOwnProperty.call(updates || {}, 'status')) rememberUndo('タスク状態変更');
    const patch = { ...withTaskStatusDefaults(updates), touchedAt: Date.now() };
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: p.tasks.map(t => t.id === taskId ? {
        ...t,
        ...patch
      } : t)
    } : p));
  };
  const syncLastDoneWithTask = title => {
    const t = String(title || '').trim();
    if (!t) return;
    const today = todayStr();
    const hits = lastDoneItems.filter(item => item.label && t.includes(item.label) && item.lastDone !== today);
    if (!hits.length) return;
    setLastDoneItems(prev => prev.map(item => hits.some(hit => hit.id === item.id) ? {
      ...item,
      lastDone: today
    } : item));
    showToast(`🧺 「${hits.map(hit => hit.label).join('」「')}」の前回実施日を今日にしました`);
  };
  // たき火: 今日の記録を付ける/同じ段をもう一度押したら取り消す
  const setHearthLevel = (itemId, level, opts = {}) => {
    const item = hearth.items.find(it => it.id === itemId);
    if (!item) return;
    const date = todayStr();
    const current = hearth.log[date]?.[itemId] || 0;
    const nextLevel = current === level && !opts.keep ? 0 : level;
    if (nextLevel === current) return;
    setHearth(prev => {
      const entry = {
        ...(prev.log[date] || {})
      };
      if (nextLevel) entry[itemId] = nextLevel;else delete entry[itemId];
      const log = {
        ...prev.log
      };
      if (Object.keys(entry).length) log[date] = entry;else delete log[date];
      return {
        ...prev,
        log
      };
    });
    if (!nextLevel) return;
    showToast(`🔥 ${item.label}「${item.levels[nextLevel - 1]}」をくべました`);
    if (current) return;
    const dailyItems = hearth.items.filter(it => !it.slot);
    const allLit = !item.slot && dailyItems.length > 1 && dailyItems.every(it => it.id === itemId || hearth.log[date]?.[it.id]);
    window.dispatchEvent(new CustomEvent('chibi-coach', {
      detail: {
        kind: 'done',
        text: hearthLine(item.slot ? `w${nextLevel}` : allLit ? 'all' : nextLevel)
      }
    }));
  };
  // 当直の日の印。帰れない日なので「出る時刻」も聞かない・鳴らさない
  const toggleHearthDuty = () => {
    const date = todayStr();
    const on = !hearth.duty?.[date];
    setHearth(prev => {
      const duty = {
        ...(prev.duty || {})
      };
      if (on) duty[date] = true;else delete duty[date];
      return {
        ...prev,
        duty
      };
    });
    if (!on) return;
    setStats(prev => {
      if (!prev.leave) return prev;
      const {
        leave,
        ...rest
      } = prev;
      return rest;
    });
    showToast('🏥 当直おつかれさまです。今日は減点なしの日です');
  };
  const saveHearthItem = (id, draft) => {
    rememberUndo(id ? 'たき火の薪を編集' : 'たき火の薪を追加');
    setHearth(prev => normalizeHearth({
      ...prev,
      items: id ? prev.items.map(item => item.id === id ? {
        ...item,
        ...draft
      } : item) : [...prev.items, {
        id: uid(),
        ...draft
      }]
    }));
  };
  const removeHearthItem = id => {
    rememberUndo('たき火の薪を外す');
    setHearth(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };
  // でいとりのタスク名が薪の名前と同じなら、完了時に「ふつう」で火をつける(すでに記録済みなら触らない)
  const syncHearthWithTask = title => {
    const t = String(title || '').trim();
    if (!t) return;
    const hit = hearth.items.find(item => !item.slot && item.label === t &&!hearth.log[todayStr()]?.[item.id]);
    if (hit) setHearthLevel(hit.id, 2, {
      keep: true
    });
  };
  const completeTask = (patientId, taskId) => {
    if (isChartTaskId(taskId)) {
      // 次の一手の「カルテを書く」: タスクではなくカルテチェックとして記録する(完了数には数えない)
      // 続けてその患者のタスクが出るよう、直前に触った患者として覚える
      lastWorkedPatientRef.current = {
        id: patientId,
        at: Date.now()
      };
      const target = activePatients.find(p => p.id === patientId);
      if (target && !isCheckedToday(target, 'chart')) {
        rememberUndo('カルテ記載');
        toggleChecked('chart', patientId);
      }
      return;
    }
    rememberUndo('タスク完了');
    lastWorkedPatientRef.current = {
      id: patientId,
      at: Date.now()
    };
    if (isDailyMode) {
      const patient = activePatients.find(p => p.id === patientId);
      const task = patient && (patient.tasks || []).find(t => t.id === taskId);
      if (task) {
        syncLastDoneWithTask(task.title);
        syncHearthWithTask(task.title);
      }
    }
    updateTask(patientId, taskId, {
      status: 'done',
      completedAt: Date.now()
    });
    setStats(prev => {
      const workDate = todayStr();
      const baseCount = prev.date === workDate ? prev.doneToday : 0;
      const nextCount = baseCount + 1;
      const milestone = milestoneForDone(nextCount);
      const nextLifetime = (prev.lifetimeDone || 0) + 1;
      const lifetimeMilestone = lifetimeMilestoneFor(nextLifetime);
      if (milestone && prev.lastMilestone !== milestone) {
        setTimeout(() => {
          showToast(milestoneLineFor(milestone));
          window.dispatchEvent(new CustomEvent('chibi-coach', {
            detail: {
              kind: 'done'
            }
          }));
        }, 260);
      }
      if (lifetimeMilestone && prev.lastLifetimeMilestone !== lifetimeMilestone) {
        setTimeout(() => {
          showToast(lifetimeLineFor(lifetimeMilestone));
          window.dispatchEvent(new CustomEvent('chibi-coach', {
            detail: {
              kind: 'allclear',
              text: lifetimeLineFor(lifetimeMilestone)
            }
          }));
        }, 900);
      }
      return {
        ...prev,
        doneToday: nextCount,
        date: workDate,
        lastMilestone: milestone || prev.lastMilestone || 0,
        lifetimeDone: nextLifetime,
        lastLifetimeMilestone: lifetimeMilestone || prev.lastLifetimeMilestone || 0
      };
    });
    if (suggestion?.task?.id === taskId) setSuggestion(null);
  };
  const removeTask = (patientId, taskId) => {
    rememberUndo('タスク削除');
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: p.tasks.filter(t => t.id !== taskId)
    } : p));
    if (suggestion?.task?.id === taskId) setSuggestion(null);
  };
  const markStuck = (patientId, taskId) => {
    const task = activePatients.find(p => p.id === patientId)?.tasks.find(t => t.id === taskId);
    setStuckForm({
      reason: task?.stuckReason || '',
      tinyStep: task?.tinyStep || '',
      stepGoal: stuckStepGoal(task)
    });
    setStuckDialog({
      patientId,
      taskId
    });
  };
  const saveStuck = () => {
    if (!stuckDialog) return;
    const currentStuckTask = activePatients.find(p => p.id === stuckDialog.patientId)?.tasks.find(t => t.id === stuckDialog.taskId);
    const stuckPatch = {
      status: 'stuck',
      stuckReason: stuckForm.reason,
      tinyStep: stuckForm.tinyStep,
      stuckStepGoal: Number(stuckForm.stepGoal) || 3,
      stuckStepDone: stuckStepDone(currentStuckTask)
    };
    updateTask(stuckDialog.patientId, stuckDialog.taskId, stuckPatch);
    setSuggestion(prev => prev?.task?.id === stuckDialog.taskId ? {
      ...prev,
      task: {
        ...prev.task,
        ...stuckPatch
      }
    } : prev);
    setStuckDialog(null);
    setStuckForm({
      reason: '',
      tinyStep: '',
      stepGoal: 3
    });
  };
  const unstick = (patientId, taskId) => updateTask(patientId, taskId, {
    status: 'todo'
  });
  const advanceStuckStep = async (patientId, taskId, opts = {}) => {
    const task = activePatients.find(p => p.id === patientId)?.tasks.find(t => t.id === taskId);
    if (!task) return;
    const goal = stuckStepGoal(task);
    const next = Math.min(goal, stuckStepDone(task) + 1);
    const entry = {
      text: task.tinyStep || task.title || '2分進めた',
      at: Date.now()
    };
    const nextLog = [...(Array.isArray(task.stuckStepLog) ? task.stuckStepLog : []), entry].slice(-8);
    const progressPatch = {
      stuckStepDone: next,
      stuckStepLog: nextLog
    };
    updateTask(patientId, taskId, progressPatch);
    setSuggestion(prev => prev?.task?.id === taskId ? {
      ...prev,
      task: {
        ...prev.task,
        ...progressPatch
      }
    } : prev);
    showToast(next >= goal ? `2分の一歩 ${next}/${goal}。解除できそうです` : `2分の一歩 ${next}/${goal}`);
    if (opts.askNext !== true) return;
    const input = await appPrompt({
      title: next >= goal ? '次の一歩を続ける？' : '次の一歩を置く',
      message: next >= goal ? '解除できそうなら空欄で閉じてOK。まだ分けたいなら、次にできる小さな一歩を書いてください。' : 'いま終えた一歩の次に、2分以内でできることがあれば書いてください。空欄ならここで閉じます。',
      label: '次の一歩',
      defaultValue: '',
      placeholder: '例: 結果を1行メモする / 次に確認する画面を開く',
      confirmText: '次の一歩にする',
      cancelText: 'ここまで'
    });
    const tinyStep = String(input || '').trim();
    if (!tinyStep) return;
    const nextGoal = next >= goal ? next + 1 : goal;
    const nextPatch = {
      status: 'stuck',
      tinyStep,
      stuckStepGoal: nextGoal
    };
    updateTask(patientId, taskId, nextPatch);
    setSuggestion(prev => prev?.task?.id === taskId ? {
      ...prev,
      task: {
        ...prev.task,
        ...nextPatch
      },
      fromStuck: true
    } : prev);
    showToast('次の一歩を置きました');
  };
  const clearDoneTasks = patientId => {
    rememberUndo('完了済みタスク消去');
    setActivePatients(prev => prev.map(p => p.id === patientId ? archivePatientDoneTasks(p, t => t.status === 'done') : p));
  };
  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };
  const requestScheduledNotificationPermission = () => {
    if (!nativeNotificationsAvailable) {
      showToast('予定の端末通知はAndroid版で利用できます');
      return;
    }
    window.dispatchEvent(new CustomEvent('patient-triage-scheduled-events-sync', {
      detail: {
        events: [...nativeScheduledEventPayload(scheduledEvents), ...leaveNativeEvents(leaveActive, Date.now())],
        requestPermission: true
      }
    }));
  };
  // 出る時刻: 今日ぶんだけ有効。time が空なら「今日は決めない」

  const setLeaveTarget = time => {
    leavePermission.current = !!time;
    setNow(Date.now());
    setStats(prev => ({
      ...prev,
      leave: {
        date: todayStr(),
        time: time || '',
        extends: 0,
        nudged: 0
      }
    }));
    if (time) showToast(`🚪 ${time} を今日の締切にしました`);
  };
  const extendLeaveTarget = () => {
    if (!leaveActive) return;
    const next = formatHHMM(Math.max(Date.now(), leaveTargetMs(leaveActive.time, Date.now()) || 0) + LEAVE_EXTEND_MINUTES * 60000);
    setStats(prev => ({
      ...prev,
      leave: {
        ...prev.leave,
        time: next,
        extends: (prev.leave?.extends || 0) + 1,
        prepared: true,
        nudged: 0
      }
    }));
    showToast(`🚪 ${next} まで延長しました`);
  };
  const clearLeaveTarget = () => setStats(prev => {
    const {
      leave,
      ...rest
    } = prev;
    return rest;
  });
  const [stillConfig, setStillConfig] = useState(() => ({ enabled: true, ...loadLocal(STILL_KEY) }));
  useEffect(() => {
    if (!window.Capacitor?.isNativePlatform?.() || loadLocal(STILL_KEY)?.url) return;
    const bridge = window.Capacitor.Plugins?.PeitoriDrive;
    if (!bridge) return;
    bridge.takeStillSetup().then(async ({ url, token }) => {
      if (!url || !token || loadLocal(STILL_KEY)?.url) return;
      const next = { enabled: true, ...loadLocal(STILL_KEY), url, token, generate: false };
      if (!saveLocal(STILL_KEY, next)) return;
      setStillConfig(next);
      const result = await stillRequest(next, 'status');
      if (Number.isFinite(result.reserved)) saveLocal('peitori-still-verified', { month: result.month, reserved: result.reserved, at: Date.now() });
    }).catch(() => {});
  }, []);
  const [stillScene, setStillScene] = useState(null);
  const [, refreshStillDay] = useState(todayStr);
  useEffect(() => {
    const resume = () => { if (!document.hidden) refreshStillDay(todayStr()); };
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('pageshow', resume);
    return () => {
      document.removeEventListener('visibilitychange', resume);
      window.removeEventListener('pageshow', resume);
    };
  }, []);
  const stillDay = todayStr();
  const stillRecords = { ...planner.stillRecords };
  for (const log of endDayLogs) {
    if (log.mode !== 'daily' && log.endedTime) stillRecords[log.date] = { time: log.endedTime, count: log.count };
  }
  useEffect(() => {
    if (!loaded || isDailyMode || isWorkMode || !stillConfig.enabled || stillScene || endDayCelebrate || endDayConfirm ||
        loadLocal('peitori-morning') === stillDay || stillRecords[stillDay]) return;
    const show = () => {
      if (document.hidden || stillDay !== todayStr()) return;
      if (document.querySelector('input:focus, textarea:focus, [contenteditable=true]:focus') ||
          Array.from(document.querySelectorAll('.dialog-bg, [aria-modal="true"]')).some(el => el.getClientRects().length)) {
        clearTimeout(t);
        t = setTimeout(show, 700);
        return;
      }
      if (loadLocal('peitori-morning') === stillDay) return;
      setStillScene(current => current || { date: stillDay, slot: 'am' });
    };
    let t = setTimeout(show, 450);
    document.addEventListener('visibilitychange', show);
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', show); };
  }, [loaded, isDailyMode, isWorkMode, stillDay, stillConfig.enabled, stillScene, endDayCelebrate, endDayConfirm, endDayLogs]);
  const lastPatientEndTime = endDayLogs.filter(log => log && log.date < todayStr() && endDayMode(log.mode) === 'patient' && log.endedTime).sort((a, b) => a.date.localeCompare(b.date)).pop()?.endedTime || '';
  const nowDate = new Date(now);
  const leaveBarVisible = !endedPatientToday && !hearth.duty?.[todayStr()] && (leaveActive ? true : !leaveState && nowDate.getHours() * 60 + nowDate.getMinutes() >= LEAVE_PROMPT_FROM_MINUTES);
  const leaveAt = leaveActive ? leaveTargetMs(leaveActive.time, now) : null;
  const leaveDue = loaded && !!leaveAt && now >= leaveAt && leaveActive.nudged !== 2;
  const dismissLeave = () => setStats(prev => prev.leave?.time === leaveActive?.time ? {
    ...prev, leave: { ...prev.leave, nudged: 2 }
  } : prev);
  useEffect(() => {
    if (!loaded || !leaveAt || leaveActive.nudged === 2) return;
    const tick = () => {
      const ms = Date.now();
      setNow(ms);
      if (document.hidden || leaveActive.date !== todayStr() || ms >= leaveAt) return;
      const left = Math.ceil((leaveAt - ms) / 60000);
      const soon = left <= LEAVE_SOON_MINUTES;
      if (left > 30 || (soon ? leaveActive.nudged === 1 : leaveActive.prepared)) return;
      setStats(prev => prev.leave?.time === leaveActive.time ? {
        ...prev, leave: { ...prev.leave, prepared: true, nudged: soon ? 1 : 0 }
      } : prev);
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: { kind: 'suggest', text: '帰宅まであと' + left + '分。' + (soon ? 'いまの作業を区切って、帰る準備をしましょう。' : '残りの仕事を確認して、明日へ引き継ぐものを決めましょう。') }
      }));
    };
    tick();
    const timers = [30, LEAVE_SOON_MINUTES, 0].map(m => leaveAt - m * 60000 - Date.now())
      .filter(delay => delay > 0).map(delay => setTimeout(tick, delay + 50));
    document.addEventListener('visibilitychange', tick);
    return () => {
      timers.forEach(id => clearTimeout(id));
      document.removeEventListener('visibilitychange', tick);
    };
  }, [loaded, leaveAt, leaveActive?.nudged, leaveActive?.prepared]);
  useEffect(() => {
    if (!loaded || isDailyMode || isWorkMode || !isLunchWindow(new Date())) return;
    const stamp = todayStr();
    if (loadLocal(LUNCH_NUDGE_STORAGE_KEY) === stamp) return;
    const lunchTask = [...generalTasks].filter(task => {
      const minutes = estimateMinutes(task);
      return task.status === 'todo' && !task.closer && minutes >= 1 && minutes <= 10;
    }).sort((a, b) => {
      if (!!a.dueDate !== !!b.dueDate) return a.dueDate ? -1 : 1;
      if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      const estimateDiff = estimateMinutes(a) - estimateMinutes(b);
      if (estimateDiff) return estimateDiff;
      return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0);
    })[0];
    if (!lunchTask) return;
    const t = setTimeout(() => {
      const displayStamp = todayStr();
      if (!isLunchWindow(new Date()) || loadLocal(LUNCH_NUDGE_STORAGE_KEY) === displayStamp) return;
      setSuggestion({
        task: {
          ...lunchTask,
          general: true,
          patientName: 'すきまタスク',
          patientPriority: 'low'
        },
        fromGeneral: true
      });
      saveLocal(LUNCH_NUDGE_STORAGE_KEY, displayStamp);
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'suggest',
          text: `お昼休みに1件どうですか？「${lunchTask.title}」（${estimateMinutes(lunchTask)}分）`,
          pose: 'clipboard'
        }
      }));
    }, 2800);
    return () => clearTimeout(t);
  }, [loaded, isDailyMode, isWorkMode]);
  const mergeEndDayEntries = entries => setEndDayLogs(prev => {
    let next = [...(prev || [])];
    entries.forEach(entry => {
      const mode = endDayMode(entry.mode);
      const existing = next.find(log => log.date === entry.date && endDayMode(log.mode) === mode);
      const merged = normalizeEndDayLog(existing ? {
        ...existing,
        patientTasks: [...(existing.patientTasks || []), ...(entry.patientTasks || [])],
        generalTasks: [...(existing.generalTasks || []), ...(entry.generalTasks || [])],
        events: [...(existing.events || []), ...(entry.events || [])]
      } : entry);
      next = [...next.filter(log => !(log.date === entry.date && endDayMode(log.mode) === mode)), merged];
    });
    return next.sort((a, b) => a.date.localeCompare(b.date) || (a.mode || '').localeCompare(b.mode || ''));
  });
  const sendMissedTasksToLogs = () => {
    const stamp = todayStr();
    const isMissed = item => item && item.status === 'done' && item.completedAt && workdayStrForTimestamp(item.completedAt) < stamp;
    const entries = {};
    const entryFor = date => entries[date] || (entries[date] = {
      id: date,
      date,
      weekStart: weekRangeForDate(date).start,
      createdAt: Date.now(),
      mode: 'mixed',
      count: 0,
      patientTasks: [],
      generalTasks: [],
      events: []
    });
    const collectPatients = source => source.forEach(patient => (patient.tasks || []).filter(isMissed).forEach(task => {
      entryFor(workdayStrForTimestamp(task.completedAt)).patientTasks.push({
        patientName: patient.name,
        title: task.title,
        type: task.type,
        estimate: task.estimate,
        completedAt: task.completedAt
      });
    }));
    const collectClosedPatients = source => source.filter(item => item && item.completedAt && workdayStrForTimestamp(item.completedAt) < stamp).forEach(task => {
      entryFor(workdayStrForTimestamp(task.completedAt)).patientTasks.push({
        patientName: task.patientName,
        title: task.title,
        type: task.type,
        estimate: task.estimate,
        completedAt: task.completedAt
      });
    });
    const collectGeneral = (source, mode) => source.filter(isMissed).forEach(task => {
      entryFor(workdayStrForTimestamp(task.completedAt)).generalTasks.push({
        title: task.title,
        type: task.type,
        estimate: task.estimate,
        mode,
        completedAt: task.completedAt
      });
    });
    collectPatients(patients);
    collectPatients(dailyPatients);
    collectClosedPatients(closedPatientTasks);
    collectGeneral(generalTasks, 'patient');
    collectGeneral(dailyGeneralTasks, 'daily');

    const logs = Object.values(entries);
    if (!logs.length) {
      setMissedEndDayPrompt(null);
      return;
    }
    mergeEndDayEntries(logs);
    setPatients(prev => prev.map(patient => archivePatientDoneTasks(patient, isMissed)));
    setDailyPatients(prev => prev.map(patient => archivePatientDoneTasks(patient, isMissed)));
    setClosedPatientTasks(prev => prev.filter(task => !(task && task.completedAt && workdayStrForTimestamp(task.completedAt) < stamp)));
    setGeneralTasks(prev => prev.filter(task => !isMissed(task)));
    setDailyGeneralTasks(prev => prev.filter(task => !isMissed(task)));
    setMissedEndDayPrompt(null);
    setEndDayLogsOpen(true);
    showToast(`前日までの完了タスク ${logs.reduce((sum, log) => sum + log.patientTasks.length + log.generalTasks.length + log.events.length, 0)}件をログへ送りました`);
  };
  const priorWeekLogs = () => {
    const { start, end } = currentWeekRange();
    return endDayLogs.filter(log => log && (log.date < start || log.date > end));
  };
  const discardPriorWeekLogs = () => {
    setEndDayLogs(prev => pruneEndDayLogs(prev));
    setRolloverLogsPromptOpen(false);
    showToast('先週までのおしまいログを削除しました');
  };
  const copyAndDiscardPriorWeekLogs = async () => {
    const previous = priorWeekLogs();
    const weekStarts = [...new Set(previous.map(log => weekRangeForDate(log.date).start))].sort();
    const text = weekStarts.map(start => formatEndDayLogs(previous, start)).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setEndDayLogs(prev => pruneEndDayLogs(prev));
      setRolloverLogsPromptOpen(false);
      showToast('先週のおしまいログをコピーして削除しました');
    } catch {
      setImportText(text);
      setImportDialog(true);
      setRolloverLogsPromptOpen(false);
      showToast('先週ログを表示しました。確認後に削除してください');
    }
  };
  const requestEndDay = () => {
    if (!doneTaskCount) {
      endDay();
      return;
    }
    setEndDayConfirm(true);
  };
  const endDay = () => {
    const total = doneTaskCount;
    const endedAt = Date.now();
    const endedTime = formatHHMM(endedAt);
    const mode = isDailyMode ? 'daily' : 'patient';
    const actionLabel = endDayActionLabel(mode);
    const logLabel = endDayModeLabel(mode);
    if (!total) {
      showToast(isDailyMode ? '今日はおやすみ前に片づける完了タスクはまだありません。今日はここで休んで大丈夫です。' : '今日はおしまいで片づける完了タスクはまだありません。ここまでの整理だけでも十分です。');
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'idle'
        }
      }));
      return;
    }
    rememberUndo('今日はおしまい');
    const stamp = todayStr();
    const activePatientTasksDone = activePatients.flatMap(p => (p.tasks || []).filter(t => t.status === 'done').map(t => ({
      patientName: p.name,
      title: t.title,
      type: t.type,
      estimate: t.estimate,
      completedAt: t.completedAt || null
    })));
    const patientTasks = isDailyMode ? activePatientTasksDone : [...closedPatientTasks.map(t => ({
      patientName: t.patientName,
      title: t.title,
      type: t.type,
      estimate: t.estimate,
      completedAt: t.completedAt || t.closedAt || null
    })), ...activePatientTasksDone];
    const generalTasksDone = activeGeneralTasks.filter(t => t.status === 'done').map(t => ({
      title: t.title,
      type: t.type,
      estimate: t.estimate,
      mode: isDailyMode ? 'daily' : 'patient',
      completedAt: t.completedAt || null
    }));
    const eventsDone = scheduledEvents.filter(e => e.status === 'done' && (!e.scheduledDate || e.scheduledDate === stamp)).map(e => ({
      id: e.id,
      title: e.title,
      scheduledDate: e.scheduledDate || stamp,
      scheduledTime: e.scheduledTime || '',
      completedAt: e.completedAt || null
    }));
    const entry = {
      id: `${stamp}-${mode}`,
      date: stamp,
      weekStart: currentWeekRange().start,
      createdAt: endedAt,
      endedAt,
      endedTime,
      mode,
      count: patientTasks.length + generalTasksDone.length + eventsDone.length,
      patientTasks,
      generalTasks: generalTasksDone,
      events: eventsDone
    };
    setEndDayLogs(prev => {
      const existing = (prev || []).find(log => log.date === stamp && endDayMode(log.mode) === mode);
      const merged = normalizeEndDayLog(existing ? {
        ...entry,
        patientTasks: [...(existing.patientTasks || []), ...patientTasks],
        generalTasks: [...(existing.generalTasks || []), ...generalTasksDone],
        createdAt: existing.createdAt || entry.createdAt,
        endedAt,
        endedTime,
        events: [...(existing.events || []), ...eventsDone]
      } : entry);
      return [...(prev || []).filter(log => !(log.date === stamp && endDayMode(log.mode) === mode)), merged].sort((a, b) => a.date.localeCompare(b.date) || (a.mode || '').localeCompare(b.mode || ''));
    });
    setEndDayLogsOpen(true);
    setActivePatients(prev => prev.map(p => archivePatientDoneTasks(p, t => t.status === 'done')));
    if (!isDailyMode) setClosedPatientTasks([]);
    setActiveGeneralTasks(prev => prev.filter(t => t.status !== 'done'));
    setScheduledEvents(prev => prev.filter(e => !(e.status === 'done' && (!e.scheduledDate || e.scheduledDate === stamp))));
    if (suggestion?.task?.status === 'done') setSuggestion(null);
    showToast(isDailyMode ? `今日はおやすみ。完了タスク ${total}件を片づけました。` : `${endedTime}に今日はおしまい。完了タスク ${total}件を片づけました。`);
    if (!isDailyMode) {
      const previous = endDayLogs.find(log => log.date === stamp && endDayMode(log.mode) === 'patient');
      const records = { ...stillRecords, [stamp]: { time: endedTime, count: (previous?.count || 0) + entry.count } };
      patchPlanner({ stillRecords: Object.fromEntries(Object.keys(records).sort().slice(-32).map(day => [day, records[day]])) });
      if (stillConfig.enabled) {
        setStillScene({ date: stamp, slot: 'pm' });
        return;
      }
    }
    setEndDayCelebrate({
      count: total,
      endedTime,
      id: endedAt,
      mode,
      actionLabel,
      logLabel
    });
    window.dispatchEvent(new CustomEvent('chibi-coach', {
      detail: { kind: 'endday' }
    }));
    setTimeout(() => setEndDayCelebrate(null), 3800);
  };
  const saveDailyScheduledTask = (id, patch) => {
    rememberUndo(id ? '予定タスク編集' : '予定タスク追加');
    setDailyGeneralTasks(prev => id ? prev.map(task => task.id === id ? { ...task, ...patch } : task) : [...prev, {
      id: uid(), type: 'home', estimate: '5', dailyPriority: 'normal', status: 'todo', createdAt: Date.now(), general: true, ...patch
    }]);
    showToast(isDailyScheduledWaiting({ ...patch, status: 'todo' }) ? '予定タスクを保存しました' : '日常タスクに追加しました');
  };
  const promoteDailyScheduledTask = id => {
    rememberUndo('予定タスク繰り上げ');
    setDailyGeneralTasks(prev => prev.map(task => task.id === id ? { ...task, reservedDate: null, scheduleLeadDays: null } : task));
    setGeneralOpen(true);
    showToast('日常タスクに繰り上げました');
  };
  const removeDailyScheduledTask = id => {
    rememberUndo('予定タスク削除');
    setDailyGeneralTasks(prev => prev.filter(task => task.id !== id));
  };
  const addGeneralTask = () => {
    const title = (generalForm.title || '').trim();
    if (!title) return;
    const task = {
      id: uid(),
      title,
      type: generalForm.type || (isDailyMode ? 'home' : 'docs'),
      estimate: generalForm.estimate || '5',
      dueDate: generalForm.dueDate || null,
      dailyPriority: isDailyMode ? generalForm.dailyPriority || 'normal' : undefined,
      status: 'todo',
      createdAt: Date.now(),
      general: true
    };
    rememberUndo('すきまタスク追加');
    setActiveGeneralTasks(prev => [...prev, task]);
    setGeneralForm(prev => ({
      ...prev,
      title: '',
      dueDate: '',
      dailyPriority: isDailyMode ? prev.dailyPriority || 'normal' : prev.dailyPriority
    }));
    setGeneralOpen(true);
  };
  const addGeneralTasksBulk = (titles, fromInbox = false) => {
    const clean = (titles || []).map(t => String(t || '').trim()).filter(Boolean);
    if (!clean.length) return;
    rememberUndo('まとめて追加', { inbox: fromInbox === true ? planner.inbox : null });
    const now = Date.now();
    const tasks = clean.map((title, i) => ({
      id: uid(),
      title,
      type: generalForm.type || (isDailyMode ? 'home' : 'docs'),
      estimate: generalForm.estimate || '5',
      dueDate: null,
      dailyPriority: isDailyMode ? generalForm.dailyPriority || 'normal' : undefined,
      status: 'todo',
      createdAt: now + i,
      general: true
    }));
    setActiveGeneralTasks(prev => [...prev, ...tasks]);
    setGeneralOpen(true);
    showToast(`${tasks.length}件まとめて追加しました`);
  };
  const addQuickGeneralTask = preset => {
    const task = {
      id: uid(),
      title: preset.title,
      type: preset.type,
      estimate: preset.estimate,
      dueDate: null,
      dailyPriority: isDailyMode ? preset.dailyPriority || 'normal' : undefined,
      status: 'todo',
      createdAt: Date.now(),
      general: true
    };
    rememberUndo('すきまタスク追加');
    setActiveGeneralTasks(prev => [...prev, task]);
    setGeneralOpen(true);
  };
  const updateGeneralTask = (taskId, updates) => {
    if (Object.prototype.hasOwnProperty.call(updates || {}, 'status')) rememberUndo('すきまタスク状態変更');
    if (isDailyMode && updates && updates.status === 'done') {
      const target = activeGeneralTasks.find(t => t.id === taskId);
      if (target) {
        syncLastDoneWithTask(target.title);
        syncHearthWithTask(target.title);
      }
    }
    const patch = { ...withTaskStatusDefaults(updates), touchedAt: Date.now() };
    setActiveGeneralTasks(prev => prev.map(t => t.id === taskId ? {
      ...t,
      ...patch
    } : t));
    if (suggestion?.task?.general && suggestion.task.id === taskId && updates.status === 'done') setSuggestion(null);
  };
  const removeGeneralTask = taskId => {
    rememberUndo('すきまタスク削除');
    setActiveGeneralTasks(prev => prev.filter(t => t.id !== taskId));
    if (suggestion?.task?.general && suggestion.task.id === taskId) setSuggestion(null);
  };
  const clearDoneGeneralTasks = () => {
    rememberUndo('すきま完了済み消去');
    setActiveGeneralTasks(prev => prev.filter(t => t.status !== 'done'));
  };
  const completeGeneralTask = taskId => {
    rememberUndo('すきまタスク完了');
    updateGeneralTask(taskId, {
      status: 'done',
      completedAt: Date.now()
    });
    setStats(prev => {
      const workDate = todayStr();
      const baseCount = prev.date === workDate ? prev.doneToday : 0;
      const nextCount = baseCount + 1;
      const milestone = milestoneForDone(nextCount);
      const nextLifetime = (prev.lifetimeDone || 0) + 1;
      const lifetimeMilestone = lifetimeMilestoneFor(nextLifetime);
      if (milestone && prev.lastMilestone !== milestone) {
        setTimeout(() => {
          showToast(milestoneLineFor(milestone));
          window.dispatchEvent(new CustomEvent('chibi-coach', {
            detail: {
              kind: 'done'
            }
          }));
        }, 260);
      }
      if (lifetimeMilestone && prev.lastLifetimeMilestone !== lifetimeMilestone) {
        setTimeout(() => {
          showToast(lifetimeLineFor(lifetimeMilestone));
          window.dispatchEvent(new CustomEvent('chibi-coach', {
            detail: {
              kind: 'allclear',
              text: lifetimeLineFor(lifetimeMilestone)
            }
          }));
        }, 900);
      }
      return {
        ...prev,
        doneToday: nextCount,
        date: workDate,
        lastMilestone: milestone || prev.lastMilestone || 0,
        lifetimeDone: nextLifetime,
        lastLifetimeMilestone: lifetimeMilestone || prev.lastLifetimeMilestone || 0
      };
    });
  };
  const watchHandledOpsRef = React.useRef(new Set());
  useEffect(() => {
    if (!loaded || !nativeNotificationsAvailable) return;
    const watchPatients = activePatients.filter(patient => patient.role !== 'sub');
    const watchRemaining = watchPatients.reduce((sum, patient) => sum + (patient.tasks || []).filter(task => task.status !== 'done' && !isFutureReserved(task)).length, 0) + openGeneralCount;
    const dispatchWatchState = () => window.dispatchEvent(new CustomEvent('patient-triage-watch-state', {
      detail: buildWatchStatePayload({
        mode: appMode,
        patients: watchPatients,
        generalTasks: activeGeneralTasks,
        doneToday: doneTaskCount,
        remaining: watchRemaining, roundsOff,
        runningTask
      })
    }));
    window.addEventListener('patient-triage-native-ready', dispatchWatchState);
    dispatchWatchState();
    return () => window.removeEventListener('patient-triage-native-ready', dispatchWatchState);
  }, [loaded, nativeNotificationsAvailable, appMode, activePatients, activeGeneralTasks, doneTaskCount, openGeneralCount, runningTask, roundsOff]);
  useEffect(() => {
    if (!loaded || !nativeNotificationsAvailable) return;
    let timer = null;
    const dispatchWidgetState = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        window.dispatchEvent(new CustomEvent('patient-triage-widget-state', {
          detail: buildWidgetStatePayload({
            appMode,
            patients,
            dailyPatients,
            generalTasks,
            dailyGeneralTasks,
            scheduledEvents,
            closedPatientTasks,
            coachCast
          })
        }));
      }, 400);
    };
    window.addEventListener('patient-triage-native-ready', dispatchWidgetState);
    dispatchWidgetState();
    return () => {
      window.removeEventListener('patient-triage-native-ready', dispatchWidgetState);
      if (timer) clearTimeout(timer);
    };
  }, [loaded, nativeNotificationsAvailable, appMode, patients, dailyPatients, generalTasks, dailyGeneralTasks, scheduledEvents, closedPatientTasks, coachCast, scheduleDate]);
  useEffect(() => {
    if (!loaded || !nativeNotificationsAvailable) return;
    const onWatchCommand = (event, skipRounds = false) => {
      const detail = event.detail || {};
      const operationId = String(detail.operationId || '');
      const respond = status => window.dispatchEvent(new CustomEvent('patient-triage-watch-command-result', {
        detail: { operationId, status }
      }));
      if (!operationId) return;
      if (watchHandledOpsRef.current.has(operationId)) {
        respond('already_applied');
        return;
      }
      if (detail.type === 'complete_task') {
        const taskId = String(detail.taskId || '');
        let task;
        if (detail.source === 'general') {
          task = activeGeneralTasks.find(t => t.id === taskId);
          if (!task) { respond('not_found'); return; }
          if (task.status === 'done') {
            watchHandledOpsRef.current.add(operationId);
            respond('already_applied');
            return;
          }
          completeGeneralTask(taskId);
        } else {
          const patientId = String(detail.patientId || '');
          const patient = activePatients.find(p => p.id === patientId);
          task = patient?.tasks.find(t => t.id === taskId);
          if (!task) { respond('not_found'); return; }
          if (task.status === 'done') {
            watchHandledOpsRef.current.add(operationId);
            respond('already_applied');
            return;
          }
          completeTask(patientId, taskId);
        }
        watchHandledOpsRef.current.add(operationId);
        respond('applied');
        return;
      }
      if (detail.type === 'increment_tally') {
        const sessionId = String(detail.sessionId || '');
        if (!sessionId || watchTallySessionId(runningTask) !== sessionId || runningTask?.pausedAt) { respond('rejected'); return; }
        watchHandledOpsRef.current.add(operationId);
        incrementRunning(sessionId);
        respond('applied');
        return;
      }
      if (skipRounds && ['mark_round_checked', 'toggle_round_check'].includes(detail.type)) {
        respond('rejected');
        return;
      }
      if (detail.type === 'mark_round_checked') {
        const patientId = String(detail.patientId || '');
        const patient = patients.find(p => p.id === patientId && isRoundTarget(p));
        if (detail.workday !== todayStr() || !patient) { respond('rejected'); return; }
        // Set rather than toggle: repeat delivery/taps must never undo a round check.
        setPatients(prev => prev.map(p => p.id === patientId ? { ...p, [PATIENT_CHECK_MODES.round.dateField]: todayStr(), [PATIENT_CHECK_MODES.round.atField]: Date.now() } : p));
        watchHandledOpsRef.current.add(operationId);
        respond('applied');
        return;
      }
      if (detail.type === 'toggle_round_check') {
        const patientId = String(detail.patientId || '');
        const patient = activePatients.find(p => p.id === patientId);
        if (!patient) { respond('not_found'); return; }
        toggleChecked('round', patientId);
        watchHandledOpsRef.current.add(operationId);
        respond('applied');
        return;
      }
      respond('rejected');
    };
    const handleCommand = event => onWatchCommand(event, roundsOff);
    window.addEventListener('patient-triage-watch-command', handleCommand);
    return () => window.removeEventListener('patient-triage-watch-command', handleCommand);
  }, [loaded, nativeNotificationsAvailable, activePatients, activeGeneralTasks, patients, runningTask, roundsOff]);
  const addScheduledEvent = () => {
    const title = (scheduledForm.title || '').trim();
    const scheduledTime = scheduledForm.scheduledTime;
    const scheduledDate = scheduledForm.scheduledDate || todayStr();
    if (!title || !scheduledTime) return;
    rememberUndo('予定追加');
    setScheduledEvents(prev => [...prev, {
      id: uid(),
      title,
      scheduledDate,
      scheduledTime,
      reminderMinutes: scheduledReminderMinutes(scheduledForm.reminderMinutes),
      status: 'todo',
      createdAt: Date.now(),
      scheduledEvent: true
    }]);
    setScheduledForm({
      title: '',
      scheduledDate,
      scheduledTime,
      reminderMinutes: scheduledReminderMinutes(scheduledForm.reminderMinutes)
    });
    setScheduledOpen(true);
  };
  const updateScheduledEvent = (eventId, updates) => {
    if (Object.prototype.hasOwnProperty.call(updates || {}, 'status')) rememberUndo('予定状態変更');
    setScheduledEvents(prev => prev.map(e => e.id === eventId ? {
      ...e,
      ...updates
    } : e));
  };
  const removeScheduledEvent = eventId => {
    rememberUndo('予定削除');
    setScheduledEvents(prev => prev.filter(e => e.id !== eventId));
  };
  const clearDoneScheduledEvents = () => {
    rememberUndo('完了済み予定消去');
    setScheduledEvents(prev => prev.filter(e => e.status !== 'done'));
  };
  const addDailyLink = () => {
    const title = (dailyLinkForm.title || '').trim();
    const url = (dailyLinkForm.url || '').trim();
    if (!title || !url) return;
    rememberUndo('リンク追加');
    setDailyLinks(prev => [...prev, {
      id: uid(),
      title,
      url,
      createdAt: Date.now()
    }]);
    setDailyLinkForm({
      title: '',
      url: ''
    });
    setDailyLinksOpen(true);
  };
  const updateDailyLink = (id, updates) => {
    setDailyLinks(prev => prev.map(link => link.id === id ? {
      ...link,
      ...updates
    } : link));
  };
  const removeDailyLink = id => {
    rememberUndo('リンク削除');
    setDailyLinks(prev => prev.filter(link => link.id !== id));
  };  const addPatientLink = () => {
    const title = (patientLinkForm.title || '').trim();
    const url = (patientLinkForm.url || '').trim();
    if (!title || !url) return;
    rememberUndo('ぺいとりリンク追加');
    setPatientLinks(prev => [...prev, {
      id: uid(),
      title,
      url,
      createdAt: Date.now()
    }]);
    setPatientLinkForm({
      title: '',
      url: ''
    });
    setPatientLinksOpen(true);
  };
  const updatePatientLink = (id, updates) => {
    setPatientLinks(prev => prev.map(link => link.id === id ? {
      ...link,
      ...updates
    } : link));
  };
  const removePatientLink = id => {
    rememberUndo('ぺいとりリンク削除');
    setPatientLinks(prev => prev.filter(link => link.id !== id));
  };
  const addLastDoneItem = () => {
    const label = (lastDoneForm.label || '').trim();
    if (!label) return;
    rememberUndo('前回記録項目追加');
    setLastDoneItems(prev => [...prev, {
      id: uid(),
      label,
      lastDone: lastDoneForm.lastDone || '',
      cycle: lastDoneForm.cycle || DEFAULT_LAST_DONE_CYCLE,
      dueDays: normalizeLastDoneDueDays(lastDoneForm.dueDays)
    }]);
    setLastDoneForm({
      label: '',
      lastDone: todayStr(),
      cycle: lastDoneForm.cycle || DEFAULT_LAST_DONE_CYCLE,
      dueDays: ''
    });
    setLastDoneOpen(true);
  };
  const updateLastDoneItem = (id, updates) => {
    setLastDoneItems(prev => prev.map(item => item.id === id ? {
      ...item,
      ...updates
    } : item));
  };
  const removeLastDoneItem = id => {
    rememberUndo('前回記録項目削除');
    setLastDoneItems(prev => prev.filter(item => item.id !== id));
  };
  const markLastDoneToday = id => {
    rememberUndo('前回記録更新');
    setLastDoneItems(prev => prev.map(item => item.id === id ? {
      ...item,
      lastDone: todayStr()
    } : item));
    setLastDoneOpen(true);
  };
  const clearLastDone = id => {
    rememberUndo('前回記録クリア');
    updateLastDoneItem(id, { lastDone: '' });
  };
  const addReward = () => {
    const text = (rewardForm.text || '').trim();
    if (!text) return;
    rememberUndo('ご褒美追加');
    setRewards(prev => [...prev, {
      id: uid(),
      text,
      when: (rewardForm.when || '').trim(),
      createdAt: Date.now()
    }]);
    setRewardForm({
      text: '',
      when: ''
    });
    setRewardsOpen(true);
  };
  const updateReward = (id, updates) => {
    setRewards(prev => prev.map(r => r.id === id ? {
      ...r,
      ...updates
    } : r));
  };
  const removeReward = id => {
    rememberUndo('ご褒美削除');
    setRewards(prev => prev.filter(r => r.id !== id));
  };
  const addPendingPatient = () => {
    const name = (pendingPatientForm.name || '').trim();
    if (!name) return;
    rememberUndo('予兆患者追加');
    setPendingPatients(prev => [...prev, {
      id: uid(),
      name,
      kind: pendingPatientForm.kind || 'cath',
      scheduledDate: pendingPatientForm.scheduledDate || '',
      ward: '',
      priority: 'normal',
      memo: '',
      createdAt: Date.now()
    }]);
    setPendingPatientForm({
      name: '',
      kind: pendingPatientForm.kind || 'cath',
      scheduledDate: ''
    });
    setPendingPatientsOpen(true);
  };
  const updatePendingPatient = (id, updates) => {
    setPendingPatients(prev => prev.map(item => item.id === id ? {
      ...item,
      ...updates
    } : item));
  };
  const removePendingPatient = id => {
    rememberUndo('予兆患者削除');
    setPendingPatients(prev => prev.filter(item => item.id !== id));
  };
  const confirmPromote = (pending, fields) => {
    if (!pending || !fields.name) return;
    const newPatient = {
      id: uid(),
      name: fields.name,
      priority: fields.priority || 'normal',
      ward: fields.ward || '',
      admissionDate: dateStrFromDate(new Date()),
      preDischargeDone: false,
      memo: pending.memo ? `(元: ${kindMeta(pending.kind).label}${pending.scheduledDate ? ' ' + pending.scheduledDate : ''}) ${pending.memo}` : '',
      alerts: { ...DEFAULT_PATIENT_ALERTS },
      medHoldNote: '',
      problems: [],
      tasks: [],
      createdAt: Date.now()
    };
    (fields.templateIds || []).forEach(tid => {
      const tpl = templates.find(t => t.id === tid);
      if (!tpl) return;
      (tpl.items || []).forEach(it => {
        if (!it.title?.trim()) return;
        newPatient.tasks.push({
          id: uid(),
          title: it.title.trim(),
          type: it.type || 'other',
          estimate: it.estimate || '5',
          scheduledTime: null,
          status: 'todo',
          stuckReason: '',
          tinyStep: '',
          createdAt: Date.now()
        });
      });
    });
    rememberUndo('予兆患者を受け持ちに登録');
    setPatients(prev => [...prev, newPatient]);
    setExpandedPatients(prev => ({
      ...prev,
      [newPatient.id]: true
    }));
    setPendingPatients(prev => prev.filter(item => item.id !== pending.id));
    setPromoteTarget(null);
    showToast(`${newPatient.name} を受け持ちに登録しました`);
  };
  // 次の一手の選び方（次の一手・いまここ・低燃費で共通）
  // 1. 時刻超過・今のタスクは必ず先に出す（「あとで」中のものは除く）
  // 2. なければ、直前に完了した患者(30分以内)に残りがあればそこから選ぶ
  // 3. 残りは重み付きのくじ引き。ER・高、時刻が近いもの、着手中を出やすくする
  // 4. 「あとで」を押したタスクはしばらく出にくくする。すきまタスクも控えめな重みで混ぜる
  // 5. 患者ごとの「カルテを書く」も候補に入れ、カルテ → その患者のタスク、の順に出す(時刻超過のタスクだけは先)
  const suggestNext = (lowEnergy = focusMode) => {
    const nowMs = Date.now();
    const recentPatient = lastWorkedPatientRef.current && nowMs - lastWorkedPatientRef.current.at < SAME_PATIENT_BOOST_MS ? lastWorkedPatientRef.current.id : '';
    const chartPool = chartTasks.map(t => chartSnoozeRef.current[t.patientId] ? {
      ...t,
      snoozedAt: chartSnoozeRef.current[t.patientId]
    } : t);
    let patientPool = [...chartPool, ...flatTasks.filter(t => (t.status === 'todo' || t.status === 'doing') && !t.patientPlanned && !isFutureReserved(t))];
    if (erOnly) patientPool = patientPool.filter(t => t.patientPriority === 'er');
    if (wardOnly) patientPool = patientPool.filter(t => t.patientPriority !== 'er');
    let generalPool = erOnly ? [] : activeGeneralTasks.filter(t => t.status === 'todo' || t.status === 'doing');
    // 締めタスク(closer)は他のタスクが残っているうちは提案しない
    const generalNonCloser = generalPool.filter(t => !t.closer);
    if (generalNonCloser.length || patientPool.length) generalPool = generalNonCloser;
    let items = [...patientPool.map(task => ({
      task,
      general: false
    })), ...generalPool.map(task => ({
      task,
      general: true
    }))];
    if (lowEnergy) {
      const urgent = items.filter(({
        task,
        general
      }) => task.status === 'doing' || !general && task.patientPriority === 'er' || general && task.dueDate && task.dueDate <= todayStr() || ['past', 'now'].includes(timeStatus(task.scheduledTime, now)));
      if (urgent.length) items = urgent;
    }
    if (suggestion?.task?.id && items.length > 1) {
      const alternates = items.filter(({
        task,
        general
      }) => !(task.id === suggestion.task.id && general === !!suggestion.fromGeneral));
      if (alternates.length) items = alternates;
    }
    const critical = items.filter(({
      task
    }) => !isTaskSnoozed(task, nowMs) && ['past', 'now'].includes(timeStatus(task.scheduledTime, now)));
    if (critical.length) items = critical;else if (recentPatient) {
      // 同じ患者のタスクは続けてやれることが多いので、直前に完了した患者に残りがあればそこから選ぶ
      const samePatient = items.filter(({
        task,
        general
      }) => !general && task.patientId === recentPatient && !isTaskSnoozed(task, nowMs));
      if (samePatient.length) items = samePatient;
    }
    if (!items.length) {
      setSuggestion({
        empty: true
      });
      return;
    }
    const scheduleWeight = task => {
      const ts = timeStatus(task.scheduledTime, now);
      return ts === 'past' ? 3.5 : ts === 'now' ? 3.0 : ts === 'soon' ? 2.2 : ts === 'upcoming' ? 1.4 : 1.0;
    };
    const weights = items.map(({
      task: t,
      general
    }) => {
      const snoozeW = isTaskSnoozed(t, nowMs) ? 0.15 : 1;
      if (general) {
        const estW = {
          '2': 1.7,
          '5': 1.25,
          '10': 1.1,
          '15': 1.0,
          '30': 0.7
        }[t.estimate] || 1;
        const stateW = t.status === 'doing' ? 1.9 : 1.0;
        const priorityW = isDailyMode ? DAILY_TASK_PRIORITIES.find(p => p.id === t.dailyPriority)?.weight || 1 : 1;
        const dueW = t.dueDate && t.dueDate <= todayStr() ? 1.8 : 1;
        // 患者タスクがある間は控えめに混ぜる(でいとりでは日常タスクが本体なので同格)
        const mixW = isDailyMode || !patientPool.length ? 1 : 0.35;
        return estW * stateW * priorityW * dueW * scheduleWeight(t) * mixW * snoozeW;
      }
      const estW = {
        '2': 1.6,
        '5': 1.2,
        '15': 1.0,
        '30': 0.7
      }[t.estimate] || 1;
      const stateW = t.status === 'doing' ? 1.8 : 1.0;
      const priW = t.patientPriority === 'er' ? 3.0 : t.patientPriority === 'high' ? 2.2 : t.patientPriority === 'low' ? 0.55 : t.patientPriority === 'planned' ? 0.15 : 1.0;
      return estW * stateW * priW * scheduleWeight(t) * snoozeW;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total,
      pick = items[items.length - 1];
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        pick = items[i];
        break;
      }
    }
    // カルテを開く → 書く → その患者のタスク、の順にしたいので、患者のタスクを引いたら先にその患者のカルテを出す
    // (時刻超過のタスクは待たせない。「別の」で外したカルテは候補から抜けているので戻ってこない)
    if (!critical.length && !pick.general && !pick.task.chartTask) {
      const chartFirst = items.find(({
        task,
        general
      }) => !general && task.chartTask && task.patientId === pick.task.patientId && !isTaskSnoozed(task, nowMs));
      if (chartFirst) pick = chartFirst;
    }
    if (pick.general) {
      setSuggestion({
        task: {
          ...pick.task,
          general: true,
          patientName: 'すきまタスク',
          patientPriority: 'low'
        },
        fromGeneral: true
      });
      return;
    }
    setSuggestion({
      task: pick.task
    });
  };
  // 「あとで」: 今日中にやるが今は進められないタスクを、しばらく候補に出にくくする
  const snoozeSuggestedTask = () => {
    const task = suggestion?.task;
    if (!task || suggestion.fromStuck) return;
    if (task.chartTask) {
      // カルテは保存先のタスクが無いので、「あとで」はこの画面を開いている間だけ覚えておく
      chartSnoozeRef.current = {
        ...chartSnoozeRef.current,
        [task.patientId]: Date.now()
      };
      return;
    }
    if (suggestion.fromGeneral) updateGeneralTask(task.id, {
      snoozedAt: Date.now()
    });else updateTask(task.patientId, task.id, {
      snoozedAt: Date.now()
    });
  };
  const suggestFromStuck = () => {
    if (!stuckTasks.length) return;
    setSuggestion({
      task: stuckTasks[Math.floor(Math.random() * stuckTasks.length)],
      fromStuck: true
    });
    // 表示を一種類にそろえるため、詰まりタスクも「いまここ」で照らす
    if (!isWorkMode) {
      setFocusMode(false);
      setLowEnergyNeedsNext(false);
      setPatientEnergyMode(false);
      setSpotlightMode(true);
    }
  };
  const toggleLowEnergyMode = () => {
    if (focusMode) {
      setFocusMode(false);
      setLowEnergyNeedsNext(false);
      return;
    }
    setPatientEnergyMode(false);
    setSpotlightMode(false);
    setFocusMode(true);
    suggestNext(true);
  };
  // いまここモード: 一覧は消さずに、次の一手の患者だけを照らして他を薄くする
  const toggleSpotlightMode = () => {
    if (spotlightMode) {
      setSpotlightMode(false);
      setSuggestion(null);
      return;
    }
    setFocusMode(false);
    setLowEnergyNeedsNext(false);
    setPatientEnergyMode(false);
    setSpotlightMode(true);
    suggestNext(false);
  };
  const togglePatientEnergyMode = () => {
    if (patientEnergyMode) {
      setPatientEnergyMode(false);
      return;
    }
    setSpotlightMode(false);
    setFocusMode(false);
    setLowEnergyNeedsNext(false);
    setSuggestion(null);
    setPatientEnergyMode(true);
  };
  const willClearSuggestedTasks = () => {
    if (!suggestion?.task) return false;
    const visibleTaskPool = erOnly && !isDailyMode ? flatTasks.filter(task => task.patientPriority === 'er') : wardOnly && !isDailyMode ? flatTasks.filter(task => task.patientPriority !== 'er') : flatTasks;
    const remainingPatients = visibleTaskPool.filter(task => isActionableTask(task) && !(task.id === suggestion.task.id && task.patientId === suggestion.task.patientId)).length;
    const remainingGeneral = activeGeneralTasks.filter(task => isActionableTask(task) && !(suggestion.fromGeneral && task.id === suggestion.task.id)).length;
    const remainingCharts = chartTasks.filter(task => task.id !== suggestion.task.id && (!erOnly || task.patientPriority === 'er')).length;
    return remainingPatients + remainingCharts + (erOnly && !isDailyMode ? 0 : remainingGeneral) === 0;
  };
  const celebrateSuggestedClear = clear => {
    if (!clear) return;
    setTimeout(() => window.dispatchEvent(new CustomEvent('chibi-coach', {
      detail: {
        kind: 'allclear'
      }
    })), 280);
  };
  const completeSuggestedStep = async () => {
    if (!suggestion?.task) return;
    if (suggestion.fromStuck) {
      await advanceStuckStep(suggestion.task.patientId, suggestion.task.id, {
        askNext: true
      });
      return;
    }
    const clear = willClearSuggestedTasks();
    if (suggestion.fromGeneral) completeGeneralTask(suggestion.task.id);else completeTask(suggestion.task.patientId, suggestion.task.id);
    celebrateSuggestedClear(clear);
    if (focusMode) setLowEnergyNeedsNext(true);
  };
  const completeSuggestedTask = () => {
    if (!suggestion?.task) return;
    const clear = willClearSuggestedTasks();
    if (suggestion.fromGeneral) completeGeneralTask(suggestion.task.id);else completeTask(suggestion.task.patientId, suggestion.task.id);
    celebrateSuggestedClear(clear);
    if (focusMode) setLowEnergyNeedsNext(true);
  };
  const dismissSuggestion = () => {
    if (!focusMode) {
      setSuggestion(null);
      return;
    }
    if (suggestion?.empty) {
      setFocusMode(false);
      setSuggestion(null);
      return;
    }
    suggestNext();
  };
  useEffect(() => {
    if (!focusMode || !lowEnergyNeedsNext) return;
    setLowEnergyNeedsNext(false);
    suggestNext();
  }, [focusMode, lowEnergyNeedsNext, flatTasks, activeGeneralTasks]);
  // 低燃費の入口は外したので、低燃費のまま保存されていたら「いまここ」として復帰する。保存時と同じモードのときだけ。
  useEffect(() => {
    if (!loaded) return;
    const saved = loadLocal(FOCUS_MODE_STORAGE_KEY);
    if (!saved?.on || saved.mode !== appMode || isWorkMode) return;
    setSpotlightMode(true);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    saveLocal(FOCUS_MODE_STORAGE_KEY, focusMode ? {
      on: true,
      mode: appMode
    } : null);
  }, [loaded, focusMode, appMode]);
  const spotlightActive = spotlightMode && !isWorkMode;
  const jumpToSpotlight = behavior => {
    const card = document.getElementById(`patient-card-${spotlightPatientId}`);
    if (!card || !spotlightPatientId) return;
    const bar = document.querySelector('[aria-label="いまここ"][role="region"]');
    card.style.scrollMarginTop = ((bar?.offsetHeight || 100) + 20) + 'px';
    card.scrollIntoView({ behavior, block: 'start' });
  };
  const spotlightPatientId = spotlightActive && suggestion?.task && !suggestion.fromGeneral ? suggestion.task.patientId : '';
  const spotlightTaskId = spotlightActive && suggestion?.task ? suggestion.task.id : '';
  // 照らしているタスクが完了・保留・削除されたら、次の一手を自動で選び直す
  useEffect(() => {
    if (!spotlightActive || suggestion?.empty) return;
    const task = suggestion?.task;
    const live = !task ? null : suggestion.fromGeneral ? activeGeneralTasks.find(t => t.id === task.id) : task.chartTask ? chartTasks.find(t => t.id === task.id) : flatTasks.find(t => t.id === task.id && t.patientId === task.patientId);
    if (live && ['todo', 'doing', 'stuck'].includes(live.status)) return;
    suggestNext(false);
  }, [spotlightActive, suggestion, flatTasks, chartTasks, activeGeneralTasks]);
  useEffect(() => {
    if (!spotlightPatientId) return;
    setActiveExpandedPatients(prev => prev[spotlightPatientId] ? prev : {
      ...prev,
      [spotlightPatientId]: true
    });
    const timer = setTimeout(() => {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      jumpToSpotlight(reduce ? 'auto' : 'smooth');
    }, 80);
    return () => clearTimeout(timer);
  }, [spotlightPatientId, spotlightTaskId]);
  useEffect(() => {
    if (!loaded || isWorkMode) return;
    const saved = loadLocal(SPOTLIGHT_MODE_STORAGE_KEY);
    if (saved?.on && saved.mode === appMode) setSpotlightMode(true);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    saveLocal(SPOTLIGHT_MODE_STORAGE_KEY, spotlightMode ? {
      on: true,
      mode: appMode
    } : null);
  }, [loaded, spotlightMode, appMode]);
  useEffect(() => {
    if (!loaded || isDailyMode || isWorkMode) return;
    const saved = loadLocal(PATIENT_ENERGY_MODE_STORAGE_KEY);
    if (!saved?.on) return;
    setEnergyPatientId(saved.patientId || '');
    setPatientEnergyMode(true);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    saveLocal(PATIENT_ENERGY_MODE_STORAGE_KEY, patientEnergyMode ? {
      on: true,
      patientId: energyPatientId
    } : null);
  }, [loaded, patientEnergyMode, energyPatientId]);
  useEffect(() => {
    if (isDailyMode || isWorkMode) setPatientEnergyMode(false);
  }, [isDailyMode, isWorkMode]);
  const showFinishEstimate = () => {
    const remaining = [...remainingPatientTasks, ...remainingGeneralTasks];
    const count = remaining.length;
    if (isDailyMode) {
      const taskMinutes = remaining.reduce((sum, task) => sum + estimateMinutes(task), 0);
      const untilMidnight = minutesUntilNextMidnight(new Date());
      const freeMinutes = Math.max(0, untilMidnight - taskMinutes);
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'estimate',
          estimate: {
            mode: 'daily',
            count,
            duration: formatDuration(taskMinutes),
            freeDuration: formatDuration(freeMinutes),
            untilMidnight: formatDuration(untilMidnight)
          }
        }
      }));
      return;
    }
    if (!count) {
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'estimate',
          estimate: {
            count: 0,
            duration: '0\u5206',
            finishTime: ''
          }
        }
      }));
      return;
    }
    const totalMinutes = remainingMinutes;
    const finishAt = new Date(Date.now() + totalMinutes * 60000);
    window.dispatchEvent(new CustomEvent('chibi-coach', {
      detail: {
        kind: 'estimate',
        estimate: {
          count,
          duration: formatDuration(totalMinutes),
          finishTime: formatClock(finishAt)
        }
      }
    }));
  };
  const applyTemplate = (patientId, template) => {
    const newTasks = template.items.filter(i => i.title?.trim()).map(i => ({
      id: uid(),
      title: i.title.trim(),
      type: i.type || 'other',
      estimate: i.estimate || '5',
      scheduledTime: null,
      status: 'todo',
      stuckReason: '',
      tinyStep: '',
      createdAt: Date.now()
    }));
    if (!newTasks.length) {
      showToast('テンプレートが空です');
      return;
    }
    setActivePatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      tasks: [...p.tasks, ...newTasks]
    } : p));
    setActiveExpandedPatients(prev => ({
      ...prev,
      [patientId]: true
    }));
    showToast(`「${template.name}」${newTasks.length}件追加`);
  };
  const applyDailyTaskSet = set => {
    const newTasks = (set.items || []).filter(i => i.title?.trim()).map(i => ({
      id: uid(),
      title: i.title.trim(),
      type: i.type || 'home',
      estimate: i.estimate || '5',
      dailyPriority: i.dailyPriority || 'normal',
      dueDate: '',
      status: 'todo',
      createdAt: Date.now(),
      general: true
    }));
    if (!newTasks.length) {
      showToast('セットが空です');
      return;
    }
    rememberUndo('でいとりセット展開');
    setDailyGeneralTasks(prev => [...prev, ...newTasks]);
    setGeneralOpen(true);
    showToast(`「${set.name}」${newTasks.length}件追加`);
  };  const updateTemplate = (id, updates) => setTemplates(prev => prev.map(t => t.id === id ? {
    ...t,
    ...updates
  } : t));
  const deleteTemplate = async id => {
    if (await appConfirm({
      title: 'テンプレートを削除',
      message: 'このテンプレートを削除しますか?',
      confirmText: '削除する',
      danger: true
    })) setTemplates(prev => prev.filter(t => t.id !== id));
  };
  const addTemplate = async () => {
    const name = await appPrompt({
      title: '新しいセット',
      label: '新しいセットの名前',
      confirmText: '作成'
    });
    if (name?.trim()) setTemplates(prev => [...prev, {
      id: uid(),
      name: name.trim(),
      items: []
    }]);
  };
  const addTemplateItem = tid => setTemplates(prev => prev.map(t => t.id === tid ? {
    ...t,
    items: [...t.items, {
      title: '',
      type: 'other',
      estimate: '5'
    }]
  } : t));
  const updateTemplateItem = (tid, idx, upd) => setTemplates(prev => prev.map(t => t.id === tid ? {
    ...t,
    items: t.items.map((it, i) => i === idx ? {
      ...it,
      ...upd
    } : it)
  } : t));
  const removeTemplateItem = (tid, idx) => setTemplates(prev => prev.map(t => t.id === tid ? {
    ...t,
    items: t.items.filter((_, i) => i !== idx)
  } : t));
  const moveTemplate = (id, target) => {
    rememberUndo('ぺいとりセット並べ替え');
    setTemplates(prev => {
      const fromIndex = prev.findIndex(template => template.id === id);
      const toIndex = typeof target === 'number' ? fromIndex + target : prev.findIndex(template => template.id === target);
      return moveArrayItem(prev, fromIndex, toIndex);
    });
  };
  const moveTemplateItem = (id, fromIndex, toIndex) => {
    rememberUndo('ぺいとりセット項目並べ替え');
    setTemplates(prev => prev.map(template => template.id === id ? {
      ...template,
      items: moveArrayItem(template.items || [], fromIndex, toIndex)
    } : template));
  };
  const addQuickPreset = mode => {
    rememberUndo('よく使う項目追加');
    const item = mode === 'daily' ? {
      id: uid(),
      title: '新しい項目',
      type: 'home',
      estimate: '5',
      dailyPriority: 'normal'
    } : mode === 'patient' ? {
      id: uid(),
      title: '新しい項目',
      type: 'chart',
      estimate: '5'
    } : {
      id: uid(),
      title: '新しい項目',
      type: 'docs',
      estimate: '5'
    };
    if (mode === 'daily') setQuickDailyPresets(prev => [...prev, item]);else if (mode === 'patient') setQuickPatientPresets(prev => [...prev, item]);else setQuickGeneralPresets(prev => [...prev, item]);
  };
  const updateQuickPreset = (mode, idx, updates) => {
    const setter = mode === 'daily' ? setQuickDailyPresets : mode === 'patient' ? setQuickPatientPresets : setQuickGeneralPresets;
    setter(prev => prev.map((item, i) => i === idx ? {
      ...item,
      ...updates
    } : item));
  };
  const removeQuickPreset = (mode, idx) => {
    rememberUndo('よく使う項目削除');
    const setter = mode === 'daily' ? setQuickDailyPresets : mode === 'patient' ? setQuickPatientPresets : setQuickGeneralPresets;
    setter(prev => prev.filter((_, i) => i !== idx));
  };
  const addDailyTaskSet = () => {
    rememberUndo('でいとりセット追加');
    setDailyTaskSets(prev => [...prev, {
      id: uid(),
      name: '新しいセット',
      items: []
    }]);
  };
  const updateDailyTaskSet = (id, updates) => {
    setDailyTaskSets(prev => prev.map(set => set.id === id ? { ...set, ...updates } : set));
  };
  const removeDailyTaskSet = id => {
    rememberUndo('でいとりセット削除');
    setDailyTaskSets(prev => prev.filter(set => set.id !== id));
  };
  const addDailyTaskSetItem = id => {
    setDailyTaskSets(prev => prev.map(set => set.id === id ? {
      ...set,
      items: [...(set.items || []), {
        title: '',
        type: 'home',
        estimate: '5',
        dailyPriority: 'normal'
      }]
    } : set));
  };
  const updateDailyTaskSetItem = (id, idx, updates) => {
    setDailyTaskSets(prev => prev.map(set => set.id === id ? {
      ...set,
      items: (set.items || []).map((item, i) => i === idx ? { ...item, ...updates } : item)
    } : set));
  };
  const removeDailyTaskSetItem = (id, idx) => {
    setDailyTaskSets(prev => prev.map(set => set.id === id ? {
      ...set,
      items: (set.items || []).filter((_, i) => i !== idx)
    } : set));
  };
  const moveDailyTaskSet = (id, target) => {
    rememberUndo('でいとりセット並べ替え');
    setDailyTaskSets(prev => {
      const fromIndex = prev.findIndex(set => set.id === id);
      const toIndex = typeof target === 'number' ? fromIndex + target : prev.findIndex(set => set.id === target);
      return moveArrayItem(prev, fromIndex, toIndex);
    });
  };
  const moveDailyTaskSetItem = (id, fromIndex, toIndex) => {
    rememberUndo('でいとりセット項目並べ替え');
    setDailyTaskSets(prev => prev.map(set => set.id === id ? {
      ...set,
      items: moveArrayItem(set.items || [], fromIndex, toIndex)
    } : set));
  };
  const addRoutinePreset = () => {
    rememberUndo('固定項目追加');
    setRoutinePresets(prev => [...prev, {
      id: uid(),
      kind: 'task',
      mode: isDailyMode ? 'daily' : 'patient',
      title: '新しい固定項目',
      type: isDailyMode ? 'home' : 'docs',
      estimate: '5',
      dailyPriority: 'normal',
      scheduledTime: '09:00',
      weekdays: [1, 2, 3, 4, 5]
    }]);
  };
  const updateRoutinePreset = (id, updates) => {
    setRoutinePresets(prev => prev.map(item => item.id === id ? {
      ...item,
      ...updates
    } : item));
  };
  const removeRoutinePreset = id => {
    rememberUndo('固定項目削除');
    setRoutinePresets(prev => prev.filter(item => item.id !== id));
  };
  const applyTodayRoutines = () => {
    const day = currentWorkday().getDay();
    const matched = routinePresets.filter(item => (item.weekdays || []).includes(day) && item.title?.trim());
    if (!matched.length) {
      showToast('今日に該当する固定項目はありません');
      return;
    }
    rememberUndo('固定項目一括登録');
    const stamp = todayStr();
    const newPatientTasks = [];
    const newDailyTasks = [];
    const newEvents = [];
    matched.forEach(item => {
      if (item.kind === 'event') {
        newEvents.push({
          id: uid(),
          title: item.title.trim(),
          scheduledDate: stamp,
          scheduledTime: item.scheduledTime || '09:00',
          status: 'todo',
          createdAt: Date.now(),
          routineId: item.id,
          routineDate: stamp,
          scheduledEvent: true
        });
      } else {
        const task = {
          id: uid(),
          title: item.title.trim(),
          type: item.type || (item.mode === 'daily' ? 'home' : 'docs'),
          estimate: item.estimate || '5',
          dailyPriority: item.mode === 'daily' ? item.dailyPriority || 'normal' : undefined,
          dueDate: null,
          status: 'todo',
          createdAt: Date.now(),
          general: true,
          closer: item.closer === true || undefined,
          routineId: item.id,
          routineDate: stamp
        };
        if (item.mode === 'daily') newDailyTasks.push(task);else newPatientTasks.push(task);
      }
    });
    if (newPatientTasks.length) setGeneralTasks(prev => [...prev, ...newPatientTasks]);
    if (newDailyTasks.length) setDailyGeneralTasks(prev => [...prev, ...newDailyTasks]);
    if (newEvents.length) setScheduledEvents(prev => [...prev, ...newEvents]);
    showToast(`固定項目を${matched.length}件入れました`);
  };
  const setGasConfig = cfg => {
    const prev = normalizeGasConfig(gasConfig);
    const next = normalizeGasConfig(cfg);
    setGasConfigState(cfg);
    saveGasConfig(cfg);
    // 接続先が変わったら、前の接続先の版番号や競合を持ち越さない
    if (prev.url !== next.url || prev.secret !== next.secret) updateGasSync({
      revision: null,
      storage: null,
      conflict: null
    });
  };
  const buildPayload = (opts = {}) => {
    const payload = {
    updatedAt: Date.now(),
    patients,
    stats,
    templates,
    quickPatientPresets,
    quickGeneralPresets,
    exchange,
    planner,
    chartMinutes,
    quickDailyPresets,
    dailyTaskSets,
    routinePresets,
    dailyLinks,
    patientLinks,
    closedPatientTasks,
    lastDoneItems,
    endDayLogs,
    rewards,
    pendingPatients,
    generalTasks,
    dailyPatients,
    dailyGeneralTasks,
    scheduledEvents,
    workModeEnabled,
    workItems,
    ntfySettings,
    coachCast,
    examCheckPrompt,
    runningPresets,
    caseMemos,
    hearth,
    version: 12
    };
    return opts.forGas ? compactPayloadForGas(payload) : payload;
  };
  const gasDriveStorage = gasSync.storage === 'drive';
  const gasPayloadBytes = jsonByteLength({
    secret: gasConfig.secret || '',
    data: buildPayload({ forGas: !gasDriveStorage })
  });
  const localPayloadBytes = jsonByteLength(buildPayload());
  const gasNeedsChunkedStore = !gasDriveStorage && gasPayloadBytes > GAS_NEAR_LIMIT_BYTES;
  // データ復元の唯一の入口。初期ロード(withDefaults:true)・インポート・GAS pull・バックアップ復元が共用する。
  // withDefaults: 欠けている項目を初期値に戻す(初期ロード用)。falseなら欠けている項目は現状維持。
  const applyPayload = (parsed, opts = {}) => {
    const withDefaults = opts.withDefaults === true;
    const hasPatients = Array.isArray(parsed?.patients);
    if (!parsed || (!hasPatients && !withDefaults)) return false;
    const apply = (setter, value, fallback) => {
      if (Array.isArray(value)) setter(value);else if (withDefaults) setter(fallback);
    };
    apply(setPatients, parsed.patients, []);
    if (parsed.stats?.date === todayStr()) setStats(parsed.stats);else if (parsed.stats) setStats(prev => ({
      ...prev,
      lifetimeDone: parsed.stats.lifetimeDone || 0,
      lastLifetimeMilestone: parsed.stats.lastLifetimeMilestone || 0
    }));
    apply(setTemplates, parsed.templates, DEFAULT_TEMPLATES);
    apply(setQuickPatientPresets, Array.isArray(parsed.quickPatientPresets) ? parsed.quickPatientPresets : parsed.quickGeneralPresets, QUICK_PATIENT_TASKS);
    apply(setQuickGeneralPresets, parsed.quickGeneralPresets, QUICK_GENERAL_TASKS);
    if (parsed.exchange || withDefaults) setExchange(restoreExchange(parsed.exchange));
    if (parsed.planner || withDefaults) setPlanner(normalizePlanner(parsed.planner));
    if (chartMinuteOptions.includes(parsed.chartMinutes)) setChartMinutes(parsed.chartMinutes);
    else if (withDefaults) setChartMinutes('3');
    apply(setQuickDailyPresets, parsed.quickDailyPresets, QUICK_DAILY_TASKS);
    apply(setDailyTaskSets, parsed.dailyTaskSets, DEFAULT_DAILY_TASK_SETS);
    apply(setRoutinePresets, parsed.routinePresets, DEFAULT_ROUTINE_PRESETS);
    apply(setDailyLinks, parsed.dailyLinks, []);
    apply(setPatientLinks, parsed.patientLinks, []);
    apply(setClosedPatientTasks, parsed.closedPatientTasks, []);
    apply(setLastDoneItems, parsed.lastDoneItems, DEFAULT_LAST_DONE_ITEMS);
    apply(setEndDayLogs, parsed.endDayLogs, []);
    apply(setRewards, parsed.rewards, []);
    apply(setPendingPatients, parsed.pendingPatients, []);
    apply(setGeneralTasks, parsed.generalTasks, []);
    apply(setDailyPatients, parsed.dailyPatients, []);
    apply(setDailyGeneralTasks, parsed.dailyGeneralTasks, []);
    apply(setScheduledEvents, parsed.scheduledEvents, []);
    if (parsed.ntfySettings && typeof parsed.ntfySettings === 'object') setNtfySettings(normalizeNtfySettings(parsed.ntfySettings));else if (withDefaults) setNtfySettings(normalizeNtfySettings());
    setWorkModeEnabled(parsed.workModeEnabled === true || parsed.bossModeEnabled === true);
    if (parsed.coachCast && typeof parsed.coachCast === 'object') setCoachCast(normalizeCoachCast(parsed.coachCast));else if (withDefaults) setCoachCast(normalizeCoachCast(loadLocal(COACH_CAST_STORAGE_KEY)));
    if (parsed.examCheckPrompt && typeof parsed.examCheckPrompt === 'object') setExamCheckPrompt(normalizeExamCheckPrompt(parsed.examCheckPrompt));else if (withDefaults) setExamCheckPrompt(normalizeExamCheckPrompt());
    if (parsed.runningPresets && typeof parsed.runningPresets === 'object') setRunningPresets(normalizeRunningPresets(parsed.runningPresets));else if (withDefaults) setRunningPresets(DEFAULT_RUNNING_PRESETS);
    apply(setCaseMemos, Array.isArray(parsed.caseMemos) ? normalizeCaseMemos(parsed.caseMemos) : undefined, []);
    if (parsed.hearth && typeof parsed.hearth === 'object') setHearth(normalizeHearth(parsed.hearth));else if (withDefaults) setHearth(normalizeHearth());
    const workSource = Array.isArray(parsed.workItems) ? parsed.workItems : Array.isArray(parsed.bosses) ? parsed.bosses : null;
    if (workSource) setWorkItems(workSource.map(normalizeWorkItem));else if (withDefaults) setWorkItems([]);
    return true;
  };
  const restoreBackup = async key => {
    const parsed = loadLocal(key);
    if (!parsed || !Array.isArray(parsed.patients)) {
      showToast('バックアップを読み込めませんでした');
      return;
    }
    const label = key.slice(BACKUP_KEY_PREFIX.length);
    if (!(await appConfirm({
      title: 'バックアップを復元',
      message: `${label} 時点のバックアップに戻します。\n現在のデータは上書きされます。続行しますか?`,
      confirmText: '復元する',
      danger: true
    }))) return;
    rememberUndo('バックアップ復元');
    applyPayload(parsed);
    showToast(`${label} のバックアップを復元しました ✓`);
  };
  // ---------------------------------------------------------------- GAS同期
  // 送信: 版番号つきで送る。競合なら止めて確認、失敗なら間隔を空けて自動で再送する
  const pushGasNow = async (reason = 'auto', {
    force = false
  } = {}) => {
    const cfg = gasConfig;
    const manual = reason === 'manual';
    if (!cfg.url || !cfg.secret) {
      if (manual) showToast('GAS URLとシークレットを設定してください');
      return;
    }
    const sync = gasSyncRef.current;
    if (sync.conflict && !force) {
      setGasStatus('conflict');
      if (manual) setGasConflictOpen(true);
      return;
    }
    if (!manual && !force && !sync.dirty) return;
    if (gasPushInFlightRef.current) {
      gasPushQueuedRef.current = true;
      return;
    }
    clearTimeout(gasRetryTimerRef.current);
    gasPushInFlightRef.current = true;
    const sentSeq = gasChangeSeqRef.current;
    setGasStatus('syncing');
    try {
      const drive = sync.storage === 'drive';
      const payload = drive ? buildPayload() : buildPayload({ forGas: true });
      if (!drive && manual) {
        const bodyBytes = jsonByteLength({ secret: cfg.secret, data: payload });
        if (bodyBytes > GAS_TOTAL_SAFE_BYTES) showToast(`GAS同期データが大きめです (${formatBytes(bodyBytes)})。GASをドライブ保存版に切り替えると上限がなくなります`);
      }
      const extra = {
        deviceId: sync.deviceId,
        deviceLabel: gasDeviceLabel()
      };
      // 上書き時は必ず古い版として送り、GAS側で上書き前の内容を控えに残させる
      if (force) {
        extra.force = true;
        extra.baseRevision = sync.revision ?? -1;
      } else if (drive && sync.revision != null) {
        extra.baseRevision = sync.revision;
      }
      updateGasSync(prev => ({
        pendingPush: nextGasPendingPush(prev.pendingPush, typeof extra.baseRevision === 'number' ? extra.baseRevision : null, Date.now())
      }));
      const r = await gasFetch(cfg, payload, extra, {
        allowBlind: !drive
      });
      if (r.conflict) {
        if (reason !== 'own-retry' && isOwnLostGasWrite(gasSyncRef.current, r)) {
          // 前回の送信はGASに届いていたが、応答を受け取れなかっただけ。版を合わせて送り直す
          updateGasSync({
            storage: 'drive',
            revision: r.revision,
            conflict: null,
            pendingPush: null
          });
          gasOwnRetryRef.current = true;
          gasPushQueuedRef.current = true;
          gasRetryCountRef.current = 0;
          return;
        }
        updateGasSync({
          storage: 'drive',
          pendingPush: null,
          conflict: {
            revision: r.revision,
            updatedAt: r.updatedAt,
            updatedBy: r.updatedBy,
            deviceId: r.deviceId
          }
        });
        setGasStatus('conflict');
        setGasConflictOpen(true);
        return;
      }
      if (!r.ok) throw new Error(r.error || 'unknown');
      gasRetryCountRef.current = 0;
      const stillDirty = gasChangeSeqRef.current !== sentSeq;
      updateGasSync(prev => ({
        revision: r.revision != null ? r.revision : r.unverified ? prev.revision : null,
        storage: r.unverified ? prev.storage : r.storage,
        conflict: null,
        pendingPush: null,
        dirty: stillDirty,
        dirtySince: stillDirty ? prev.dirtySince : 0,
        lastSyncedAt: Date.now()
      }));
      setGasStatus('ok');
      if (force) showToast('この端末の内容でGASを上書きしました。前の内容はドライブの控えに残っています');
      else if (manual) showToast(r.unverified ? 'GASに送信しました（応答は確認できませんでした）' : 'GASに保存しました ✓');
    } catch (e) {
      setGasStatus('error');
      if (manual || force) showToast('GAS保存失敗: ' + e.message + '（自動で再送します）');
      const delay = GAS_RETRY_DELAYS_MS[Math.min(gasRetryCountRef.current, GAS_RETRY_DELAYS_MS.length - 1)];
      gasRetryCountRef.current += 1;
      gasRetryTimerRef.current = setTimeout(() => gasPushRef.current('retry'), delay);
    } finally {
      gasPushInFlightRef.current = false;
      if (gasPushQueuedRef.current) {
        gasPushQueuedRef.current = false;
        const nextReason = gasOwnRetryRef.current ? 'own-retry' : 'queued';
        gasOwnRetryRef.current = false;
        setTimeout(() => gasPushRef.current(nextReason), 0);
      }
    }
  };
  gasPushRef.current = pushGasNow;
  // 受信したデータを反映する。反映で起きる状態変化は「未送信の変更」として数えない
  const applyGasRemote = r => {
    gasSuppressDirtyRef.current = true;
    setTimeout(() => {
      gasSuppressDirtyRef.current = false;
    }, 2000);
    const applied = applyPayload(r.data);
    if (applied === false) {
      gasSuppressDirtyRef.current = false;
      return false;
    }
    gasChangeSeqRef.current += 1;
    const drive = typeof r.revision === 'number';
    updateGasSync({
      revision: drive ? r.revision : null,
      storage: drive ? 'drive' : 'legacy',
      conflict: null,
      dirty: false,
      dirtySince: 0,
      lastSyncedAt: Date.now()
    });
    return true;
  };
  const gasPush = () => pushGasNow('manual');
  const gasPull = async () => {
    if (!gasConfig.url || !gasConfig.secret) {
      showToast('GAS URLとシークレットを設定してください');
      return;
    }
    setGasStatus('syncing');
    try {
      const r = await gasGet(gasConfig);
      if (!r || r.ok === false) throw new Error(r?.error || 'unknown');
      if (!r.data) {
        setGasStatus('ok');
        showToast('GASにデータがまだありません');
        return;
      }
      const count = r.data.patients?.length ?? 0;
      const open = (r.data.patients || []).reduce((s, p) => s + (p.tasks || []).filter(t => t.status !== 'done').length, 0);
      if (!(await appConfirm({
        title: 'GASから読み込む',
        message: `患者${count}人 / 未完タスク${open}件を読み込みます。\n現在のデータは上書きされます。続行しますか?`,
        confirmText: '読み込む',
        danger: true
      }))) {
        setGasStatus('idle');
        return;
      }
      rememberUndo('GAS読込');
      if (!applyGasRemote(r)) throw new Error('読み込めるデータがありません');
      setGasStatus('ok');
      showToast('GASから読み込みました ✓');
    } catch (e) {
      setGasStatus('error');
      showToast('GAS読み込み失敗: ' + e.message);
    }
  };
  // 版番号を確かめる。他の端末の変更だけがあれば自動で取り込み、両方に変更があれば確認を出す
  const checkGasRemote = async () => {
    const cfg = gasConfig;
    if (!cfg.url || !cfg.secret || gasPushInFlightRef.current) return;
    let meta;
    try {
      meta = await gasMeta(cfg);
    } catch {
      return;
    }
    if (!meta || meta.ok === false) return;
    if (typeof meta.revision !== 'number') {
      // 旧GAS: 版の確認はできない。未送信があれば今までどおり送るだけ
      updateGasSync({
        storage: 'legacy'
      });
      if (gasSyncRef.current.dirty) gasPushRef.current('resume');
      return;
    }
    const remoteDeviceId = Object.prototype.hasOwnProperty.call(meta, 'deviceId');
    if (gasSyncRef.current.remoteDeviceId !== remoteDeviceId) updateGasSync({
      remoteDeviceId
    });
    const sync = gasSyncRef.current;
    const adoptOwnWrite = () => {
      updateGasSync({
        storage: 'drive',
        revision: meta.revision,
        conflict: null,
        pendingPush: null
      });
      setGasConflictOpen(false);
      if (gasSyncRef.current.dirty) gasPushRef.current('own-retry');else setGasStatus('ok');
    };
    if (sync.conflict) {
      if (!sync.conflict.firstContact && isOwnLostGasWrite(sync, meta)) {
        adoptOwnWrite();
        return;
      }
      setGasStatus('conflict');
      return;
    }
    const conflictFrom = firstContact => ({
      storage: 'drive',
      conflict: {
        revision: meta.revision,
        updatedAt: meta.updatedAt,
        updatedBy: meta.updatedBy,
        deviceId: meta.deviceId,
        firstContact
      }
    });
    if (sync.revision == null) {
      if (meta.revision === 0) {
        updateGasSync({
          storage: 'drive',
          revision: 0,
          dirty: true,
          dirtySince: Date.now()
        });
        gasPushRef.current('first');
        return;
      }
      updateGasSync(conflictFrom(true));
      setGasStatus('conflict');
      setGasConflictOpen(true);
      return;
    }
    if (meta.revision === sync.revision) {
      updateGasSync({
        storage: 'drive'
      });
      if (sync.dirty) gasPushRef.current('resume');
      return;
    }
    if (meta.revision > sync.revision && !sync.dirty) {
      try {
        const r = await gasGet(cfg);
        if (!r || r.ok === false || !r.data) return;
        rememberUndo('他の端末の変更を取り込み');
        if (applyGasRemote(r)) {
          setGasStatus('ok');
          showToast(`${meta.updatedBy || '別の端末'}の変更を取り込みました`);
        }
      } catch {}
      return;
    }
    if (isOwnLostGasWrite(sync, meta)) {
      adoptOwnWrite();
      return;
    }
    updateGasSync(conflictFrom(false));
    setGasStatus('conflict');
    setGasConflictOpen(true);
  };
  gasCheckRemoteRef.current = checkGasRemote;
  const resolveGasConflictUseRemote = async () => {
    try {
      // この端末の今の内容を、端末内バックアップ（データ > バックアップ）に残してから読み込む
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localStorage.setItem(`${BACKUP_KEY_PREFIX}${todayStr()} 競合前`, raw);
    } catch {}
    setGasStatus('syncing');
    try {
      const r = await gasGet(gasConfig);
      if (!r || r.ok === false || !r.data) throw new Error(r?.error || 'GASにデータがありません');
      rememberUndo('競合: GASの内容を読み込み');
      if (!applyGasRemote(r)) throw new Error('読み込めるデータがありません');
      setGasConflictOpen(false);
      setGasStatus('ok');
      showToast('GASの内容を読み込みました。この端末の前の内容はバックアップに残しています');
    } catch (e) {
      setGasStatus('conflict');
      showToast('GAS読み込み失敗: ' + e.message);
    }
  };
  const resolveGasConflictUseLocal = async () => {
    setGasConflictOpen(false);
    updateGasSync({
      dirty: true,
      dirtySince: gasSyncRef.current.dirtySince || Date.now()
    });
    await pushGasNow('manual', {
      force: true
    });
  };
  const gasSyncInfo = !gasConfig.url ? '' : [gasSync.lastSyncedAt ? `最終同期 ${formatLogTime(gasSync.lastSyncedAt)}` : '未同期', gasSync.storage === 'drive' ? `版 ${gasSync.revision ?? '-'}・Googleドライブ保存` : gasSync.storage === 'legacy' ? '旧GAS保存（ドライブ版に切り替えると版の確認と控えが有効になります）' : '', gasSync.dirty ? '未送信の変更あり（自動で再送します）' : '', gasSync.storage === 'drive' && gasSync.remoteDeviceId === false ? 'GAS本体が古い版です（最新の gas-sync-drive-backend.gs に更新すると、自分の保存を競合と取り違えにくくなります）' : ''].filter(Boolean).join('・');
  // 変更を「未送信」として記録し、3秒後に送る
  useEffect(() => {
    if (!loaded || !gasConfig.url || !gasConfig.secret) return;
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    if (gasSuppressDirtyRef.current) {
      gasSuppressDirtyRef.current = false;
      return;
    }
    gasChangeSeqRef.current += 1;
    if (!gasSyncRef.current.dirty) updateGasSync({
      dirty: true,
      dirtySince: Date.now()
    });
    const t = setTimeout(() => gasPushRef.current('auto'), 3000);
    return () => clearTimeout(t);
  }, [patients, stats, templates, quickPatientPresets, quickGeneralPresets, exchange, planner, chartMinutes, quickDailyPresets, dailyTaskSets, routinePresets, dailyLinks, patientLinks, closedPatientTasks, lastDoneItems, endDayLogs, rewards, pendingPatients, generalTasks, dailyPatients, dailyGeneralTasks, scheduledEvents, workModeEnabled, workItems, ntfySettings, coachCast, examCheckPrompt, runningPresets, caseMemos, hearth, loaded]);
  // 起動時・画面に戻ったとき(1分おき)に版を確かめる。画面を離れるとき・通信が戻ったときは未送信分をすぐ送る
  useEffect(() => {
    if (!loaded || !gasConfig.url || !gasConfig.secret) return;
    if (!loadLocal(GAS_SYNC_STATE_KEY)) updateGasSync({});
    gasLastRemoteCheckRef.current = Date.now();
    gasCheckRemoteRef.current();
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (gasSyncRef.current.dirty) gasPushRef.current('hidden');
        return;
      }
      if (Date.now() - gasLastRemoteCheckRef.current < 60000) return;
      gasLastRemoteCheckRef.current = Date.now();
      gasCheckRemoteRef.current();
    };
    const onOnline = () => {
      if (gasSyncRef.current.dirty) gasPushRef.current('online');
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', onOnline);
      clearTimeout(gasRetryTimerRef.current);
    };
  }, [loaded, gasConfig.url, gasConfig.secret]);
  const buildExportJSON = () => JSON.stringify({
    patients,
    stats,
    templates,
    quickPatientPresets,
    quickGeneralPresets,
    exchange,
    planner,
    chartMinutes,
    quickDailyPresets,
    dailyTaskSets,
    routinePresets,
    dailyLinks,
    patientLinks,
    closedPatientTasks,
    lastDoneItems,
    endDayLogs,
    rewards,
    pendingPatients,
    generalTasks,
    dailyPatients,
    dailyGeneralTasks,
    scheduledEvents,
    workModeEnabled,
    workItems,
    ntfySettings,
    coachCast,
    examCheckPrompt,
    runningPresets,
    caseMemos,
    hearth,
    version: 12,
    exportedAt: new Date().toISOString()
  }, null, 2);
  const exportToFile = () => {
    const blob = new Blob([buildExportJSON()], {
      type: 'application/json'
    });
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: `patient-triage-${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.json`
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
    showToast('ファイル保存しました');
  };
  const copyEndDayLogs = async () => {
    const text = formatEndDayLogs(endDayLogs);
    try {
      await navigator.clipboard.writeText(text);
      showToast('今週のおしまいログをコピーしました');
    } catch {
      setImportText(text);
      setImportDialog(true);
    }
  };
  const exportToClipboard = async () => {
    const json = buildExportJSON();
    try {
      await navigator.clipboard.writeText(json);
      showToast('クリップボードにコピー');
    } catch {
      setImportText(json);
      setImportDialog(true);
    }
  };
  const runImport = async jsonString => {
    let parsed;
    try {
      parsed = JSON.parse(jsonString);
    } catch (e) {
      await appAlert({
        title: 'インポートできません',
        message: 'JSONパースエラー: ' + e.message
      });
      return false;
    }
    if (!parsed.patients || !Array.isArray(parsed.patients)) {
      await appAlert({
        title: 'インポートできません',
        message: '無効なデータ形式です。'
      });
      return false;
    }
    const count = parsed.patients.length;
    const open = parsed.patients.reduce((s, p) => s + (p.tasks || []).filter(t => t.status !== 'done').length, 0);
    if (!(await appConfirm({
      title: 'データをインポート',
      message: `患者${count}人 / 未完タスク${open}件を読み込みます。\n現在のデータ(患者${patients.length}人)は上書きされます。続行しますか?`,
      confirmText: '読み込む',
      danger: true
    }))) return false;
    rememberUndo('インポート');
    return applyPayload(parsed);
  };
  const importFromFile = file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async e => {
      if (await runImport(e.target.result)) {
        setImportDialog(false);
        setImportText('');
        showToast('インポート完了');
      }
    };
    reader.readAsText(file);
  };
  const importFromText = async () => {
    if (await runImport(importText)) {
      setImportDialog(false);
      setImportText('');
      showToast('インポート完了');
    }
  };
  const typeMeta = id => TASK_TYPES.find(t => t.id === id) || TASK_TYPES.find(t => t.id === 'docs') || TASK_TYPES[0];
  const generalTypeMeta = id => (isDailyMode ? DAILY_TASK_TYPES.find(t => t.id === id) || DAILY_TASK_TYPES[0] : GENERAL_TASK_TYPES.find(t => t.id === id) || GENERAL_TASK_TYPES[2]);
  const estMeta = id => ESTIMATES.find(e => e.id === id) || (chartMinuteOptions.includes(id) ? { id, label: id + '分' } : ESTIMATES[1]);
  // 表示用の同期状態。競合 > 送信中 > エラー > 未送信 > 済 の順で優先して見せる
  const gasDisplayStatus = gasSync.conflict ? 'conflict' : gasStatus === 'syncing' ? 'syncing' : gasStatus === 'error' ? 'error' : gasSync.dirty ? 'pending' : gasStatus;
  const gasStatusLabel = {
    ok: '✓',
    error: '✗',
    syncing: '…',
    pending: '未送信',
    conflict: '⚠競合'
  };
  const gasStatusColor = {
    ok: {
      bg: 'rgba(22,163,74,.15)',
      fg: '#15803D'
    },
    error: {
      bg: 'rgba(239,68,68,.15)',
      fg: '#991B1B'
    },
    syncing: {
      bg: 'rgba(108,62,248,.15)',
      fg: '#5530D4'
    },
    idle: {
      bg: 'rgba(255,255,255,.12)',
      fg: 'rgba(255,255,255,.6)'
    },
    pending: {
      bg: 'rgba(245,158,11,.16)',
      fg: '#B45309'
    },
    conflict: {
      bg: 'rgba(245,158,11,.24)',
      fg: '#92400E'
    }
  };
  const gasC = gasStatusColor[gasDisplayStatus] || gasStatusColor.idle;
  const filterButtonStyle = active => active ? {
    background: 'var(--accent)',
    borderColor: 'var(--accent)',
    color: '#fff',
    boxShadow: '0 8px 18px rgba(108,62,248,.28)'
  } : {};
  const filterBadgeStyle = active => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 26,
    padding: '2px 6px',
    borderRadius: 99,
    fontSize: 10,
    fontWeight: 900,
    lineHeight: 1,
    background: active ? '#fff' : 'var(--surface-2)',
    color: active ? 'var(--accent)' : 'var(--text-3)'
  });
  const activeTheme = THEMES.find(t => t.id === themeId) || THEMES[0];
  const nextTheme = () => {
    const idx = THEMES.findIndex(t => t.id === themeId);
    setThemeId(THEMES[(idx + 1) % THEMES.length].id);
  };
  const nextAppMode = mode => {
    if (mode === 'patient') return 'daily';
    if (mode === 'daily') return workModeEnabled ? 'work' : 'patient';
    return 'patient';
  };
  const acceptAi = t => {
    if (t.mode === 'plan') return;
    if (t.mode === 'work') {
      const item = normalizeWorkItem({
        title: t.title, deadline: t.deadline,
        steps: (t.steps.length ? t.steps : [t]).map(s => ({ title: s.title, deadline: s.deadline, estimate: String(s.minutes) }))
      });
      setWorkItems(prev => [...prev, item]);
      setWorkModeEnabled(true);
      return;
    }
    const daily = t.mode === 'daily';
    const task = {
      id: uid(), general: true, title: t.title, type: daily ? 'home' : 'docs',
      status: 'todo', createdAt: Date.now(), dueDate: t.deadline || null,
      estimate: String(t.minutes), ...(daily ? { dailyPriority: 'normal' } : {})
    };
    (daily ? setDailyGeneralTasks : setGeneralTasks)(prev => [...prev, task]);
  };
  const aiLoad = () => {
    const tasks = [...patients.flatMap(p => p.tasks || []), ...generalTasks].filter(isActionableTask);
    const charts = roundsOff ? 0 : patients.filter(p => isRoundTarget(p) && !isCheckedToday(p, 'chart')).length;
    return { count: tasks.length + charts, minutes: tasks.reduce((sum, t) => sum + plannedMinutes(t, planner), charts * Number(chartMinutes)), leave: leaveActive?.time || '' };
  };
  const todayData = useMemo(() => ({
    work: workItems.filter(t => !['done', 'abandoned'].includes(t.status)),
    daily: dailyGeneralTasks.filter(t => t.status !== 'done'),
    plans: exchange.plans,
    patientOptions: aiPatientOptions(patients, planner, chartMinutes, roundsOff),
    load: aiLoad()
  }), [patients, planner, chartMinutes, generalTasks, workItems, dailyGeneralTasks, exchange.plans, leaveActive?.time, now, roundsOff]);
  const patientCodes = useMemo(() => new Map(todayData.patientOptions.map(row => [row.key, row.code])), [todayData.patientOptions]);
  const todaySync = useTodaySync(loaded, todayData);
  const appTitle = isWorkMode ? 'わーとり！' : isDailyMode ? 'でいとり！' : 'ぺいとり！';
  const appSubtitle = isWorkMode ? '重たい仕事を、一手ずつ' : isDailyMode ? '日常タスクを今日の動ける形に分けるモード' : '患者さんと処置タスクを整理するモード';
  const nextModeTitle = nextAppMode(appMode) === 'daily' ? 'でいとり！に切り替え' : nextAppMode(appMode) === 'work' ? 'わーとり！に切り替え' : 'ぺいとり！に切り替え';
  const entityLabel = isDailyMode ? 'カテゴリ' : '受け持ち';
  const addEntityLabel = isDailyMode ? 'カテゴリ追加' : '受け持ち追加';
  const renderPatientCard = p => React.createElement(PatientCard, {
    aiCode: isDailyMode ? null : patientCodes.get(aiPatientIdentity(p)?.key),
    key: p.id,
    patient: p,
    expanded: activeExpandedPatients[p.id],
    onToggle: () => toggleExpand(p.id),
    onRemove: async () => {
      if (await appConfirm({
        title: '患者を終了',
        message: `「${p.name}」を終了にしますか？`,
        confirmText: '終了にする'
      })) removePatient(p.id);
    },
    onSetPriority: pri => setPatientPriority(p.id, pri),
    onSetWard: ward => setPatientWard(p.id, ward),
    onDischarge: isDailyMode ? null : setDischargeId,
    onReview: isDailyMode ? null : () => setPlannerView({ id: p.id }),
    onAdmissionDateChange: admissionDate => setPatientAdmissionDate(p.id, admissionDate),
    onMoveRole: !isDailyMode ? () => p.role === 'sub' ? setMoveTarget(p) : movePatientRole(p) : null,
    onToggleAlert: alertId => togglePatientAlert(p.id, alertId),
    onAddProblem: label => addPatientProblem(p.id, label),
    onToggleProblem: problemId => togglePatientProblem(p.id, problemId),
    onRemoveProblem: problemId => removePatientProblem(p.id, problemId),
    onUpdateProblem: (problemId, updates) => updatePatientProblem(p.id, problemId, updates),
    onMedHoldNoteChange: value => setPatientMedHoldNote(p.id, value),
    showAlerts: !isDailyMode,
    showPatientMeta: !isDailyMode,
    checkMode: !isDailyMode ? checkMode : '',
    dimmed: !!checkMode && !isDailyMode && isCheckedToday(p, checkMode) || !!spotlightPatientId && p.id !== spotlightPatientId,
    signalRow: signalRowOn && !isDailyMode,
    spotlight: !!spotlightPatientId && p.id === spotlightPatientId,
    spotlightTaskId: p.id === spotlightPatientId ? spotlightTaskId : '',
    onToggleChecked: () => toggleChecked(checkMode, p.id),
    onToggleCheck: !isDailyMode && !roundsOff ? kind => toggleChecked(kind, p.id) : null,
    onRename: name => renamePatient(p.id, name),
    onMemoChange: memo => updatePatientMemo(p.id, memo),
    templates: templates,
    onApplyTemplate: tpl => applyTemplate(p.id, tpl),
    quickTasks: quickPatientPresets,
    onApplyQuickTask: preset => addQuickPatientTask(p.id, preset),
    onApplyExamTask: !isDailyMode ? (examItem, action) => addExamQuickPatientTask(p.id, examItem, action) : null,
    onAddExamCycle: !isDailyMode ? (examId, examTitle, weekdays) => addExamCycle(p.id, examId, examTitle, weekdays) : null,
    onUpdateExamCycle: !isDailyMode ? (cycleId, weekdays) => updateExamCycle(p.id, cycleId, weekdays) : null,
    onRemoveExamCycle: !isDailyMode ? cycleId => removeExamCycle(p.id, cycleId) : null,
    adding: adding[p.id],
    onStartAdd: () => setAdding(a => ({
      ...a,
      [p.id]: true
    })),
    onCancelAdd: () => setAdding(a => ({
      ...a,
      [p.id]: false
    })),
    addForm: addForm[p.id] || {
      title: '',
      type: 'other',
      estimate: '5',
      scheduledTime: '',
      reservedDate: ''
    },
    setAddForm: f => setAddForm(prev => ({
      ...prev,
      [p.id]: f
    })),
    onAddTask: () => addTask(p.id),
    onTaskDone: tid => completeTask(p.id, tid),
    onTaskStuck: tid => markStuck(p.id, tid),
    onTaskDoing: tid => updateTask(p.id, tid, { status: 'doing' }),
    onTaskTodo: tid => updateTask(p.id, tid, { status: 'todo' }),
    onTaskRemove: tid => removeTask(p.id, tid),
    onUnstick: tid => unstick(p.id, tid),
    onAdvanceStuckStep: tid => advanceStuckStep(p.id, tid, { askNext: true }),
    onUpdateTask: (tid, upd) => updateTask(p.id, tid, upd),
    onAddReserved: (title, date, details) => addReservedTask(p.id, title, date, details),
    onClearDone: () => clearDoneTasks(p.id),
    doneHistory: doneHistoryByName[p.name] || [],
    typeMeta: typeMeta,
    estMeta: estMeta,
    now: now
  });
  if (!loaded) return React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      fontSize: 14
    }
  }, "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026"));
  return React.createElement("div", {
    style: {
      minHeight: '100vh',
      padding: '20px 16px 60px',
      maxWidth: 720,
      margin: '0 auto'
    }
  }, stillScene && !isDailyMode && !isWorkMode && React.createElement(StillGallery, {
    key: stillScene.slot || 'album', scene: stillScene, setScene: setStillScene, records: stillRecords,
    config: stillConfig, day: stillDay, saveConfig: value => {
      if (!saveLocal(STILL_KEY, value)) return false;
      setStillConfig(value);
      return true;
    }
  }), undoEntry && !patientEnergyMode && !spotlightActive && React.createElement("button", {
    className: "btn-ghost",
    onClick: undoLast,
    title: `${undoEntry.label || '直前の操作'}を元に戻す`,
    style: {
      position: 'fixed',
      right: 14,
      top: 14,
      zIndex: 120,
      padding: '8px 12px',
      fontSize: 12,
      fontWeight: 800,
      background: 'var(--surface)',
      boxShadow: 'var(--shadow)'
    }
  }, React.createElement(RotateCcw, {
    size: 13
  }), "\u5143\u306B\u623B\u3059"), React.createElement("header", {
    className: "app-header",
    style: {
      marginBottom: 20,
      background: isDailyMode ? 'linear-gradient(135deg, #0F3A2E 0%, #167A5A 58%, #52B788 100%)' : isWorkMode ? 'linear-gradient(135deg, #172033 0%, #293A7A 58%, #7C5CFF 100%)' : activeTheme.headerGrad
    }
  }, React.createElement("button", {
    type: "button",
    "aria-label": "\u30AD\u30E3\u30E9\u3092\u3064\u3064\u3044\u3066\u3054\u8912\u7F8E\u3092\u898B\u308B",
    title: "\u3064\u3064\u304F\u3068\u3054\u8912\u7F8E\u3092\u304F\u308C\u308B",
    onClick: e => {
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent('chibi-coach', {
        detail: {
          kind: 'reward'
        }
      }));
    },
    style: {
      position: 'absolute',
      right: 8,
      bottom: 4,
      width: 50,
      height: 100,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      zIndex: 3
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 14
    }
  }, React.createElement("div", null, React.createElement("button", {
    className: "app-title-button",
    onClick: () => setAppMode(m => nextAppMode(m)),
    title: nextModeTitle,
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 28,
      fontWeight: 700,
      color: '#fff',
      margin: 0,
      padding: '0 4px 2px',
      border: '0',
      borderRadius: 8,
      background: 'transparent',
      cursor: 'pointer',
      letterSpacing: '.03em',
      textShadow: '0 2px 10px rgba(0,0,0,.25)',
      transform: isDailyMode ? 'rotateY(360deg)' : isWorkMode ? 'rotateY(720deg)' : 'rotateY(0deg)',
      transition: 'transform .38s cubic-bezier(.2,.9,.2,1), color .2s ease'
    }
  }, appTitle), React.createElement("p", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,.50)',
      margin: '5px 0 0',
      letterSpacing: '.03em'
    }
  }, appSubtitle, " / タップで切替")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, [{
    label: isWorkMode ? '仕事' : '受け持ち',
    val: isWorkMode ? workItems.filter(item => item.status !== 'done' && item.status !== 'abandoned').length : isDailyMode ? activeGeneralTasks.length : visiblePatients.length,
    color: 'rgba(255,255,255,.9)'
  }, {
    label: isWorkMode ? '一手' : '実行可能',
    val: isWorkMode ? workItems.reduce((sum, item) => sum + openWorkSteps(item).length, 0) : remainingCount,
    color: 'rgba(255,255,255,.9)'
  }, {
    label: isWorkMode ? '今日の前進' : '今日の済',
    val: isWorkMode ? workItems.reduce((sum, item) => sum + (item.steps || []).filter(step => step.status === 'done' && step.completedAt && workdayStrForTimestamp(step.completedAt) === todayStr()).length, 0) : stats.doneToday,
    color: '#6EE7A0'
  }, ...(isWorkMode ? [] : openGeneralCount ? [{
    label: 'すきま',
    val: openGeneralCount,
    color: '#CBD5E1'
  }] : []), ...(isWorkMode ? [] : stuckTasks.length ? [{
    label: '詰まり',
    val: stuckTasks.length,
    color: '#FCA5A5'
  }] : [])].filter(s => s.label !== 'すきま').map(s => React.createElement("div", {
    key: s.label,
    className: "stat-pill"
  }, React.createElement("span", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: s.color,
      fontFamily: 'var(--font-serif)',
      lineHeight: 1
    }
  }, s.val), React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'rgba(255,255,255,.50)',
      fontWeight: 600
    }
  }, s.label))), gasConfig.url && React.createElement("span", {
    className: "gas-badge",
    style: {
      background: gasC.bg,
      color: gasC.fg,
      cursor: gasSync.conflict ? 'pointer' : undefined
    },
    onClick: gasSync.conflict ? () => setGasConflictOpen(true) : undefined,
    role: gasSync.conflict ? 'button' : undefined,
    title: gasSync.conflict ? '同期の競合を確認する' : gasSync.lastSyncedAt ? `最終同期 ${formatLogTime(gasSync.lastSyncedAt)}` : undefined
  }, "GAS ", gasStatusLabel[gasDisplayStatus] || '設定済'))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 14,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'rgba(255,255,255,.45)',
      fontWeight: 600,
      letterSpacing: '.05em'
    }
  }, "\u30C6\u30FC\u30DE"), React.createElement("button", {
    onClick: nextTheme,
    title: `テーマ: ${activeTheme.label}`,
    style: {
      border: '1.5px solid rgba(255,255,255,.35)',
      borderRadius: 6,
      background: 'rgba(255,255,255,.12)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: activeTheme.swatch,
      boxShadow: '0 1px 4px rgba(0,0,0,.3)'
    }
  }), activeTheme.label), React.createElement("button", {
    onClick: () => setAiOpen(true),
    style: { background: 'rgba(255,255,255,.16)', color: '#fff', border: '1px solid currentColor', borderRadius: 7, padding: '5px 8px', fontSize: 12 }
  }, '🤖 AI連携' + (todaySync.error ? ' ⚠' : todaySync.scope.auto ? ' ↻' : '') + (exchange.pending.length ? ' ' + exchange.pending.length : '')), React.createElement('button', {
    onClick: () => setWorkModeEnabled(v => !v),
    title: workModeEnabled ? 'わーとり！をタイトル切替から外す' : 'わーとり！をタイトル切替に追加',
    style: {
      border: workModeEnabled ? '2px solid #F0ABFC' : '1.5px solid rgba(255,255,255,.35)',
      borderRadius: 6,
      background: workModeEnabled ? 'rgba(168,85,247,.26)' : 'rgba(255,255,255,.12)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0
    }
  }, "わーとり", workModeEnabled ? " ON" : " OFF"), React.createElement("button", {
    onClick: () => setRpgMode(v => !v),
    title: "\u30EC\u30C8\u30ECRPG\u98A8UI",
    style: {
      border: rpgMode ? '2px solid #FDE68A' : '1.5px solid rgba(255,255,255,.35)',
      borderRadius: 6,
      background: rpgMode ? '#07142F' : 'rgba(255,255,255,.12)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      boxShadow: rpgMode ? '0 0 0 2px rgba(253,230,138,.25)' : 'none'
    }
  }, "RPG\u98A8"), React.createElement("div", {
    "aria-hidden": "true",
    style: {
      flexBasis: '100%',
      height: 0,
      margin: 0,
      padding: 0
    }
  }), React.createElement("button", {
    onClick: () => setHeaderBackdropMode(v => HEADER_BACKDROP_MODES[(HEADER_BACKDROP_MODES.indexOf(v) + 1) % HEADER_BACKDROP_MODES.length] || 'auto'),
    title: "\u30D8\u30C3\u30C0\u30FC\u80CC\u666F\u3092\u5207\u308A\u66FF\u3048",
    style: {
      border: headerBackdropMode === 'auto' ? '1.5px solid rgba(255,255,255,.35)' : '2px solid #BBF7D0',
      borderRadius: 6,
      background: headerBackdropMode === 'auto' ? 'rgba(255,255,255,.12)' : 'rgba(34,197,94,.24)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      whiteSpace: 'nowrap'
    }
  }, "\u80CC\u666F:", headerBackdropMode === 'auto' ? `\u81EA\u52D5(${HEADER_BACKDROP_LABELS[effectiveHeaderBackdrop]})` : HEADER_BACKDROP_LABELS[headerBackdropMode]), React.createElement("button", {
    onClick: () => setTimedAlertMode(v => v === 'all' ? 'near' : 'all'),
    title: timedAlertMode === 'all' ? "\u6642\u9650\u30BF\u30B9\u30AF\u3092\u5168\u3066\u8868\u793A" : "\u6642\u9650\u30BF\u30B9\u30AF\u3092\u76F4\u8FD1\u306E\u307F\u8868\u793A",
    style: {
      border: timedAlertMode === 'all' ? '2px solid #BFDBFE' : '1.5px solid rgba(255,255,255,.35)',
      borderRadius: 6,
      background: timedAlertMode === 'all' ? 'rgba(59,130,246,.26)' : 'rgba(255,255,255,.12)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      whiteSpace: 'nowrap'
    }
  }, timedAlertMode === 'all' ? "\u6642\u9650:\u5168\u90E8" : "\u6642\u9650:\u76F4\u8FD1"), !isDailyMode && !isWorkMode && React.createElement("button", {
    onClick: () => setSignalRowOn(v => !v),
    "aria-pressed": signalRowOn,
    title: signalRowOn ? '\u60A3\u8005\u30BF\u30A4\u30EB\u306E\u4FE1\u53F7\u5217\u3092\u8868\u793A\u4E2D\uFF08\u56DE\u8A3A\u30FB\u30AB\u30EB\u30C6\u30FB\u6642\u523B\u30FB\u672A\u5B8C\u4E86\u30FB\u30D7\u30ED\u30D6\u30EC\u30E0\u30FB\u6CE8\u610F\u3092\u56FA\u5B9A\u4F4D\u7F6E\u306B\u4E26\u3079\u308B\uFF09' : '\u60A3\u8005\u30BF\u30A4\u30EB\u3092\u5F93\u6765\u306E\u898B\u51FA\u3057\u3067\u8868\u793A\u4E2D',
    style: {
      border: signalRowOn ? '2px solid #BFDBFE' : '1.5px solid rgba(255,255,255,.35)',
      borderRadius: 6,
      background: signalRowOn ? 'rgba(59,130,246,.26)' : 'rgba(255,255,255,.12)',
      color: '#fff',
      padding: '3px 8px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      whiteSpace: 'nowrap'
    }
  }, signalRowOn ? '\u4FE1\u53F7:ON' : '\u4FE1\u53F7:OFF'), !isWorkMode && React.createElement("button", {
    onClick: requestEndDay,
    title: isDailyMode ? "\u5C31\u5BDD\u524D\u306B\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF\u3092\u7247\u3065\u3051\u308B" : "\u696D\u52D9\u7D42\u4E86\u3068\u3057\u3066\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF\u3092\u7247\u3065\u3051\u308B",
    style: {
      border: '2px solid rgba(255,255,255,.72)',
      borderRadius: 8,
      background: doneTaskCount ? 'rgba(22,163,74,.32)' : 'rgba(255,255,255,.10)',
      color: '#fff',
      padding: '4px 10px',
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 900,
      fontFamily: 'var(--font-sans)',
      letterSpacing: 0,
      whiteSpace: 'nowrap',
      boxShadow: doneTaskCount ? '0 3px 10px rgba(22,163,74,.22)' : 'none'
    }
  }, isDailyMode ? "\u4ECA\u65E5\u306F\u304A\u3084\u3059\u307F!" : "\u4ECA\u65E5\u306F\u304A\u3057\u307E\u3044!", doneTaskCount ? ` (${doneTaskCount})` : ''))), !isWorkMode && timedAlerts.length > 0 && React.createElement("div", {
    className: "alert-bar",
    style: {
      marginBottom: 16,
      padding: '14px 16px'
    }
  }, React.createElement("h3", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: '#9A1818',
      margin: '0 0 10px',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      letterSpacing: '.04em'
    }
  }, React.createElement(AlertTriangle, {
    size: 14,
    color: "#EF4444"
  }), "\u6642\u9650\u30BF\u30B9\u30AF (", timedAlerts.length, ")"), React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, timedAlerts.map(t => {
    const ts = TIME_STATES[t.ts];
    return React.createElement("li", {
      key: `${t.scheduledEvent ? 'event' : 'task'}-${t.id}`,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        color: '#7A2020'
      }
    }, React.createElement("span", {
      className: `time-tag${t.ts === 'past' ? ' past' : ''}`,
      style: {
        background: ts.bg,
        color: ts.fg
      }
    }, t.scheduledEvent && t.scheduledDate ? `${dateLabel(t.scheduledDate)} ${t.scheduledTime}` : t.scheduledTime), React.createElement("span", {
      style: {
        fontFamily: 'monospace',
        fontSize: 11,
        opacity: .6,
        flexShrink: 0
      }
    }, t.patientName), React.createElement("span", {
      style: {
        flex: 1,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontWeight: 500
      }
    }, t.title), React.createElement("button", {
      className: "btn-green",
      onClick: () => t.pendingEntry ? updatePendingPatient(t.pendingEntry.id, {
        alertAcknowledgements: [...new Set([...(t.pendingEntry.alertAcknowledgements || []), t.pendingAlertKey])]
      }) : t.scheduledEvent ? updateScheduledEvent(t.id, {
        status: 'done',
        completedAt: Date.now()
      }) : completeTask(t.patientId, t.id),
      style: {
        padding: '4px 12px',
        fontSize: 11,
        flexShrink: 0
      }
    }, "\u6E08"));
  }))), isWorkMode && React.createElement(WorkingTriageView, {
    items: workItems,
    setItems: setWorkItems,
    showToast: showToast,
    onBeforeChange: rememberUndo
  }), isWorkMode && toast && React.createElement("div", {
    className: "toast"
  }, toast), !isWorkMode && !isDailyMode && patientEnergyMode && React.createElement(PatientEnergyPanel, {
    patients: activePatients.filter(patient => patient.role !== 'sub'),
    attentionPatients: activePatients,
    generalTasks: activeGeneralTasks,
    compact: false,
    selectedId: energyPatientId,
    onSelect: id => { setEnergyPatientId(id); setPatientEnergyMode(true); },
    onExit: () => setPatientEnergyMode(false),
    roundsOff,
    onCheck: (kind, id) => { rememberUndo('患者チェック'); toggleChecked(kind, id); },
    onDone: completeTask,
    onResume: (pid, tid) => { rememberUndo('保留を今日に戻す'); updateTask(pid, tid, { status: 'todo' }); },
    onQuick: addQuickPatientTask,
    quickTasks: quickPatientPresets,
    onGeneralDone: completeGeneralTask,
    onUndo: undoLast,
    undoLabel: undoEntry?.label || '',
    now: now
  }), !isWorkMode && !patientEnergyMode && React.createElement("div", {
    className: "command-dock",
    "aria-label": "タスク操作"
  }, React.createElement("div", {
    className: "action-cluster action-cluster-primary"
  }, React.createElement("button", {
    // \u5165\u53E3\u306F\u300C\u3044\u307E\u3053\u3053\u300D\u4E00\u3064\u306B\u307E\u3068\u3081\u305F\uFF08\u6B21\u306E\u4E00\u624B\u30FB\u4F4E\u71C3\u8CBB\u306E\u5165\u53E3\u306F\u5916\u3057\u305F\u3002DEVELOPMENT.md \u53C2\u7167\uFF09
    className: "btn-dark",
    style: { paddingInline: 6 },
    onClick: toggleSpotlightMode,
    "aria-pressed": spotlightActive,
    title: spotlightActive ? '\u3044\u307E\u3053\u3053\u8868\u793A\u3092\u7D42\u3048\u308B' : '\u4E00\u89A7\u306F\u305D\u306E\u307E\u307E\u3001\u6B21\u306E\u4E00\u624B\u306E\u60A3\u8005\u3060\u3051\u3092\u7167\u3089\u3059'
  }, "\uD83D\uDD26 ", spotlightActive ? "\u7167\u3089\u3057\u4E2D" : "\u3044\u307E\u3053\u3053"), React.createElement("button", {
    className: `btn-ghost dock-icon${wardOnly ? ' btn-ghost-active' : ''}`,
    onClick: () => setWardOnly(v => {
      const next = !v;
      if (next) {
        setErOnly(false);
        if (suggestion?.task && !suggestion.fromGeneral && suggestion.task.patientPriority === 'er') setSuggestion(null);
      }
      return next;
    }),
    "aria-label": "病棟のみ",
    "aria-pressed": wardOnly,
    title: wardOnly ? "\u60A3\u8005\u8868\u793A\u3068\u6B21\u306E\u4E00\u624B\u3092\u75C5\u68DF\u60A3\u8005(ER\u4EE5\u5916)\u306B\u7D5E\u308A\u8FBC\u307F\u4E2D" : "\u60A3\u8005\u8868\u793A\u3068\u6B21\u306E\u4E00\u624B\u3092\u75C5\u68DF\u60A3\u8005(ER\u4EE5\u5916)\u306B\u7D5E\u308A\u8FBC\u3080",
    style: filterButtonStyle(wardOnly)
  }, "🏥"), React.createElement("button", {
    className: `btn-ghost dock-icon${erOnly ? ' btn-ghost-active' : ''}`,
    onClick: () => {
      if (dischargeMode) setCheckMode('');
      if (!erOnly) {
        setWardOnly(false);
        if (suggestion?.fromGeneral || suggestion?.task && suggestion.task.patientPriority !== 'er') setSuggestion(null);
      }
      setErOnly(!erOnly);
    },
    "aria-label": "ERのみ",
    "aria-pressed": erOnly,
    title: erOnly ? "\u60A3\u8005\u8868\u793A\u3068\u6B21\u306E\u4E00\u624B\u3092ER\u306E\u307F\u306B\u7D5E\u308A\u8FBC\u307F\u4E2D" : "\u60A3\u8005\u8868\u793A\u3068\u6B21\u306E\u4E00\u624B\u3092ER\u306E\u307F\u306B\u7D5E\u308A\u8FBC\u3080",
    style: filterButtonStyle(erOnly)
  }, "ER"), !isDailyMode && roundsOff && React.createElement('button', {
    className: 'btn-ghost btn-ghost-active', onClick: () => setRemainingTaskDialogOpen(true),
    title: 'タスク一覧で設定を変更'
  }, '回診・カルテなし'), !isDailyMode && !roundsOff && ['round', 'chart'].map(kind => {
    const meta = PATIENT_CHECK_MODES[kind];
    const active = checkMode === kind;
    return React.createElement("button", {
      key: kind,
      className: `btn-ghost${active ? ' btn-ghost-active' : ''}`,
      onClick: () => setCheckMode(m => m === kind ? '' : kind),
      "aria-label": `${meta.label}チェック`,
      "aria-pressed": active,
      title: active ? meta.toggleOnTitle : meta.toggleOffTitle,
      style: {
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...filterButtonStyle(active), paddingInline: 4
      }
    }, `${meta.icon} `, React.createElement("span", {
      className: "round-dock-label"
    }, `${meta.label} `), `${checkedCounts[kind]}/${checkTargets.length}`);
  }), !isDailyMode && React.createElement('button', {
    className: 'btn-ghost' + (dischargeMode ? ' btn-ghost-active' : ''),
    onClick: () => { setCheckMode(dischargeMode ? '' : 'discharge'); if (!dischargeMode) setErOnly(false); },
    'aria-pressed': dischargeMode,
    'aria-label': '退院調整開始 ' + startedCount + '人／退院調整対象 ' + dischargeTargets.length + '人',
    title: '退院調整開始／重症度低の受け持ち',
    style: { ...filterButtonStyle(dischargeMode), paddingInline: 4, whiteSpace: 'nowrap', flexShrink: 0 }
  }, '退院 ' + startedCount + '/' + dischargeTargets.length)), !focusMode && React.createElement("div", {
    className: "action-cluster action-cluster-tools"
  }, !isDailyMode && React.createElement("button", {
    className: "btn-dark",
    onClick: () => openAddPatientDialog('primary')
  }, React.createElement(Plus, {
    size: 14
  }), addEntityLabel), React.createElement("button", {
    className: `btn-ghost${scheduledOpen ? ' btn-ghost-active' : ''}`,
    onClick: () => setScheduledOpen(o => !o),
    "aria-label": "予定追加",
    "aria-pressed": scheduledOpen,
    title: "ICやカンファレンスなど、患者にもすき間にも属さない予定"
  }, React.createElement(Plus, {
    size: 14
  }), "予定追加", openScheduledCount ? ` ${openScheduledCount}` : ''), !isDailyMode && React.createElement("button", {
    className: `btn-ghost${patientSortMode !== 'priority' ? ' btn-ghost-active' : ''}`,
    onClick: () => setPatientSortMode(m => m === 'ward' ? 'wardDesc' : m === 'wardDesc' ? 'priority' : m === 'priority' ? 'admission' : 'ward'),
    "aria-label": "\u60A3\u8005\u306E\u4E26\u3079\u66FF\u3048",
    title: patientSortMode === 'ward' ? "\u4E0A\u304B\u3089\u56DE\u8A3A\u9806 (5\u6771\u21925\u5357\u21924\u6771\u21924\u5357\u21923\u6771\u30FB\u90E8\u5C4B\u756A\u53F7\u306F\u5C0F\u2192\u5927) \u8868\u793A\u4E2D" : patientSortMode === 'wardDesc' ? "\u4E0B\u304B\u3089\u56DE\u8A3A\u9806 (3\u6771\u21924\u6771\u21924\u5357\u21925\u6771\u21925\u5357\u30FB\u90E8\u5C4B\u756A\u53F7\u306F\u5C0F\u2192\u5927) \u8868\u793A\u4E2D" : patientSortMode === 'priority' ? "\u512A\u5148\u5EA6\u9806\u3067\u8868\u793A\u4E2D" : "\u5165\u9662\u65E5\u6570\u306E\u9577\u3044\u9806\u3067\u8868\u793A\u4E2D (\u5165\u9662\u65E5\u672A\u8A2D\u5B9A\u306F\u6700\u5F8C)"
  }, patientSortMode === 'ward' ? "\u75C5\u68DF\u9806\u2191" : patientSortMode === 'wardDesc' ? "\u75C5\u68DF\u9806\u2193" : patientSortMode === 'priority' ? "\u512A\u5148\u5EA6\u9806" : "\u5165\u9662\u65E5\u6570\u9806"), React.createElement("button", {
    className: "btn-ghost dock-icon",
    onClick: showFinishEstimate,
    "aria-label": "\u6B8B\u30BF\u30B9\u30AF\u304B\u3089\u6682\u5B9A\u4E88\u5B9A\u7D42\u4E86\u6642\u523B\u3092\u805E\u304F",
    title: "\u6B8B\u30BF\u30B9\u30AF\u306E\u898B\u7A4D\u3082\u308A\u5408\u8A08\u3068\u6682\u5B9A\u7D42\u4E86\u6642\u523B"
  }, "⏰️"), React.createElement("button", {
    className: "btn-ghost dock-icon",
    onClick: () => setRemainingTaskDialogOpen(true),
    "aria-label": "現在残っているタスクを一覧表示",
    title: `現在残っているタスクを一覧表示（実行可能 ${remainingPatientTasks.length + remainingGeneralTasks.length}件）`
  }, "📋"), !isDailyMode && React.createElement("button", {
    className: "btn-ghost dock-icon",
    onClick: () => setExamCheckDialogOpen(true),
    "aria-label": "今日の検査チェックを一覧表示",
    title: `今日の検査チェック ${examCheckTasks.length}件・${examCheckPatientCount}人`
  }, "🧪"), !runningTask && suspendedRunningTask && React.createElement("button", {
    // タイマー・件数クリッカーは浮かせず、ドックに置く（画面上の邪魔にならない）
    className: "btn-ghost dock-icon",
    onClick: resumeSuspendedRunning,
    "aria-label": "中断中の計測を再開",
    title: `${suspendedRunningTask.mode === 'tally' ? '件数クリッカー' : 'タイマー'}を再開: ${suspendedRunningTask.title || '中断中'}`,
    style: {
      color: 'var(--accent)',
      borderColor: 'var(--accent)'
    }
  }, "↩"), !runningTask && React.createElement("button", {
    className: "btn-ghost dock-icon",
    onClick: startManualTimer,
    "aria-label": "自由タイマーを起動",
    title: "自由タイマーを起動"
  }, "⏱"), !runningTask && React.createElement("button", {
    className: "btn-ghost dock-icon",
    onClick: startManualTally,
    "aria-label": "件数クリッカーを起動",
    title: "件数クリッカーを起動"
  }, "🔢")), !isWorkMode && stuckTasks.length > 0 && React.createElement("button", {
    className: "btn-rose dock-alert",
    onClick: suggestFromStuck
  }, React.createElement(AlertCircle, {
    size: 13
  }), "\u8A70\u307E\u308A\u304B\u30891\u3064")), !isWorkMode && !focusMode && !patientEnergyMode && React.createElement(ScheduledEventSection, {
    events: scheduledEvents,
    open: scheduledOpen,
    onToggleOpen: () => setScheduledOpen(o => !o),
    form: scheduledForm,
    setForm: setScheduledForm,
    onAdd: addScheduledEvent,
    onUpdate: updateScheduledEvent,
    onRemove: removeScheduledEvent,
    onClearDone: clearDoneScheduledEvents,
    nativeNotificationsAvailable: nativeNotificationsAvailable,
    onRequestNativeNotifications: requestScheduledNotificationPermission,
    now: now
  }), focusMode && React.createElement("div", {
    className: "focus-card",
    style: {
      padding: '12px 16px',
      marginBottom: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: 'var(--accent)'
    }
  }, "\uD83D\uDD0B \u4F4E\u71C3\u8CBB\u4E2D"), React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-2)',
      marginLeft: 'auto'
    }
  }, "\u4ECA\u65E5 ", stats.doneToday, "\u4EF6"), React.createElement("button", {
    className: "btn-sm",
    onClick: toggleLowEnergyMode,
    style: {
      fontSize: 12,
      padding: '6px 12px'
    }
  }, "\u4E00\u89A7\u3078")), spotlightActive && React.createElement(SpotlightBar, {
    suggestion: suggestion,
    now: now,
    onDone: completeSuggestedTask,
    onNext: () => suggestNext(false),
    onSkip: () => {
      snoozeSuggestedTask();
      suggestNext(false);
    },
    onJump: () => jumpToSpotlight('auto'),
    onExit: toggleSpotlightMode,
    undoLabel: undoEntry ? undoEntry.label || '\u76F4\u524D\u306E\u64CD\u4F5C' : '',
    onUndo: undoLast,
    onStartTimer: startTimer,
    onStartTally: startTally,
    running: runningTask,
    onStepDone: completeSuggestedStep,
    // 一歩完了で次の一歩が更新されるので、提案時点の写しではなく今のタスクから読む
    stepText: suggestion?.fromStuck && suggestion.task ? flatTasks.find(t => t.id === suggestion.task.id && t.patientId === suggestion.task.patientId)?.tinyStep || '' : ''
  }), !isWorkMode && !spotlightActive && suggestion && React.createElement(SuggestionCard, {
    suggestion: suggestion,
    typeMeta: typeMeta,
    estMeta: estMeta,
    now: now,
    onDone: completeSuggestedStep,
    onDoing: () => suggestion.task && (suggestion.fromGeneral ? updateGeneralTask(suggestion.task.id, {
      status: 'doing'
    }) : updateTask(suggestion.task.patientId, suggestion.task.id, {
      status: 'doing'
    })),
    onHold: () => {
      if (!suggestion.task) return;
      if (suggestion.fromGeneral) updateGeneralTask(suggestion.task.id, {
        status: 'hold'
      });else updateTask(suggestion.task.patientId, suggestion.task.id, {
        status: 'hold'
      });
      setSuggestion(null);
      if (focusMode) setLowEnergyNeedsNext(true);
    },
    onStuck: () => suggestion.task && (suggestion.fromGeneral ? updateGeneralTask(suggestion.task.id, {
      status: 'hold'
    }) : markStuck(suggestion.task.patientId, suggestion.task.id)),
    onCompleteTask: completeSuggestedTask,
    onReroll: () => {
      snoozeSuggestedTask();
      if (!focusMode) {
        suggestNext();
        return;
      }
      setSuggestion(null);
      setLowEnergyNeedsNext(true);
    },
    onDismiss: dismissSuggestion,
    onStartTimer: startTimer,
    onStartTally: startTally,
    running: runningTask
  }), !isWorkMode && !focusMode && !patientEnergyMode && React.createElement("div", {
    className: `desktop-main-grid${isDailyMode ? ' desktop-main-grid-daily' : ''}`
  }, React.createElement("section", {
    className: "desktop-patient-column"
  }, isDailyMode ? React.createElement(React.Fragment, null, React.createElement(HearthSection, {
    hearth: hearth,
    open: hearthOpen,
    onToggleOpen: () => setHearthOpen(v => {
      saveLocal(HEARTH_OPEN_STORAGE_KEY, !v);
      return !v;
    }),
    onSetLevel: setHearthLevel,
    onSaveItem: saveHearthItem,
    onRemoveItem: removeHearthItem,
    onToggleDuty: toggleHearthDuty
  }), React.createElement(GeneralTaskSection, {
    tasks: activeGeneralTasks,
    open: generalOpen,
    onToggleOpen: () => setGeneralOpen(v => !v),
    form: generalForm,
    setForm: setGeneralForm,
    onAdd: addGeneralTask,
    onUpdate: updateGeneralTask,
    onRemove: removeGeneralTask,
    onClearDone: clearDoneGeneralTasks,
    onQuickAdd: addQuickGeneralTask,
    onBulkAdd: addGeneralTasksBulk,
    quickTasks: quickDailyPresets,
    quickOpen: quickDailyOpen,
    onToggleQuick: () => setQuickDailyOpen(v => !v),
    setOpen: dailySetsOpen,
    onToggleSet: () => setDailySetsOpen(v => !v),
    typeMeta: generalTypeMeta,
    estMeta: estMeta,
    now: now,
    dailyMode: true,
    templateSets: dailyTaskSets,
    onApplySet: applyDailyTaskSet
  }), React.createElement(DailyScheduledTaskSection, {
    tasks: waitingDailyTasks,
    onSave: saveDailyScheduledTask,
    onRemove: removeDailyScheduledTask,
    onPromote: promoteDailyScheduledTask
  }), React.createElement(LastDoneSection, {
    items: lastDoneItems,
    open: lastDoneOpen,
    onToggleOpen: () => setLastDoneOpen(v => !v),
    form: lastDoneForm,
    setForm: setLastDoneForm,
    onAdd: addLastDoneItem,
    onUpdate: updateLastDoneItem,
    onRemove: removeLastDoneItem,
    onMarkToday: markLastDoneToday,
    onClear: clearLastDone
  }), React.createElement(DailyLinkSection, {
    links: dailyLinks,
    open: dailyLinksOpen,
    onToggleOpen: () => setDailyLinksOpen(v => !v),
    form: dailyLinkForm,
    setForm: setDailyLinkForm,
    onAdd: addDailyLink,
    onUpdate: updateDailyLink,
    onRemove: removeDailyLink
  }), React.createElement(RewardSection, {
    rewards: rewards,
    open: rewardsOpen,
    onToggleOpen: () => setRewardsOpen(v => !v),
    form: rewardForm,
    setForm: setRewardForm,
    onAdd: addReward,
    onUpdate: updateReward,
    onRemove: removeReward
  }), React.createElement(EndDayLogSection, {
    logs: endDayLogs,
    open: endDayLogsOpen,
    onToggleOpen: () => setEndDayLogsOpen(v => !v),
    onCopy: copyEndDayLogs
  }), React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, React.createElement(PresetHub, {
    open: presetHubOpen,
    onToggle: () => setPresetHubOpen(v => !v),
    label: "プリセット編集 (よく使う / セット / 固定)"
  }, React.createElement("div", null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setDailyQuickPresetsOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, dailyQuickPresetsOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u3067\u3044\u3068\u308A \u3088\u304F\u4F7F\u3046\u7DE8\u96C6 (", quickDailyPresets.length, ")"), dailyQuickPresetsOpen && React.createElement(QuickPresetManager, {
    patientPresets: quickPatientPresets,
    generalPresets: quickGeneralPresets,
    dailyPresets: quickDailyPresets,
    onUpdatePatient: (idx, updates) => updateQuickPreset('patient', idx, updates),
    onUpdateGeneral: (idx, updates) => updateQuickPreset('general', idx, updates),
    onUpdateDaily: (idx, updates) => updateQuickPreset('daily', idx, updates),
    onAddPatient: () => addQuickPreset('patient'),
    onAddGeneral: () => addQuickPreset('general'),
    onAddDaily: () => addQuickPreset('daily'),
    onRemovePatient: idx => removeQuickPreset('patient', idx),
    onRemoveGeneral: idx => removeQuickPreset('general', idx),
    onRemoveDaily: idx => removeQuickPreset('daily', idx),
    showPatient: false
  })), React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setDailySetTemplatesOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, dailySetTemplatesOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "でいとり セット編集 (", dailyTaskSets.length, ")"), dailySetTemplatesOpen && React.createElement(DailyTaskSetManager, {
    sets: dailyTaskSets,
    onAddSet: addDailyTaskSet,
    onUpdateSet: updateDailyTaskSet,
    onRemoveSet: removeDailyTaskSet,
    onMoveSet: moveDailyTaskSet,
    onAddItem: addDailyTaskSetItem,
    onUpdateItem: updateDailyTaskSetItem,
    onRemoveItem: removeDailyTaskSetItem,
    onMoveItem: moveDailyTaskSetItem
  })), React.createElement(RoutinePresetSection, {
    presets: routinePresets,
    open: routineOpen,
    onToggleOpen: () => setRoutineOpen(v => !v),
    onUpdate: updateRoutinePreset,
    onAdd: addRoutinePreset,
    onRemove: removeRoutinePreset,
    onApplyToday: applyTodayRoutines
  })))) : React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, !isDailyMode && !checkMode && React.createElement('div', {
    style: { display: 'flex', gap: 6, flexWrap: 'wrap' }
  }, React.createElement('button', {
    className: 'btn-sm', style: { ...patientToolStyle, minHeight: 36, whiteSpace: 'normal', flexWrap: 'wrap' }, onClick: () => setPlannerView({})
  }, '🧠 脳内退避' + (planner.inbox.trim() ? ' ●' : '') + ' ｜ 3日以上 ' + stale.length + '件' + ' ｜ 🌙 ' + (planner.note && planner.date < todayStr() ? '昨日までの引き継ぎあり' : '明日の自分へ')),
  React.createElement('button', { type: 'button', className: 'btn-sm', style: { ...patientToolStyle, minHeight: 36 },
    onClick: () => setStillScene({}) }, '📖 回想'),
  ...visiblePatients.filter(reviewDue).map(p => React.createElement('button', {
    key: p.id, className: 'btn-sm', style: { ...patientToolStyle, whiteSpace: 'normal', overflowWrap: 'anywhere' }, onClick: () => setPlannerView({ id: p.id })
  }, '🧭 ' + p.name + 'を見直す'))),
  !isDailyMode && !checkMode && leaveBarVisible && React.createElement(LeaveTargetBar, {
    remainingMinutes,
    now: now,
    leave: leaveActive,
    lastEnd: lastPatientEndTime,
    remainingSummary: (erOnly ? 'ERのみ' : wardOnly ? '病棟のみ' : '全体') + 'の実行可能タスク ' + remainingCount + '件（' + remainingSummary + '）',
    onSet: setLeaveTarget,
    onSkip: () => setLeaveTarget(''),
    onDuty: toggleHearthDuty,
    onExtend: extendLeaveTarget,
    onClear: clearLeaveTarget,
    onEndDay: () => {
      if (doneTaskCount) {
        requestEndDay();
        return;
      }
      setLeaveTarget('');
      showToast('おつかれさまでした。出ましょう。');
    }
  }), !isDailyMode && !checkMode && React.createElement(HearthSection, {
    scope: "work",
    now: now,
    hearth: hearth,
    open: hearthWorkOpen,
    onToggleOpen: () => setHearthWorkOpen(v => {
      saveLocal(HEARTH_OPEN_STORAGE_KEY + '-work', !v);
      return !v;
    }),
    onSetLevel: setHearthLevel,
    onSaveItem: saveHearthItem,
    onRemoveItem: removeHearthItem,
    onToggleDuty: toggleHearthDuty
  }), dischargeMode && React.createElement('div', {
    style: { fontSize: 12, color: 'var(--text-2)' }
  }, dischargeTargets.length ? '調整開始 ' + startedCount + '人 ／ 対象 ' + dischargeTargets.length + '人（低・中止を除く）・詰まり優先' : '退院調整の対象者はいません（重症度「低」のうち中止中を除く）',
  React.createElement('button', { className: 'btn-sm', onClick: () => setCheckMode('') }, '✕ 戻る')),
  !dischargeMode && !isDailyMode && checkMode && React.createElement(CheckPanel, {
    mode: checkMode,
    summary: checkWardSummary,
    total: checkTargets.length,
    done: checkedCounts[checkMode] || 0,
    onReset: () => resetChecks(checkMode)
  }), !dischargeMode && visiblePatients.length === 0 && (isDailyMode || subPatients.length === 0) && React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '56px 20px',
      borderRadius: 16,
      border: '2px dashed var(--border-2)',
      color: 'var(--text-3)',
      fontSize: 13,
      background: 'rgba(255,255,255,.5)',
      fontWeight: 500
    }
  }, erOnly && !isDailyMode ? "\u8868\u793A\u4E2D\u306EER\u60A3\u8005\u306F\u3044\u307E\u305B\u3093" : "\u307E\u305A\u306F\u53D7\u3051\u6301\u3061\u30921\u4EBA\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044"), dischargeMode ? dischargeTargets.map(patient => React.createElement(DischargeRow, { key: patient.id, patient, open: setDischargeId })) : displayPatients.map(renderPatientCard), !isDailyMode && !checkMode && React.createElement(SubPatientSection, {
    patients: subPatients,
    open: subPatientsOpen,
    onToggleOpen: () => setSubPatientsOpen(value => !value),
    onAdd: () => openAddPatientDialog('sub'),
    renderPatientCard: renderPatientCard,
    now: now
  }))), !isDailyMode && React.createElement("aside", {
    className: "desktop-side-column"
  }, React.createElement(GeneralTaskSection, {
    tasks: activeGeneralTasks,
    open: generalOpen,
    onToggleOpen: () => setGeneralOpen(v => !v),
    form: generalForm,
    setForm: setGeneralForm,
    onAdd: addGeneralTask,
    onUpdate: updateGeneralTask,
    onRemove: removeGeneralTask,
    onClearDone: clearDoneGeneralTasks,
    onQuickAdd: addQuickGeneralTask,
    quickTasks: quickGeneralPresets,
    quickOpen: quickGeneralOpen,
    onToggleQuick: () => setQuickGeneralOpen(v => !v),
    typeMeta: generalTypeMeta,
    estMeta: estMeta,
    now: now
  }), React.createElement(DailyLinkSection, {
    links: patientLinks,
    open: patientLinksOpen,
    onToggleOpen: () => setPatientLinksOpen(v => !v),
    form: patientLinkForm,
    setForm: setPatientLinkForm,
    onAdd: addPatientLink,
    onUpdate: updatePatientLink,
    onRemove: removePatientLink
  }), React.createElement(PendingPatientSection, {
    pending: pendingPatients,
    open: pendingPatientsOpen,
    onToggleOpen: () => setPendingPatientsOpen(v => !v),
    form: pendingPatientForm,
    setForm: setPendingPatientForm,
    onAdd: addPendingPatient,
    onUpdate: updatePendingPatient,
    onRemove: removePendingPatient,
    onPromote: item => setPromoteTarget(item),
    onToCaseMemo: movePendingToCaseMemo,
    onMarkReviewed: markPendingReviewed
  }), !isDailyMode && React.createElement(CaseMemoSection, {
    memos: caseMemos,
    open: caseMemosOpen,
    onToggleOpen: () => setCaseMemosOpen(v => !v),
    onSave: saveCaseMemo,
    onRemove: removeCaseMemo,
    onExport: exportCaseMemosToObsidian,
    onCopy: copyCaseMemos,
    exportReady: !!gasConfig.url && gasSync.storage === 'drive',
    exporting: caseMemoExporting
  }))), !isWorkMode && !focusMode && stuckTasks.length > 0 && React.createElement("div", {
    className: "stuck-bar",
    style: {
      marginTop: 22,
      padding: '14px 18px'
    }
  }, React.createElement("h3", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: 'var(--stuck-fg)',
      margin: '0 0 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      letterSpacing: '.04em'
    }
  }, React.createElement(AlertCircle, {
    size: 14,
    color: "var(--stuck-fg)"
  }), "\u8A70\u307E\u3063\u3066\u308B\u3084\u3064 (", stuckTasks.length, ")"), React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, stuckTasks.map(t => React.createElement("li", {
    key: t.id,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      fontSize: 12,
      color: '#7A1F1F'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'monospace',
      fontSize: 11,
      opacity: .6,
      flexShrink: 0,
      marginTop: 1,
      fontWeight: 700
    }
  }, t.patientName), React.createElement("div", {
    style: {
      flex: 1
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, t.title), t.tinyStep && React.createElement("div", {
    style: {
      opacity: .7,
      marginTop: 3,
      fontSize: 11
    }
  }, "\u2192 \u6B21\u306E\u4E00\u6B69: ", t.tinyStep), React.createElement(StuckProgress, {
    task: t,
    compact: true
  })), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0,
      flexWrap: 'wrap',
      justifyContent: 'flex-end'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => markStuck(t.patientId, t.id),
    style: {
      color: 'var(--stuck-fg)'
    }
  }, "\u4E00\u6B69\u7DE8\u96C6"), React.createElement("button", {
    className: "btn-sm",
    onClick: () => unstick(t.patientId, t.id),
    style: {
      color: 'var(--text-2)'
    }
  }, "\u623B\u3059")))))), !isDailyMode && !focusMode && !patientEnergyMode && React.createElement(EndDayLogSection, {
    logs: endDayLogs,
    open: endDayLogsOpen,
    onToggleOpen: () => setEndDayLogsOpen(v => !v),
    onCopy: copyEndDayLogs
  }), !focusMode && !patientEnergyMode && React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setDataToolsOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, dataToolsOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u30C7\u30FC\u30BF (\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7 / GAS\u540C\u671F)"), dataToolsOpen && React.createElement(DataToolsPanel, {
    gasConfig: gasConfig,
    gasStatus: gasDisplayStatus,
    coachCast: coachCast,
    onToggleCast: (id, checked) => setCoachCast(prev => normalizeCoachCast({
      ...prev,
      [id]: checked
    })),
    onMentorArtChange: mentorArt => setCoachCast(prev => normalizeCoachCast({
      ...prev,
      mentorArt
    })),
    onCoachSizeChange: coachSize => setCoachCast(prev => normalizeCoachCast({
      ...prev,
      coachSize
    })),
    onCoachCharacterSizeChange: (id, size) => setCoachCast(prev => normalizeCoachCast({
      ...prev,
      coachSizes: {
        ...(prev.coachSizes || {}),
        [id]: size
      }
    })),
    onOpenGasDialog: () => setGasDialog(true),
    onPull: gasPull,
    onPush: gasPush,
    gasPayloadBytes: gasPayloadBytes,
    localPayloadBytes: localPayloadBytes,
    gasNeedsChunkedStore: gasNeedsChunkedStore,
    gasDriveStorage: gasDriveStorage,
    gasSyncInfo: gasSyncInfo,
    onResolveGasConflict: () => setGasConflictOpen(true),
    onExportFile: exportToFile,
    onExportClipboard: exportToClipboard,
    onImport: () => setImportDialog(true),
    onRestore: restoreBackup,
    examCheckPrompt: examCheckPrompt,
    onExamCheckPromptChange: value => setExamCheckPrompt(normalizeExamCheckPrompt(value)),
    onRequestExamCheckNotifications: () => window.dispatchEvent(new CustomEvent('patient-triage-exam-check-sync', {
      detail: { ...examCheckPrompt, date: todayStr(), count: examCheckTasks.length, patientCount: examCheckPatientCount, requestPermission: true }
    })),
    gasOpen: dataGasOpen,
    onToggleGas: () => setDataGasOpen(v => !v),
    charOpen: dataCharOpen,
    onToggleChar: () => setDataCharOpen(v => !v),
    backupOpen: dataBackupOpen,
    onToggleBackup: () => setDataBackupOpen(v => !v)
  }), false && React.createElement("div", {
    className: "data-tools-panel",
    style: {
      marginTop: 10,
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 14,
      padding: 16,
      fontSize: 12
    }
  }, React.createElement("div", {
    className: "data-tools-card",
    style: {
      background: 'var(--surface-2)',
      borderRadius: 12,
      padding: '12px 14px',
      marginBottom: 14,
      borderLeft: '4px solid var(--accent)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, React.createElement("span", {
    style: {
      fontWeight: 800,
      color: 'var(--text)',
      fontSize: 12,
      letterSpacing: '.02em'
    }
  }, "Google Apps Script \u540C\u671F"), React.createElement("button", {
    className: "btn-sm",
    onClick: () => setGasDialog(true),
    style: {
      color: 'var(--accent)',
      fontWeight: 700
    }
  }, gasConfig.url ? '設定を開く' : '設定する')), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      margin: '0 0 10px'
    }
  }, React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      fontWeight: 800
    }
  }, "登場キャラ"), COACH_CAST_OPTIONS.map(c => React.createElement("label", {
    key: c.id,
    className: "tag",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      cursor: 'pointer',
      border: '1px solid var(--border)',
      background: coachCast[c.id] !== false ? 'rgba(108,62,248,.10)' : 'var(--surface)',
      color: coachCast[c.id] !== false ? 'var(--accent)' : 'var(--text-3)'
    }
  }, React.createElement("input", {
    type: "checkbox",
    checked: coachCast[c.id] !== false,
    onChange: e => setCoachCast(prev => normalizeCoachCast({
      ...prev,
      [c.id]: e.target.checked
    })),
    style: {
      margin: 0,
      accentColor: 'var(--accent)'
    }
  }), c.label))), gasConfig.url ? React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: gasPull,
    disabled: gasStatus === 'syncing',
    style: {
      fontSize: 12,
      padding: '7px 16px'
    }
  }, "\u2193 GAS\u304B\u3089\u8AAD\u307F\u8FBC\u3080"), React.createElement("button", {
    className: "btn-dark",
    onClick: gasPush,
    disabled: gasStatus === 'syncing',
    style: {
      fontSize: 12,
      padding: '7px 16px'
    }
  }, "\u2191 GAS\u306B\u4FDD\u5B58\u3059\u308B"), React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 500
    }
  }, "\u5909\u66F4\u66423\u79D2\u5F8C\u306B\u81EA\u52D5\u4FDD\u5B58")) : React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      fontSize: 12,
      margin: 0
    }
  }, "\u8A2D\u5B9A\u3059\u308B\u3068Pixel\u2194Windows\u9593\u3067\u540C\u671F\u3067\u304D\u307E\u3059\u3002"), React.createElement("div", {
    className: "data-size-meter",
    style: {
      display: 'grid',
      gap: 3,
      marginTop: 10,
      padding: '9px 10px',
      borderRadius: 10,
      border: `1px solid ${gasNeedsChunkedStore ? '#FBBF24' : 'var(--border)'}`,
      background: gasNeedsChunkedStore ? 'rgba(251,191,36,.13)' : 'var(--surface)',
      color: gasNeedsChunkedStore ? '#92400E' : 'var(--text-3)',
      fontSize: 11,
      lineHeight: 1.55
    }
  }, React.createElement("strong", {
    style: {
      color: gasNeedsChunkedStore ? '#92400E' : 'var(--text-2)',
      fontSize: 11
    }
  }, "同期サイズ ", formatBytes(gasPayloadBytes), " / ローカル ", formatBytes(localPayloadBytes)), React.createElement("span", null, gasDriveStorage ? "Googleドライブに保存しています（容量の上限なし・1時間ごとの控えを30日分）。" : gasNeedsChunkedStore ? "GASを1プロパティ保存にしている場合は容量超過します。分割保存GASを使ってください。" : "現在の同期データ量は小さめです。"))), React.createElement("p", {
    style: {
      fontWeight: 700,
      color: 'var(--text-2)',
      marginBottom: 10,
      fontSize: 12
    }
  }, "\u624B\u52D5\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7"), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 7,
      marginBottom: 10
    }
  }, React.createElement("button", {
    className: "btn-ghost",
    onClick: exportToFile,
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "\u30D5\u30A1\u30A4\u30EB\u4FDD\u5B58(.json)"), React.createElement("button", {
    className: "btn-ghost",
    onClick: exportToClipboard,
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC"), React.createElement("button", {
    className: "btn-ghost",
    onClick: () => window.open('./dialogue-editor.html', '_blank'),
    style: {
      fontSize: 11,
      padding: '7px 14px'
    }
  }, "\uD83C\uDFAD \u30BB\u30EA\u30D5\u7DE8\u96C6\u2026"), React.createElement("button", {
    className: "btn-ghost",
    onClick: () => setImportDialog(true),
    style: {
      fontSize: 11,
      padding: '7px 14px',
      marginLeft: 'auto'
    }
  }, "\u30A4\u30F3\u30DD\u30FC\u30C8\u2026")), React.createElement("p", {
    style: {
      color: 'var(--text-3)',
      fontSize: 11,
      margin: 0
    }
  }, "\u203B \u60A3\u8005\u7B26\u4E01\u4EE5\u5916\u306E\u500B\u4EBA\u60C5\u5831\u306F\u5165\u308C\u306A\u3044\u3053\u3068\u3002"), React.createElement(BackupRestoreSection, {
    onRestore: restoreBackup
  }))), !isWorkMode && !focusMode && !patientEnergyMode && React.createElement("div", {
    style: {
      marginTop: 10,
      marginBottom: 40
    }
  }, !isDailyMode && React.createElement("button", {
    // 簡易モードは普段使わないので、ヘッダーから外してここに置く（DEVELOPMENT.md 参照）
    type: "button",
    className: "btn-sm",
    onClick: togglePatientEnergyMode,
    title: "患者を1人ずつ別画面で表示する",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginBottom: 6,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, "🔋 簡易モードを開く"), !isDailyMode && React.createElement(PresetHub, {
    open: presetHubOpen,
    onToggle: () => setPresetHubOpen(v => !v),
    label: "プリセット編集 (セット / よく使う / 固定)"
  }, React.createElement("div", null, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setTemplatesOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, templatesOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u307A\u3044\u3068\u308A \u30BB\u30C3\u30C8\u7DE8\u96C6 (", templates.length, ")"), templatesOpen && React.createElement(TemplatesSection, {
    templates: templates,
    onAddTemplate: addTemplate,
    onUpdateTemplate: updateTemplate,
    onDeleteTemplate: deleteTemplate,
    onMoveTemplate: moveTemplate,
    onAddItem: addTemplateItem,
    onUpdateItem: updateTemplateItem,
    onRemoveItem: removeTemplateItem,
    onMoveItem: moveTemplateItem
  })), React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setQuickPresetsOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: 'var(--text-3)',
      fontWeight: 600
    }
  }, quickPresetsOpen ? React.createElement(ChevronDown, {
    size: 12
  }) : React.createElement(ChevronRight, {
    size: 12
  }), "\u307A\u3044\u3068\u308A \u3088\u304F\u4F7F\u3046\u7DE8\u96C6 (", quickPatientPresets.length + quickGeneralPresets.length, ")"), quickPresetsOpen && React.createElement(QuickPresetManager, {
    patientPresets: quickPatientPresets,
    generalPresets: quickGeneralPresets,
    dailyPresets: quickDailyPresets,
    onUpdatePatient: (idx, updates) => updateQuickPreset('patient', idx, updates),
    onUpdateGeneral: (idx, updates) => updateQuickPreset('general', idx, updates),
    onUpdateDaily: (idx, updates) => updateQuickPreset('daily', idx, updates),
    onAddPatient: () => addQuickPreset('patient'),
    onAddGeneral: () => addQuickPreset('general'),
    onAddDaily: () => addQuickPreset('daily'),
    onRemovePatient: idx => removeQuickPreset('patient', idx),
    onRemoveGeneral: idx => removeQuickPreset('general', idx),
    onRemoveDaily: idx => removeQuickPreset('daily', idx),
    showGeneral: true,
    showDaily: false
  }), React.createElement(RoutinePresetSection, {
    presets: routinePresets,
    open: routineOpen,
    onToggleOpen: () => setRoutineOpen(v => !v),
    onUpdate: updateRoutinePreset,
    onAdd: addRoutinePreset,
    onRemove: removeRoutinePreset,
    onApplyToday: applyTodayRoutines
  }))), React.createElement("div", null, missedEndDayPrompt && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => setMissedEndDayPrompt(null)
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 420
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 8px'
    }
  }, "前日分の完了タスクが残っています"), React.createElement("p", {
    style: {
      margin: '0 0 18px',
      color: 'var(--text-2)',
      fontSize: 13,
      lineHeight: 1.7,
      fontWeight: 600
    }
  }, "前日までに完了したタスク ", missedEndDayPrompt.count, " 件があります。該当日の「おしまいログ」へ送って、一覧から片づけますか?"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setMissedEndDayPrompt(null),
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "あとで"), React.createElement("button", {
    className: "btn-green",
    onClick: sendMissedTasksToLogs,
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "ログ送りして片づける")))), rolloverLogsPromptOpen && !missedEndDayPrompt && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => setRolloverLogsPromptOpen(false)
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 440
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 8px'
    }
  }, "先週のおしまいログがあります"), React.createElement("p", {
    style: {
      margin: '0 0 18px',
      color: 'var(--text-2)',
      fontSize: 13,
      lineHeight: 1.7,
      fontWeight: 600
    }
  }, "新しい週が始まりました。先週分はコピーしてから削除できます。あとでを選ぶと、次の起動まで保持します。"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setRolloverLogsPromptOpen(false),
    style: {
      fontSize: 13,
      padding: '8px 14px'
    }
  }, "あとで"), React.createElement("button", {
    className: "btn-sm",
    onClick: discardPriorWeekLogs,
    style: {
      fontSize: 13,
      padding: '8px 14px'
    }
  }, "削除"), React.createElement("button", {
    className: "btn-green",
    onClick: copyAndDiscardPriorWeekLogs,
    style: {
      fontSize: 13,
      padding: '8px 14px'
    }
  }, "コピーして削除")))), routinePromptOpen && !missedEndDayPrompt && !rolloverLogsPromptOpen && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => {
      saveLocal(ROUTINE_PROMPT_STORAGE_KEY, todayStr());
      setRoutinePromptOpen(false);
    }
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 400
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 8px'
    }
  }, "\u4ECA\u65E5\u306E\u56FA\u5B9A\u4E88\u5B9A\u3092\u5165\u308C\u307E\u3059\u304B?"), React.createElement("p", {
    style: {
      margin: '0 0 18px',
      color: 'var(--text-2)',
      fontSize: 13,
      lineHeight: 1.7,
      fontWeight: 600
    }
  }, "\u4F5C\u696D\u65E5\u304C\u5207\u308A\u66FF\u308F\u3063\u3066\u304B\u3089\u6700\u521D\u306E\u8D77\u52D5\u3067\u3059\u3002\u4ECA\u65E5\u306E\u66DC\u65E5\u306B\u5F53\u3066\u306F\u307E\u308B\u56FA\u5B9A\u4E88\u5B9A\u30FB\u56FA\u5B9A\u3059\u304D\u307E\u3092\u4E00\u62EC\u3067\u5165\u529B\u3067\u304D\u307E\u3059\u3002"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      saveLocal(ROUTINE_PROMPT_STORAGE_KEY, todayStr());
      setRoutinePromptOpen(false);
      setRoutineOpen(true);
    },
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u7DE8\u96C6\u3059\u308B"), React.createElement("button", {
    className: "btn-sm",
    onClick: () => {
      saveLocal(ROUTINE_PROMPT_STORAGE_KEY, todayStr());
      setRoutinePromptOpen(false);
    },
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u4ECA\u65E5\u306F\u8868\u793A\u3057\u306A\u3044"), React.createElement("button", {
    className: "btn-green",
    onClick: () => {
      saveLocal(ROUTINE_PROMPT_STORAGE_KEY, todayStr());
      setRoutinePromptOpen(false);
      applyTodayRoutines();
    },
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u5165\u529B\u3059\u308B"))))), aiOpen && React.createElement(AiCenter, {
    ...todayData, sync: todaySync, state: exchange, setState: setExchange,
    general: generalTasks.filter(t => t.status !== 'done'), patientTotal: patients.length,
    accept: acceptAi, close: () => setAiOpen(false)
  }), gasDialog && React.createElement(GasConfigDialog, {
    config: gasConfig,
    onSave: cfg => {
      setGasConfig(cfg);
      setGasDialog(false);
      showToast('GAS設定を保存しました');
    },
    onCancel: () => setGasDialog(false)
  }), remainingTaskDialogOpen && React.createElement(RemainingTaskDialog, {
    minutesFor,
    chartMinutes,
    setChartMinutes,
    roundsOff, setRoundsOff,
    remainingSummary,
    patientTasks: remainingPatientTasks,
    generalTasks: remainingGeneralTasks,
    scheduledEvents: scheduledEvents,
    isDailyMode: isDailyMode,
    typeMeta: typeMeta,
    generalTypeMeta: generalTypeMeta,
    estMeta: estMeta,
    onCompletePatient: completeTask,
    onCompleteGeneral: completeGeneralTask,
    onCompleteEvent: eventId => updateScheduledEvent(eventId, {
      status: 'done',
      completedAt: Date.now()
    }),
    onClose: () => setRemainingTaskDialogOpen(false)
  }), examCheckDialogOpen && React.createElement(ExamCheckDialog, {
    tasks: examCheckTasks,
    typeMeta: typeMeta,
    onComplete: completeTask,
    onClose: () => setExamCheckDialogOpen(false)
  }), addPatientDialog && React.createElement("div", {
    className: "dialog-bg",
    onClick: () => setAddPatientDialog(false)
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 440
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 14px'
    }
  }, !isDailyMode && newPatientRole === 'sub' ? 'サブ担当追加' : addEntityLabel), !isDailyMode && pendingPatients.length > 0 && React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-sm",
    onClick: () => setAddFromPendingOpen(v => !v),
    "aria-expanded": addFromPendingOpen,
    style: {
      fontSize: 11
    }
  }, addFromPendingOpen ? '▾ ' : '▸ ', "予兆患者から選ぶ（", pendingPatients.length, "）"), addFromPendingOpen && React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 8
    }
  }, [...pendingPatients].sort((a, b) => (a.scheduledDate || '9999').localeCompare(b.scheduledDate || '9999')).map(item => React.createElement("button", {
    key: item.id,
    type: "button",
    className: "set-chip",
    onClick: () => {
      setAddPatientDialog(false);
      setAddFromPendingOpen(false);
      setPromoteTarget(item);
    },
    title: "この予兆患者を受け持ちに登録",
    style: {
      maxWidth: '100%',
      overflowWrap: 'anywhere',
      textAlign: 'left'
    }
  }, item.name, React.createElement("span", {
    style: {
      marginLeft: 4,
      opacity: .65
    }
  }, kindMeta(item.kind).label, item.scheduledDate ? ` ${formatDateShort(item.scheduledDate)}` : '・日付未定'))))), React.createElement("input", {
    value: newPatientName,
    onChange: e => setNewPatientName(e.target.value),
    onKeyDown: e => e.key === 'Enter' && addPatient(),
    autoFocus: true,
    placeholder: isDailyMode ? "\u30AB\u30C6\u30B4\u30EA (\u4F8B: \u53F0\u6240\u3001\u5916\u51FA\u3001\u9023\u7D61)" : "\u7B26\u4E01 (\u4F8B: 305-3\u3001A-T\u3055\u3093\u3001#12)",
    className: "inp",
    style: {
      marginBottom: 14
    }
  }), !isDailyMode && React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 6,
      marginBottom: 14
    }
  }, [{ id: 'primary', label: '受け持ち' }, { id: 'sub', label: 'サブ担当' }].map(role => React.createElement("button", {
    key: role.id,
    type: "button",
    className: "btn-sm",
    onClick: () => setNewPatientRole(role.id),
    "aria-pressed": newPatientRole === role.id,
    style: {
      minWidth: 0,
      padding: '7px 9px',
      border: newPatientRole === role.id ? '1.5px solid #64748B' : '1.5px solid var(--border)',
      background: newPatientRole === role.id ? 'rgba(100,116,139,.14)' : 'var(--surface)',
      color: newPatientRole === role.id ? '#475569' : 'var(--text-3)',
      fontWeight: 800
    }
  }, role.label))), React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      marginBottom: 6
    }
  }, "\u512A\u5148\u5EA6"), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 14
    }
  }, PRIORITIES.map(pri => React.createElement("button", {
    key: pri.id,
    onClick: () => setNewPatientPri(pri.id),
    className: "tag",
    style: {
      background: newPatientPri === pri.id ? pri.color : 'var(--surface)',
      color: newPatientPri === pri.id ? '#fff' : pri.color,
      border: `1.5px solid ${pri.color}50`,
      cursor: 'pointer',
      fontSize: 12,
      padding: '5px 12px'
    }
  }, pri.label))), React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800,
      marginBottom: 6
    }
  }, "\u75C5\u68DF"), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: isDailyMode ? 18 : 12
    }
  }, WARDS.map(ward => React.createElement("button", {
    key: ward.id || 'none',
    onClick: () => setNewPatientWard(ward.id),
    className: "tag",
    style: {
      background: newPatientWard === ward.id ? 'var(--accent)' : 'var(--surface)',
      color: newPatientWard === ward.id ? '#fff' : 'var(--text-2)',
      border: '1.5px solid var(--border)',
      cursor: 'pointer',
      fontSize: 12,
      padding: '5px 11px'
    }
  }, ward.label))), !isDailyMode && React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 18
    }
  }, React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-3)',
      fontWeight: 800
    }
  }, "入院日"), React.createElement("input", {
    type: "date",
    value: newPatientAdmissionDate,
    onChange: e => setNewPatientAdmissionDate(e.target.value),
    className: "inp",
    style: {
      width: 'auto',
      minWidth: 0,
      padding: '6px 9px',
      fontSize: 12
    }
  }), hospitalDayForDate(newPatientAdmissionDate) && React.createElement("span", {
    style: {
      color: 'var(--text-3)',
      fontSize: 10,
      fontWeight: 700
    }
  }, `入院${hospitalDayForDate(newPatientAdmissionDate)}日目`)), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setAddPatientDialog(false),
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), React.createElement("button", {
    className: "btn-dark",
    onClick: addPatient,
    disabled: !newPatientName.trim(),
    style: {
      fontSize: 13,
      padding: '8px 16px',
      opacity: newPatientName.trim() ? 1 : .45
    }
  }, React.createElement(Plus, {
    size: 14
  }), "\u8FFD\u52A0")))), stuckDialog && React.createElement(StuckDialog, {
    form: stuckForm,
    setForm: setStuckForm,
    onSave: saveStuck,
    onCancel: () => setStuckDialog(null)
  }), moveTarget && React.createElement(MovePatientDialog, {
    patient: moveTarget,
    onClose: () => setMoveTarget(null),
    onToPrimary: () => {
      movePatientRole(moveTarget);
      setMoveTarget(null);
    },
    onToPending: opts => movePatientToPending(moveTarget, opts),
    onToCaseMemo: () => movePatientToCaseMemo(moveTarget)
  }), promoteTarget && React.createElement(PromotePendingDialog, {
    pending: promoteTarget,
    templates: templates,
    onClose: () => setPromoteTarget(null),
    onConfirm: fields => confirmPromote(promoteTarget, fields)
  }), importDialog && React.createElement(ImportDialog, {
    text: importText,
    setText: setImportText,
    onImportText: importFromText,
    onImportFile: importFromFile,
    onCancel: () => {
      setImportDialog(false);
      setImportText('');
    }
  }), dischargePatient && !isDailyMode && !isWorkMode && React.createElement(DischargeDialog, {
    key: dischargePatient.id, patient: dischargePatient, close: () => setDischargeId(null),
    save: ({ done, ...discharge }) => {
      rememberUndo('退院戦略');
      const updated = { discharge, preDischargeDone: done };
      if (!discharge.paused && dischargeReady(dischargeChecks(updated)) && !dischargeReady(dischargeChecks(dischargePatient))) {
        window.dispatchEvent(new CustomEvent('chibi-coach', {
          detail: { kind: 'allclear', estimate: { checkKind: 'discharge' } }
        }));
      }
      setPatients(prev => prev.map(p => p.id === dischargeId ? { ...p, discharge, preDischargeDone: done } : p));
      setDischargeId(null);
      showToast(discharge.paused ? '退院調整を中止中です。記録は保存しました' : '退院戦略を保存しました');
    }
  }), plannerView && !isDailyMode && !isWorkMode && React.createElement(PlannerDialog, {
    patient: reviewPatient, planner, patch: patchPlanner, stale,
    close: () => setPlannerView(null),
    markReviewed: t => t.general ? updateGeneralTask(t.id, { touchedAt: Date.now() }) : updateTask(t.patientId, t.id, { touchedAt: Date.now() }),
    transfer: () => {
      if (!planner.inbox.trim()) return;
      addGeneralTasksBulk(planner.inbox.split('\n'), true);
      patchPlanner({ inbox: '' });
    },
    saveReview: review => {
      rememberUndo('作戦会議');
      setPatients(prev => prev.map(p => p.id === reviewPatient.id ? { ...p, review } : p));
      setPlannerView(null);
      showToast('作戦会議を保存しました');
    }
  }), leaveDue && React.createElement('div', {
    className: 'dialog-bg', style: { zIndex: 9500 }
  }, React.createElement('div', {
    className: 'dialog', role: 'alertdialog', 'aria-modal': true, 'aria-label': '帰宅目標の時刻です',
    style: { display: 'grid', gap: 14, maxWidth: 380, color: 'var(--text)' }
  }, React.createElement('strong', { style: { fontSize: 22 } }, '🚪 ' + leaveActive.time + ' 帰宅の時間です'),
  React.createElement('div', null, 'おつかれさまでした。残った仕事は「明日の自分へ」に書いておけます。'),
  React.createElement('button', { className: 'btn-green', style: { minHeight: 44 }, onClick: dismissLeave }, '確認して閉じる'),
  React.createElement('button', {
    className: 'btn-sm', style: { minHeight: 40, justifyContent: 'center', color: 'var(--accent)', fontSize: 14 },
    onClick: extendLeaveTarget
  }, '帰宅目標を' + LEAVE_EXTEND_MINUTES + '分延長'))), endDayConfirm && React.createElement("div", {
    className: "dialog-bg", style: { zIndex: 9500 },
    onClick: () => setEndDayConfirm(false)
  }, React.createElement("div", {
    className: "dialog",
    onClick: e => e.stopPropagation(),
    style: {
      maxWidth: 380
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--text)',
      margin: '0 0 8px'
    }
  }, isDailyMode ? "\u4ECA\u65E5\u306F\u304A\u3084\u3059\u307F\u306B\u3059\u308B?" : "\u4ECA\u65E5\u306F\u304A\u3057\u307E\u3044\u306B\u3059\u308B?"), React.createElement("p", {
    style: {
      margin: '0 0 18px',
      color: 'var(--text-2)',
      fontSize: 13,
      lineHeight: 1.7,
      fontWeight: 600
    }
  }, isDailyMode ? "\u5C31\u5BDD\u524D\u306E\u533A\u5207\u308A\u3068\u3057\u3066\u3001\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF " : "\u696D\u52D9\u7D42\u4E86\u3068\u3057\u3066\u3001\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF ", doneTaskCount, " \u4EF6\u3092\u4E00\u62EC\u3067\u7247\u3065\u3051\u307E\u3059\u3002\u672A\u5B8C\u4E86\u30BF\u30B9\u30AF\u306F\u6B8B\u308A\u307E\u3059\u3002"), !isDailyMode && React.createElement('label', { style: { display: 'block', marginBottom: 12, fontSize: 13 } },
    '🌙 明日の自分へ（自動保存）', React.createElement('textarea', {
      className: 'inp', rows: 2, value: planner.note,
      onChange: e => patchPlanner({ note: e.target.value, date: todayStr() })
    })), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, React.createElement("button", {
    className: "btn-sm",
    onClick: () => setEndDayConfirm(false),
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u3044\u3044\u3048"), React.createElement("button", {
    className: "btn-green",
    onClick: () => {
      setEndDayConfirm(false);
      endDay();
    },
    style: {
      fontSize: 13,
      padding: '8px 16px'
    }
  }, "\u306F\u3044")))), endDayCelebrate && React.createElement("div", {
    key: endDayCelebrate.id,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 170,
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: 'radial-gradient(circle at center, rgba(108,62,248,.18), transparent 58%)',
      animation: 'fadeUp .18s ease both'
    }
  }, React.createElement("div", {
    className: "celebrate-rays",
    "aria-hidden": "true"
  }, CELEBRATION_RAYS.map((ray, index) => React.createElement("span", {
    key: index,
    className: "cracker-ray",
    style: {
      '--angle': `${ray.angle}deg`,
      '--distance': ray.distance,
      '--color': ray.color,
      '--delay': ray.delay
    }
  }))), React.createElement("div", {
    className: "celebrate-confetti",
    "aria-hidden": "true"
  }, CELEBRATION_CONFETTI.map((piece, index) => React.createElement("span", {
    key: index,
    className: `confetti-piece ${piece.shape}`.trim(),
    style: {
      '--dx': piece.dx,
      '--dy': piece.dy,
      '--spin': piece.spin,
      '--color': piece.color,
      '--delay': piece.delay
    }
  }))), React.createElement("div", {
    style: {
      width: 'min(420px, 92vw)',
      background: 'var(--surface)',
      border: '2px solid var(--accent)',
      borderRadius: rpgMode ? 4 : 18,
      boxShadow: 'var(--shadow-lg)',
      padding: '24px 26px',
      textAlign: 'center',
      color: 'var(--text)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: .16,
      background: 'repeating-linear-gradient(135deg, var(--accent) 0 8px, transparent 8px 18px)'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 12,
      color: 'var(--accent)',
      fontWeight: 900,
      letterSpacing: '.08em',
      marginBottom: 8
    }
  }, endDayCelebrate.mode === 'daily' ? "\u4ECA\u65E5\u306F\u304A\u3084\u3059\u307F" : "\u4ECA\u65E5\u306F\u304A\u3057\u307E\u3044"), React.createElement("div", {
    style: {
      position: 'relative',
      fontFamily: 'var(--font-serif)',
      fontSize: 28,
      fontWeight: 900,
      marginBottom: 8
    }
  }, endDayCelebrate.mode === 'daily' ? "\u304A\u3084\u3059\u307F\u6E96\u5099OK!" : "\u304A\u3064\u304B\u308C\u3055\u307E\u3067\u3057\u305F!"), React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 14,
      color: 'var(--text-2)',
      lineHeight: 1.7,
      fontWeight: 700
    }
  }, "\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF ", React.createElement("strong", {
    style: {
      color: 'var(--done)',
      fontSize: 22
    }
  }, endDayCelebrate.count), " \u4EF6\u3092\u7247\u3065\u3051\u307E\u3057\u305F", endDayCelebrate.mode !== 'daily' && endDayCelebrate.endedTime ? React.createElement("span", null, "（", endDayCelebrate.endedTime, "）") : null), React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 12,
      color: 'var(--text-3)',
      fontSize: 12,
      fontWeight: 700
    }
  }, endDayCelebrate.mode === 'daily' ? "\u4ECA\u65E5\u306E\u751F\u6D3B\u30BF\u30B9\u30AF\u306F\u3053\u3053\u307E\u3067\u3002\u4F11\u3080\u65B9\u5411\u306B\u5207\u308A\u66FF\u3048\u307E\u3057\u3087\u3046\u3002" : "\u4ECA\u65E5\u306E\u696D\u52D9\u306F\u3053\u3053\u307E\u3067\u3002\u3088\u304F\u3084\u308A\u307E\u3057\u305F\u3002"))), toast && React.createElement("div", {
    className: "toast"
  }, toast), gasConflictOpen && gasSync.conflict && React.createElement(GasConflictDialog, {
    conflict: gasSync.conflict,
    busy: gasStatus === 'syncing',
    onUseRemote: resolveGasConflictUseRemote,
    onUseLocal: resolveGasConflictUseLocal,
    onLater: () => setGasConflictOpen(false)
  }), runningStartMode && React.createElement(RunningStartDialog, {
    key: runningStartMode,
    mode: runningStartMode,
    presets: runningPresets[runningStartMode],
    defaultTitle: String(loadLocal(runningStartMode === 'tally' ? MANUAL_TALLY_TITLE_STORAGE_KEY : MANUAL_TIMER_TITLE_STORAGE_KEY) || '').trim(),
    defaultAmount: runningStartMode === 'tally' ? '' : generalForm.estimate || '5',
    onStart: (title, amount) => beginManualRunning(runningStartMode, title, amount),
    onSavePresets: list => setRunningPresets(prev => normalizeRunningPresets({
      ...prev,
      [runningStartMode]: list
    })),
    onClose: () => setRunningStartMode(null)
  }), React.createElement(FloatingTimerBar, {
    running: runningTask,
    onIncrement: incrementRunning,
    onAddMinute: addMinuteRunning,
    onEditTarget: editRunningTarget,
    onPauseToggle: pauseToggleRunning,
    onReset: resetRunning,
    onStop: stopRunning,
    onComplete: completeRunning
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(React.Fragment, null, React.createElement(PatientTriage, null), React.createElement(AppDialogHost, null)));
