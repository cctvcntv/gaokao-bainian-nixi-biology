// 生成并校验初高衔接「生物入门桥」种子：4 模块 12 专题 36 道自测
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const src = path.join(__dirname, 'content', 'bridge.json');
const data = JSON.parse(fs.readFileSync(src, 'utf8'));
const kg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'knowledge-graph.json'), 'utf8'));
const kpIds = new Set(kg.kps.map((k) => k.id));
const mods = new Set((data.modules || []).map((m) => m.id));
let errors = 0;
const err = (m) => { errors++; console.error('  ✗', m); };
const qids = new Set();
for (const t of data.topics || []) {
  for (const f of ['id', 'title', 'subtitle', 'bigIdea', 'gap', 'analogy', 'examLink']) if (!t[f]) err(`${t.id} 缺字段 ${f}`);
  if (!mods.has(t.module)) err(`${t.id} 模块非法`);
  for (const a of ['junior', 'senior', 'core', 'steps', 'pitfalls', 'relatedKps', 'quiz']) if (!Array.isArray(t[a]) || !t[a].length) err(`${t.id} 数组为空 ${a}`);
  for (const k of t.relatedKps || []) if (!kpIds.has(k)) err(`${t.id} 关联知识点不存在 ${k}`);
  if (!t.worked?.problem || !t.worked?.solution) err(`${t.id} 缺例题`);
  for (const q of t.quiz || []) {
    if (qids.has(q.id)) err(`自测 id 重复 ${q.id}`);
    qids.add(q.id);
    if (!/^[A-D]$/.test(q.answer) || !Array.isArray(q.options) || q.options.length !== 4) err(`${t.id}/${q.id} 选项或答案非法`);
  }
}
if ((data.topics || []).length !== 12) err(`专题数 ${data.topics?.length} ≠ 12`);
if ((data.modules || []).length !== 4) err(`模块数 ${data.modules?.length} ≠ 4`);
if (errors) { console.error(`衔接内容校验失败：${errors} 处`); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'data', 'bridge-seed.json'), JSON.stringify(data, null, 2));
console.log(`bridge-seed.json: ${data.modules.length} 模块 / ${data.topics.length} 专题 / ${qids.size} 道自测 ✓`);
