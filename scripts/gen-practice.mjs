// 生成章节配套练习种子（60 知识点 × 5 题 = 300 题）：3 单选 + 1 填空 + 1 解答
import fs from 'node:fs'; import path from 'node:path';
import { loadKG, loadContentMap, buildPractice, DATA } from './content-utils.mjs';
const kg = loadKG(); const content = loadContentMap(); const out = {}; let total = 0;
for (const kp of kg.kps) { const c = content.get(kp.id); if (!c) throw new Error('缺少内容 ' + kp.id); const pack = buildPractice(kp, c); out[kp.id] = pack; total += pack.questions.length; }
fs.writeFileSync(path.join(DATA, 'practice-seed.json'), JSON.stringify(out, null, 2));
console.log('practice-seed.json:', Object.keys(out).length, '个知识点，', total, '题');
