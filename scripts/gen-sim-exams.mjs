// 生成四地区 2025 仿真演练卷：按 2025 公开题型结构，从章节练习/例题中精选重组（非官方原卷，README 与语料 notes 明确说明）
import fs from 'node:fs';
import path from 'node:path';
import { loadKG, DATA } from './content-utils.mjs';

const kg = loadKG();
const practice = JSON.parse(fs.readFileSync(path.join(DATA, 'practice-seed.json'), 'utf8'));
const allQ = [];
for (const [kpId, pack] of Object.entries(practice)) for (const q of pack.questions) allQ.push({ ...q, kpId });
const choicePool = allQ.filter((q) => q.type === 'choice');
const solutionPool = allQ.filter((q) => q.type === 'solution');

const REGIONS = {
  guizhou: { slots: kg.guizhouSlots, label: '贵州卷', file: 'guizhou-2025.json', paper: '2025年贵州省普通高中学业水平选择性考试 生物学（仿真演练卷）' },
  xkb1: { slots: kg.xkb1Slots, label: '新课标卷', file: 'xkb1-2025.json', paper: '2025年普通高等学校招生全国统一考试 生物学（新课标卷·仿真演练卷）' },
  tianjin: { slots: kg.tianjinSlots, label: '天津卷', file: 'tianjin-2025.json', paper: '2025年天津市普通高中学业水平等级性考试 生物学（仿真演练卷）' },
  shanghai: { slots: kg.shanghaiSlots, label: '上海卷', file: 'shanghai-2025.json', paper: '2025年上海市普通高中学业水平等级性考试 生物学（仿真演练卷）' },
};

for (const [region, cfg] of Object.entries(REGIONS)) {
  const used = new Set();
  const questions = [];
  let no = 0;
  for (const slot of cfg.slots) {
    const isChoice = /choice/i.test(slot.id);
    const core = new Set(slot.coreKps || []);
    for (let k = 0; k < slot.count; k++) {
      no++;
      const pool = isChoice ? choicePool : solutionPool;
      const preferred = pool.filter((q) => !used.has(q.kpId + '|' + q.stem) && core.has(q.kpId));
      const fallback = pool.filter((q) => !used.has(q.kpId + '|' + q.stem));
      const cand = preferred[k % Math.max(1, preferred.length)] || fallback[k % Math.max(1, fallback.length)];
      if (!cand) throw new Error(`${region} ${slot.id} 无可用题目`);
      used.add(cand.kpId + '|' + cand.stem);
      const q = {
        no, type: cand.type, score: slot.score / (slot.count || 1) * 1,
        difficulty: cand.difficulty || 3, kpIds: [cand.kpId], slot: slot.id,
        stem: cand.stem, answer: cand.answer,
        explanation: cand.explanation,
        figureNote: cand.figureNote || '',
      };
      if (cand.type === 'choice') q.options = cand.options;
      // 非选择题按大题给分（count 均为 1）
      if (!isChoice) q.score = slot.score;
      questions.push(q);
    }
  }
  const total = questions.reduce((s, q) => s + q.score, 0);
  if (Math.abs(total - 100) > 1e-6) throw new Error(`${region} 总分 ${total} ≠ 100`);
  const out = {
    region, year: 2025, paper: cfg.paper,
    sourceUrls: [], collectedAt: '2026-12-28', answerSource: 'ai_recombined',
    notes: `本卷按 2025 年${cfg.label}公开题型结构与分值建模，题目由本系统章节练习与例题精选重组（AI 命制/重组），用于${cfg.label}地区适配演练，不是官方原卷；北京 2025 为公开真题整理。`,
    skipped: [], extraction: { failures: [], expected: questions.length, got: questions.length },
    questions,
  };
  fs.writeFileSync(path.join(DATA, 'corpus', cfg.file), JSON.stringify(out, null, 2));
  console.log(`${cfg.label}: ${questions.length} 题，总分 ${total}（${questions.filter((q) => q.type === 'choice').length} 选择 / ${questions.filter((q) => q.type !== 'choice').length} 非选择）`);
}
