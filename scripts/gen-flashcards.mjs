// 生成闪卡种子：由知识点教学包自动抽取，按 kpId|front 去重
import fs from 'node:fs'; import path from 'node:path';
import { loadKG, loadContentMap, buildFlashcards, DATA } from './content-utils.mjs';
const kg = loadKG(); const content = loadContentMap(); const cards = []; const seen = new Set();
for (const kp of kg.kps) { const c = content.get(kp.id); for (const card of buildFlashcards(kp, c)) { const key = card.kpId + '|' + card.front; if (seen.has(key)) continue; seen.add(key); cards.push(card); } }
const byType = {}; for (const c of cards) byType[c.type] = (byType[c.type] || 0) + 1;
const out = { generatedAt: new Date().toISOString(), count: cards.length, byType, cards };
fs.writeFileSync(path.join(DATA, 'flashcards-seed.json'), JSON.stringify(out, null, 2));
console.log('flashcards-seed.json:', cards.length, '张', JSON.stringify(byType));
