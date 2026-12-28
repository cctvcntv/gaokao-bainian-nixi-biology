// 示意图构建器 B：调节综合、生态、生物技术与高三二轮（kp 34–60）
export const BUILDERS_B = {
  'kp-regulation-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(28, 88, 310, 108, '实验设计四件套', ['分组：实验组 + 对照组', '单一变量：自变量唯一，无关变量相同适宜', '检测指标可测；多组重复取平均'], { accent: C.green, size: 10.5 });
    b += box(352, 88, 340, 108, '信号路径模板', ['刺激 → 感受器/靶点 → 信号分子/离子变化', '→ 靶细胞/效应器 → 生理效应 → 负反馈'], { accent: C.violet, size: 10.5 });
    // 曲线示意
    b += line(52, 290, 350, 290, { stroke: C.muted, sw: 1.2 }); b += line(52, 290, 52, 216, { stroke: C.muted, sw: 1.2 });
    b += poly([[58, 280], [110, 274], [150, 232], [190, 238], [240, 276], [330, 282]], { stroke: C.green, sw: 2.5 });
    b += poly([[58, 280], [130, 278], [180, 284], [240, 280], [330, 282]], { stroke: C.amber, sw: 2.2, dash: '5 4' });
    b += t(120, 226, '实验组', { size: 10, fill: C.green, weight: 700 }); b += t(270, 272, '对照组', { size: 10, fill: C.amber, weight: 700 });
    b += t(200, 308, '曲线题：看基线、峰值、恢复与对照组差异', { size: 10, anchor: 'middle', fill: C.muted });
    b += box(380, 214, 312, 84, '原因题写法', ['药物/刺激 → 与受体/通道结合 → 信号/离子变化', '→ 靶细胞反应；写完整因果链，不只写术语'], { accent: C.coral, size: 10.5 });
    b += t(360, 346, '分清神经（反射弧/递质）、体液（激素/反馈）、免疫（抗体/淋巴细胞）、植物（弯曲/萌发）', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '稳态与调节综合：路径图与实验', subtitle: '先画“刺激—靶点—信号—效应—反馈”，再套实验模板', caption: '调节综合题先定位调节方式，再写信号路径与反馈；实验设计遵循对照、单一变量、重复原则，原因表述写完整因果链', accent: C.green, body: b };
  },
  'kp-population-features': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 标记重捕
    b += box(28, 88, 330, 150, '标记重捕法（活动能力强、范围大）', [], { accent: C.amber });
    b += circle(78, 158, 22, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(78, 162, '标记', { size: 9.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += arrow(104, 158, 150, 158, { color: C.muted });
    b += rect(156, 136, 160, 44, { fill: C.greenSoft, stroke: C.green, sw: 1.5, rx: 12 });
    b += t(236, 152, 'N = M × n / m', { size: 14, anchor: 'middle', weight: 800, fill: C.greenDark });
    b += t(236, 170, 'M标记 · n重捕 · m重捕中标记', { size: 9, anchor: 'middle', fill: C.muted });
    b += t(193, 210, '标记脱落 → m偏小 → N偏大', { size: 10.5, anchor: 'middle', fill: C.coral, weight: 600 });
    // 年龄金字塔
    b += box(382, 88, 310, 150, '年龄结构（预测趋势）', [], { accent: C.violet });
    const py = [['增长型', 1, C.green], ['稳定型', 2, C.amber], ['衰退型', 3, C.coral]];
    py.forEach(([name, type, col], i) => {
      const x = 410 + i * 94;
      if (type === 1) { b += `<polygon points="${x + 6},206 ${x + 34},206 ${x + 44},176 ${x + 2},176" fill="${col}" opacity="0.75"/>`; }
      if (type === 2) { b += `<rect x="${x}" y="176" width="46" height="30" rx="4" fill="${col}" opacity="0.75"/>`; }
      if (type === 3) { b += `<polygon points="${x},176 ${x + 44},176 ${x + 34},206 ${x + 12},206" fill="${col}" opacity="0.75"/>`; }
      b += t(x + 24, 226, name, { size: 10.5, anchor: 'middle', fill: col, weight: 700 });
    });
    b += box(28, 256, 330, 66, '样方法（植物、活动弱的小动物）', ['随机取样：五点取样 / 等距取样', '边线计数：计上不计下、计左不计右'], { accent: C.green, size: 10.5 });
    b += box(382, 256, 310, 66, '五个数量特征', ['密度（基本）·出生/死亡率·迁入/迁出率', '年龄结构（预测）·性别比例（影响出生率）'], { accent: C.teal, size: 10.5 });
    return { title: '种群的数量特征与调查方法', subtitle: '密度是基础，年龄结构看趋势，性别比例影响出生率', caption: '样方法适用于植物和活动能力弱的小动物，关键是随机取样；标记重捕法公式 N=M×n/m，标记脱落使 m 偏小、估算值偏大', accent: C.amber, body: b };
  },
  'kp-population-dynamics': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += line(52, 286, 360, 286, { stroke: C.muted, sw: 1.2 }); b += line(52, 286, 52, 96, { stroke: C.muted, sw: 1.2 });
    b += t(360, 306, '时间', { size: 10, fill: C.muted, anchor: 'end' }); b += t(42, 104, '种群数量', { size: 10, fill: C.muted, anchor: 'end' });
    // J curve
    b += poly([[58, 278], [120, 262], [170, 232], [220, 184], [260, 132], [286, 100]], { stroke: C.amber, sw: 2.8 });
    b += t(248, 104, 'J 形：Nt=N₀λᵗ', { size: 10.5, fill: C.amber, weight: 700 });
    // S curve
    b += poly([[58, 278], [120, 264], [170, 248], [220, 224], [270, 208], [320, 204], [348, 204]], { stroke: C.green, sw: 2.8 });
    b += line(52, 204, 348, 204, { stroke: C.green, sw: 1, dash: '4 4' });
    b += t(344, 194, 'K 值', { size: 10.5, fill: C.green, weight: 700, anchor: 'end' });
    b += circle(176, 246, 5, { fill: C.coral, stroke: C.white });
    b += t(182, 242, 'K/2：增长速率最大', { size: 10, fill: C.coral, weight: 700 });
    b += t(200, 326, 'J 形条件：食物空间充裕、气候适宜、无天敌；S 形：资源有限、有天敌', { size: 10.5, anchor: 'middle', fill: C.muted });
    b += box(386, 88, 300, 86, 'K 值的应用', ['渔业：超过 K/2 后捕捞，剩余保持 K/2 左右', '防治：降低 K 值（清食物/栖息地）', '保护：改善环境提高 K 值'], { accent: C.amber, size: 10.5 });
    b += box(386, 186, 300, 76, '增长速率 vs 增长倍数', ['增长速率=出生率−死亡率（S 形 K/2 最大）', 'λ=Nt/Nt₋₁（J 形恒定 >1）'], { accent: C.violet, size: 10.5 });
    b += box(386, 274, 300, 58, 'K 值不是固定', ['环境恶化（食物减少、天敌增多）→ K 值下降'], { accent: C.teal, size: 10.5, titleSize: 12 });
    return { title: '种群数量的变化：J 形、S 形与 K 值', subtitle: '理想条件 J 形涨，资源有限 S 形稳；K/2 增长最快', caption: 'J 形增长 Nt=N₀λᵗ；S 形增长有 K 值，K/2 时增长速率最大；渔业捕捞后维持 K/2 左右；有害生物防治可降低 K 值', accent: C.green, body: b };
  },
  'kp-community-structure': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 垂直分层
    b += box(28, 88, 300, 246, '垂直结构：分层', [], { accent: C.green });
    b += rect(48, 236, 260, 24, { fill: '#c9b28b', stroke: 'none', rx: 8 });
    b += t(178, 252, '土壤', { size: 9.5, anchor: 'middle', fill: C.white, weight: 700 });
    for (const [x, h, col, label] of [[80, 116, C.green, '乔木层'], [138, 88, C.teal, '灌木层'], [190, 60, C.amber, '草本层'], [242, 36, C.violet, '苔藓层']]) {
      b += rect(x, 234 - h, 34, h, { fill: col, stroke: 'none', rx: 12, opacity: 0.75 });
      b += t(x + 17, 234 - h - 8, label, { size: 9.5, anchor: 'middle', fill: col, weight: 700 });
    }
    b += t(178, 290, '植物分层主要由光照决定', { size: 10, anchor: 'middle', fill: C.muted });
    b += t(178, 310, '动物分层依赖食物和栖息空间', { size: 10, anchor: 'middle', fill: C.muted });
    // 种间关系
    b += box(350, 88, 336, 116, '种间关系（看曲线/实例）', ['互利共生：根瘤菌–豆科；原始合作：海葵–寄居蟹', '竞争：草履虫；捕食：狼–兔；寄生：蛔虫–人'], { accent: C.amber, size: 10.5 });
    b += box(350, 216, 336, 118, '水平结构：镶嵌分布', ['地形、土壤湿度、盐碱度、光照、生物自身特点', '不同地段分布不同种群 → 镶嵌'], { accent: C.violet, size: 10.5 });
    b += t(350, 352, '生态位：空间位置 + 资源占用 + 与其他物种关系', { size: 10.5, fill: C.teal, weight: 600 });
    return { title: '群落的结构：垂直分层与水平镶嵌', subtitle: '丰富度看物种数；种间关系看曲线；生态位看“住在哪、吃什么”', caption: '群落物种组成是区别不同群落的重要特征；种间关系包括原始合作、互利共生、竞争、捕食、寄生；垂直分层与水平镶嵌提高资源利用能力', accent: C.green, body: b };
  },
  'kp-succession': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const stages = [['裸岩', C.muted], ['地衣', C.amber], ['苔藓', C.green], ['草本', C.teal], ['灌木', C.violet], ['乔木', C.greenDark]];
    stages.forEach(([name, col], i) => {
      const x = 40 + i * 112;
      b += `<rect x="${x}" y="118" width="88" height="88" rx="14" fill="${C.white}" stroke="${col}" stroke-width="1.8"/>`;
      if (i === 0) { b += `<path d="M${x + 18} 186 q26 -34 50 0" fill="${C.line}" stroke="${C.muted}" stroke-width="1.5"/>`; }
      if (i === 1) { b += circle(x + 44, 170, 18, { fill: C.amberSoft, stroke: C.amber, sw: 1.5 }); b += t(x + 44, 175, '地衣', { size: 9, anchor: 'middle', fill: C.amber, weight: 700 }); }
      if (i === 2) { b += `<path d="M${x + 26} 184 q8 -22 18 -4 q8 -18 18 2" fill="none" stroke="${C.green}" stroke-width="2.5"/>`; b += t(x + 44, 176, '苔藓', { size: 9, anchor: 'middle', fill: C.green, weight: 700 }); }
      if (i === 3) { b += `<path d="M${x + 30} 184 q10 -30 28 -4 M${x + 44} 184 q2 -26 12 -10" fill="none" stroke="${C.teal}" stroke-width="2.2"/>`; }
      if (i === 4) { b += `<path d="M${x + 34} 184 v-30 m-14 6 q14 -18 28 0 m-14 -8 q12 -16 24 0" fill="none" stroke="${C.violet}" stroke-width="2.2"/>`; }
      if (i === 5) { b += `<path d="M${x + 40} 184 v-42 m-22 12 q22 -30 44 0 m-22 -18 q16 -24 32 0" fill="none" stroke="${C.greenDark}" stroke-width="2.5"/>`; }
      b += t(x + 44, 226, name, { size: 11, anchor: 'middle', fill: col, weight: 700 });
      b += t(x + 44, 244, '第 ' + (i + 1) + ' 阶段', { size: 9, anchor: 'middle', fill: C.muted });
      if (i < 5) b += arrow(x + 90, 162, x + 108, 162, { color: C.muted, sw: 1.5 });
    });
    b += t(360, 268, '初生演替：裸岩 → 地衣 → 苔藓 → 草本 → 灌木 → 乔木', { size: 11, anchor: 'middle', fill: C.greenDark, weight: 700 });
    b += t(360, 286, '次生演替（弃耕农田/火灾后）：有土壤底子，速度快', { size: 10.5, anchor: 'middle', fill: C.muted });
    b += box(34, 304, 310, 46, '人类活动', ['改变演替速度和方向：砍伐倒退、退耕还林加速'], { accent: C.amber, size: 10.5, titleSize: 12 });
    b += box(360, 304, 326, 46, '演替趋势', ['丰富度↑、结构复杂、抵抗力稳定性↑；不一定到森林'], { accent: C.violet, size: 10.5, titleSize: 12 });
    return { title: '群落的演替：初生与次生', subtitle: '前一批生物改造环境，后一批生物接力；次生演替更快', caption: '初生演替从裸岩开始经历地衣、苔藓、草本、灌木、乔木阶段；次生演替保留土壤条件、速度较快；人类活动可改变演替速度和方向', accent: C.green, body: b };
  },
  'kp-ecosystem-structure': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 四成分
    b += box(28, 88, 160, 100, '非生物物质和能量', ['阳光、水、空气、无机盐'], { accent: C.amber, size: 10.5, titleSize: 12 });
    b += box(214, 88, 160, 100, '生产者（基石）', ['绿色植物、蓝细菌', '固定太阳能，造有机物'], { accent: C.green, size: 10.5, titleSize: 12 });
    b += box(400, 88, 160, 100, '消费者', ['动物、寄生生物', '加快物质循环'], { accent: C.teal, size: 10.5, titleSize: 12 });
    b += box(586, 88, 100, 100, '分解者', ['腐生细菌', '真菌'], { accent: C.violet, size: 10.5, titleSize: 12 });
    b += arrow(190, 138, 212, 138, { color: C.muted }); b += arrow(376, 138, 398, 138, { color: C.muted }); b += arrow(562, 138, 584, 138, { color: C.muted });
    // 食物链
    b += box(28, 206, 654, 76, '食物链与食物网：物质循环和能量流动的渠道', [], { accent: C.green });
    const chain = [['草（生产者）', C.greenSoft, C.green], ['兔（初级消费者）', C.amberSoft, C.amber], ['鹰（次级消费者）', C.coralSoft, C.coral]];
    chain.forEach(([name, soft, col], i) => {
      const x = 52 + i * 210;
      b += `<rect x="${x}" y="238" width="150" height="32" rx="16" fill="${soft}" stroke="${col}" stroke-width="1.3"/>`;
      b += t(x + 75, 259, name, { size: 10.5, anchor: 'middle', fill: col, weight: 700 });
      if (i < 2) b += arrow(x + 154, 254, x + 204, 254, { color: C.coral, sw: 2, label: '被捕食→捕食', offset: -7 });
    });
    b += t(40, 306, '食物链起点必须是生产者；箭头由被吃者指向吃者；不含分解者和非生物成分', { size: 10.5, fill: C.muted });
    b += box(34, 320, 310, 32, '', [], { accent: C.amber }); b += t(48, 340, '营养级从生产者=第一营养级开始数', { size: 10.5, fill: C.ink });
    b += box(360, 320, 326, 32, '', [], { accent: C.violet }); b += t(374, 340, '同一种生物在不同食物链可占多个营养级', { size: 10.5, fill: C.ink });
    return { title: '生态系统的结构与食物网', subtitle: '环境 + 生产者 + 消费者 + 分解者，缺一不可', caption: '生态系统由非生物的物质和能量、生产者、消费者、分解者组成；生产者是基石、分解者是物质循环关键；食物链起点是生产者，不含分解者和非生物成分', accent: C.green, body: b };
  },
  'kp-energy-flow': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const bars = [['生产者', 100, 620, C.green], ['初级消费者', 16, 372, C.amber], ['次级消费者', 2.6, 132, C.coral]];
    bars.forEach(([name, val, w, col], i) => {
      const y = 96 + i * 62;
      b += t(32, y + 24, name, { size: 11.5, weight: 700, fill: col });
      b += rect(126, y + 4, w, 32, { fill: col, stroke: 'none', rx: 8, opacity: 0.82 });
      b += t(136 + w, y + 26, val === 100 ? '100%' : val + '%', { size: 11.5, fill: col, weight: 700 });
      if (i < 2) b += arrow(126 + w - 20, y + 40, 126 + w - 20, y + 60, { color: C.muted, sw: 1.8 });
      if (i < 2) b += t(500, y + 46, '传递效率 10%–20%', { size: 10, fill: C.muted });
    });
    b += box(28, 270, 636, 66, '同化量的去向', ['用于生长、发育和繁殖 = 流向下一营养级 + 流向分解者 + 未利用', '同化量 = 呼吸作用散失（热能） + 用于生长、发育和繁殖；摄入量 = 同化量 + 粪便量'], { accent: C.teal, size: 10.5, titleSize: 12 });
    b += t(360, 354, '能量单向流动、逐级递减，不循环；生态农业提高能量利用率，不提高传递效率', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '生态系统的能量流动', subtitle: '能量像工资：每过一级只剩 10%–20%', caption: '能量从生产者固定太阳能开始，单向流动、逐级递减，传递效率 10%–20%；摄入=同化+粪便，同化=呼吸+生长繁殖；粪便属于上一营养级同化量', accent: C.amber, body: b };
  },
  'kp-material-cycle-info': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 碳循环
    b += rect(250, 92, 220, 56, { fill: C.tealSoft, stroke: C.teal, sw: 2, rx: 28 }); b += t(360, 116, '大气 CO₂ 库', { size: 13.5, anchor: 'middle', weight: 800, fill: C.teal }); b += t(360, 134, '无机环境', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += `<rect x="60" y="204" width="170" height="58" rx="16" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="2"/>`; b += t(145, 228, '生产者', { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark }); b += t(145, 246, '光合/化能合成', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += `<rect x="270" y="204" width="170" height="58" rx="16" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="2"/>`; b += t(355, 228, '消费者', { size: 12.5, anchor: 'middle', weight: 700, fill: C.amber }); b += t(355, 246, '捕食 · 呼吸', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += `<rect x="480" y="204" width="170" height="58" rx="16" fill="${C.violetSoft}" stroke="${C.violet}" stroke-width="2"/>`; b += t(565, 228, '分解者', { size: 12.5, anchor: 'middle', weight: 700, fill: C.violet }); b += t(565, 246, '分解作用', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += arrow(145, 204, 270, 150, { color: C.green, label: '光合固定 CO₂', offset: -8 });
    b += arrow(300, 150, 200, 204, { color: C.coral, label: '呼吸释放', offset: 14 });
    b += arrow(230, 230, 268, 230, { color: C.green, sw: 1.8, label: '有机物', offset: -8 });
    b += arrow(440, 230, 478, 230, { color: C.muted, sw: 1.8 });
    b += arrow(565, 204, 420, 146, { color: C.violet, label: '分解→CO₂', offset: 12 });
    b += arrow(355, 204, 380, 148, { color: C.coral, label: '呼吸', offset: 12 });
    // 信息类型
    b += box(28, 278, 300, 60, '信息传递三类型', ['物理（光声温）· 化学（性外激素/花香）· 行为（舞蹈）'], { accent: C.amber, size: 10.5, titleSize: 12 });
    b += box(348, 278, 336, 60, '信息传递作用', ['个体生存 · 种群繁衍 · 调节种间关系 · 维持生态稳定'], { accent: C.teal, size: 10.5, titleSize: 12 });
    return { title: '碳循环与生态系统的信息传递', subtitle: '无机环境 CO₂ ↔ 群落有机碳；信息是生态系统的“传话筒”', caption: '碳在无机环境与生物群落间以 CO₂ 形式循环，在群落内部以含碳有机物传递；光合固定 CO₂，呼吸、分解、燃烧释放 CO₂；信息分物理、化学、行为信息', accent: C.teal, body: b };
  },
  'kp-stability-biodiversity': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 稳定性曲线
    b += line(46, 270, 340, 270, { stroke: C.muted, sw: 1.2 }); b += line(46, 270, 46, 100, { stroke: C.muted, sw: 1.2 });
    b += poly([[56, 180], [110, 128], [180, 104], [260, 96], [330, 94]], { stroke: C.green, sw: 2.8 });
    b += poly([[56, 132], [120, 168], [190, 208], [270, 236], [330, 250]], { stroke: C.amber, sw: 2.8 });
    b += t(250, 108, '抵抗力稳定性', { size: 10.5, fill: C.green, weight: 700 });
    b += t(250, 258, '恢复力稳定性', { size: 10.5, fill: C.amber, weight: 700 });
    b += t(190, 294, '营养结构越复杂 → 抵抗力越强、恢复力往往越弱（通常负相关）', { size: 10, anchor: 'middle', fill: C.muted });
    // 右侧
    b += box(366, 88, 320, 82, '自我调节的基础：负反馈', ['偏离 → 调节 → 回到原状', '兔多→草少、狼多→兔少→草恢复'], { accent: C.teal, size: 10.5 });
    b += box(366, 180, 320, 82, '生物多样性三层次', ['基因（遗传）多样性 · 物种多样性', '生态系统多样性；间接价值（生态功能）更大'], { accent: C.violet, size: 10.5 });
    b += box(34, 308, 300, 40, '', [], { accent: C.green }); b += t(48, 333, '就地保护（自然保护区）最有效', { size: 11, fill: C.greenDark, weight: 700 });
    b += box(350, 308, 336, 40, '', [], { accent: C.amber }); b += t(364, 333, '易地保护 · 生物技术保护 · 立法宣传', { size: 11, fill: C.amber, weight: 700 });
    return { title: '生态系统的稳定性与生物多样性', subtitle: '结构越复杂越抗干扰，但被破坏后恢复可能更慢', caption: '抵抗力稳定性与恢复力稳定性通常呈负相关；自我调节的基础是负反馈调节；生物多样性包括基因、物种和生态系统多样性，就地保护最有效', accent: C.teal, body: b };
  },
  'kp-microbial-culture': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 平板划线
    b += box(28, 88, 250, 138, '平板划线法（纯化）', [], { accent: C.green });
    b += circle(153, 168, 40, { fill: C.amberSoft, stroke: C.amber, sw: 2 });
    b += `<path d="M124 160 q16 -10 28 0 q12 2 20 -8 M130 176 q18 -6 30 2 q8 4 18 0 M142 190 q12 -4 22 2" fill="none" stroke="${C.coral}" stroke-width="2" stroke-linecap="round"/>`;
    b += t(153, 218, '每次划线前灼烧接种环', { size: 9.5, anchor: 'middle', fill: C.muted });
    // 稀释涂布
    b += box(300, 88, 270, 138, '稀释涂布平板法（计数）', [], { accent: C.teal });
    for (let i = 0; i < 5; i++) { b += rect(320 + i * 42, 140, 24, 34, { fill: C.tealSoft, stroke: C.teal, sw: 1.5, rx: 6 }); b += t(332 + i * 42, 162, '10⁻' + i, { size: 8, anchor: 'middle', fill: C.teal }); }
    b += arrow(514, 156, 542, 156, { color: C.muted });
    b += circle(553, 164, 22, { fill: C.greenSoft, stroke: C.green, sw: 1.5 }); b += t(553, 166, '涂布', { size: 8.5, anchor: 'middle', fill: C.green, weight: 700 });
    b += t(435, 210, '选 30–300 菌落平板；结果常偏小', { size: 9.5, anchor: 'middle', fill: C.coral, weight: 600 });
    // 消毒灭菌
    b += box(592, 88, 94, 138, '无菌', ['消毒：不杀芽孢', '灭菌：全杀', '接种环灼烧', '培养基高压蒸汽', '器皿干热'], { accent: C.coral, size: 9.5, titleSize: 11.5 });
    b += box(34, 240, 310, 76, '培养基分类', ['液体（扩增） / 固体（分离、计数）', '选择（只让目标长） / 鉴别（指示剂显色）'], { accent: C.green, size: 10.5 });
    b += box(360, 240, 326, 76, '选择培养实例', ['尿素为唯一氮源 → 筛选分解尿素菌', '纤维素为唯一碳源 + 刚果红 → 纤维素分解菌'], { accent: C.violet, size: 10.5 });
    b += t(360, 344, '关键：无菌操作、每次划线灼烧、稀释涂布计数选 30–300', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '微生物的培养、分离与计数', subtitle: '划线纯化、稀释涂布计数；消毒与灭菌不是一回事', caption: '培养基分液体/固体、选择/鉴别；消毒不杀芽孢、灭菌全杀；平板划线每次灼烧并从上次末端开始；稀释涂布计数选 30–300 菌落，结果偏小', accent: C.green, body: b };
  },
  'kp-fermentation': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const steps = [['选育菌种', C.violet], ['扩大培养', C.teal], ['配培养基', C.green], ['灭菌', C.coral], ['接种', C.amber], ['发酵', C.greenDark], ['分离提纯', C.blue]];
    steps.forEach(([name, col], i) => {
      const x = 28 + i * 96;
      b += rect(x, 106, 84, 48, { fill: C.white, stroke: col, sw: 1.8, rx: 14 });
      b += t(x + 42, 135, name, { size: 10.5, anchor: 'middle', fill: col, weight: 700 });
      if (i < 6) b += arrow(x + 86, 130, x + 94, 130, { color: C.muted, sw: 1.5 });
      b += t(x + 42, 174, (i + 1) + '', { size: 9.5, anchor: 'middle', fill: C.muted });
    });
    // 发酵罐
    b += `<rect x="70" y="212" width="150" height="118" rx="26" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="2.5"/>`;
    b += rect(110, 188, 70, 26, { fill: C.amberSoft, stroke: C.amber, sw: 2, rx: 8 });
    b += line(145, 194, 145, 320, { stroke: C.teal, sw: 2, dash: '4 4' });
    for (let i = 0; i < 3; i++) b += line(120, 244 + i * 20, 170, 244 + i * 20, { stroke: C.blue, sw: 2 });
    b += t(145, 346, '发酵罐：搅拌 · 通气 · 温控 · pH 检测', { size: 10, anchor: 'middle', fill: C.muted });
    b += box(250, 200, 204, 130, '传统发酵条件', ['果酒：酵母菌，18–30℃，先氧后无氧', '果醋：醋酸菌，30–35℃，有氧', '泡菜：乳酸菌，厌氧', '腐乳：毛霉，产蛋白酶/脂肪酶'], { accent: C.amber, size: 10 });
    b += box(472, 200, 214, 130, '检测与提醒', ['酒精：酸性重铬酸钾→灰绿色', '亚硝酸盐：比色法（先升后降）', '果酒瓶留 1/3 空间；果酒先冲洗后去梗'], { accent: C.coral, size: 10 });
    return { title: '发酵工程：从厨房到发酵罐', subtitle: '选扩配灭接发分提；菌种不同，条件不同', caption: '果酒用酵母菌 18–30℃先氧后无氧；果醋用醋酸菌 30–35℃有氧；泡菜用乳酸菌厌氧；发酵工程七步：选育、扩培、配培养基、灭菌、接种、发酵、分离提纯', accent: C.amber, body: b };
  },
  'kp-plant-cell-engineering': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 组织培养
    b += box(28, 88, 646, 132, '植物组织培养：细胞全能性', [], { accent: C.green });
    const st = [['外植体', C.amberSoft, C.amber], ['脱分化', C.tealSoft, C.teal], ['愈伤组织', C.greenSoft, C.green], ['再分化', C.violetSoft, C.violet], ['芽/根', C.blueSoft, C.blue], ['试管苗/植株', C.coralSoft, C.coral]];
    st.forEach(([name, soft, col], i) => {
      const x = 46 + i * 104;
      b += `<rect x="${x}" y="132" width="88" height="44" rx="12" fill="${soft}" stroke="${col}" stroke-width="1.5"/>`;
      b += t(x + 44, 159, name, { size: 10.5, anchor: 'middle', fill: col, weight: 700 });
      if (i < 5) b += arrow(x + 90, 154, x + 102, 154, { color: C.muted, sw: 1.5 });
    });
    b += t(360, 198, '激素比例：生长素/细胞分裂素高→生根；低→生芽；适中→愈伤组织', { size: 10.5, anchor: 'middle', fill: C.muted });
    // 体细胞杂交
    b += box(28, 236, 646, 116, '植物体细胞杂交：克服远缘杂交不亲和', [], { accent: C.amber });
    b += circle(96, 300, 28, { fill: C.greenSoft, stroke: C.green, sw: 2 }); b += t(96, 304, '原生质体', { size: 9.5, anchor: 'middle', fill: C.green, weight: 700 });
    b += arrow(126, 300, 166, 300, { color: C.amber, label: 'PEG/电融合', offset: -10 });
    b += circle(196, 300, 28, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(196, 304, '杂种细胞', { size: 9.5, anchor: 'middle', fill: C.violet, weight: 700 });
    b += arrow(226, 300, 266, 300, { color: C.green, label: '再生壁+组培', offset: -10 });
    b += rect(274, 278, 140, 44, { fill: C.coralSoft, stroke: C.coral, rx: 14 }); b += t(344, 304, '番茄—马铃薯', { size: 10.5, anchor: 'middle', fill: C.coral, weight: 700 });
    b += t(470, 286, '① 纤维素酶 + 果胶酶去壁', { size: 10.5, fill: C.ink }); b += t(470, 306, '② PEG / 高Ca²⁺-高pH / 电融合', { size: 10.5, fill: C.ink }); b += t(470, 326, '③ 再生细胞壁 → 组培成株', { size: 10.5, fill: C.ink });
    return { title: '植物细胞工程：组织培养与体细胞杂交', subtitle: '脱分化成愈伤、再分化成植株；去壁融合克服远缘不亲和', caption: '植物组织培养原理是细胞全能性，外植体经脱分化形成愈伤组织、再分化成芽和根；体细胞杂交先去壁获得原生质体，用 PEG 等诱导融合，再生壁后组织培养', accent: C.green, body: b };
  },
  'kp-animal-cell-engineering': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 培养瓶
    b += box(28, 88, 300, 142, '动物细胞培养（贴壁、接触抑制）', [], { accent: C.green });
    b += `<rect x="56" y="128" width="160" height="70" rx="14" fill="${C.tealSoft}" stroke="${C.teal}" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) b += circle(76 + i * 24, 156 + j * 24, 7, { fill: C.greenSoft, stroke: C.green, sw: 1.2 });
    b += t(136, 214, '95% 空气 + 5% CO₂（维持 pH）', { size: 9.5, anchor: 'middle', fill: C.muted });
    b += box(344, 88, 330, 66, '培养条件', ['无菌无毒 · 葡萄糖/氨基酸/血清 · 36.5℃ · pH 7.2–7.4'], { accent: C.teal, size: 10.5, titleSize: 12 });
    b += box(344, 166, 330, 64, '原代 → 传代', ['胰蛋白酶/胶原蛋白酶分散细胞；贴壁生长、接触抑制'], { accent: C.amber, size: 10.5, titleSize: 12 });
    // 核移植
    b += box(28, 248, 646, 102, '体细胞核移植（克隆）', [], { accent: C.violet });
    b += circle(88, 304, 26, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(88, 300, '供体', { size: 9.5, anchor: 'middle', fill: C.amber, weight: 700 }); b += t(88, 314, '细胞核', { size: 9, anchor: 'middle', fill: C.muted });
    b += arrow(116, 304, 156, 304, { color: C.violet, label: '注入', offset: -10 });
    b += circle(190, 304, 28, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(190, 300, 'MⅡ', { size: 9.5, anchor: 'middle', fill: C.violet, weight: 700 }); b += t(190, 314, '去核卵', { size: 9, anchor: 'middle', fill: C.muted });
    b += arrow(220, 304, 258, 304, { color: C.green, label: '融合激活', offset: -10 });
    b += arrow(262, 304, 300, 304, { color: C.green });
    b += rect(304, 282, 120, 44, { fill: C.greenSoft, stroke: C.green, rx: 14 }); b += t(364, 300, '重构胚', { size: 10.5, anchor: 'middle', fill: C.greenDark, weight: 700 }); b += t(364, 316, '早期胚胎', { size: 9, anchor: 'middle', fill: C.muted });
    b += arrow(426, 304, 466, 304, { color: C.coral, label: '胚胎移植', offset: -10 });
    b += circle(510, 304, 24, { fill: C.coralSoft, stroke: C.coral, sw: 2 }); b += t(510, 308, '代孕', { size: 9.5, anchor: 'middle', fill: C.coral, weight: 700 });
    b += t(600, 300, '克隆动物：核基因', { size: 10, fill: C.ink }); b += t(600, 318, '来自供核，线粒体来自受体卵', { size: 10, fill: C.muted });
    return { title: '动物细胞工程：培养与核移植', subtitle: '细胞娇气要血清、贴壁；克隆换核不换质', caption: '动物细胞培养需无菌无毒、营养与血清、36.5℃、pH 7.2–7.4、95%空气+5%CO₂；贴壁生长、接触抑制；核移植用 MⅡ期去核卵母细胞，克隆动物核基因来自供核', accent: C.teal, body: b };
  },
  'kp-monoclonal-embryo': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 单抗
    b += box(28, 88, 342, 250, '单克隆抗体制备', [], { accent: C.green });
    b += circle(74, 134, 22, { fill: C.amberSoft, stroke: C.amber, sw: 2 }); b += t(74, 138, 'B细胞', { size: 9.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += circle(74, 186, 22, { fill: C.violetSoft, stroke: C.violet, sw: 2 }); b += t(74, 190, '骨髓瘤', { size: 8.8, anchor: 'middle', fill: C.violet, weight: 700 });
    b += arrow(100, 160, 138, 160, { color: C.green, label: 'PEG/灭活病毒', offset: -9 });
    b += circle(170, 160, 26, { fill: C.greenSoft, stroke: C.green, sw: 2 }); b += t(170, 156, '杂交瘤', { size: 9.5, anchor: 'middle', fill: C.greenDark, weight: 700 }); b += t(170, 170, '细胞', { size: 9, anchor: 'middle', fill: C.muted });
    b += arrow(198, 160, 236, 160, { color: C.green, label: '两次筛选', offset: -9 });
    b += rect(244, 136, 106, 48, { rx: 14, fill: C.coralSoft, stroke: C.coral, sw: 1.8 }); b += t(297, 156, '专一抗体', { size: 10, anchor: 'middle', fill: C.coral, weight: 700 }); b += t(297, 172, '体外/小鼠腹腔', { size: 8.5, anchor: 'middle', fill: C.muted });
    b += t(52, 228, '第一次筛选：选择培养基 → 杂交瘤细胞', { size: 10, fill: C.ink });
    b += t(52, 248, '第二次筛选：克隆化 + 抗体检测 → 目标杂交瘤', { size: 10, fill: C.ink });
    b += t(52, 272, '优点：特异性强、灵敏度高、可大量制备', { size: 10.5, fill: C.greenDark, weight: 700 });
    b += t(52, 296, '应用：诊断试剂、靶向治疗、ADC 运载药物', { size: 10, fill: C.muted });
    // 胚胎工程
    b += box(386, 88, 288, 250, '胚胎工程四技术', [], { accent: C.violet });
    const tech = [['体外受精', '卵母细胞 MⅡ + 获能精子'], ['胚胎移植', '同种、生理状态相同受体；不排斥'], ['胚胎分割', '桑葚胚/囊胚；内细胞团均分；无性'], ['胚胎干细胞', '囊胚内细胞团/原始性腺；发育全能']];
    tech.forEach(([name, desc], i) => {
      const y = 124 + i * 50;
      b += rect(402, y, 256, 40, { fill: C.white, stroke: C.violet, sw: 1.2, rx: 10 });
      b += t(414, y + 17, name, { size: 10.5, weight: 700, fill: C.violet });
      b += t(414, y + 33, desc, { size: 9.3, fill: C.muted });
    });
    return { title: '单克隆抗体与胚胎工程', subtitle: '一个 B 细胞只产一种抗体 + 永动机式增殖；借腹怀胎', caption: '单克隆抗体：免疫B细胞与骨髓瘤细胞融合，两次筛选出杂交瘤细胞；优点特异性强、灵敏度高、可大量制备。胚胎工程：体外受精、胚胎移植、胚胎分割、胚胎干细胞；移植不排斥、分割无性', accent: C.green, body: b };
  },
  'kp-gene-tools': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 质粒载体
    b += box(28, 88, 320, 252, '质粒载体必备元件', [], { accent: C.green });
    b += circle(190, 202, 72, { fill: 'none', stroke: C.green, sw: 3 });
    b += `<rect x="222" y="160" width="18" height="26" rx="4" fill="${C.amber}" transform="rotate(42 231 173)"/>`;
    b += `<rect x="112" y="180" width="20" height="26" rx="4" fill="${C.violet}"/>`;
    b += `<rect x="176" y="254" width="22" height="26" rx="4" fill="${C.teal}"/>`;
    b += `<rect x="240" y="222" width="22" height="26" rx="4" fill="${C.coral}"/>`;
    b += t(190, 198, '质粒', { size: 13, anchor: 'middle', weight: 800, fill: C.greenDark });
    b += t(216, 142, '限制酶切点', { size: 10, fill: C.amber, weight: 600 });
    b += t(56, 168, '复制原点', { size: 10, fill: C.violet, weight: 600 });
    b += t(120, 298, '标记基因', { size: 10, fill: C.teal, weight: 600 });
    b += t(266, 270, '启动子/终止子', { size: 9.5, fill: C.coral, weight: 600 });
    b += t(190, 326, '目的基因插入：启动子与终止子之间，不破坏关键元件', { size: 9.8, anchor: 'middle', fill: C.muted });
    // 限制酶
    b += box(372, 88, 304, 122, '限制酶（分子剪刀）', ['识别特定核苷酸序列', '断裂磷酸二酯键 → 黏性/平末端', '同种酶切出的黏性末端可互补'], { accent: C.coral, size: 10.5 });
    b += box(372, 226, 304, 114, 'DNA 连接酶（分子胶水）', ['连接两个 DNA 片段之间的磷酸二酯键', 'E·coli 连接酶：只连黏性末端', 'T4 连接酶：黏性 + 平末端'], { accent: C.teal, size: 10.5 });
    return { title: '基因工程的基本工具：酶与载体', subtitle: '限制酶剪、DNA 连接酶粘、质粒载体运', caption: '限制酶识别特定序列并断裂磷酸二酯键，产生黏性/平末端；DNA 连接酶连接片段间磷酸二酯键；质粒载体需有复制原点、多个限制酶切点、标记基因、对宿主无害，并含启动子与终止子', accent: C.green, body: b };
  },
  'kp-gene-procedure': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    const steps = [
      ['① 获取目的基因', 'PCR / 基因文库 / 化学合成', C.amber, 28, 96],
      ['② 构建基因表达载体', '目的基因 + 启动子 + 终止子 + 标记基因 + 复制原点', C.green, 360, 96],
      ['③ 导入受体细胞', '植物：农杆菌；动物：显微注射；微生物：Ca²⁺', C.teal, 360, 230],
      ['④ 检测与鉴定', 'DNA → mRNA → 蛋白质 → 个体性状', C.violet, 28, 230],
    ];
    steps.forEach(([name, desc, col, x, y]) => {
      b += `<rect x="${x}" y="${y}" width="300" height="104" rx="16" fill="${C.white}" stroke="${col}" stroke-width="1.8"/>`;
      b += `<rect x="${x}" y="${y}" width="300" height="6" rx="3" fill="${col}"/>`;
      b += t(x + 18, y + 34, name, { size: 12.5, weight: 800, fill: col });
      b += t(x + 18, y + 62, desc, { size: 10.5, fill: C.ink });
      if (name.startsWith('②')) b += t(x + 18, y + 84, '核心步骤：目的基因插入启动子与终止子之间', { size: 10, fill: C.muted });
      if (name.startsWith('③')) b += t(x + 18, y + 84, '受体：植物体细胞/受精卵；动物受精卵；微生物感受态', { size: 10, fill: C.muted });
      if (name.startsWith('①')) b += t(x + 18, y + 84, 'PCR：变性—复性—延伸；需引物与 Taq 酶', { size: 10, fill: C.muted });
      if (name.startsWith('④')) b += t(x + 18, y + 84, '导入成功 ≠ 表达成功，需逐级检测', { size: 10, fill: C.coral });
    });
    b += arrow(332, 148, 356, 148, { color: C.muted }); b += arrow(510, 204, 510, 226, { color: C.muted }); b += arrow(356, 282, 332, 282, { color: C.muted });
    b += t(360, 354, '核心：构建基因表达载体；关键：酶切位点选择、启动子方向、标记基因筛选', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '基因工程的四个步骤', subtitle: '找基因 → 装车（表达载体）→ 送进细胞 → 验货', caption: '基因工程四步：获取目的基因、构建基因表达载体（核心）、导入受体细胞、检测与鉴定；植物常用农杆菌转化法，动物用显微注射法，微生物用 Ca²⁺处理法', accent: C.green, body: b };
  },
  'kp-gene-applications': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // PCR 循环
    b += box(28, 86, 320, 250, 'PCR：体外复印机', [], { accent: C.amber });
    const cyc = [['变性 90–95℃', '双链解开', C.coral], ['复性 50–60℃', '引物结合', C.teal], ['延伸 70–75℃', 'Taq酶合成子链', C.green]];
    cyc.forEach(([name, desc, col], i) => {
      const y = 122 + i * 62;
      b += `<rect x="48" y="${y}" width="280" height="46" rx="12" fill="${C.white}" stroke="${col}" stroke-width="1.5"/>`;
      b += t(64, y + 20, name, { size: 11, weight: 700, fill: col });
      b += t(64, y + 37, desc, { size: 9.8, fill: C.muted });
      if (i < 2) b += arrow(188, y + 48, 188, y + 58, { color: C.muted, sw: 1.5 });
    });
    b += t(188, 318, '循环 n 次 ≈ 2ⁿ 个 DNA；需模板/引物/dNTP/Taq/缓冲液', { size: 9.5, anchor: 'middle', fill: C.muted });
    // 电泳
    b += box(372, 86, 304, 250, '电泳：按大小分拣 DNA', [], { accent: C.teal });
    b += rect(440, 122, 120, 150, { rx: 6, fill: C.tealSoft, stroke: C.teal, sw: 1.5 });
    b += t(500, 116, '加样孔（−）', { size: 9.5, anchor: 'middle', fill: C.muted });
    for (let i = 0; i < 4; i++) { b += rect(452 + i * 24, 132, 12, 6, { fill: C.white, stroke: C.teal, sw: 1 }); }
    const bands = [[470, 176], [470, 200], [470, 232], [494, 190], [494, 232], [518, 220], [542, 244]];
    bands.forEach(([x, y]) => { b += rect(x, y, 16, 6, { fill: C.coral, rx: 3 }); });
    b += t(500, 290, 'DNA 带负电 → 向正极跑；小片段快·靠下', { size: 9.8, anchor: 'middle', fill: C.muted });
    b += t(500, 310, '纯合一条带，杂合两条带', { size: 9.8, anchor: 'middle', fill: C.greenDark, weight: 600 });
    // 应用
    b += box(28, 300, 136, 52, '应用', ['转基因作物', '基因药物'], { accent: C.green, size: 9.8, titleSize: 11 });
    b += box(176, 300, 152, 52, '应用', ['基因治疗', '蛋白质工程'], { accent: C.violet, size: 9.8, titleSize: 11 });
    b += box(340, 300, 336, 52, '安全与伦理', ['标识管理 · 安全评价 · 禁止生殖系编辑用于妊娠'], { accent: C.coral, size: 10, titleSize: 11.5 });
    return { title: 'PCR、电泳与基因工程应用', subtitle: 'PCR 是体外复印机，电泳是按大小分拣机', caption: 'PCR 三步：变性、复性、延伸，需 Taq 酶、引物、dNTP、模板；DNA 带负电向正极移动，小片段跑得快；电泳可用于检测 PCR 产物与基因型', accent: C.teal, body: b };
  },
  'kp-protein-engineering': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 逆向流程
    const steps = [
      ['预期蛋白质功能', '比如：耐热、起效更快', C.violet, 40, 120],
      ['设计蛋白质结构', '增加氢键/盐桥/二硫键', C.amber, 196, 120],
      ['推测氨基酸序列', '定位要改的氨基酸', C.teal, 352, 120],
      ['改造或合成基因', '定点突变 / 基因合成', C.green, 508, 120],
    ];
    steps.forEach(([name, desc, col, x, y]) => {
      b += `<rect x="${x}" y="${y}" width="150" height="76" rx="14" fill="${C.white}" stroke="${col}" stroke-width="1.8"/>`;
      b += t(x + 75, y + 30, name, { size: 11, anchor: 'middle', weight: 700, fill: col });
      b += t(x + 75, y + 52, desc, { size: 9, anchor: 'middle', fill: C.muted });
      if (x < 500) b += arrow(x + 154, y + 38, x + 172, y + 38, { color: C.muted, sw: 1.7 });
    });
    b += arrow(582, 202, 580, 244, { color: C.green, label: '导入受体细胞表达', offset: 22 });
    b += rect(450, 250, 160, 52, { fill: C.greenSoft, stroke: C.green, rx: 14 }); b += t(530, 272, '表达并筛选新蛋白', { size: 10.5, anchor: 'middle', fill: C.greenDark, weight: 700 }); b += t(530, 290, '检测目标功能', { size: 9.2, anchor: 'middle', fill: C.muted });
    b += t(120, 250, '逆推：功能 → 结构 → 氨基酸 → 基因', { size: 11.5, fill: C.violet, weight: 700 });
    b += box(34, 310, 310, 42, '', [], { accent: C.blue }); b += t(48, 335, '基因工程：搬现成（自然界已有蛋白）', { size: 10.5, fill: C.blue, weight: 700 });
    b += box(360, 310, 326, 42, '', [], { accent: C.coral }); b += t(374, 335, '蛋白质工程：造新货（改造/设计新蛋白）', { size: 10.5, fill: C.coral, weight: 700 });
    return { title: '蛋白质工程：逆向设计新蛋白', subtitle: '先定功能与结构，再回去改基因', caption: '蛋白质工程思路：预期功能→设计结构→推测氨基酸序列→改造或合成基因→表达新蛋白；基因工程生产自然界已有蛋白，蛋白质工程可改造或制造新蛋白', accent: C.violet, body: b };
  },
  'kp-biotech-safety': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(28, 88, 206, 118, '转基因安全三层面', ['食物安全：过敏原/毒素', '生物安全：基因漂移、超级杂草', '伦理社会：标识、知情选择'], { accent: C.green, size: 10.5 });
    b += box(256, 88, 206, 118, '伦理红线', ['禁止生殖系编辑用于妊娠', '禁止克隆人', '禁止生物武器', '保护基因隐私'], { accent: C.coral, size: 10.5 });
    b += box(484, 88, 206, 118, '监管原则', ['安全评价', '标识管理', '伦理审查', '依法监管'], { accent: C.teal, size: 10.5 });
    // 天平
    b += line(360, 250, 360, 320, { stroke: C.ink, sw: 3 });
    b += line(260, 250, 460, 250, { stroke: C.ink, sw: 3 });
    b += `<path d="M260 250 q-34 8 -42 40 h84 q-8 -32 -42 -40z" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.5"/>`;
    b += `<path d="M460 250 q-34 8 -42 40 h84 q-8 -32 -42 -40z" fill="${C.coralSoft}" stroke="${C.coral}" stroke-width="1.5"/>`;
    b += t(260, 322, '科技价值', { size: 11, anchor: 'middle', fill: C.green, weight: 700 });
    b += t(460, 322, '风险与伦理', { size: 11, anchor: 'middle', fill: C.coral, weight: 700 });
    b += t(360, 350, '辩证态度：价值—风险—监管；安全第一、伦理先行', { size: 11, anchor: 'middle', fill: C.muted });
    return { title: '生物技术的安全性与伦理', subtitle: '锋利手术刀要用对地方：既看价值，也守底线', caption: '转基因安全涉及食物安全、生物安全与伦理社会；禁止生殖系基因编辑用于妊娠、克隆人和生物武器；我国实行安全评价、标识管理和伦理审查', accent: C.coral, body: b };
  },
  'kp-metabolism-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += line(52, 286, 360, 286, { stroke: C.muted, sw: 1.2 }); b += line(52, 286, 52, 100, { stroke: C.muted, sw: 1.2 });
    b += t(360, 306, '光照强度 / CO₂浓度', { size: 10, fill: C.muted, anchor: 'end' }); b += t(42, 108, '速率', { size: 10, fill: C.muted, anchor: 'end' });
    b += poly([[58, 286], [110, 276], [160, 244], [220, 206], [280, 190], [344, 188]], { stroke: C.green, sw: 2.8 });
    b += poly([[58, 286], [110, 270], [160, 230], [220, 184], [280, 162], [344, 158]], { stroke: C.amber, sw: 2.4, dash: '6 4' });
    b += poly([[58, 286], [110, 286], [220, 286], [344, 286]], { stroke: C.teal, sw: 2, dash: '2 4' });
    b += t(270, 180, '真正光合', { size: 10.5, fill: C.amber, weight: 700 });
    b += t(270, 232, '净光合', { size: 10.5, fill: C.green, weight: 700 });
    b += t(300, 300, '呼吸', { size: 10, fill: C.teal, anchor: 'middle' });
    b += circle(110, 286, 4, { fill: C.coral });
    b += t(116, 270, '光补偿点：净光合=0', { size: 9.5, fill: C.coral, weight: 700 });
    b += t(324, 172, '光饱和点', { size: 9.5, fill: C.green, anchor: 'end' });
    // 右侧
    b += box(386, 88, 300, 84, '三个速率关系', ['真正光合 = 净光合 + 呼吸', '密闭容器 CO₂ 减少量 = 净光合', '黑暗 CO₂ 释放量 = 呼吸'], { accent: C.amber, size: 10.5 });
    b += box(386, 184, 300, 82, '限制因素判断', ['上升段看横坐标（光强/CO₂）', '平台段看 CO₂、温度、酶/叶绿体数量'], { accent: C.teal, size: 10.5 });
    b += box(386, 278, 300, 58, '增产措施', ['合理密植、增施 CO₂、延长光合、昼夜温差'], { accent: C.green, size: 10.5, titleSize: 12 });
    return { title: '细胞代谢综合：光合—呼吸曲线', subtitle: '测到的是净光合；真正光合要加回呼吸', caption: '真正光合速率=净光合速率+呼吸速率；光补偿点净光合为 0，光饱和点净光合最大；平台期限制因素可能是 CO₂、温度、酶或叶绿体数量', accent: C.amber, body: b };
  },
  'kp-genetics-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 系谱
    b += box(28, 88, 300, 200, '系谱图四步判断', [], { accent: C.violet });
    b += circle(96, 140, 17, { fill: C.white, stroke: C.teal, sw: 2 }); b += t(96, 166, 'I-1 正常', { size: 8.8, anchor: 'middle', fill: C.muted });
    b += circle(164, 140, 17, { fill: C.white, stroke: C.teal, sw: 2 }); b += t(164, 166, 'I-2 正常', { size: 8.8, anchor: 'middle', fill: C.muted });
    b += line(113, 140, 147, 140, { stroke: C.muted, sw: 1.5 });
    b += line(130, 140, 178, 190, { stroke: C.muted, sw: 1.5 });
    b += circle(200, 214, 17, { fill: C.coralSoft, stroke: C.coral, sw: 2 }); b += t(200, 240, 'II 患病女', { size: 8.8, anchor: 'middle', fill: C.coral, weight: 600 });
    b += t(196, 270, '无中生有 → 隐性；女病 → 常染色体', { size: 10, anchor: 'middle', fill: C.violet, weight: 600 });
    // 右侧
    b += box(350, 88, 340, 84, '先定性：显隐性', ['无中生有为隐性；有中生无为显性', '相对性状纯合亲本杂交，子代表现为显性'], { accent: C.green, size: 10.5 });
    b += box(350, 184, 340, 80, '再定位：常 / 性染色体', ['女病父/子正常 → 常隐；男病母/女正常 → 常显', '男多于女提示伴X隐；女多于男提示伴X显'], { accent: C.amber, size: 10.5 });
    b += box(350, 276, 340, 64, '定量与验证', ['分解组合算概率；正反交/测交/隐性雌×显性雄'], { accent: C.teal, size: 10.5 });
    b += t(34, 322, '异作比先还原 9:3:3:1：9双显、3单显、3另一单显、1双隐', { size: 10, fill: C.muted });
    return { title: '遗传规律综合：系谱、概率与实验', subtitle: '先定性（显隐/位置）→ 再定量（基因型/概率）→ 最后验证', caption: '系谱图先判断显隐性：无中生有隐、有中生无显；隐性看女患者父子，显性看男患者母女；9:3:3:1 变形先还原四类再合并', accent: C.violet, body: b };
  },
  'kp-variation-molecular': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 电泳
    b += box(28, 86, 300, 252, '电泳条带：基因型与突变', [], { accent: C.amber });
    b += rect(66, 120, 220, 176, { rx: 8, fill: C.tealSoft, stroke: C.teal, sw: 1.5 });
    b += t(176, 112, '加样孔（−）→ 向正极跑', { size: 9.5, anchor: 'middle', fill: C.muted });
    for (let i = 0; i < 4; i++) {
      const x = 84 + i * 50;
      b += rect(x, 132, 28, 8, { fill: C.white, stroke: C.teal, sw: 1 });
      const bands = [[160, '500bp'], [210, '300bp']];
      if (i === 0 || i === 3) { b += rect(x, 160, 28, 8, { fill: C.coral, rx: 4 }); }
      if (i === 1) { b += rect(x, 160, 28, 8, { fill: C.coral, rx: 4 }); b += rect(x, 210, 28, 8, { fill: C.coral, rx: 4 }); }
      if (i === 2) { b += rect(x, 210, 28, 8, { fill: C.coral, rx: 4 }); }
      b += t(x + 14, 244, ['野生纯合', '杂合', '突变纯合', '野生纯合'][i], { size: 8.8, anchor: 'middle', fill: C.muted });
      b += t(x + 14, 264, ['500', '500/300', '300', '500'][i], { size: 8.5, anchor: 'middle', fill: C.ink, mono: true });
    }
    b += t(176, 288, '条带变短→缺失；变长→插入；小片段靠下', { size: 9.5, anchor: 'middle', fill: C.muted });
    // 右侧
    b += box(346, 86, 344, 76, '变异类型', ['基因突变（新基因）· 基因重组（新基因型）', '染色体结构/数目变异（显微镜可见）'], { accent: C.green, size: 10.5 });
    b += box(346, 174, 344, 82, '基因定位实验', ['正反交不同 → 伴性', '隐性雌 × 显性雄：雌全显、雄全隐 → 伴X', '电泳/PCR 检测子代基因型'], { accent: C.violet, size: 10.5 });
    b += box(346, 268, 344, 70, '育种方法选择', ['快而纯→单倍体；定向→基因工程；粗壮→多倍体；集中→杂交'], { accent: C.teal, size: 10.5 });
    return { title: '变异与分子遗传：电泳与基因定位', subtitle: '条带像条形码：纯合一条、杂合两条，长短判缺失/插入', caption: '电泳中 DNA 向正极移动，小片段跑得快、条带靠下；条带变短提示缺失、变长提示插入；正反交可判断伴性，隐性雌×显性雄可判断伴X', accent: C.amber, body: b };
  },
  'kp-regulation-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 反射弧简化 + 实验流程
    b += box(28, 88, 310, 112, '信号路径（先画图）', ['刺激 → 感受器/靶点 → 传入/激素 → 中枢/腺体', '→ 传出/靶细胞 → 效应 → 负反馈'], { accent: C.violet, size: 10.5 });
    b += box(354, 88, 336, 112, '实验四件套', ['取生理状态相同材料，随机均分实验组/对照组', '实验组处理，对照组等量生理盐水', '其他条件相同且适宜；检测指标；重复取平均'], { accent: C.green, size: 10.5 });
    const steps = [['① 分组', C.amber], ['② 处理', C.green], ['③ 检测', C.teal], ['④ 结论', C.violet]];
    steps.forEach(([name, col], i) => {
      const x = 42 + i * 168;
      b += rect(x, 230, 140, 46, { fill: C.white, stroke: col, sw: 1.8, rx: 14 });
      b += t(x + 70, 258, name, { size: 11.5, anchor: 'middle', fill: col, weight: 700 });
      if (i < 3) b += arrow(x + 144, 253, x + 164, 253, { color: C.muted, sw: 1.5 });
    });
    b += t(360, 304, '原因题：药物 → 与受体/通道结合 → 信号变化 → 靶细胞效应', { size: 10.5, anchor: 'middle', fill: C.coral, weight: 600 });
    b += t(360, 330, '结论题：实验组 vs 对照组差异 → 说明自变量对因变量的影响', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '稳态调节综合：实验设计与因果链', subtitle: '先画信号路径，再套实验模板，原因题写完整因果链', caption: '调节综合题以“刺激—感受器/内分泌腺—靶细胞—效应—反馈”为主线；实验设计遵循对照、单一变量、重复原则；原因表述要写完整因果链', accent: C.violet, body: b };
  },
  'kp-ecology-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    // 种群曲线
    b += line(46, 212, 230, 212, { stroke: C.muted, sw: 1 }); b += line(46, 212, 46, 100, { stroke: C.muted, sw: 1 });
    b += poly([[52, 200], [96, 188], [136, 160], [176, 128], [220, 118]], { stroke: C.green, sw: 2.5 });
    b += t(136, 96, '种群：J/S 曲线、K/2', { size: 10.5, anchor: 'middle', fill: C.greenDark, weight: 700 });
    // 能量金字塔
    b += `<polygon points="330,112 390,112 410,150 310,150" fill="${C.green}" opacity="0.8"/>`;
    b += `<polygon points="330,156 390,156 402,180 318,180" fill="${C.amber}" opacity="0.85"/>`;
    b += `<polygon points="330,186 390,186 398,206 322,206" fill="${C.coral}" opacity="0.85"/>`;
    b += t(360, 226, '能量 10%–20%', { size: 10, anchor: 'middle', fill: C.amber, weight: 700 });
    // 修复
    b += box(436, 88, 254, 132, '生态修复措施', ['控源截污，减少氮磷', '恢复沉水植物/湿地植被', '合理投放水生生物、清淤引水', '防治入侵物种、退耕还林还草'], { accent: C.teal, size: 10 });
    b += box(28, 246, 310, 84, '稳定性答题模板', ['营养结构越复杂 → 抵抗力稳定性越高', '恢复力稳定性往往越低；负反馈是基础'], { accent: C.violet, size: 10.5 });
    b += box(354, 246, 336, 84, '保护与利用', ['就地保护最有效；易地保护是补充', '生态农业提高能量利用率，不提高传递效率'], { accent: C.green, size: 10.5 });
    return { title: '生态综合：曲线、能量与修复', subtitle: '种群→群落→生态系统→保护修复，一条线串起来', caption: '种群看 K 值与 K/2；食物网起点是生产者；能量传递效率 10%–20%；碳在无机环境与群落间以 CO₂ 循环；保护生物多样性最有效的是就地保护', accent: C.green, body: b };
  },
  'kp-biotech-synthesis': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += box(28, 88, 300, 120, '表达载体元件', ['复制原点 · 启动子 · 终止子', '标记基因（抗生素抗性）', '目的基因插入启动子下游，不破坏关键元件'], { accent: C.green, size: 10.5 });
    b += box(350, 88, 340, 120, '酶切与连接', ['同种酶或产生相同黏性末端的酶', '最好双酶切：防止载体自身环化和目的基因反向连接', 'DNA 连接酶连磷酸二酯键'], { accent: C.amber, size: 10.5 });
    b += box(28, 226, 300, 96, '导入受体', ['植物：农杆菌转化法', '动物：显微注射（受精卵）', '微生物：Ca²⁺处理（感受态）'], { accent: C.teal, size: 10.5 });
    b += box(350, 226, 340, 96, '筛选与检测', ['标记基因 + 抗生素培养基/影印法插入失活', '检测：DNA → mRNA → 蛋白质 → 个体性状', '表达蛋白用抗原—抗体杂交'], { accent: C.violet, size: 10.5 });
    for (const [x1, y1, x2, y2] of [[328, 150, 348, 150], [180, 210, 180, 224], [510, 210, 510, 224]]) b += arrow(x1, y1, x2, y2, { color: C.muted, sw: 1.5 });
    b += t(360, 344, '答题顺序：四步框架 → 酶切位点 → 受体与导入方法 → 筛选与四级检测', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '生物工程综合：从载体到检测', subtitle: '四步框架：获基因—构载体—导受体—检表达', caption: '基因表达载体含目的基因、启动子、终止子、标记基因、复制原点；双酶切防止自身环化和反向连接；植物农杆菌、动物显微注射、微生物 Ca²⁺；检测分 DNA、mRNA、蛋白质、个体四层', accent: C.green, body: b };
  },
  'kp-experiment-design': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(360, 94, '实验设计四件套：分组 → 处理 → 检测 → 结论', { size: 12.5, anchor: 'middle', weight: 700, fill: C.greenDark });
    const steps = [
      ['① 分组编号', '取生理状态相同材料若干，随机均分为 A/B 组', C.amber, 32, 120],
      ['② 设置处理', '实验组给予自变量处理；对照组等量生理盐水/空白', C.green, 276, 120],
      ['③ 控制与检测', '其他条件相同且适宜；检测因变量并记录；重复', C.teal, 520, 120],
    ];
    steps.forEach(([name, desc, col, x, y]) => {
      b += `<rect x="${x}" y="${y}" width="176" height="88" rx="14" fill="${C.white}" stroke="${col}" stroke-width="1.8"/>`;
      b += t(x + 88, y + 28, name, { size: 11.5, anchor: 'middle', fill: col, weight: 700 });
      b += t(x + 14, y + 54, desc.slice(0, 19), { size: 8.8, fill: C.muted });
      b += t(x + 14, y + 72, desc.slice(19), { size: 8.8, fill: C.muted });
    });
    b += arrow(210, 160, 274, 160, { color: C.muted }); b += arrow(454, 160, 518, 160, { color: C.muted });
    b += box(34, 236, 300, 80, '三个变量', ['自变量：人为改变的因素', '因变量：随自变量变化的检测指标', '无关变量：相同且适宜'], { accent: C.blue, size: 10.5 });
    b += box(350, 236, 336, 80, '结论模板', ['实验组指标显著高于对照组 → 自变量促进', '低于 → 抑制；无明显差异 → 无影响', '结论必须扣回自变量与因变量的关系'], { accent: C.coral, size: 10.5 });
    b += t(360, 344, '评价实验：对照、变量、材料、步骤、指标、结论六方面逐项检查', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '实验设计与科学探究：变量、对照与结论', subtitle: '只改一个变量 + 设对照 + 测一个指标 + 多重复', caption: '实验设计遵循对照、单一变量、随机和重复原则；步骤为分组编号、设置处理、控制无关变量、检测因变量、重复取平均；结论要写自变量与因变量的关系', accent: C.teal, body: b };
  },
  'kp-exam-strategy': (k) => {
    const { C, t, box, arrow, circle, rect, line, poly, path, ellipse, pill, chip } = k;
    let b = '';
    b += t(360, 92, '北京卷生物 100 分 / 90 分钟配速', { size: 13, anchor: 'middle', weight: 700, fill: C.greenDark });
    // 时间轴
    b += line(54, 140, 666, 140, { stroke: C.line, sw: 8 });
    b += line(54, 140, 210, 140, { stroke: C.green, sw: 8 });
    b += line(210, 140, 560, 140, { stroke: C.amber, sw: 8 });
    b += line(560, 140, 666, 140, { stroke: C.teal, sw: 8 });
    const marks = [[54, '0′'], [210, '25′'], [560, '85′'], [666, '90′']];
    marks.forEach(([x, l]) => { b += circle(x, 140, 6, { fill: C.white, stroke: C.ink, sw: 2 }); b += t(x, 164, l, { size: 10, anchor: 'middle', fill: C.muted }); });
    b += t(132, 122, '选择题 15×2=30 分', { size: 10.5, anchor: 'middle', fill: C.green, weight: 700 });
    b += t(385, 122, '非选择题 16–21 共 70 分', { size: 10.5, anchor: 'middle', fill: C.amber, weight: 700 });
    b += t(613, 122, '检查', { size: 10, anchor: 'middle', fill: C.teal, weight: 700 });
    b += box(34, 196, 310, 96, '选择题三步排除', ['圈“正确/错误/一定/可能/主要”', '排除绝对化、因果倒置、概念偷换', '图表题先看变量、对照、单位'], { accent: C.green, size: 10.5 });
    b += box(360, 196, 326, 96, '非选择题先基础后原因', ['先扫小问，先拿概念/结构空', '原因题写“刺激→靶点→信号→效应”', '实验题套“分组—处理—对照—检测—重复”'], { accent: C.amber, size: 10.5 });
    b += t(360, 326, '检查：术语、单位、小问是否漏答、答题卡位置', { size: 10.5, anchor: 'middle', fill: C.muted });
    return { title: '北京卷生物的 90 分钟配速与策略', subtitle: '选择 20–25 分钟，非选择约 60 分钟，检查 5 分钟', caption: '北京卷生物 100 分/90 分钟：15 道单选×2=30 分，6 道非选择共 70 分；选择圈限制词、用排除法；非选择先基础空、原因题写因果链、实验题套模板', accent: C.green, body: b };
  },
};
