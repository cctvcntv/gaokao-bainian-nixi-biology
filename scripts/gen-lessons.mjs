// 生成系统讲义种子（60 份）：由知识点教学包确定性派生，保证离线可复现
import fs from 'node:fs'; import path from 'node:path';
import { loadKG, loadContentMap, buildLesson, DATA } from './content-utils.mjs';
const kg = loadKG(); const content = loadContentMap(); const out = {};
for (const kp of kg.kps) { const c = content.get(kp.id); if (!c) throw new Error('缺少内容 ' + kp.id); out[kp.id] = buildLesson(kp, c); }
fs.writeFileSync(path.join(DATA, 'lessons-seed.json'), JSON.stringify(out, null, 2));
console.log('lessons-seed.json:', Object.keys(out).length, '份');
