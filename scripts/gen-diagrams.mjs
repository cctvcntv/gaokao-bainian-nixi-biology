// 生成 60 张生物示意图 SVG 与 manifest：全部由坐标/图形函数绘制，无外部图片
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEF, svgDoc } from './diagram-kit.mjs';
import { BUILDERS_A } from './diagram-builders-a.mjs';
import { BUILDERS_B } from './diagram-builders-b.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const DIR = path.join(DATA, 'diagrams');
fs.mkdirSync(DIR, { recursive: true });

const kg = JSON.parse(fs.readFileSync(path.join(DATA, 'knowledge-graph.json'), 'utf8'));
const BUILDERS = { ...BUILDERS_A, ...BUILDERS_B };
// 选必1 综合与高三调节综合共用同一套“路径图+实验设计”视觉，但标题不同
BUILDERS['kp-regulation-comprehensive'] = (k) => {
  const r = BUILDERS_B['kp-regulation-synthesis'](k);
  return { ...r, title: '稳态与调节综合：实验与曲线', subtitle: '神经—体液—免疫—植物激素综合实验，先路径后变量', caption: '选必1综合以“刺激—感受器/内分泌腺—靶细胞—效应—反馈”为主线，结合对照实验与曲线分析；原因题写完整因果链，实验题套分组—处理—对照—检测—重复' };
};

let errors = 0;
const manifest = {};
for (const f of fs.readdirSync(DIR)) { if (f.endsWith('.svg') || f === 'manifest.json') fs.unlinkSync(path.join(DIR, f)); }
for (const kp of kg.kps) {
  const builder = BUILDERS[kp.id];
  if (!builder) { console.error('缺少示意图构建器', kp.id); errors++; continue; }
  const out = builder(DEF);
  const svg = svgDoc(out);
  if (!svg.startsWith('<svg') || !svg.includes('</svg>') || /NaN|undefined|\[object/.test(svg)) {
    console.error('SVG 校验失败', kp.id); errors++; continue;
  }
  fs.writeFileSync(path.join(DIR, `${kp.id}.svg`), svg);
  manifest[kp.id] = { title: out.title, caption: out.caption, accent: out.accent, file: `/diagrams/${kp.id}.svg` };
}
fs.writeFileSync(path.join(DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
if (errors) { console.error(`示意图生成失败：${errors} 个异常`); process.exit(1); }
console.log(`diagrams: ${Object.keys(manifest).length} 张 SVG + manifest.json ✓`);
