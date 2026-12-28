// 构建高考生物知识图谱：合并 kg-plan 元数据与 60 个知识点教学内容，强校验先修无环与五地区各 100 分
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KP_PLAN, REGION_META, SLOTS, BOOK_META } from './kg-plan.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');

function loadContent() {
  const all = [];
  for (const f of ['book1', 'book2', 'book3', 'book4', 'book5', 'book6']) {
    const p = path.join(__dirname, 'content', `${f}.json`);
    if (!fs.existsSync(p)) throw new Error(`缺少内容文件 ${f}.json`);
    const arr = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (!Array.isArray(arr)) throw new Error(`${f}.json 必须是数组`);
    all.push(...arr);
  }
  return new Map(all.map((x) => [x.id, x]));
}

let errors = 0;
const err = (m) => { errors++; console.error('  ✗', m); };

const content = loadContent();
const ids = KP_PLAN.map((k) => k.id);
if (new Set(ids).size !== ids.length) err('知识点 id 存在重复');
const idSet = new Set(ids);
const allSlots = new Set(Object.values(SLOTS).flat().map((s) => s.id));

// 先修关系校验
for (const k of KP_PLAN) {
  if (!content.has(k.id)) err(`缺少教学内容 ${k.id}`);
  for (const p of k.prereq || []) if (!idSet.has(p)) err(`先修不存在 ${k.id}->${p}`);
  if (!Array.isArray(k.slots) || !k.slots.length) err(`知识点未配置得分位 ${k.id}`);
  for (const s of k.slots || []) if (!allSlots.has(s)) err(`知识点得分位非法 ${k.id}->${s}`);
  if (k.prereq?.includes(k.id)) err(`自依赖 ${k.id}`);
}
// 拓扑排序判环
{
  const indeg = new Map(KP_PLAN.map((k) => [k.id, (k.prereq || []).length]));
  const adj = new Map(KP_PLAN.map((k) => [k.id, []]));
  for (const k of KP_PLAN) for (const p of k.prereq || []) if (adj.has(p)) adj.get(p).push(k.id);
  const q = [...indeg.entries()].filter(([, d]) => d === 0).map(([id]) => id);
  let seen = 0;
  while (q.length) { const u = q.shift(); seen++; for (const v of adj.get(u) || []) { indeg.set(v, indeg.get(v) - 1); if (indeg.get(v) === 0) q.push(v); } }
  if (seen !== KP_PLAN.length) err('先修关系存在环');
}
// 地区配置校验
const REGION_KEYS = ['beijing', 'guizhou', 'xkb1', 'tianjin', 'shanghai'];
for (const r of REGION_KEYS) {
  const meta = REGION_META[r];
  if (!meta || meta.totalScore !== 100) err(`${r} 地区配置缺失或满分非 100`);
  const slots = SLOTS[r] || [];
  const sum = slots.reduce((s, x) => s + x.score, 0);
  if (sum !== 100) err(`${r} 得分位总分 ${sum} ≠ 100`);
  const cnt = slots.reduce((s, x) => s + x.count, 0);
  for (const s of slots) {
    if (!(s.score > 0) || !(s.count > 0)) err(`${r} 得分位非法 ${s.id}`);
    for (const k of s.coreKps || []) if (!idSet.has(k)) err(`${r} 得分位核心知识点不存在 ${s.id}->${k}`);
  }
  console.log(`  ${meta.label}: ${slots.length} 个得分位，${cnt} 题，总分 ${sum}`);
}
// 内容结构校验
for (const k of KP_PLAN) {
  const c = content.get(k.id);
  if (!c) continue;
  if (!c.core || !c.examNote) err(`${k.id} 缺少 core/examNote`);
  if (!c.bigIdea || !c.analogyScene || !c.analogyTitle) err(`${k.id} 缺少类比/核心观点`);
  if (!Array.isArray(c.steps) || c.steps.length !== 4) err(`${k.id} 慢讲步骤不是 4 步`);
  if (!c.worked?.problem || !c.worked?.solution) err(`${k.id} 缺少例题`);
  if (!Array.isArray(c.concepts) || c.concepts.length < 2) err(`${k.id} 概念不足 2 条`);
  if (!Array.isArray(c.pitfalls) || c.pitfalls.length < 3) err(`${k.id} 易错点不足 3 条`);
  if (!Array.isArray(c.practice) || c.practice.length !== 4) err(`${k.id} 练习不是 4 题`);
}
if (errors) { console.error(`校验失败：${errors} 处异常`); process.exit(1); }

const kps = KP_PLAN.map((k) => {
  const c = content.get(k.id);
  return {
    id: k.id, name: k.name, grade: k.grade, term: k.term, module: k.module, textbook: k.textbook,
    difficulty: k.difficulty, weight: k.weight, prereq: k.prereq || [], slots: k.slots,
    core: c.core, examNote: c.examNote,
  };
});
const kg = {
  subject: '生物',
  region: '北京卷',
  textbook: '人教版（2019）',
  updatedAt: new Date().toISOString().slice(0, 10),
  note: '60 知识点覆盖人教版（2019）必修1、必修2、选择性必修1/2/3 与高三二轮综合；五地区各 100 分制。北京 2025 为公开真题整理，其余四地区 2025 为按公开题型结构精选重组的仿真演练卷（见各语料 notes）。',
  books: BOOK_META,
  regionMeta: REGION_META,
  slots: SLOTS.beijing,
  guizhouSlots: SLOTS.guizhou,
  xkb1Slots: SLOTS.xkb1,
  tianjinSlots: SLOTS.tianjin,
  shanghaiSlots: SLOTS.shanghai,
  kps,
};
fs.writeFileSync(path.join(DATA, 'knowledge-graph.json'), JSON.stringify(kg, null, 2));
const byGrade = {};
for (const k of kps) byGrade[k.grade] = (byGrade[k.grade] || 0) + 1;
console.log(`知识图谱已生成：${kps.length} 个知识点（${Object.entries(byGrade).map(([g, n]) => `${g}${n}`).join(' / ')}），先修无环，五地区各 100 分 ✓`);
