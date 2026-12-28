// 生物内容生成公共工具：读取 KG 与 60 个知识点教学内容，派生讲义、教程、练习、闪卡、地区考法
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');
export const DATA = path.join(ROOT, 'data');

export function loadKG() {
  return JSON.parse(fs.readFileSync(path.join(DATA, 'knowledge-graph.json'), 'utf8'));
}
export function loadContentMap() {
  const map = new Map();
  for (const f of ['book1', 'book2', 'book3', 'book4', 'book5', 'book6']) {
    const arr = JSON.parse(fs.readFileSync(path.join(__dirname, 'content', `${f}.json`), 'utf8'));
    for (const item of arr) map.set(item.id, item);
  }
  return map;
}
export function loadContentList() {
  return [...loadContentMap().values()];
}

const nonChoiceSlot = (kp) => (kp.slots || []).find((s) => !/choice|select/i.test(s)) || 'nc-16';
const firstChoiceSlot = (kp) => (kp.slots || []).find((s) => /choice|select/i.test(s)) || 'choice-basic';

export function buildLesson(kp, c) {
  const [fill, choice1] = [c.practice.find((q) => q.type === 'fill'), c.practice.find((q) => q.type === 'choice')];
  return {
    kpId: kp.id,
    summary: `${c.bigIdea} 本知识点聚焦「${kp.name}」：${c.core}`,
    objectives: [
      `能用自己的话说清「${kp.name}」的核心：${c.bigIdea}`,
      `能按“${c.method.title}”完成本知识点的典型题，并写出关键依据。`,
      `能识别并避开本知识点的常见易错点：${c.pitfalls[0]}`,
    ],
    concepts: [...c.concepts, { title: '高考怎么考', body: c.examNote }],
    methods: [
      c.method,
      { title: '四步慢动作（先理解再动笔）', steps: c.steps.map((s) => `${s.title}：${s.text}`) },
    ],
    examples: [{ problem: c.worked.problem, hint: c.worked.thinking, solution: c.worked.solution, sourceNote: '教材情境 / 高考常见设问改编' }],
    pitfalls: c.pitfalls,
    examLink: c.examNote,
    memoryHook: c.memoryTrick,
    checkQuestions: [
      { type: 'fill', difficulty: 2, stem: fill.stem, answer: fill.answer, explanation: fill.explanation },
      { type: 'choice', difficulty: 2, stem: choice1.stem, options: choice1.options, answer: choice1.answer, explanation: choice1.explanation },
    ],
    generatedBy: 'biology-editorial-v1',
  };
}

export function buildTutorial(kp, c) {
  const firstSentence = String(c.analogyScene).split('。')[0];
  return {
    kpId: kp.id,
    headline: c.bigIdea,
    hook: `先打个比方：${c.analogyTitle}。${firstSentence}。`,
    bigIdea: c.bigIdea,
    analogy: { title: c.analogyTitle, scene: c.analogyScene, mapping: c.analogyMap.map(([life, bio]) => ({ life, math: bio })) },
    diagramRead: c.diagramRead,
    steps: c.steps,
    worked: c.worked,
    memoryTrick: c.memoryTrick,
    misconception: { wrong: c.misconceptionWrong, right: c.misconceptionRight },
    ifStuck: c.ifStuck,
    realLife: [c.examNote, `记忆锚点：${c.memoryTrick}`],
    generatedBy: 'biology-editorial-v1',
  };
}

export function buildPractice(kp, c) {
  const questions = [];
  for (const q of c.practice.filter((x) => x.type === 'choice')) {
    questions.push({
      type: 'choice', difficulty: q.difficulty || 2, slot: firstChoiceSlot(kp),
      stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation, figureNote: '', kpIds: [kp.id],
    });
  }
  for (const q of c.practice.filter((x) => x.type === 'fill')) {
    questions.push({
      type: 'fill', difficulty: q.difficulty || 2, slot: nonChoiceSlot(kp),
      stem: q.stem, answer: q.answer, explanation: q.explanation, figureNote: '', kpIds: [kp.id],
    });
  }
  // 第 5 题：把讲义例题转成可自评的解答题，训练“写完整依据”
  questions.push({
    type: 'solution', difficulty: Math.max(3, kp.difficulty || 3), slot: nonChoiceSlot(kp),
    stem: `${c.worked.problem} 请写出你的分析与结论。`,
    answer: c.worked.solution,
    explanation: `思路：${c.worked.thinking} 规范解答：${c.worked.solution}`,
    figureNote: '', kpIds: [kp.id],
  });
  return { kpId: kp.id, questions };
}

export function buildFlashcards(kp, c) {
  const base = { kpId: kp.id, kpName: kp.name, grade: kp.grade, module: kp.module };
  const list = [
    { type: 'method', front: `「${kp.name}」的核心方法是什么？`, back: c.core },
    { type: 'concept', front: `用一句话讲明白「${kp.name}」：`, back: c.bigIdea },
    { type: 'concept', front: `${c.concepts[0].title}：`, back: c.concepts[0].body },
    { type: 'concept', front: `${c.concepts[1].title}：`, back: c.concepts[1].body },
    { type: 'pitfall', front: `「${kp.name}」有哪些必避易错点？`, back: c.pitfalls.join('；') },
    { type: 'memory', front: `「${kp.name}」的记忆口诀是？`, back: c.memoryTrick },
    { type: 'misconception', front: `「${kp.name}」最容易错成什么？`, back: `容易这样想：${c.misconceptionWrong} 其实：${c.misconceptionRight}` },
    { type: 'concept', front: `「${kp.name}」高考怎么考？`, back: c.examNote },
  ];
  return list.map((x, i) => ({ id: `fc-${kp.id}-${i}`, ...base, ...x }));
}
