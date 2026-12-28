// 示意图构建器 A：分子与细胞、遗传与进化、稳态与调节（kp 1–30）
export const BUILDERS_A = {
  'kp-cell-theory': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 原核
    b += ellipse(160, 190, 108, 62, { fill: C.amberSoft, stroke: C.amber, sw: 2 });
    b += `<path d="M90 190 C120 160, 150 215, 180 185 C200 165, 225 205, 240 190" fill="none" stroke="${C.coral}" stroke-width="3" stroke-linecap="round"/>`;
    for (let i = 0; i < 12; i++) b += circle(100 + (i % 6) * 20, 160 + Math.floor(i / 6) * 55, 3, { fill: C.teal, stroke: 'none' });
    b += arrow(268, 190, 302, 190, { color: C.muted, label: '对比', offset: -10 });
    b += t(160, 282, '原核细胞：无核膜，只有核糖体', { size: 12, fill: C.amber, anchor: 'middle', weight: 700 });
    // 真核
    b += circle(456, 190, 86, { fill: C.greenSoft, stroke: C.green, sw: 2 });
    b += circle(456, 180, 28, { fill: C.violetSoft, stroke: C.violet, sw: 2 });
    b += t(456, 185, '核', { size: 14, fill: C.violet, anchor: 'middle', weight: 700 });
    b += ellipse(405, 225, 16, 9, { fill: C.amberSoft, stroke: C.amber });
    b += ellipse(505, 220, 14, 9, { fill: C.tealSoft, stroke: C.teal });
    b += circle(478, 245, 7, { fill: C.greenSoft, stroke: C.green });
    b += t(456, 302, '真核细胞：有核膜包被的细胞核', { size: 12, fill: C.greenDark, anchor: 'middle', weight: 700 });
    // 右侧要点
    b += box(570, 92, 132, 100, '细胞学说', ['一切动植物由细胞构成', '细胞是相对独立单位', '新细胞由老细胞产生'], { accent: C.green, size: 11 });
    b += box(570, 205, 132, 92, '生命系统层次', ['细胞→组织→器官', '→个体→种群→群落', '→生态系统→生物圈'], { accent: C.teal, size: 11 });
    b += t(360, 345, '病毒：无细胞结构，必须寄生在活细胞内增殖', { size: 11.5, fill: C.muted, anchor: 'middle' });
    return { title: '原核细胞 vs 真核细胞', subtitle: '分水岭：有无以核膜为界限的细胞核', caption: '原核细胞无核膜、无核仁、无染色体，只有核糖体；真核细胞有核膜、核仁、染色体和多种细胞器；病毒无细胞结构', accent: C.green, body: b };
  },
  'kp-elements-inorganic': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(36, 92, '鲜重元素含量（质量分数）', { size: 13, weight: 700, fill: C.greenDark });
    const bars = [['O 氧', 65, C.teal], ['C 碳', 18, C.green], ['H 氢', 10, C.amber], ['N 氮', 3, C.violet], ['其他', 4, C.coral]];
    bars.forEach(([name, v, col], i) => {
      const y = 110 + i * 34;
      b += t(36, y + 14, name, { size: 12, weight: 600 });
      b += rect(104, y, 200 * (v / 65), 18, { fill: col, stroke: 'none', rx: 9, opacity: 0.85 });
      b += t(112 + 200 * (v / 65), y + 14, v + '%', { size: 11.5, fill: col, weight: 700 });
    });
    b += t(36, 300, '鲜重最多是 O；干重最多是 C（碳链为骨架）', { size: 11.5, fill: C.muted });
    // 右：水
    b += box(360, 88, 160, 118, '自由水', ['良好溶剂、参与反应', '自由水/结合水↑', '→ 代谢旺、抗逆弱'], { accent: C.teal, size: 11.5 });
    b += box(534, 88, 160, 118, '结合水', ['细胞结构的重要组成', '比例↑ → 抗寒抗旱', '越冬植物结合水增多'], { accent: C.violet, size: 11.5 });
    b += box(360, 220, 334, 84, '无机盐（多以离子形式存在）', ['Mg→叶绿素  Fe→血红蛋白  Ca²⁺→防抽搐', 'B→花而不实  P→磷脂/核酸；维持 pH 与渗透压'], { accent: C.amber, size: 11.5 });
    b += t(36, 345, '元素来自无机自然界，但含量不同：统一性 + 差异性', { size: 11.5, fill: C.muted });
    return { title: '细胞中的元素、水与无机盐', subtitle: '鲜重看 O、干重看 C；自由水代谢、结合水抗逆', caption: '组成细胞的元素鲜重含氧最多、干重含碳最多；自由水与结合水比例影响代谢与抗逆；无机盐多以离子形式参与结构与调节', accent: C.teal, body: b };
  },
  'kp-sugars-lipids': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(30, 86, 315, 250, '糖类：主要能源物质', [], { accent: C.amber, size: 12 });
    const rows = [
      ['单糖', '葡萄糖·果糖·半乳糖·核糖·脱氧核糖', C.amberSoft],
      ['二糖', '蔗糖·麦芽糖（植物） / 乳糖（动物）', C.greenSoft],
      ['多糖', '淀粉（植储）·糖原（动储）·纤维素（壁）·几丁质', C.tealSoft],
    ];
    rows.forEach(([n, d, soft], i) => {
      const y = 124 + i * 66;
      b += `<rect x="46" y="${y}" width="283" height="52" rx="9" fill="${soft}"/>`;
      b += chip(56, y + 8, n, C.white, C.ink);
      b += t(56, y + 44, d, { size: 10.5, fill: C.muted });
    });
    b += t(48, 326, '还原糖（葡萄糖/麦芽糖等）遇斐林试剂水浴→砖红', { size: 10.5, fill: C.amber, weight: 600 });
    b += arrow(352, 208, 382, 208, { color: C.muted });
    b += box(390, 86, 304, 250, '脂质：储能、成膜、调节', [], { accent: C.violet, size: 12 });
    const rows2 = [
      ['脂肪', 'C、H、O；H 比例高、O 低 → 良好储能；保温缓冲', C.amberSoft],
      ['磷脂', '含 C、H、O、N、P → 细胞膜与细胞器膜的重要成分', C.greenSoft],
      ['固醇', '胆固醇（动物膜/脂质运输）·性激素·维生素 D', C.violetSoft],
    ];
    rows2.forEach(([n, d, soft], i) => {
      const y = 124 + i * 66;
      b += `<rect x="406" y="${y}" width="272" height="52" rx="9" fill="${soft}"/>`;
      b += chip(416, y + 8, n, C.white, C.ink);
      b += t(416, y + 44, d, { size: 10.5, fill: C.muted });
    });
    b += t(410, 326, '脂肪检测：苏丹Ⅲ→橘黄；50% 酒精洗浮色', { size: 10.5, fill: C.violet, weight: 600 });
    return { title: '糖类与脂质：分类与检测', subtitle: '糖供能快，脂肪存得久；磷脂砌膜，固醇调节', caption: '糖类分单糖、二糖、多糖；脂质分脂肪、磷脂、固醇；还原糖用斐林试剂水浴检测，脂肪用苏丹Ⅲ染成橘黄色', accent: C.amber, body: b };
  },
  'kp-proteins': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 氨基酸通式
    b += box(28, 86, 280, 138, '氨基酸结构通式', [], { accent: C.green });
    b += circle(168, 168, 20, { fill: C.greenSoft, stroke: C.green, sw: 2 });
    b += t(168, 173, 'C', { size: 15, weight: 700, anchor: 'middle', fill: C.greenDark });
    b += t(168, 132, 'R 基（决定种类）', { size: 11, anchor: 'middle', fill: C.violet, weight: 600 });
    b += t(100, 173, 'H₂N—', { size: 12, anchor: 'end', fill: C.ink });
    b += t(236, 173, '—COOH', { size: 12, fill: C.ink });
    b += t(168, 208, 'H', { size: 12, anchor: 'middle', fill: C.ink });
    b += arrow(316, 150, 354, 150, { color: C.green, label: '脱水缩合', offset: -10 });
    // 肽链
    b += box(362, 86, 332, 138, '肽链：n 个氨基酸 − m 条链', [], { accent: C.teal });
    const cols = [C.amber, C.teal, C.violet, C.green, C.coral, C.blue, C.amber];
    for (let i = 0; i < 7; i++) {
      const x = 386 + i * 42;
      b += circle(x, 168, 15, { fill: cols[i], stroke: C.white, sw: 2, opacity: 0.85 });
      b += t(x, 172, 'AA', { size: 9.5, anchor: 'middle', fill: C.white, weight: 700 });
      if (i < 6) b += t(x + 21, 162, '—CO—NH—', { size: 7.5, anchor: 'middle', fill: C.muted });
    }
    b += t(528, 202, '脱水数 = 肽键数 = n − m', { size: 11.5, anchor: 'middle', fill: C.teal, weight: 700 });
    // 下：结构多样性与功能
    b += box(28, 238, 222, 92, '结构多样性四来源', ['氨基酸种类、数目、排列顺序', '肽链盘曲折叠的空间结构'], { accent: C.amber, size: 11.5 });
    b += box(266, 238, 222, 92, '变性 vs 盐析', ['高温/强酸碱→变性，不可逆', '盐析→析出，结构未破坏，可逆'], { accent: C.coral, size: 11.5 });
    b += box(504, 238, 190, 92, '功能五方面', ['结构·催化·运输', '信息识别·免疫'], { accent: C.violet, size: 11.5 });
    b += t(360, 352, '结构决定功能：形状一变，工作就做不了', { size: 11.5, fill: C.muted, anchor: 'middle' });
    return { title: '蛋白质：从氨基酸到功能', subtitle: '氨基酸脱水缩合→肽链盘曲折叠→结构决定功能', caption: '氨基酸至少含一个氨基和一个羧基连接在同一中心碳上；脱水数=肽键数=氨基酸数−肽链数；结构多样性决定功能多样性', accent: C.green, body: b };
  },
  'kp-nucleic-acids': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(28, 86, 316, 150, '核苷酸 = 磷酸 + 五碳糖 + 碱基', [], { accent: C.teal });
    b += circle(86, 162, 24, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(86, 166, '磷酸', { size: 10.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += `<polygon points="150,136 188,150 188,190 150,204 116,190 116,150" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="2"/>`; b += t(152, 173, '五碳糖', { size: 10.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    b += rect(226, 144, 94, 36, { fill: C.violetSoft, stroke: C.violet, sw: 2, rx: 18 }); b += t(273, 167, '含氮碱基', { size: 10.5, anchor: 'middle', fill: C.violet, weight: 700 });
    b += arrow(110, 162, 116, 162, { color: C.muted }); b += arrow(190, 168, 224, 168, { color: C.muted });
    b += t(186, 222, '脱氧核糖 + A/T/G/C = DNA；核糖 + A/U/G/C = RNA', { size: 10.5, anchor: 'middle', fill: C.muted });
    b += box(360, 86, 334, 150, 'DNA 双链 vs RNA 单链', [], { accent: C.green });
    b += t(470, 126, 'DNA：双链、反向平行、A—T、G—C', { size: 11.5, fill: C.greenDark, weight: 700 });
    for (let i = 0; i < 8; i++) { b += rect(390 + i * 34, 140, 22, 10, { fill: i % 2 ? C.teal : C.green, stroke: 'none', rx: 4 }); b += t(401 + i * 34, 165, 'ATGC'[i % 4], { size: 8.5, anchor: 'middle', fill: C.muted }); }
    b += t(470, 194, 'RNA：单链、A—U、G—C', { size: 11.5, fill: C.teal, weight: 700 });
    for (let i = 0; i < 8; i++) b += rect(390 + i * 34, 204, 22, 9, { fill: C.teal, stroke: 'none', rx: 4 });
    b += box(28, 248, 316, 82, '核酸的功能与分布', ['遗传信息携带者；DNA 主要在细胞核', '线粒体/叶绿体也有少量；RNA 主要在细胞质'], { accent: C.violet, size: 11.5 });
    b += box(360, 248, 334, 82, '生物大分子以碳链为骨架', ['多糖→单糖；蛋白质→氨基酸', '核酸→核苷酸；碳原子成链能力决定多样性'], { accent: C.amber, size: 11.5 });
    return { title: '核酸：DNA 与 RNA', subtitle: '核苷酸是基本单位；DNA 特有 T，RNA 特有 U', caption: '核苷酸由磷酸、五碳糖、含氮碱基组成；DNA 通常双链、含脱氧核糖与 T，RNA 通常单链、含核糖与 U；核酸是遗传信息的携带者', accent: C.teal, body: b };
  },
  'kp-cell-membrane': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(360, 88, '细胞膜外（有糖蛋白 → 判断外侧）', { size: 11.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    // 磷脂双分子层
    for (let i = 0; i < 22; i++) {
      const x = 48 + i * 29;
      b += circle(x, 150, 8, { fill: C.tealSoft, stroke: C.teal, sw: 1.5 });
      b += line(x, 158, x - 2, 174, { stroke: C.teal, sw: 2 });
      b += line(x + 3, 158, x + 5, 174, { stroke: C.teal, sw: 2 });
      b += circle(x, 226, 8, { fill: C.tealSoft, stroke: C.teal, sw: 1.5 });
      b += line(x, 218, x - 2, 202, { stroke: C.teal, sw: 2 });
      b += line(x + 3, 218, x + 5, 202, { stroke: C.teal, sw: 2 });
    }
    // 膜蛋白
    b += rect(150, 132, 54, 112, { fill: C.greenSoft, stroke: C.green, sw: 2, rx: 16 });
    b += t(177, 194, '载体/通道', { size: 10, anchor: 'middle', fill: C.greenDark, weight: 700 });
    b += rect(420, 146, 44, 84, { fill: C.violetSoft, stroke: C.violet, sw: 2, rx: 14 });
    b += t(442, 192, '膜蛋白', { size: 10, anchor: 'middle', fill: C.violet, weight: 700 });
    // 糖蛋白（外侧）
    b += `<path d="M300 140 l-4 -16 m4 16 l0 -20 m0 20 l5 -15" stroke="${C.amber}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    b += t(300, 112, '糖蛋白', { size: 10.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += t(360, 262, '磷脂双分子层：基本支架（亲水头朝外、疏水尾朝内）', { size: 11.5, anchor: 'middle', fill: C.muted });
    b += box(28, 278, 210, 72, '结构特点', ['具有一定的流动性', '磷脂/大多数蛋白质可运动'], { accent: C.teal, size: 11 });
    b += box(254, 278, 216, 72, '功能一：控制物质进出', ['选择透过性', '被动/主动运输、胞吞胞吐'], { accent: C.green, size: 11 });
    b += box(486, 278, 206, 72, '功能二：信息交流', ['直接接触、通道、激素', '糖蛋白参与细胞识别'], { accent: C.violet, size: 11 });
    return { title: '细胞膜：流动镶嵌模型', subtitle: '磷脂双分子层是骨架，蛋白质是门与信号员，外侧有糖被', caption: '细胞膜以磷脂双分子层为基本支架，蛋白质覆盖、贯穿或镶嵌其中，具有一定流动性；糖蛋白位于外侧，体现控制物质进出和信息交流功能', accent: C.teal, body: b };
  },
  'kp-organelles': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 细胞轮廓
    b += `<rect x="34" y="88" width="392" height="236" rx="90" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="2.5" opacity="0.65"/>`;
    // 核
    b += circle(230, 180, 46, { fill: C.violetSoft, stroke: C.violet, sw: 2 });
    b += circle(242, 176, 12, { fill: C.violet, stroke: C.violet, sw: 1, opacity: 0.7 });
    b += t(230, 238, '细胞核', { size: 11.5, fill: C.violet, anchor: 'middle', weight: 700 });
    // 线粒体
    b += ellipse(120, 138, 34, 16, { fill: C.coralSoft, stroke: C.coral, sw: 2 });
    b += `<path d="M96 138 q10 -10 20 0 q10 10 20 0" fill="none" stroke="${C.coral}" stroke-width="1.8"/>`;
    b += t(120, 168, '线粒体·供能', { size: 10, fill: C.coral, anchor: 'middle', weight: 600 });
    // 叶绿体
    b += ellipse(330, 132, 36, 18, { fill: C.greenSoft, stroke: C.green, sw: 2 });
    b += `<path d="M306 132 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" fill="none" stroke="${C.green}" stroke-width="1.8"/>`;
    b += t(330, 164, '叶绿体·光合', { size: 10, fill: C.green, anchor: 'middle', weight: 600 });
    // 高尔基体
    b += `<path d="M84 258 q26 -16 52 0 M80 270 q30 -18 60 0 M86 282 q24 -14 48 0" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>`;
    b += t(110, 300, '高尔基体', { size: 10, fill: C.amber, anchor: 'middle', weight: 600 });
    // 内质网
    b += `<path d="M300 210 q22 -12 44 0 q-18 14 4 26 M292 230 q26 -10 48 4" fill="none" stroke="${C.teal}" stroke-width="3" stroke-linecap="round"/>`;
    b += t(322, 268, '内质网', { size: 10, fill: C.teal, anchor: 'middle', weight: 600 });
    // 溶酶体、核糖体
    b += circle(54, 206, 12, { fill: C.blueSoft, stroke: C.blue }); b += t(54, 210, '溶', { size: 9, anchor: 'middle', fill: C.blue, weight: 700 });
    for (let i = 0; i < 6; i++) b += circle(180 + i * 12, 278, 3.2, { fill: C.ink, stroke: 'none' });
    b += t(210, 298, '核糖体', { size: 9.5, fill: C.muted, anchor: 'middle' });
    // 分泌蛋白路线
    b += box(446, 88, 248, 78, '分泌蛋白快递路线', ['核糖体 → 内质网 → 高尔基体 → 细胞膜'], { accent: C.green, size: 11.5 });
    b += box(446, 178, 248, 74, '膜面积变化', ['内质网减小 · 高尔基体基本不变', '细胞膜增大 · 线粒体全程供能'], { accent: C.teal, size: 11 });
    b += box(446, 264, 248, 72, '生物膜系统', ['细胞器膜 + 细胞膜 + 核膜', '结构功能紧密联系、分工协作'], { accent: C.violet, size: 11 });
    b += t(34, 352, '双层膜：线粒体/叶绿体；单层膜：内质网/高尔基体/液泡/溶酶体；无膜：核糖体/中心体', { size: 10.5, fill: C.muted });
    return { title: '细胞器分工与生物膜系统', subtitle: '细胞是分工协作的工厂，膜系统连接各车间', caption: '线粒体供能、叶绿体光合、内质网加工、高尔基体分拣、核糖体合成蛋白质、溶酶体消化；分泌蛋白路线：核糖体→内质网→高尔基体→细胞膜', accent: C.green, body: b };
  },
  'kp-nucleus': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += circle(180, 190, 96, { fill: C.violetSoft, stroke: C.violet, sw: 3 });
    b += circle(180, 190, 82, { fill: 'none', stroke: C.violet, sw: 1.5, opacity: 0.7 });
    b += circle(214, 162, 24, { fill: C.violet, stroke: C.violet, sw: 1.5, opacity: 0.75 });
    b += t(214, 166, '核仁', { size: 11, anchor: 'middle', fill: C.white, weight: 700 });
    b += `<path d="M110 210 C140 180, 160 235, 190 205 C215 180, 235 225, 256 200" fill="none" stroke="${C.coral}" stroke-width="2.5" stroke-linecap="round"/>`;
    b += t(140, 252, '染色质（DNA+蛋白质）', { size: 10.5, anchor: 'middle', fill: C.coral, weight: 600 });
    // 核孔
    for (const [x, y] of [[180, 94], [260, 150], [260, 230], [180, 286], [100, 230], [100, 150]]) { b += circle(x, y, 5, { fill: C.white, stroke: C.violet, sw: 2 }); }
    b += t(304, 116, '核孔：大分子进出', { size: 10.5, fill: C.violet, weight: 600 });
    b += arrow(278, 122, 304, 122, { color: C.violet, sw: 1.8 });
    b += t(58, 112, '核膜（双层）', { size: 10.5, fill: C.violet, weight: 600 });
    // 右侧四实验
    b += box(348, 88, 342, 70, '美西螈核移植 → 肤色由细胞核控制', ['取黑色美西螈胚胎细胞核 → 注入白色卵细胞 → 发育成黑色'], { accent: C.green, size: 11 });
    b += box(348, 168, 342, 70, '蝾螈受精卵横缢 → 核控制分裂与分化', ['有核一半分裂发育；无核一半不分裂并死亡'], { accent: C.teal, size: 11 });
    b += box(348, 248, 342, 70, '变形虫去核 / 伞藻核移植', ['去核不能生长分裂；伞藻形态主要由细胞核决定'], { accent: C.amber, size: 11 });
    b += t(348, 344, '结论：细胞核是遗传信息库，是细胞代谢和遗传的控制中心', { size: 11.5, fill: C.violet, weight: 700 });
    return { title: '细胞核的结构与功能', subtitle: '核膜、核孔、核仁、染色质；四个经典实验', caption: '细胞核由核膜、核孔、核仁、染色质组成；核孔实现核质大分子交换；染色质与染色体是同种物质不同时期状态；细胞核是代谢与遗传控制中心', accent: C.violet, body: b };
  },
  'kp-transport': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 膜
    b += `<rect x="34" y="160" width="652" height="34" rx="17" fill="${C.tealSoft}" stroke="${C.teal}" stroke-width="1.5" opacity="0.9"/>`;
    b += t(360, 182, '细胞膜（磷脂双分子层）', { size: 11, anchor: 'middle', fill: C.teal, weight: 700 });
    b += t(48, 108, '细胞外（高浓度）', { size: 11, fill: C.muted }); b += t(670, 248, '细胞内（低浓度）', { size: 11, fill: C.muted, anchor: 'end' });
    // 自由扩散
    b += arrow(110, 122, 110, 238, { color: C.green, label: '自由扩散', offset: -6 });
    b += t(110, 264, '顺浓度·无载体·不耗能', { size: 10, anchor: 'middle', fill: C.greenDark });
    b += t(110, 282, 'O₂、CO₂、甘油、乙醇', { size: 10, anchor: 'middle', fill: C.muted });
    // 协助扩散
    b += `<rect x="270" y="146" width="22" height="62" rx="10" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="2"/>`;
    b += arrow(281, 122, 281, 238, { color: C.amber, label: '协助扩散', offset: -6 });
    b += t(281, 264, '顺浓度·需通道/载体·不耗能', { size: 10, anchor: 'middle', fill: C.amber });
    b += t(281, 282, '葡萄糖进红细胞、水通道', { size: 10, anchor: 'middle', fill: C.muted });
    // 主动运输
    b += `<rect x="444" y="146" width="26" height="62" rx="10" fill="${C.coralSoft}" stroke="${C.coral}" stroke-width="2"/>`;
    b += arrow(457, 238, 457, 122, { color: C.coral, label: '主动运输（逆浓度）', offset: 16 });
    b += t(457, 264, '逆浓度·需载体·耗 ATP', { size: 10, anchor: 'middle', fill: C.coral });
    b += t(457, 282, '小肠吸收葡萄糖、根吸收无机盐', { size: 10, anchor: 'middle', fill: C.muted });
    // 胞吞胞吐
    b += circle(606, 152, 16, { fill: C.violetSoft, stroke: C.violet, sw: 2 });
    b += arrow(606, 174, 606, 218, { color: C.violet });
    b += t(606, 264, '胞吞 / 胞吐', { size: 10.5, anchor: 'middle', fill: C.violet, weight: 700 });
    b += t(606, 282, '大分子·耗能·膜流动性', { size: 10, anchor: 'middle', fill: C.muted });
    // 底部卡片
    b += box(34, 304, 300, 56, '质壁分离与复原', ['外界浓度>细胞液→失水；清水→吸水复原'], { accent: C.green, size: 11, titleSize: 12 });
    b += box(350, 304, 336, 56, '曲线限制因素', ['载体饱和→平台；主动运输还受 O₂/ATP 限制'], { accent: C.teal, size: 11, titleSize: 12 });
    return { title: '物质跨膜运输的四种方式', subtitle: '顺浓度不耗能是扩散，逆浓度耗能要载体', caption: '自由扩散顺浓度、无载体、不耗能；协助扩散顺浓度、需转运蛋白、不耗能；主动运输逆浓度、需载体、耗能；大分子靠胞吞胞吐', accent: C.teal, body: b };
  },
  'kp-enzymes-atp': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 酶降低活化能曲线
    b += t(34, 96, '酶降低活化能', { size: 13, weight: 700, fill: C.greenDark });
    b += line(50, 254, 330, 254, { stroke: C.muted, sw: 1.2 }); b += line(50, 254, 50, 112, { stroke: C.muted, sw: 1.2 });
    b += t(340, 258, '反应进程', { size: 10, fill: C.muted, anchor: 'end' });
    b += t(44, 120, '能量', { size: 10, fill: C.muted, anchor: 'end' });
    b += poly([[58, 180], [120, 124], [160, 112], [200, 150], [250, 220], [316, 226]], { stroke: C.amber, sw: 2.5 });
    b += poly([[58, 180], [120, 160], [160, 148], [200, 174], [250, 220], [316, 226]], { stroke: C.green, sw: 2.5, dash: '6 5' });
    b += t(160, 104, '无催化剂', { size: 10, fill: C.amber, anchor: 'middle', weight: 600 });
    b += t(198, 138, '有酶', { size: 10, fill: C.green, anchor: 'middle', weight: 700 });
    b += t(160, 276, '活化能降低 → 更容易反应；酶不提供能量、不改平衡', { size: 10.5, anchor: 'middle', fill: C.muted });
    // ATP 循环
    b += box(376, 86, 314, 168, 'ATP—ADP 循环（直接能源）', [], { accent: C.teal });
    b += circle(470, 170, 34, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(470, 174, 'ATP', { size: 14, anchor: 'middle', fill: C.amber, weight: 800 });
    b += circle(614, 170, 34, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(614, 174, 'ADP+Pi', { size: 12, anchor: 'middle', fill: C.teal, weight: 700 });
    b += arrow(506, 156, 578, 156, { color: C.coral, label: '水解供能', offset: -8 });
    b += arrow(578, 190, 506, 190, { color: C.green, label: '呼吸/光合合成', offset: 13 });
    b += t(532, 238, '结构：A—P~P~P（远离腺苷的高能磷酸键先断）', { size: 10.5, anchor: 'middle', fill: C.muted });
    b += box(34, 300, 310, 58, '酶的特性', ['高效性 · 专一性 · 作用条件较温和'], { accent: C.green, size: 11.5, titleSize: 12 });
    b += box(360, 300, 330, 58, '温度/pH 曲线', ['最适点最高；高温、过酸、过碱变性失活'], { accent: C.coral, size: 11.5, titleSize: 12 });
    return { title: '酶与 ATP：降低门槛与直接供能', subtitle: '酶只降低活化能；ATP 断远端高能磷酸键放能', caption: '酶通过降低活化能加快反应，不提供能量、不改变平衡；ATP 是直接能源，结构 A—P~P~P，水解时远离腺苷的高能磷酸键断裂', accent: C.green, body: b };
  },
  'kp-cell-respiration': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += rect(30, 98, 130, 54, { fill: C.amberSoft, stroke: C.amber, sw: 2, rx: 14 }); b += t(95, 121, '葡萄糖 C₆H₁₂O₆', { size: 11.5, anchor: 'middle', weight: 700, fill: C.amber }); b += t(95, 140, '细胞质基质', { size: 10, anchor: 'middle', fill: C.muted });
    b += arrow(164, 125, 208, 125, { color: C.green, label: '① 少量ATP', offset: -8 });
    b += rect(212, 98, 128, 54, { fill: C.greenSoft, stroke: C.green, sw: 2, rx: 14 }); b += t(276, 121, '丙酮酸 + [H]', { size: 11.5, anchor: 'middle', weight: 700, fill: C.greenDark }); b += t(276, 140, '细胞质基质', { size: 10, anchor: 'middle', fill: C.muted });
    b += arrow(344, 125, 386, 125, { color: C.teal, label: '② +H₂O 少量ATP', offset: -8 });
    b += rect(390, 98, 130, 54, { fill: C.tealSoft, stroke: C.teal, sw: 2, rx: 14 }); b += t(455, 121, 'CO₂ + [H]', { size: 11.5, anchor: 'middle', weight: 700, fill: C.teal }); b += t(455, 140, '线粒体基质', { size: 10, anchor: 'middle', fill: C.muted });
    b += arrow(524, 125, 562, 125, { color: C.coral, label: '③ +O₂ 大量ATP', offset: -8 });
    b += rect(566, 98, 124, 54, { fill: C.coralSoft, stroke: C.coral, sw: 2, rx: 14 }); b += t(628, 121, 'H₂O', { size: 12, anchor: 'middle', weight: 700, fill: C.coral }); b += t(628, 140, '线粒体内膜', { size: 10, anchor: 'middle', fill: C.muted });
    b += t(360, 176, '总反应：C₆H₁₂O₆ + 6O₂ + 6H₂O → 6CO₂ + 12H₂O + 大量能量', { size: 11.5, anchor: 'middle', fill: C.ink, weight: 600 });
    b += box(34, 200, 310, 118, '无氧呼吸（细胞质基质）', ['产乳酸：C₆H₁₂O₆ → 2C₃H₆O₃ + 少量能量', '产酒精：C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 少量能量', '第一阶段与有氧呼吸相同'], { accent: C.violet, size: 11 });
    b += box(360, 200, 330, 118, '曲线与计算', ['CO₂释放 = O₂吸收 → 只有有氧呼吸', 'CO₂释放 > O₂吸收 → 有氧 + 无氧（产酒精）', '不吸 O₂ 只放 CO₂ → 只有无氧；乳酸不产 CO₂'], { accent: C.amber, size: 11 });
    return { title: '细胞呼吸：有氧三阶段与无氧两产物', subtitle: '质基 → 线基 → 线内膜；无氧产乳酸或酒精+CO₂', caption: '有氧呼吸三阶段场所分别为细胞质基质、线粒体基质、线粒体内膜；无氧呼吸全程在细胞质基质，产乳酸或酒精和 CO₂', accent: C.coral, body: b };
  },
  'kp-photosynthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += ellipse(170, 178, 120, 92, { fill: C.greenSoft, stroke: C.green, sw: 2.5 });
    // 类囊体堆
    for (let i = 0; i < 5; i++) b += ellipse(118, 126 + i * 16, 54, 7, { fill: C.tealSoft, stroke: C.teal, sw: 1.5 });
    b += t(118, 236, '类囊体薄膜 · 光反应', { size: 10.5, anchor: 'middle', fill: C.teal, weight: 700 });
    b += t(118, 252, 'H₂O → O₂ + NADPH；ADP+Pi → ATP', { size: 9.5, anchor: 'middle', fill: C.muted });
    // 基质 & C3/C5
    b += circle(212, 148, 26, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(212, 152, 'C₅', { size: 12, anchor: 'middle', fill: C.amber, weight: 800 });
    b += arrow(214, 196, 214, 174, { color: C.coral, label: 'CO₂', offset: 12 });
    b += circle(212, 222, 26, { fill: C.coralSoft, stroke: C.coral, sw: 2 }); b += t(212, 226, 'C₃', { size: 12, anchor: 'middle', fill: C.coral, weight: 800 });
    b += arrow(212, 174, 212, 196, { color: C.amber, sw: 1.8 });
    b += arrow(240, 210, 270, 170, { color: C.green, label: 'ATP/NADPH', offset: -8 });
    b += t(250, 286, '叶绿体基质 · 暗反应（卡尔文循环）', { size: 10.5, anchor: 'middle', fill: C.green, weight: 700 });
    // 右侧：光→暗 连接
    b += box(320, 88, 170, 86, '光反应产物', ['O₂ 释放', 'ATP、NADPH 去暗反应'], { accent: C.teal, size: 11 });
    b += box(320, 188, 170, 86, '暗反应产物', ['糖类（CH₂O）', 'ADP、Pi、NADP⁺ 回光反应'], { accent: C.green, size: 11 });
    b += arrow(408, 176, 408, 186, { color: C.amber, label: '供能供氢', offset: 14 });
    b += box(506, 88, 184, 186, '突变条件推 C₃/C₅', ['停光：ATP/NADPH↓ → C₃↑、C₅↓', '降 CO₂：固定↓ → C₃↓、C₅↑', '光补偿点：光合 = 呼吸', '光饱和点：净光合最大'], { accent: C.violet, size: 10.5 });
    b += t(360, 344, '总反应：CO₂ + H₂O →（光能·叶绿体）(CH₂O) + O₂', { size: 11.5, anchor: 'middle', fill: C.ink, weight: 600 });
    return { title: '光合作用：光反应与暗反应', subtitle: '类囊体薄膜造 ATP/NADPH，叶绿体基质把 CO₂ 还原成糖', caption: '光反应在类囊体薄膜：水光解产 O₂，合成 ATP 和 NADPH；暗反应在基质：CO₂+C₅→2C₃，C₃ 还原成糖；停光→C₃增、C₅减；降CO₂→C₃减、C₅增', accent: C.green, body: b };
  },
  'kp-cell-division': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const stages = [['间期', 'DNA复制', '—'], ['前期', '膜仁消失显两体', '散乱'], ['中期', '赤道板排列', '形数清晰'], ['后期', '点裂数加均两极', '着丝点分裂'], ['末期', '两消两现', '细胞板']];
    stages.forEach(([name, desc, tag], i) => {
      const cx = 86 + i * 136;
      b += circle(cx, 170, 44, { fill: C.greenSoft, stroke: C.green, sw: 2 });
      b += t(cx, 118, name, { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark });
      b += t(cx, 232, desc, { size: 10.5, anchor: 'middle', fill: C.ink });
      b += t(cx, 250, tag, { size: 10, anchor: 'middle', fill: C.muted });
      if (i === 1) { b += line(cx - 18, 156, cx - 4, 184, { stroke: C.violet, sw: 2.5 }); b += line(cx + 4, 156, cx + 18, 184, { stroke: C.violet, sw: 2.5 }); b += line(cx - 22, 180, cx + 22, 152, { stroke: C.teal, sw: 1.5 }); b += line(cx - 22, 152, cx + 22, 180, { stroke: C.teal, sw: 1.5 }); }
      if (i === 2) { b += line(cx - 28, 170, cx + 28, 170, { stroke: C.amber, sw: 1.5, dash: '4 3' }); for (const dx of [-16, 0, 16]) { b += line(cx + dx, 154, cx + dx, 186, { stroke: C.violet, sw: 2.5 }); } }
      if (i === 3) { for (const dx of [-22, -16, 16, 22]) b += line(cx + dx, dx < 0 ? 184 : 156, cx + dx, dx < 0 ? 156 : 184, { stroke: C.violet, sw: 2.5 }); b += arrow(cx, 170, cx - 30, 170, { color: C.coral, sw: 1.5 }); b += arrow(cx, 170, cx + 30, 170, { color: C.coral, sw: 1.5 }); }
      if (i === 4) { b += circle(cx - 20, 170, 14, { fill: 'none', stroke: C.violet, sw: 2 }); b += circle(cx + 20, 170, 14, { fill: 'none', stroke: C.violet, sw: 2 }); b += line(cx, 150, cx, 190, { stroke: C.green, sw: 2 }); }
    });
    for (let i = 0; i < 4; i++) b += arrow(132 + i * 136, 170, 178 + i * 136, 170, { color: C.muted, sw: 1.6 });
    b += box(34, 286, 300, 62, '数量变化（2n=4）', ['间期后 DNA=8；后期染色体=8、单体=0', '末期结束 染色体=4、DNA=4'], { accent: C.teal, size: 10.5, titleSize: 12 });
    b += box(350, 286, 336, 62, '装片制作：解离→漂洗→染色→制片', ['解离液：盐酸+酒精(1:1)；甲紫/醋酸洋红染染色体'], { accent: C.amber, size: 10.5, titleSize: 12 });
    return { title: '有丝分裂五个时期', subtitle: '复制一套书，再对半分给两个子细胞', caption: '间期 DNA 复制；前期膜仁消失显两体；中期赤道板排列；后期着丝点分裂；末期两消两现；观察装片步骤为解离、漂洗、染色、制片', accent: C.green, body: b };
  },
  'kp-differentiation-death': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += circle(110, 180, 34, { fill: C.greenSoft, stroke: C.green, sw: 2 }); b += t(110, 176, '干细胞', { size: 11.5, anchor: 'middle', weight: 700, fill: C.greenDark }); b += t(110, 192, '全套基因', { size: 9.5, anchor: 'middle', fill: C.muted });
    const cells = [['神经细胞', '传导兴奋', C.violet, 300], ['红细胞', '运输 O₂', C.coral, 360], ['肌细胞', '收缩', C.amber, 420], ['肝细胞', '解毒代谢', C.teal, 480]];
    cells.forEach(([name, fn, col, y], i) => {
      const x = 250 + (i % 2) * 190; const yy = 118 + Math.floor(i / 2) * 100;
      b += arrow(140, 170, x - 6, yy + 20, { color: col, sw: 1.8 });
      b += circle(x + 18, yy + 22, 24, { fill: C.white, stroke: col, sw: 2 });
      b += t(x + 52, yy + 18, name, { size: 11.5, fill: col, weight: 700 });
      b += t(x + 52, yy + 34, fn, { size: 10, fill: C.muted });
    });
    b += box(34, 286, 300, 62, '分化实质', ['基因的选择性表达；遗传物质不变'], { accent: C.green, size: 11, titleSize: 12 });
    b += box(350, 286, 336, 62, '凋亡 vs 坏死 vs 癌变', ['凋亡：基因程序性、不炎症；癌变：无限增殖、黏着降低'], { accent: C.coral, size: 10.5, titleSize: 12 });
    return { title: '细胞分化、凋亡与癌变', subtitle: '同一套基因，不同的表达；同是死亡，程序不同', caption: '细胞分化实质是基因选择性表达；凋亡是基因控制的程序性死亡，不引起炎症；癌变是原癌基因和抑癌基因突变，癌细胞无限增殖、黏着性降低', accent: C.violet, body: b };
  },
  'kp-meiosis-fertilization': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const cell = (cx, cy, label, chr) => {
      let s = circle(cx, cy, 38, { fill: C.greenSoft, stroke: C.green, sw: 2 });
      chr.forEach(([x1, y1, x2, y2, col]) => { s += line(cx + x1, cy + y1, cx + x2, cy + y2, { stroke: col, sw: 3 }); });
      s += t(cx, cy + 56, label, { size: 10.5, anchor: 'middle', fill: C.muted, weight: 600 });
      return s;
    };
    b += cell(82, 160, '体细胞 2n', [[-14, -18, -14, 18, C.violet], [-4, -18, -4, 18, C.teal], [8, -18, 8, 18, C.violet], [18, -18, 18, 18, C.teal]]);
    b += arrow(124, 160, 168, 160, { color: C.green, label: '复制一次', offset: -12 });
    b += cell(212, 160, '减Ⅰ：同源分离', [[-14, -18, -14, 18, C.violet], [-14, 0, -14, 36, C.violet], [10, -18, 10, 18, C.teal], [10, 0, 10, 36, C.teal]]);
    b += arrow(254, 160, 298, 160, { color: C.green, label: '减Ⅱ：姐妹分开', offset: -12 });
    b += cell(340, 132, '配子 n', [[-8, -16, -8, 16, C.violet]]); b += cell(340, 214, '配子 n', [[8, -16, 8, 16, C.teal]]);
    // 右侧要点
    b += box(408, 88, 282, 82, '减Ⅰ关键事件', ['联会形成四分体（可交叉互换）', '后期同源染色体分离、非同源自由组合'], { accent: C.violet, size: 11 });
    b += box(408, 180, 282, 74, '减Ⅱ关键事件', ['着丝点分裂，姐妹染色单体分开', '减Ⅱ无同源染色体'], { accent: C.teal, size: 11 });
    b += box(408, 264, 282, 68, '受精作用', ['精卵细胞核融合 → 染色体数目恢复 2n', '维持前后代染色体数目恒定'], { accent: C.green, size: 11 });
    b += t(34, 344, '一个精原细胞 → 2 种精子（4 个，两两相同）；一个卵原细胞 → 1 种卵细胞', { size: 11, fill: C.muted });
    return { title: '减数分裂与受精作用', subtitle: '复制一次、分裂两次；同源分离在减Ⅰ、姐妹分离在减Ⅱ', caption: '减Ⅰ后期同源染色体分离、非同源染色体自由组合；减Ⅱ后期着丝点分裂；配子染色体减半；受精作用使染色体数目恢复', accent: C.violet, body: b };
  },
  'kp-mendel-separation': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(180, 92, 'P：高茎 Dd × 高茎 Dd', { size: 13, anchor: 'middle', weight: 700, fill: C.greenDark });
    // 配子
    b += circle(110, 128, 22, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(110, 133, 'D', { size: 14, anchor: 'middle', weight: 800, fill: C.amber });
    b += circle(170, 128, 22, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(170, 133, 'd', { size: 14, anchor: 'middle', weight: 800, fill: C.teal });
    b += circle(230, 128, 22, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(230, 133, 'D', { size: 14, anchor: 'middle', weight: 800, fill: C.amber });
    b += circle(290, 128, 22, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(290, 133, 'd', { size: 14, anchor: 'middle', weight: 800, fill: C.teal });
    // 棋盘
    const xs = [100, 190]; const ys = [184, 248]; const labels = [['DD', '高', C.amberSoft], ['Dd', '高', C.greenSoft], ['Dd', '高', C.greenSoft], ['dd', '矮', C.tealSoft]];
    labels.forEach(([g, p, soft], i) => { const x = xs[i % 2]; const y = ys[Math.floor(i / 2)]; b += rect(x, y, 80, 54, { fill: soft, stroke: C.line, rx: 10 }); b += t(x + 40, y + 22, g, { size: 14, anchor: 'middle', weight: 800, fill: C.ink }); b += t(x + 40, y + 42, p + '茎', { size: 11, anchor: 'middle', fill: C.muted }); });
    b += t(185, 326, '基因型 1:2:1  ·  表现型 3:1', { size: 12, anchor: 'middle', weight: 700, fill: C.greenDark });
    // 右侧
    b += box(350, 86, 340, 82, '分离定律', ['杂合子形成配子时，等位基因随同源染色体分开', '分别进入不同配子，比例 1:1'], { accent: C.green, size: 11 });
    b += box(350, 180, 340, 74, '显性个体中的比例', ['显性个体：AA 1/3、Aa 2/3', '测交（Aa×aa）：显:隐 = 1:1'], { accent: C.amber, size: 11 });
    b += box(350, 266, 340, 66, '假说—演绎法', ['发现问题→提出假说→演绎推理→实验验证→结论'], { accent: C.teal, size: 11 });
    return { title: '基因分离定律与棋盘法', subtitle: 'Dd 自交：基因型 1:2:1，表现型 3:1', caption: '等位基因随同源染色体分离而分开；Aa 自交后代显:隐=3:1；测交后代 1:1；显性个体中纯合子占 1/3、杂合子占 2/3', accent: C.green, body: b };
  },
  'kp-free-combination': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(360, 94, 'YyRr × YyRr（两对基因独立遗传）', { size: 13, anchor: 'middle', weight: 700, fill: C.greenDark });
    const cards = [
      ['9', '双显 Y_R_', '黄圆', C.amberSoft, C.amber, 40],
      ['3', 'Y_rr', '黄皱', C.greenSoft, C.green, 205],
      ['3', 'yyR_', '绿圆', C.tealSoft, C.teal, 370],
      ['1', 'yyrr', '绿皱', C.violetSoft, C.violet, 535],
    ];
    cards.forEach(([n, g, p, soft, col, x]) => {
      b += `<rect x="${x}" y="118" width="146" height="112" rx="14" fill="${soft}" stroke="${col}" stroke-width="1.5"/>`;
      b += t(x + 73, 158, n, { size: 34, anchor: 'middle', weight: 800, fill: col });
      b += t(x + 73, 188, p, { size: 12.5, anchor: 'middle', weight: 700, fill: C.ink });
      b += t(x + 73, 210, g, { size: 11, anchor: 'middle', fill: C.muted, mono: true });
    });
    b += t(360, 252, '9 : 3 : 3 : 1  （16 份组合，9 种基因型）', { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark });
    b += box(40, 274, 420, 62, '分解组合法', ['拆对算：Yy×Yy → (3/4 显:1/4 隐)，Rr×Rr 同理', '合并：3/4×3/4 = 9/16 双显；概率相乘'], { accent: C.green, size: 10.5, titleSize: 12 });
    b += box(476, 274, 204, 62, '常见变形', ['9:7、9:3:4、12:3:1、15:1', '先还原四类再按题意合并'], { accent: C.violet, size: 10.5, titleSize: 12 });
    return { title: '自由组合定律与 9:3:3:1', subtitle: '两对独立基因拆开算，再把概率相乘', caption: '两对独立遗传基因双杂合子自交，F₂ 表现型比 9:3:3:1，基因型 9 种；同源染色体上的非等位基因不遵循自由组合；变形比先还原四类再合并', accent: C.amber, body: b };
  },
  'kp-sex-linkage': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 亲本
    b += circle(150, 145, 30, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(150, 140, 'XᵈXᵈ', { size: 11, anchor: 'middle', weight: 700, fill: C.teal }); b += t(150, 156, '正常母亲', { size: 9, anchor: 'middle', fill: C.muted });
    b += t(232, 150, '×', { size: 22, anchor: 'middle', fill: C.muted });
    b += circle(314, 145, 30, { fill: C.coralSoft, stroke: C.coral, sw: 2 }); b += t(314, 140, 'XᴰY', { size: 11, anchor: 'middle', weight: 700, fill: C.coral }); b += t(314, 156, '患病父亲', { size: 9, anchor: 'middle', fill: C.muted });
    // 子代
    b += arrow(200, 200, 140, 250, { color: C.violet });
    b += arrow(270, 200, 330, 250, { color: C.violet });
    b += rect(78, 258, 124, 52, { fill: C.violetSoft, stroke: C.violet, rx: 12 }); b += t(140, 280, '女儿 XᴰXᵈ', { size: 11, anchor: 'middle', weight: 700, fill: C.violet }); b += t(140, 298, '全部患病', { size: 10.5, anchor: 'middle', fill: C.coral, weight: 700 });
    b += rect(268, 258, 124, 52, { fill: C.greenSoft, stroke: C.green, rx: 12 }); b += t(330, 280, '儿子 XᵈY', { size: 11, anchor: 'middle', weight: 700, fill: C.green }); b += t(330, 298, '全部正常', { size: 10.5, anchor: 'middle', fill: C.green, weight: 700 });
    b += t(226, 340, '伴 X 显性：男患者的女儿必患病、儿子必正常', { size: 11, anchor: 'middle', fill: C.muted });
    // 右侧特点
    b += box(430, 88, 260, 78, '伴 X 隐性（红绿色盲/血友病）', ['男多于女；隔代交叉遗传', '女患者的父亲和儿子必患病'], { accent: C.coral, size: 10.5 });
    b += box(430, 180, 260, 74, '伴 X 显性（抗维生素D佝偻病）', ['女多于男；男患者的母女必患病'], { accent: C.violet, size: 10.5 });
    b += box(430, 268, 260, 62, '伴 Y 遗传', ['只有男性患病，父传子、子传孙'], { accent: C.teal, size: 10.5 });
    return { title: '伴性遗传：X 染色体上的显隐性', subtitle: '正常母亲 × 伴X显性男患者：女儿全病、儿子全正常', caption: '伴X隐性男多于女、隔代交叉、女病父子必病；伴X显性女多于男、男病母女必病；伴Y只传男；判断遗传方式先看无中生有/有中生无，再看性别比例', accent: C.violet, body: b };
  },
  'kp-dna-evidence': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 三个实验卡片
    b += box(28, 86, 212, 168, '① 格里菲思（肺炎链球菌）', ['R型（无毒）+ 加热杀死S型', '→ 小鼠死亡，分离出S型', '结论：存在“转化因子”'], { accent: C.green, size: 10.5 });
    b += box(254, 86, 212, 168, '② 艾弗里（分离各成分）', ['DNA、蛋白质、多糖分别加R型', '只有 DNA 使 R→S', 'DNA酶处理后转化消失'], { accent: C.amber, size: 10.5 });
    b += box(480, 86, 212, 168, '③ 赫尔希、蔡斯（噬菌体）', ['³⁵S 标蛋白质 → 上清', '³²P 标 DNA → 沉淀', '子代噬菌体含 ³²P'], { accent: C.teal, size: 10.5 });
    // 噬菌体示意
    b += `<polygon points="580,274 614,292 580,310 546,292" fill="${C.violetSoft}" stroke="${C.violet}" stroke-width="2"/>`;
    b += line(580, 310, 580, 334, { stroke: C.violet, sw: 2.5 }); b += line(566, 326, 594, 326, { stroke: C.violet, sw: 2 });
    b += t(618, 284, '蛋白质外壳（³⁵S）', { size: 10, fill: C.violet, weight: 600 });
    b += t(618, 302, 'DNA（³²P）', { size: 10, fill: C.teal, weight: 600 });
    b += box(28, 274, 400, 64, '结论与误差', ['DNA 是主要的遗传物质（少数病毒以 RNA 为遗传物质）', '³⁵S 上清偏高→搅拌不充分；³²P 上清偏高→保温过长/过短'], { accent: C.green, size: 10.5, titleSize: 12 });
    return { title: '证明 DNA 是遗传物质的两个经典实验', subtitle: '把 DNA 和蛋白质分开，看谁在传递遗传信息', caption: '格里菲思提出转化因子；艾弗里分离各成分证明 DNA 是遗传物质；噬菌体侵染实验用 ³⁵S 标蛋白质、³²P 标 DNA，证明 DNA 是噬菌体的遗传物质', accent: C.teal, body: b };
  },
  'kp-dna-structure-replication': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 双螺旋梯子
    for (let i = 0; i < 8; i++) {
      const y = 100 + i * 24; const x = 80;
      b += line(x, y, x + 180, y, { stroke: i % 2 ? C.teal : C.green, sw: 2.5 });
      b += rect(x + 40, y - 4, 34, 8, { fill: i % 2 ? C.amberSoft : C.violetSoft, stroke: 'none', rx: 4 });
      b += t(x + 200, y + 4, ['A—T', 'G—C', 'T—A', 'C—G'][i % 4], { size: 9.5, fill: C.muted });
    }
    b += t(170, 84, '双螺旋：反向平行 · 骨架在外 · 碱基在内', { size: 11.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    // 复制叉
    b += t(170, 314, '复制：边解旋边复制 · 半保留', { size: 11.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    // 右侧半保留示意
    b += box(350, 86, 340, 92, '复制 n 次的计算', ['总 DNA = 2ⁿ；含母链的 DNA 只有 2 个', '消耗游离脱氧核苷酸 = (2ⁿ−1)×每个DNA该碱基数'], { accent: C.teal, size: 11 });
    // 亲代
    b += rect(386, 204, 120, 16, { fill: C.violet, rx: 8 }); b += rect(386, 220, 120, 16, { fill: C.violet, rx: 8, opacity: 0.55 });
    b += t(446, 250, '亲代 ¹⁵N/¹⁵N', { size: 10.5, anchor: 'middle', fill: C.violet, weight: 600 });
    b += arrow(514, 222, 556, 196, { color: C.green }); b += arrow(514, 222, 556, 262, { color: C.green });
    b += rect(566, 180, 120, 14, { fill: C.violet, rx: 7 }); b += rect(566, 194, 120, 14, { fill: C.green, rx: 7, opacity: 0.8 });
    b += rect(566, 240, 120, 14, { fill: C.violet, rx: 7, opacity: 0.55 }); b += rect(566, 254, 120, 14, { fill: C.green, rx: 7, opacity: 0.8 });
    b += t(626, 218, '子代：母链(紫)+新链(绿)', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += box(350, 286, 340, 54, '条件', ['模板 · 脱氧核苷酸 · ATP · 解旋酶 · DNA聚合酶'], { accent: C.amber, size: 11, titleSize: 12 });
    return { title: 'DNA 的半保留复制', subtitle: '两条母链各当模板，每个子代 DNA 一旧一新', caption: 'DNA 双螺旋两条链反向平行，A—T、G—C 互补；复制为半保留复制，需模板、脱氧核苷酸、ATP、解旋酶和 DNA 聚合酶；复制 n 次得 2ⁿ 个 DNA', accent: C.green, body: b };
  },
  'kp-gene-expression': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 转录
    b += rect(30, 96, 300, 204, { fill: C.violetSoft, stroke: C.violet, sw: 1.5, rx: 16 });
    b += t(180, 118, '细胞核 · 转录', { size: 12.5, anchor: 'middle', fill: C.violet, weight: 700 });
    b += rect(58, 134, 220, 10, { fill: C.blue, rx: 5 }); b += rect(58, 150, 220, 10, { fill: C.blue, rx: 5, opacity: 0.55 });
    b += t(294, 146, 'DNA模板链（一条）', { size: 9.5, anchor: 'end', fill: C.muted });
    b += rect(70, 190, 190, 9, { fill: C.amber, rx: 4.5 }); b += t(180, 214, 'mRNA（A—U、T—A、G—C）', { size: 10.5, anchor: 'middle', fill: C.amber, weight: 600 });
    b += arrow(120, 232, 250, 232, { color: C.amber, label: 'RNA聚合酶延伸', offset: 12 });
    b += t(180, 272, '转录：DNA → RNA；只以一条链为模板', { size: 10.5, anchor: 'middle', fill: C.muted });
    // 箭头
    b += arrow(332, 200, 372, 200, { color: C.green, label: 'mRNA 出核', offset: -10 });
    // 翻译
    b += rect(378, 96, 312, 204, { fill: C.greenSoft, stroke: C.green, sw: 1.5, rx: 16 });
    b += t(534, 118, '细胞质核糖体 · 翻译', { size: 12.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    b += rect(404, 154, 260, 9, { fill: C.amber, rx: 4.5 }); b += t(534, 146, 'mRNA（密码子）', { size: 10, anchor: 'middle', fill: C.muted });
    // 核糖体
    b += `<path d="M470 140 q60 -22 120 0 q16 34 0 68 q-60 22 -120 0 q-16 -34 0 -68z" fill="${C.white}" stroke="${C.green}" stroke-width="2" opacity="0.85"/>`;
    // tRNA & 多肽
    const aaCols = [C.amber, C.teal, C.coral, C.violet, C.green];
    for (let i = 0; i < 4; i++) { b += circle(520 + i * 34, 178 - i * 10, 12, { fill: aaCols[i], stroke: C.white, sw: 1.5 }); b += t(520 + i * 34, 182 - i * 10, 'AA', { size: 8.5, anchor: 'middle', fill: C.white, weight: 700 }); }
    b += t(534, 238, 'tRNA 反密码子与密码子配对', { size: 10, anchor: 'middle', fill: C.teal, weight: 600 });
    b += t(534, 256, '核糖体沿 mRNA 移动，氨基酸连成肽链', { size: 10, anchor: 'middle', fill: C.muted });
    b += box(30, 310, 430, 44, '碱基数量关系', ['DNA 碱基 : mRNA 碱基 : 氨基酸 ≈ 6 : 3 : 1（不计终止密码子）'], { accent: C.teal, size: 10.5, titleSize: 11.5 });
    b += box(476, 310, 214, 44, '表观遗传', ['DNA序列不变，表达可遗传改变（甲基化）'], { accent: C.violet, size: 10, titleSize: 11.5 });
    return { title: '基因表达：转录与翻译', subtitle: 'DNA 总图纸 → mRNA 工作复印件 → 蛋白质', caption: '转录主要在细胞核，以 DNA 一条链为模板合成 RNA；翻译在核糖体，mRNA 密码子与 tRNA 反密码子配对；DNA:mRNA:氨基酸≈6:3:1', accent: C.violet, body: b };
  },
  'kp-mutation-recombination': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 突变三种
    b += box(28, 86, 330, 126, '基因突变（碱基对变化）', [], { accent: C.coral });
    b += t(46, 124, '原序列', { size: 10.5, fill: C.muted }); b += t(108, 124, 'A T G C A T G C', { size: 12, mono: true, fill: C.ink, weight: 700 });
    b += t(46, 148, '替换', { size: 10.5, fill: C.coral, weight: 700 }); b += t(108, 148, 'A T A C A T G C  （可能同义）', { size: 11, mono: true, fill: C.ink });
    b += t(46, 172, '增添', { size: 10.5, fill: C.violet, weight: 700 }); b += t(108, 172, 'A T G T C A T G C  （移码）', { size: 11, mono: true, fill: C.ink });
    b += t(46, 196, '缺失', { size: 10.5, fill: C.teal, weight: 700 }); b += t(108, 196, 'A T C A T G C  （移码）', { size: 11, mono: true, fill: C.ink });
    // 重组
    b += box(372, 86, 318, 126, '基因重组（有性生殖减数分裂）', [], { accent: C.green });
    b += line(398, 128, 478, 128, { stroke: C.violet, sw: 5 }); b += line(478, 128, 600, 128, { stroke: C.violet, sw: 5 });
    b += line(398, 166, 478, 166, { stroke: C.teal, sw: 5 }); b += line(478, 166, 600, 166, { stroke: C.teal, sw: 5 });
    b += line(478, 122, 520, 172, { stroke: C.coral, sw: 2, dash: '4 4' }); b += t(542, 190, '四分体时期交叉互换', { size: 9.5, fill: C.coral, anchor: 'middle' });
    b += t(548, 110, '减Ⅰ后期：非同源自由组合', { size: 9.5, fill: C.green, anchor: 'middle' });
    // 底部
    b += box(28, 226, 330, 96, '基因突变五特点', ['普遍性 · 随机性 · 低频性', '不定向性 · 多害少利性', '产生新基因（变异根本来源）'], { accent: C.violet, size: 11 });
    b += box(372, 226, 318, 96, '易错辨析', ['突变不一定改变性状（简并性/非编码区）', '重组不产生新基因，只产生新基因型', '交叉互换属重组，非同源交换属易位'], { accent: C.amber, size: 10.5 });
    return { title: '基因突变与基因重组', subtitle: '突变是“改错字”，重组是“重新拼段落”', caption: '基因突变包括碱基对替换、增添、缺失，产生新基因；基因重组包括减Ⅰ后期自由组合和四分体时期交叉互换，产生新基因型不产生新基因', accent: C.coral, body: b };
  },
  'kp-chromosome-variation-breeding': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(360, 92, '五种育种方法：按目标选工具', { size: 13, anchor: 'middle', weight: 700, fill: C.greenDark });
    const items = [
      ['杂交育种', '基因重组', '集中优良性状', '年限长', C.green, 36, 112],
      ['诱变育种', '基因突变', '提高突变率', '有利变异少', C.coral, 272, 112],
      ['单倍体育种', '染色体变异', '花药离体+加倍', '明显缩短年限', C.amber, 508, 112],
      ['多倍体育种', '染色体变异', '秋水仙素处理', '茎粗、结实低', C.violet, 154, 232],
      ['基因工程育种', '基因重组', '定向改造、跨物种', '技术要求高', C.teal, 388, 232],
    ];
    items.forEach(([name, prin, how, note, col, x, y]) => {
      b += `<rect x="${x}" y="${y}" width="190" height="98" rx="14" fill="${C.white}" stroke="${col}" stroke-width="1.5"/>`;
      b += `<rect x="${x}" y="${y}" width="6" height="98" rx="3" fill="${col}"/>`;
      b += t(x + 18, y + 26, name, { size: 13, weight: 700, fill: col });
      b += chip(x + 18, y + 36, prin, C.greenSoft, C.greenDark);
      b += t(x + 18, y + 76, how, { size: 11, fill: C.ink });
      b += t(x + 18, y + 92, note, { size: 10, fill: C.muted });
    });
    b += arrow(226, 160, 270, 160, { color: C.muted, sw: 1.6 }); b += arrow(462, 160, 506, 160, { color: C.muted, sw: 1.6 });
    b += t(360, 350, '单倍体育种流程：杂交 → 花药离体培养 → 秋水仙素加倍 → 筛选纯合子', { size: 11, anchor: 'middle', fill: C.muted });
    return { title: '染色体变异与五种育种方法', subtitle: '结构变异看位置，数目变异看染色体组', caption: '染色体结构变异有缺失、重复、倒位、易位；单倍体育种明显缩短年限；多倍体育种茎秆粗壮但结实率低；基因工程育种可定向改造', accent: C.amber, body: b };
  },
  'kp-evolution': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 基因频率变化柱状
    b += t(190, 96, '自然选择使基因频率定向改变', { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark });
    const bars = [['初始', 60, 40], ['选择后', 85, 15]];
    bars.forEach(([name, A, a], i) => {
      const x = 80 + i * 170;
      b += t(x + 44, 128, name, { size: 10.5, anchor: 'middle', fill: C.muted });
      b += rect(x, 138 + (100 - A) * 1.2, 40, A * 1.2, { fill: C.green, stroke: 'none', rx: 4 });
      b += rect(x + 48, 138 + (100 - a) * 1.2, 40, a * 1.2, { fill: C.amber, stroke: 'none', rx: 4 });
      b += t(x + 20, 250, 'A=' + A + '%', { size: 10, anchor: 'middle', fill: C.green, weight: 700 });
      b += t(x + 68, 250, 'a=' + a + '%', { size: 10, anchor: 'middle', fill: C.amber, weight: 700 });
    });
    b += arrow(270, 190, 320, 190, { color: C.coral, label: '淘汰不利变异', offset: -10 });
    // 物种形成
    b += box(380, 88, 306, 94, '物种形成', ['突变和基因重组 → 原材料', '自然选择 → 方向', '地理隔离 → 生殖隔离（标志）'], { accent: C.violet, size: 10.5 });
    b += box(380, 194, 306, 76, '共同进化与多样性', ['不同物种、生物与无机环境相互影响', '基因 · 物种 · 生态系统多样性'], { accent: C.teal, size: 10.5 });
    b += box(34, 282, 652, 48, '现代生物进化理论核心', ['种群是基本单位 · 突变重组供材料 · 自然选择定方向 · 隔离形成新物种 · 实质是种群基因频率定向改变'], { accent: C.green, size: 11 });
    return { title: '生物进化：从基因频率到新物种', subtitle: '变异不定向，选择定向；隔离导致生殖隔离', caption: '种群是生物进化的基本单位；突变和基因重组提供原材料；自然选择决定方向；生殖隔离是新物种形成的标志；共同进化形成生物多样性', accent: C.violet, body: b };
  },
  'kp-homeostasis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += circle(140, 170, 52, { fill: C.coralSoft, stroke: C.coral, sw: 2.5 }); b += t(140, 166, '血浆', { size: 14, anchor: 'middle', weight: 800, fill: C.coral }); b += t(140, 184, '血浆蛋白', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += circle(300, 170, 52, { fill: C.greenSoft, stroke: C.green, sw: 2.5 }); b += t(300, 166, '组织液', { size: 14, anchor: 'middle', weight: 800, fill: C.greenDark }); b += t(300, 184, '细胞直接生活', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += circle(140, 292, 42, { fill: C.tealSoft, stroke: C.teal, sw: 2.5 }); b += t(140, 296, '淋巴液', { size: 12, anchor: 'middle', weight: 800, fill: C.teal });
    b += arrow(196, 150, 244, 150, { color: C.green, label: '双向', offset: -8 }); b += arrow(244, 190, 196, 190, { color: C.green });
    b += arrow(300, 230, 178, 286, { color: C.teal, label: '单向', offset: -8 });
    b += arrow(140, 246, 140, 118, { color: C.coral, label: '淋巴循环', offset: -8 });
    b += t(230, 320, '内环境 = 细胞外液（血浆 + 组织液 + 淋巴液）', { size: 11, anchor: 'middle', fill: C.muted });
    b += box(384, 86, 300, 82, '内环境成分', ['属于：血浆蛋白、抗体、激素、葡萄糖、CO₂', '不属于：血红蛋白、呼吸酶、载体、消化酶'], { accent: C.green, size: 10.5 });
    b += box(384, 178, 300, 82, '稳态理化性质', ['渗透压：主要来自 Na⁺、Cl⁻、血浆蛋白', 'pH 7.35–7.45（缓冲对）；温度约 37℃'], { accent: C.amber, size: 10.5 });
    b += box(384, 270, 300, 64, '调节机制', ['神经—体液—免疫调节网络；负反馈维持'], { accent: C.violet, size: 10.5 });
    return { title: '内环境与稳态', subtitle: '血浆↔组织液双向，组织液→淋巴→血浆单向', caption: '内环境是细胞外液，由血浆、组织液、淋巴液组成；内环境稳态依靠神经—体液—免疫调节网络；血浆渗透压主要与无机盐和蛋白质有关', accent: C.green, body: b };
  },
  'kp-neuron-reflex': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 手
    b += circle(76, 150, 24, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(76, 154, '感受器', { size: 9.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += t(76, 196, '手指皮肤', { size: 10, anchor: 'middle', fill: C.muted });
    // 脊髓
    b += rect(300, 98, 96, 158, { fill: C.violetSoft, stroke: C.violet, sw: 2, rx: 20 });
    b += `<path d="M330 136 q18 -16 36 0 q-18 22 0 40 q18 22 0 40 q-18 16 -36 0 q18 -22 0 -40 q-18 -18 0 -40z" fill="${C.white}" stroke="${C.violet}" stroke-width="1.5"/>`;
    b += t(348, 274, '脊髓（神经中枢）', { size: 10.5, anchor: 'middle', fill: C.violet, weight: 700 });
    // 肌肉
    b += ellipse(600, 176, 42, 25, { fill: C.coralSoft, stroke: C.coral, sw: 2 });
    b += t(600, 180, '效应器', { size: 10, anchor: 'middle', fill: C.coral, weight: 700 });
    b += t(600, 220, '肌肉收缩', { size: 10, anchor: 'middle', fill: C.muted });
    // 传入/传出
    b += arrow(106, 140, 292, 122, { color: C.green, label: '传入神经（有神经节）', offset: -12 });
    b += circle(190, 130, 8, { fill: C.white, stroke: C.green, sw: 2 });
    b += arrow(398, 128, 556, 164, { color: C.coral, label: '传出神经', offset: -12 });
    // 上行到大脑
    b += arrow(348, 98, 348, 70, { color: C.violet, sw: 1.8 });
    b += t(520, 100, '痛觉 → 大脑皮层', { size: 10.5, fill: C.violet, weight: 600 });
    b += box(34, 296, 300, 54, '反射弧五部分', ['感受器 → 传入 → 中枢 → 传出 → 效应器'], { accent: C.green, size: 10.5, titleSize: 12 });
    b += box(350, 296, 336, 54, '先缩手后痛', ['缩手中枢在脊髓（路径短）；痛觉在大脑（路径长）'], { accent: C.amber, size: 10.5, titleSize: 12 });
    return { title: '反射弧与反射', subtitle: '感受器→传入→中枢→传出→效应器，缺一不可', caption: '反射是神经调节的基本方式，反射弧包括感受器、传入神经、神经中枢、传出神经和效应器；缩手反射中枢在脊髓，痛觉在大脑皮层形成', accent: C.violet, body: b };
  },
  'kp-nerve-conduction': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 膜电位曲线
    b += line(50, 244, 360, 244, { stroke: C.muted, sw: 1.2 }); b += line(50, 244, 50, 100, { stroke: C.muted, sw: 1.2 });
    b += t(360, 262, '时间', { size: 10, fill: C.muted, anchor: 'end' }); b += t(42, 108, '膜电位', { size: 10, fill: C.muted, anchor: 'end' });
    b += poly([[58, 190], [110, 190], [130, 108], [160, 116], [190, 190], [230, 204], [300, 190], [350, 190]], { stroke: C.coral, sw: 2.8 });
    b += t(162, 100, '动作电位（Na⁺内流）', { size: 10.5, fill: C.coral, anchor: 'middle', weight: 700 });
    b += t(120, 210, '静息 −70mV（K⁺外流）', { size: 9.5, fill: C.teal, weight: 600 });
    // 突触
    b += box(380, 86, 306, 170, '突触：单向传递', [], { accent: C.green });
    b += circle(432, 158, 24, { fill: C.greenSoft, stroke: C.green, sw: 2 }); b += t(432, 162, '突触前膜', { size: 8.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    for (let i = 0; i < 4; i++) b += circle(466 + i * 10, 150 + (i % 2) * 12, 4, { fill: C.amber, stroke: 'none' });
    b += circle(548, 170, 26, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(548, 174, '突触后膜', { size: 8.5, anchor: 'middle', fill: C.violet, weight: 700 });
    b += `<path d="M536 150 l-6 -10 m6 10 l6 -10 m-6 10 v-12" stroke="${C.amber}" stroke-width="2" fill="none"/>`;
    b += arrow(460, 190, 520, 190, { color: C.amber, label: '递质扩散', offset: 12 });
    b += t(533, 238, '电信号 → 化学信号 → 电信号', { size: 10.5, anchor: 'middle', fill: C.muted });
    // 底部
    b += box(34, 288, 300, 62, '神经纤维：双向传导', ['局部电流可向两侧；阻断 Na⁺ 通道→不能产生动作电位'], { accent: C.teal, size: 10.5, titleSize: 12 });
    b += box(350, 288, 336, 62, '药物阻断位点', ['局麻药阻断 Na⁺通道；肉毒抑制递质释放；箭毒阻断后膜受体'], { accent: C.coral, size: 10, titleSize: 12 });
    return { title: '神经冲动的产生、传导与突触传递', subtitle: '静息 K⁺外流、动作 Na⁺内流；纤维双向、突触单向', caption: '静息电位外正内负由 K⁺外流形成；动作电位由 Na⁺内流形成；兴奋在神经纤维上双向传导，在突触处经递质单向传递', accent: C.green, body: b };
  },
  'kp-humoral-regulation': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 甲状腺轴
    b += circle(94, 132, 30, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(94, 128, '下丘脑', { size: 10.5, anchor: 'middle', weight: 700, fill: C.violet }); b += t(94, 144, 'TRH', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += arrow(128, 132, 188, 132, { color: C.violet, label: 'TRH', offset: -10 });
    b += circle(222, 132, 30, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(222, 128, '垂体', { size: 10.5, anchor: 'middle', weight: 700, fill: C.teal }); b += t(222, 144, 'TSH', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += arrow(256, 132, 316, 132, { color: C.teal, label: 'TSH', offset: -10 });
    b += circle(350, 132, 30, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(350, 128, '甲状腺', { size: 10.5, anchor: 'middle', weight: 700, fill: C.amber }); b += t(350, 144, '甲状腺激素', { size: 8.5, anchor: 'middle', fill: C.muted });
    b += `<path d="M350 168 C330 230, 180 230, 222 170" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/>`; b += t(286, 224, '负反馈抑制（−）', { size: 10.5, fill: C.coral, weight: 700, anchor: 'middle' });
    b += t(200, 268, '分级调节放大信号，负反馈维持激素水平稳定', { size: 10.5, anchor: 'middle', fill: C.muted });
    // 血糖
    b += box(398, 86, 288, 92, '血糖升高 → 降血糖', ['胰岛 B 细胞 → 胰岛素', '促进摄取、利用、储存葡萄糖'], { accent: C.green, size: 10.5 });
    b += box(398, 190, 288, 92, '血糖降低 → 升血糖', ['胰岛 A 细胞 → 胰高血糖素', '促进肝糖原分解、非糖物质转化'], { accent: C.amber, size: 10.5 });
    b += box(34, 290, 300, 58, '甲状腺激素作用', ['促进代谢产热、生长发育、提高神经兴奋性'], { accent: C.amber, size: 10.5, titleSize: 12 });
    b += box(350, 290, 336, 58, '激素调节特点', ['体液运输 · 作用于靶细胞 · 微量高效 · 作为信使'], { accent: C.violet, size: 10.5, titleSize: 12 });
    return { title: '体液调节：甲状腺轴与血糖调节', subtitle: '分级调节 + 负反馈；胰岛素降糖、胰高血糖素升糖', caption: '下丘脑—TRH—垂体—TSH—甲状腺—甲状腺激素；甲状腺激素过多负反馈抑制上游；胰岛素是唯一降血糖激素，胰高血糖素升血糖', accent: C.amber, body: b };
  },
  'kp-immunity': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 体液免疫
    b += box(28, 86, 326, 250, '体液免疫', [], { accent: C.green });
    const h = [['病原体', 60, 128, C.amberSoft, C.amber], ['抗原呈递细胞', 60, 176, C.tealSoft, C.teal], ['辅助性T细胞', 196, 176, C.violetSoft, C.violet], ['B细胞', 196, 224, C.greenSoft, C.green], ['浆细胞', 60, 270, C.coralSoft, C.coral], ['记忆B细胞', 208, 270, C.blueSoft, C.blue]];
    h.forEach(([name, x, y, soft, col]) => { b += `<rect x="${x}" y="${y}" width="94" height="32" rx="16" fill="${soft}" stroke="${col}" stroke-width="1.5"/>`; b += t(x + 47, y + 21, name, { size: 9.8, anchor: 'middle', fill: col, weight: 700 }); });
    b += arrow(154, 144, 156, 170, { color: C.muted, sw: 1.6 });
    b += arrow(290, 192, 290, 218, { color: C.violet, label: '细胞因子', offset: 9 });
    b += arrow(196, 240, 156, 266, { color: C.green, sw: 1.6 });
    b += arrow(240, 256, 250, 266, { color: C.blue, sw: 1.6 });
    b += t(188, 326, '浆细胞分泌抗体 → 与抗原特异性结合', { size: 10, anchor: 'middle', fill: C.greenDark, weight: 600 });
    // 细胞免疫
    b += box(370, 86, 316, 250, '细胞免疫', [], { accent: C.violet });
    const c = [['被感染的靶细胞', 394, 126, C.amberSoft, C.amber], ['细胞毒性T细胞', 394, 186, C.violetSoft, C.violet], ['新的细胞毒性T细胞', 394, 246, C.greenSoft, C.green], ['记忆T细胞', 540, 246, C.blueSoft, C.blue]];
    c.forEach(([name, x, y, soft, col]) => { b += `<rect x="${x}" y="${y}" width="118" height="34" rx="17" fill="${soft}" stroke="${col}" stroke-width="1.5"/>`; b += t(x + 59, y + 22, name, { size: 9.3, anchor: 'middle', fill: col, weight: 700 }); });
    b += arrow(470, 162, 470, 182, { color: C.amber, label: '识别', offset: 9 });
    b += arrow(454, 224, 454, 242, { color: C.violet });
    b += arrow(512, 224, 580, 242, { color: C.blue });
    b += t(528, 318, '靶细胞裂解 → 病原体暴露 → 抗体/吞噬清除', { size: 9.5, anchor: 'middle', fill: C.violet, weight: 600 });
    return { title: '特异性免疫：体液免疫与细胞免疫', subtitle: 'B 细胞变浆细胞产抗体；细胞毒性 T 细胞裂解靶细胞', caption: '体液免疫：抗原呈递→辅助性T细胞→B细胞→浆细胞→抗体；细胞免疫：细胞毒性T细胞识别并裂解靶细胞；记忆细胞使二次免疫更快更强', accent: C.green, body: b };
  },
  'kp-immune-disorders': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(28, 90, 206, 120, '过敏反应（过强）', ['再次接触相同过敏原', '发作快、消退快', '一般不破坏组织细胞'], { accent: C.coral, size: 11 });
    b += box(256, 90, 206, 120, '自身免疫病（过强）', ['攻击自身正常成分', '类风湿关节炎', '系统性红斑狼疮'], { accent: C.violet, size: 11 });
    b += box(484, 90, 206, 120, '免疫缺陷病（过弱）', ['先天：胸腺发育不良', '后天：HIV 攻击辅助T', 'AIDS：肿瘤/感染'], { accent: C.teal, size: 11 });
    b += arrow(232, 150, 252, 150, { color: C.muted, sw: 1.6 });
    b += arrow(460, 150, 480, 150, { color: C.muted, sw: 1.6 });
    b += box(28, 230, 316, 92, '疫苗与免疫预防', ['疫苗=抗原（灭活/减毒/成分/mRNA）', '刺激机体产生记忆细胞和抗体', '未发病前建立免疫屏障'], { accent: C.green, size: 10.5 });
    b += box(360, 230, 330, 92, '器官移植', ['排斥主要由细胞免疫介导', 'HLA 越相近，排斥越轻', '术后使用免疫抑制剂'], { accent: C.amber, size: 10.5 });
    b += t(360, 348, '判断口诀：过强→过敏/自身免疫；过弱/缺陷→感染、肿瘤；HIV 专打辅助性T', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '免疫失调：过强与过弱', subtitle: '过敏与自身免疫病是“火力过猛”，免疫缺陷是“防线失守”', caption: '过敏反应是已免疫机体再次接触过敏原引起的异常反应；自身免疫病攻击自身成分；免疫缺陷病由先天或后天因素导致；器官移植排斥主要是细胞免疫', accent: C.coral, body: b };
  },
  'kp-neuro-humoral-network': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += circle(360, 180, 66, { fill: C.amberSoft, stroke: C.amber, sw: 2.5 }); b += t(360, 174, '下丘脑', { size: 14, anchor: 'middle', weight: 800, fill: C.amber }); b += t(360, 194, '神经—内分泌枢纽', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += circle(120, 132, 46, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(120, 136, '神经系统', { size: 12, anchor: 'middle', weight: 700, fill: C.violet });
    b += circle(120, 264, 46, { fill: C.tealSoft, stroke: C.teal, sw: 2 }); b += t(120, 268, '内分泌', { size: 12, anchor: 'middle', weight: 700, fill: C.teal });
    b += circle(600, 132, 46, { fill: C.greenSoft, stroke: C.green, sw: 2 }); b += t(600, 136, '免疫系统', { size: 12, anchor: 'middle', weight: 700, fill: C.greenDark });
    b += circle(600, 264, 46, { fill: C.coralSoft, stroke: C.coral, sw: 2 }); b += t(600, 268, '内环境稳态', { size: 11.5, anchor: 'middle', weight: 700, fill: C.coral });
    b += arrow(166, 136, 300, 166, { color: C.violet, label: '神经递质', offset: -10 });
    b += arrow(166, 258, 300, 200, { color: C.teal, label: '激素', offset: 12 });
    b += arrow(420, 166, 554, 136, { color: C.green, label: '神经/激素调节免疫', offset: -10 });
    b += arrow(420, 200, 554, 254, { color: C.coral, label: '细胞因子影响神经/内分泌', offset: 14 });
    b += t(360, 326, '神经快准短 · 激素慢广长 · 免疫识别清除；三者通过信号分子互相调控', { size: 11, anchor: 'middle', fill: C.muted });
    b += box(28, 342, 664, 1, '', [], { accent: C.line });
    return { title: '神经—体液—免疫调节网络', subtitle: '下丘脑是枢纽，三条调节线互相影响', caption: '神经调节、体液调节和免疫调节通过神经递质、激素、细胞因子等信号分子相互联系，共同维持内环境稳态；下丘脑是神经与内分泌联系的枢纽', accent: C.amber, body: b };
  },
  'kp-auxin': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 两重性曲线
    b += t(200, 94, '生长素作用的两重性', { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark });
    b += line(42, 204, 350, 204, { stroke: C.muted, sw: 1.2 }); b += line(42, 204, 42, 112, { stroke: C.muted, sw: 1.2 });
    b += poly([[48, 188], [100, 158], [150, 140], [200, 148], [250, 178], [300, 226], [332, 268]], { stroke: C.green, sw: 2.8 });
    b += t(352, 224, '浓度', { size: 10, fill: C.muted, anchor: 'end' }); b += t(50, 112, '促进', { size: 10, fill: C.green }); b += t(50, 266, '抑制', { size: 10, fill: C.coral });
    b += line(42, 204, 350, 204, { stroke: C.muted, sw: 1, dash: '3 3' });
    b += t(150, 132, '最适', { size: 9.5, fill: C.green, anchor: 'middle' });
    b += t(306, 288, '低浓度促进，高浓度抑制', { size: 10.5, anchor: 'middle', fill: C.muted });
    // 向光性
    b += box(392, 88, 294, 88, '向光性', ['单侧光 → 尖端生长素向背光侧运输', '背光侧浓度高、生长快 → 向光弯曲'], { accent: C.amber, size: 10.5 });
    b += box(392, 186, 294, 82, '敏感度与实例', ['根 > 芽 > 茎；双子叶 > 单子叶', '顶端优势、根向重力性、除草剂'], { accent: C.violet, size: 10.5 });
    b += box(34, 302, 652, 44, '极性运输', ['形态学上端 → 下端；主动运输，需载体和能量；成熟组织可通过韧皮部非极性运输'], { accent: C.teal, size: 10.5, titleSize: 11.5 });
    return { title: '生长素的发现、运输与两重性', subtitle: '尖端感光、下部弯曲；低浓度促进、高浓度抑制', caption: '生长素主要在幼芽、幼叶、发育中的种子合成；极性运输从形态学上端到下端；作用具两重性，根比芽、茎更敏感；单侧光使生长素向背光侧运输引起向光弯曲', accent: C.green, body: b };
  },
  'kp-plant-hormones-env': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const cards = [
      ['生长素', '促进细胞伸长', '两重性、顶端优势', C.green, 30, 90],
      ['赤霉素', '伸长 + 促萌发', '解除休眠', C.amber, 258, 90],
      ['细胞分裂素', '促进细胞分裂', '延缓衰老', C.teal, 486, 90],
      ['脱落酸', '抑制萌发/促休眠', '关气孔、抗逆', C.coral, 148, 212],
      ['乙烯', '促进果实成熟', '促进器官脱落', C.violet, 380, 212],
    ];
    cards.forEach(([name, fn, note, col, x, y]) => {
      b += `<rect x="${x}" y="${y}" width="200" height="98" rx="14" fill="${C.white}" stroke="${col}" stroke-width="1.5"/>`;
      b += `<rect x="${x}" y="${y}" width="200" height="6" rx="3" fill="${col}"/>`;
      b += t(x + 16, y + 32, name, { size: 13.5, weight: 700, fill: col });
      b += t(x + 16, y + 58, fn, { size: 11.5, fill: C.ink });
      b += t(x + 16, y + 80, note, { size: 10.5, fill: C.muted });
    });
    b += box(30, 326, 660, 34, '', [], { accent: C.green });
    b += t(46, 348, '环境信号：光敏色素感红光/远红光（开花、光形态建成）· 低温春化 · 重力影响生长素分布', { size: 10.5, fill: C.muted });
    return { title: '五大植物激素与环境信号', subtitle: '五种工种各司其职，协同又拮抗', caption: '生长素和赤霉素促进伸长、赤霉素促萌发、细胞分裂素促分裂保绿、脱落酸促休眠抗逆、乙烯促成熟；光、温度、重力参与植物生命活动调节', accent: C.green, body: b };
  },
};
