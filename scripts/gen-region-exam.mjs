// 生成四地区（贵州 / 新课标 / 天津 / 上海）× 60 知识点的地区化考法（240 条）
import fs from 'node:fs';
import path from 'node:path';
import { loadKG, loadContentMap, DATA } from './content-utils.mjs';

const kg = loadKG();
const content = loadContentMap();
const regionSlots = {
  guizhou: kg.guizhouSlots || [],
  xkb1: kg.xkb1Slots || [],
  tianjin: kg.tianjinSlots || [],
  shanghai: kg.shanghaiSlots || [],
};
const REGION_LABEL = { guizhou: '贵州卷', xkb1: '新课标卷', tianjin: '天津卷', shanghai: '上海卷' };
const REGION_STYLE = {
  guizhou: '贵州卷 16 道单选（3 分/题）重基础覆盖，非选择题 17–21 共 52 分，常以农业、生态、医药情境考长句表述；本知识点要“选择零失误、非选择写依据”。',
  xkb1: '新课标卷 15 道单选（3 分/题）与 5 道非选择（55 分）强调教材主干与情境迁移；本知识点要“抓概念边界、按小问分点作答”。',
  tianjin: '天津卷 12 道单选（4 分/题）节奏快，非选择 13–17 共 52 分重实验与流程；本知识点要“60 分钟内快速定位、规范术语”。',
  shanghai: '上海卷 6 道综合大题（100 分/60 分钟）在真实情境中综合考选择、填空、排序与简答；本知识点要“先读情境、再调用模型、分小问拿分”。',
};
const out = { guizhou: {}, xkb1: {}, tianjin: {}, shanghai: {} };

for (const region of Object.keys(out)) {
  const label = REGION_LABEL[region];
  const slots = regionSlots[region];
  for (const kp of kg.kps) {
    const c = content.get(kp.id);
    const hit = slots.filter((s) => (s.coreKps || []).includes(kp.id));
    const slotText = hit.length
      ? hit.map((s) => `${s.name}（${s.short}，${s.score} 分）`).join('、')
      : (region === 'shanghai' ? '综合题中的选择/填空小问' : '选择题或非选择题的基础小问');
    const baseNote = String(kp.examNote || '').replace(/北京卷/g, label);
    const examNote = `${label}视角：本知识点主要落在「${slotText}」。${baseNote} ${REGION_STYLE[region]}`;
    const examLink = `复习抓手：${kp.core} 易错提醒：${c.pitfalls[0]} 记忆锚点：${c.memoryTrick}`;
    out[region][kp.id] = { examNote, examLink, generatedBy: 'biology-editorial-v1' };
  }
}
fs.writeFileSync(path.join(DATA, 'region-exam-seed.json'), JSON.stringify(out, null, 2));
console.log('region-exam-seed.json:', Object.keys(out).map((r) => `${REGION_LABEL[r]} ${Object.keys(out[r]).length}`).join(' / '));
