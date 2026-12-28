// 高考生物知识图谱总规划：60 知识点元数据、五地区试卷结构与得分位、教材分册
// 知识点顺序即推荐学习顺序；先修关系在 build-kg.mjs 中做强校验（必须无环）

export const BOOK_META = [
  { id: 'book1', name: '必修1 分子与细胞', grade: '高一', term: '上学期/下学期' },
  { id: 'book2', name: '必修2 遗传与进化', grade: '高一', term: '下学期' },
  { id: 'book3', name: '选择性必修1 稳态与调节', grade: '高二', term: '上学期' },
  { id: 'book4', name: '选择性必修2 生物与环境', grade: '高二', term: '下学期' },
  { id: 'book5', name: '选择性必修3 生物技术与工程', grade: '高二', term: '下学期' },
  { id: 'book6', name: '高三二轮综合提升', grade: '高三', term: '上学期' },
];

// slots 使用北京卷得分位编号；其它地区通过各自 slots 的 coreKps 覆盖
const B = ['choice-basic', 'choice-hard', 'nc-16', 'nc-17', 'nc-18', 'nc-19', 'nc-20', 'nc-21'];
const D = (s) => s;

export const KP_PLAN = [
  // ===================== 必修1 分子与细胞（14） =====================
  { id: 'kp-cell-theory', book: 'book1', name: '走近细胞：细胞学说、原核与真核', grade: '高一', term: '上学期', module: '走近细胞', textbook: '必修第一册 第1章', difficulty: 1, weight: 2, prereq: [], slots: ['choice-basic'] },
  { id: 'kp-elements-inorganic', book: 'book1', name: '细胞中的元素和无机物', grade: '高一', term: '上学期', module: '组成细胞的分子', textbook: '必修第一册 第2章第1、2节', difficulty: 1, weight: 2, prereq: ['kp-cell-theory'], slots: ['choice-basic'] },
  { id: 'kp-sugars-lipids', book: 'book1', name: '糖类和脂质', grade: '高一', term: '上学期', module: '组成细胞的分子', textbook: '必修第一册 第2章第3节', difficulty: 1, weight: 3, prereq: ['kp-elements-inorganic'], slots: ['choice-basic'] },
  { id: 'kp-proteins', book: 'book1', name: '蛋白质的结构与功能', grade: '高一', term: '上学期', module: '组成细胞的分子', textbook: '必修第一册 第2章第4节', difficulty: 2, weight: 4, prereq: ['kp-elements-inorganic'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-nucleic-acids', book: 'book1', name: '核酸与生物大分子', grade: '高一', term: '上学期', module: '组成细胞的分子', textbook: '必修第一册 第2章第5节', difficulty: 2, weight: 3, prereq: ['kp-proteins'], slots: ['choice-basic'] },
  { id: 'kp-cell-membrane', book: 'book1', name: '细胞膜的结构与功能', grade: '高一', term: '上学期', module: '细胞的基本结构', textbook: '必修第一册 第3章第1节', difficulty: 2, weight: 3, prereq: ['kp-cell-theory'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-organelles', book: 'book1', name: '细胞器分工与生物膜系统', grade: '高一', term: '上学期', module: '细胞的基本结构', textbook: '必修第一册 第3章第2、3节', difficulty: 2, weight: 4, prereq: ['kp-cell-membrane'], slots: ['choice-basic', 'nc-18'] },
  { id: 'kp-nucleus', book: 'book1', name: '细胞核的结构与功能', grade: '高一', term: '上学期', module: '细胞的基本结构', textbook: '必修第一册 第3章第4节', difficulty: 2, weight: 3, prereq: ['kp-cell-membrane'], slots: ['choice-basic'] },
  { id: 'kp-transport', book: 'book1', name: '细胞的物质输入和输出', grade: '高一', term: '下学期', module: '细胞的物质输入和输出', textbook: '必修第一册 第4章', difficulty: 2, weight: 4, prereq: ['kp-cell-membrane'], slots: ['choice-basic', 'choice-hard', 'nc-16'] },
  { id: 'kp-enzymes-atp', book: 'book1', name: '酶与 ATP', grade: '高一', term: '下学期', module: '细胞的能量供应和利用', textbook: '必修第一册 第5章第1、2节', difficulty: 2, weight: 4, prereq: ['kp-proteins', 'kp-sugars-lipids'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-cell-respiration', book: 'book1', name: '细胞呼吸', grade: '高一', term: '下学期', module: '细胞的能量供应和利用', textbook: '必修第一册 第5章第3节', difficulty: 2, weight: 5, prereq: ['kp-enzymes-atp', 'kp-organelles'], slots: ['choice-basic', 'choice-hard', 'nc-18'] },
  { id: 'kp-photosynthesis', book: 'book1', name: '光合作用', grade: '高一', term: '下学期', module: '细胞的能量供应和利用', textbook: '必修第一册 第5章第4节', difficulty: 3, weight: 5, prereq: ['kp-enzymes-atp', 'kp-organelles'], slots: ['choice-basic', 'choice-hard', 'nc-18'] },
  { id: 'kp-cell-division', book: 'book1', name: '细胞增殖与有丝分裂', grade: '高一', term: '下学期', module: '细胞的生命历程', textbook: '必修第一册 第6章第1节', difficulty: 2, weight: 4, prereq: ['kp-nucleus'], slots: ['choice-basic', 'nc-17'] },
  { id: 'kp-differentiation-death', book: 'book1', name: '细胞分化、衰老、凋亡与癌变', grade: '高一', term: '下学期', module: '细胞的生命历程', textbook: '必修第一册 第6章第2–4节', difficulty: 2, weight: 3, prereq: ['kp-cell-division'], slots: ['choice-basic', 'nc-17'] },

  // ===================== 必修2 遗传与进化（10） =====================
  { id: 'kp-meiosis-fertilization', book: 'book2', name: '减数分裂和受精作用', grade: '高一', term: '下学期', module: '基因和染色体的关系', textbook: '必修第二册 第2章第1节', difficulty: 3, weight: 4, prereq: ['kp-cell-division'], slots: ['choice-basic', 'choice-hard', 'nc-17'] },
  { id: 'kp-mendel-separation', book: 'book2', name: '基因的分离定律', grade: '高一', term: '下学期', module: '遗传因子的发现', textbook: '必修第二册 第1章第1节', difficulty: 2, weight: 5, prereq: ['kp-cell-division'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-20'] },
  { id: 'kp-free-combination', book: 'book2', name: '基因的自由组合定律', grade: '高一', term: '下学期', module: '遗传因子的发现', textbook: '必修第二册 第1章第2节', difficulty: 3, weight: 5, prereq: ['kp-mendel-separation'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-20'] },
  { id: 'kp-sex-linkage', book: 'book2', name: '基因在染色体上与伴性遗传', grade: '高一', term: '下学期', module: '基因和染色体的关系', textbook: '必修第二册 第2章第2、3节', difficulty: 3, weight: 4, prereq: ['kp-meiosis-fertilization', 'kp-mendel-separation'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-20'] },
  { id: 'kp-dna-evidence', book: 'book2', name: 'DNA 是主要的遗传物质', grade: '高一', term: '下学期', module: '基因的本质', textbook: '必修第二册 第3章第1节', difficulty: 2, weight: 3, prereq: ['kp-nucleic-acids'], slots: ['choice-basic', 'nc-17'] },
  { id: 'kp-dna-structure-replication', book: 'book2', name: 'DNA 的结构与复制', grade: '高一', term: '下学期', module: '基因的本质', textbook: '必修第二册 第3章第2–4节', difficulty: 3, weight: 4, prereq: ['kp-dna-evidence'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-21'] },
  { id: 'kp-gene-expression', book: 'book2', name: '基因的表达与调控', grade: '高一', term: '下学期', module: '基因的表达', textbook: '必修第二册 第4章', difficulty: 3, weight: 4, prereq: ['kp-dna-structure-replication', 'kp-proteins'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-18', 'nc-21'] },
  { id: 'kp-mutation-recombination', book: 'book2', name: '基因突变与基因重组', grade: '高一', term: '下学期', module: '基因突变及其他变异', textbook: '必修第二册 第5章第1节', difficulty: 2, weight: 4, prereq: ['kp-gene-expression', 'kp-meiosis-fertilization'], slots: ['choice-basic', 'choice-hard', 'nc-17', 'nc-20'] },
  { id: 'kp-chromosome-variation-breeding', book: 'book2', name: '染色体变异与育种', grade: '高一', term: '下学期', module: '基因突变及其他变异', textbook: '必修第二册 第5章第2、3节', difficulty: 2, weight: 4, prereq: ['kp-meiosis-fertilization', 'kp-mutation-recombination'], slots: ['choice-basic', 'nc-17', 'nc-20'] },
  { id: 'kp-evolution', book: 'book2', name: '生物的进化', grade: '高一', term: '下学期', module: '生物的进化', textbook: '必修第二册 第6章', difficulty: 2, weight: 4, prereq: ['kp-mutation-recombination'], slots: ['choice-basic', 'nc-19'] },

  // ===================== 选择性必修1 稳态与调节（10） =====================
  { id: 'kp-homeostasis', book: 'book3', name: '内环境与稳态', grade: '高二', term: '上学期', module: '人体的内环境与稳态', textbook: '选择性必修1 第1章', difficulty: 2, weight: 4, prereq: ['kp-transport'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-neuron-reflex', book: 'book3', name: '神经调节的结构基础与反射', grade: '高二', term: '上学期', module: '神经调节', textbook: '选择性必修1 第2章第1、2节', difficulty: 2, weight: 4, prereq: ['kp-cell-membrane'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-nerve-conduction', book: 'book3', name: '神经冲动的产生与传导', grade: '高二', term: '上学期', module: '神经调节', textbook: '选择性必修1 第2章第3、4节', difficulty: 3, weight: 5, prereq: ['kp-neuron-reflex'], slots: ['choice-basic', 'choice-hard', 'nc-16', 'nc-19'] },
  { id: 'kp-humoral-regulation', book: 'book3', name: '体液调节：激素、血糖与甲状腺', grade: '高二', term: '上学期', module: '体液调节', textbook: '选择性必修1 第3章', difficulty: 3, weight: 5, prereq: ['kp-homeostasis'], slots: ['choice-basic', 'choice-hard', 'nc-16', 'nc-19'] },
  { id: 'kp-immunity', book: 'book3', name: '免疫系统的组成与特异性免疫', grade: '高二', term: '上学期', module: '免疫调节', textbook: '选择性必修1 第4章第1、2节', difficulty: 2, weight: 5, prereq: ['kp-homeostasis'], slots: ['choice-basic', 'choice-hard', 'nc-19'] },
  { id: 'kp-immune-disorders', book: 'book3', name: '免疫失调、疫苗与器官移植', grade: '高二', term: '上学期', module: '免疫调节', textbook: '选择性必修1 第4章第3、4节', difficulty: 2, weight: 4, prereq: ['kp-immunity'], slots: ['choice-basic', 'choice-hard', 'nc-19'] },
  { id: 'kp-neuro-humoral-network', book: 'book3', name: '神经—体液—免疫调节网络', grade: '高二', term: '上学期', module: '稳态与调节综合', textbook: '选择性必修1 综合', difficulty: 3, weight: 4, prereq: ['kp-humoral-regulation', 'kp-immunity'], slots: ['choice-basic', 'nc-19'] },
  { id: 'kp-auxin', book: 'book3', name: '植物生长素', grade: '高二', term: '上学期', module: '植物生命活动的调节', textbook: '选择性必修1 第5章第1节', difficulty: 2, weight: 4, prereq: ['kp-gene-expression'], slots: ['choice-basic', 'choice-hard', 'nc-16'] },
  { id: 'kp-plant-hormones-env', book: 'book3', name: '其他植物激素与环境因素', grade: '高二', term: '上学期', module: '植物生命活动的调节', textbook: '选择性必修1 第5章第2–4节', difficulty: 2, weight: 3, prereq: ['kp-auxin'], slots: ['choice-basic', 'nc-16'] },
  { id: 'kp-regulation-comprehensive', book: 'book3', name: '稳态与调节综合：实验与曲线', grade: '高二', term: '上学期', module: '稳态与调节综合', textbook: '选择性必修1 综合', difficulty: 3, weight: 4, prereq: ['kp-neuro-humoral-network', 'kp-plant-hormones-env'], slots: ['choice-basic', 'choice-hard', 'nc-19'] },

  // ===================== 选择性必修2 生物与环境（8） =====================
  { id: 'kp-population-features', book: 'book4', name: '种群的数量特征与调查', grade: '高二', term: '下学期', module: '种群及其动态', textbook: '选择性必修2 第1章第1节', difficulty: 2, weight: 4, prereq: [], slots: ['choice-basic', 'nc-18', 'nc-21'] },
  { id: 'kp-population-dynamics', book: 'book4', name: '种群数量的变化：J 形、S 形与 K 值', grade: '高二', term: '下学期', module: '种群及其动态', textbook: '选择性必修2 第1章第2、3节', difficulty: 3, weight: 5, prereq: ['kp-population-features'], slots: ['choice-basic', 'nc-18', 'nc-19', 'nc-21'] },
  { id: 'kp-community-structure', book: 'book4', name: '群落的结构与种间关系', grade: '高二', term: '下学期', module: '群落及其演替', textbook: '选择性必修2 第2章第1节', difficulty: 2, weight: 4, prereq: ['kp-population-features'], slots: ['choice-basic', 'nc-18'] },
  { id: 'kp-succession', book: 'book4', name: '群落的演替', grade: '高二', term: '下学期', module: '群落及其演替', textbook: '选择性必修2 第2章第2、3节', difficulty: 2, weight: 3, prereq: ['kp-community-structure'], slots: ['choice-basic', 'nc-18'] },
  { id: 'kp-ecosystem-structure', book: 'book4', name: '生态系统的结构与食物网', grade: '高二', term: '下学期', module: '生态系统及其稳定性', textbook: '选择性必修2 第3章第1节', difficulty: 2, weight: 4, prereq: ['kp-community-structure'], slots: ['choice-basic', 'nc-18'] },
  { id: 'kp-energy-flow', book: 'book4', name: '生态系统的能量流动', grade: '高二', term: '下学期', module: '生态系统及其稳定性', textbook: '选择性必修2 第3章第2节', difficulty: 3, weight: 5, prereq: ['kp-ecosystem-structure'], slots: ['choice-basic', 'choice-hard', 'nc-18', 'nc-21'] },
  { id: 'kp-material-cycle-info', book: 'book4', name: '物质循环与信息传递', grade: '高二', term: '下学期', module: '生态系统及其稳定性', textbook: '选择性必修2 第3章第3、4节', difficulty: 2, weight: 4, prereq: ['kp-ecosystem-structure'], slots: ['choice-basic', 'nc-18'] },
  { id: 'kp-stability-biodiversity', book: 'book4', name: '生态系统的稳定性与生物多样性保护', grade: '高二', term: '下学期', module: '人与环境', textbook: '选择性必修2 第3章第5节、第4章', difficulty: 2, weight: 4, prereq: ['kp-energy-flow', 'kp-material-cycle-info'], slots: ['choice-basic', 'nc-18', 'nc-21'] },

  // ===================== 选择性必修3 生物技术与工程（10） =====================
  { id: 'kp-microbial-culture', book: 'book5', name: '微生物的培养与分离', grade: '高二', term: '下学期', module: '发酵工程', textbook: '选择性必修3 第1章第1、2节', difficulty: 2, weight: 4, prereq: [], slots: ['choice-basic', 'nc-18', 'nc-19'] },
  { id: 'kp-fermentation', book: 'book5', name: '发酵工程及其应用', grade: '高二', term: '下学期', module: '发酵工程', textbook: '选择性必修3 第1章第3节', difficulty: 2, weight: 3, prereq: ['kp-microbial-culture'], slots: ['choice-basic', 'nc-19'] },
  { id: 'kp-plant-cell-engineering', book: 'book5', name: '植物细胞工程', grade: '高二', term: '下学期', module: '细胞工程', textbook: '选择性必修3 第2章第1节', difficulty: 2, weight: 3, prereq: ['kp-cell-division', 'kp-differentiation-death'], slots: ['choice-basic', 'nc-19', 'nc-20'] },
  { id: 'kp-animal-cell-engineering', book: 'book5', name: '动物细胞培养与核移植', grade: '高二', term: '下学期', module: '细胞工程', textbook: '选择性必修3 第2章第2节', difficulty: 2, weight: 4, prereq: ['kp-cell-membrane', 'kp-cell-division'], slots: ['choice-basic', 'nc-19', 'nc-20'] },
  { id: 'kp-monoclonal-embryo', book: 'book5', name: '单克隆抗体与胚胎工程', grade: '高二', term: '下学期', module: '细胞工程', textbook: '选择性必修3 第2章第2、3节', difficulty: 2, weight: 4, prereq: ['kp-animal-cell-engineering', 'kp-immunity'], slots: ['choice-basic', 'nc-19', 'nc-20'] },
  { id: 'kp-gene-tools', book: 'book5', name: '基因工程的基本工具与载体', grade: '高二', term: '下学期', module: '基因工程', textbook: '选择性必修3 第3章第1节', difficulty: 2, weight: 4, prereq: ['kp-gene-expression', 'kp-dna-structure-replication'], slots: ['choice-basic', 'choice-hard', 'nc-20'] },
  { id: 'kp-gene-procedure', book: 'book5', name: '基因工程的程序', grade: '高二', term: '下学期', module: '基因工程', textbook: '选择性必修3 第3章第2节', difficulty: 3, weight: 5, prereq: ['kp-gene-tools'], slots: ['choice-basic', 'choice-hard', 'nc-20'] },
  { id: 'kp-gene-applications', book: 'book5', name: '基因工程的应用与检测（PCR、电泳）', grade: '高二', term: '下学期', module: '基因工程', textbook: '选择性必修3 第3章第3节', difficulty: 2, weight: 4, prereq: ['kp-gene-procedure'], slots: ['choice-basic', 'nc-20'] },
  { id: 'kp-protein-engineering', book: 'book5', name: '蛋白质工程与基因编辑', grade: '高二', term: '下学期', module: '基因工程', textbook: '选择性必修3 第3章第4节', difficulty: 3, weight: 3, prereq: ['kp-gene-procedure', 'kp-proteins'], slots: ['choice-basic', 'nc-20'] },
  { id: 'kp-biotech-safety', book: 'book5', name: '生物技术的安全性与伦理', grade: '高二', term: '下学期', module: '生物技术的安全性与伦理', textbook: '选择性必修3 第4章', difficulty: 1, weight: 2, prereq: ['kp-gene-applications', 'kp-monoclonal-embryo'], slots: ['choice-basic', 'nc-20'] },

  // ===================== 高三二轮综合（8） =====================
  { id: 'kp-metabolism-synthesis', book: 'book6', name: '细胞代谢综合：光合呼吸实验与曲线', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 细胞代谢专题', difficulty: 4, weight: 5, prereq: ['kp-photosynthesis', 'kp-cell-respiration'], slots: ['choice-hard', 'nc-18'] },
  { id: 'kp-genetics-synthesis', book: 'book6', name: '遗传规律综合：系谱、概率与基因互作', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 遗传规律专题', difficulty: 4, weight: 5, prereq: ['kp-free-combination', 'kp-sex-linkage'], slots: ['choice-hard', 'nc-17', 'nc-20'] },
  { id: 'kp-variation-molecular', book: 'book6', name: '变异与分子遗传综合：电泳、基因定位', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 变异与分子遗传专题', difficulty: 4, weight: 4, prereq: ['kp-chromosome-variation-breeding', 'kp-gene-procedure'], slots: ['choice-hard', 'nc-17', 'nc-21'] },
  { id: 'kp-regulation-synthesis', book: 'book6', name: '稳态调节综合：实验设计与机理', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 稳态与调节专题', difficulty: 3, weight: 4, prereq: ['kp-neuro-humoral-network', 'kp-immune-disorders'], slots: ['choice-hard', 'nc-16', 'nc-19'] },
  { id: 'kp-ecology-synthesis', book: 'book6', name: '生态综合：能量计算、种群曲线与修复', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 生物与环境专题', difficulty: 4, weight: 5, prereq: ['kp-energy-flow', 'kp-population-dynamics', 'kp-stability-biodiversity'], slots: ['choice-hard', 'nc-18', 'nc-21'] },
  { id: 'kp-biotech-synthesis', book: 'book6', name: '生物工程综合：基因工程流程与设计', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 生物技术与工程专题', difficulty: 4, weight: 4, prereq: ['kp-gene-procedure', 'kp-gene-applications', 'kp-fermentation'], slots: ['choice-hard', 'nc-20'] },
  { id: 'kp-experiment-design', book: 'book6', name: '实验设计与科学探究：变量、对照与结论', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '二轮复习 实验与探究专题', difficulty: 3, weight: 5, prereq: ['kp-enzymes-atp'], slots: ['choice-hard', 'nc-18', 'nc-21'] },
  { id: 'kp-exam-strategy', book: 'book6', name: '规范答题与应考策略（北京卷）', grade: '高三', term: '上学期', module: '二轮综合提升', textbook: '北京卷命题研究与应试策略', difficulty: 2, weight: 3, prereq: [], slots: B },
];

// ---------- 五地区配置：满分统一 100 分 ----------
export const REGION_META = {
  beijing: {
    label: '北京卷', full: '北京卷（等级性考试）', totalScore: 100, minutes: 90,
    structure: '15 单选×2 + 非选择 16–21（12+12+12+12+10+12），90 分钟',
  },
  guizhou: {
    label: '贵州卷', full: '贵州卷（新高考）', totalScore: 100, minutes: 75,
    structure: '16 单选×3 + 非选择 17–21（10+10+10+11+11），75 分钟',
  },
  xkb1: {
    label: '新课标卷', full: '新课标卷（全国卷）', totalScore: 100, minutes: 75,
    structure: '15 单选×3 + 非选择 16–20（10+10+10+12+13），75 分钟',
  },
  tianjin: {
    label: '天津卷', full: '天津卷（自主命题）', totalScore: 100, minutes: 60,
    structure: '12 单选×4 + 非选择 13–17（10+10+10+11+11），60 分钟',
  },
  shanghai: {
    label: '上海卷', full: '上海卷（等级性考试）', totalScore: 100, minutes: 60,
    structure: '6 道综合大题（16+16+16+14+18+20），60 分钟',
  },
};

export const SLOTS = {
  beijing: [
    { id: 'choice-basic', name: '选择·基础', short: '第1–10题', score: 20, count: 10, tier: 'foundation', coreKps: ['kp-cell-theory', 'kp-elements-inorganic', 'kp-sugars-lipids', 'kp-proteins', 'kp-nucleic-acids', 'kp-cell-membrane'], desc: '10 道 2 分单选：细胞结构、分子组成、基础代谢与稳态，目标是 20 分零失误' },
    { id: 'choice-hard', name: '选择·压轴', short: '第11–15题', score: 10, count: 5, tier: 'advanced', coreKps: ['kp-transport', 'kp-cell-division', 'kp-meiosis-fertilization', 'kp-mendel-separation', 'kp-free-combination', 'kp-sex-linkage', 'kp-gene-expression'], desc: '5 道 2 分单选：物质运输、遗传规律、神经调节与实验推理，重“读图 + 读懂实验”' },
    { id: 'nc-16', name: '非选择·第16题', short: '第16题', score: 12, count: 1, tier: 'foundation', coreKps: ['kp-photosynthesis', 'kp-cell-respiration', 'kp-enzymes-atp', 'kp-homeostasis'], desc: '12 分：代谢、稳态或植物激素的实验分析，基础空稳拿、原因空写完整' },
    { id: 'nc-17', name: '非选择·第17题', short: '第17题', score: 12, count: 1, tier: 'foundation', coreKps: ['kp-meiosis-fertilization', 'kp-mendel-separation', 'kp-free-combination', 'kp-cell-division'], desc: '12 分：遗传或变异题，先判显隐与基因位置，再写基因型、概率与育种方案' },
    { id: 'nc-18', name: '非选择·第18题', short: '第18题', score: 12, count: 1, tier: 'advanced', coreKps: ['kp-cell-respiration', 'kp-photosynthesis', 'kp-ecosystem-structure', 'kp-microbial-culture'], desc: '12 分：代谢/生态/微生物综合题，重变量控制、曲线读数与“结论—依据”表述' },
    { id: 'nc-19', name: '非选择·第19题', short: '第19题', score: 12, count: 1, tier: 'advanced', coreKps: ['kp-immunity', 'kp-humoral-regulation', 'kp-nerve-conduction', 'kp-evolution'], desc: '12 分：免疫、神经体液或进化情境题，抓信号通路与实验组对照' },
    { id: 'nc-20', name: '非选择·第20题', short: '第20题', score: 10, count: 1, tier: 'advanced', coreKps: ['kp-gene-tools', 'kp-gene-procedure', 'kp-gene-applications', 'kp-chromosome-variation-breeding', 'kp-protein-engineering'], desc: '10 分：基因工程/育种/基因互作，按“工具—操作—筛选—检测”模板作答' },
    { id: 'nc-21', name: '非选择·第21题', short: '第21题', score: 12, count: 1, tier: 'sprint', coreKps: ['kp-experiment-design', 'kp-variation-molecular', 'kp-biotech-synthesis'], desc: '12 分：新情境信息题与实验设计，基础问稳拿，设计问写清自变量、对照与检测指标' },
  ],
  guizhou: [
    { id: 'gz-choice-basic', name: '选择·基础', short: '第1–10题', score: 30, count: 10, tier: 'foundation', coreKps: ['kp-elements-inorganic', 'kp-sugars-lipids', 'kp-proteins', 'kp-cell-membrane', 'kp-organelles', 'kp-homeostasis'], desc: '10 道 3 分单选：分子与细胞、内环境等基础概念，属必拿分' },
    { id: 'gz-choice-hard', name: '选择·压轴', short: '第11–16题', score: 18, count: 6, tier: 'advanced', coreKps: ['kp-transport', 'kp-cell-division', 'kp-free-combination', 'kp-sex-linkage', 'kp-gene-expression', 'kp-nerve-conduction'], desc: '6 道 3 分单选：遗传、调节、变异与实验推理，先看题干条件再排除' },
    { id: 'gz-17', name: '非选择·第17题', short: '第17题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-microbial-culture', 'kp-immune-disorders', 'kp-immunity'], desc: '10 分：免疫或微生物情境，基础空稳拿，原因空按“刺激—细胞—效应”作答' },
    { id: 'gz-18', name: '非选择·第18题', short: '第18题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-population-features', 'kp-community-structure', 'kp-ecosystem-structure', 'kp-energy-flow'], desc: '10 分：生态题，抓种群调查、群落结构与能量传递效率' },
    { id: 'gz-19', name: '非选择·第19题', short: '第19题', score: 10, count: 1, tier: 'advanced', coreKps: ['kp-photosynthesis', 'kp-cell-respiration', 'kp-humoral-regulation', 'kp-auxin'], desc: '10 分：代谢或调节实验题，写清对照、变量与曲线结论' },
    { id: 'gz-20', name: '非选择·第20题', short: '第20题', score: 11, count: 1, tier: 'advanced', coreKps: ['kp-gene-procedure', 'kp-gene-applications', 'kp-protein-engineering', 'kp-gene-tools'], desc: '11 分：基因工程流程题，按“目的基因—载体—导入—筛选—检测”作答' },
    { id: 'gz-21', name: '非选择·第21题', short: '第21题', score: 11, count: 1, tier: 'sprint', coreKps: ['kp-genetics-synthesis', 'kp-variation-molecular', 'kp-experiment-design'], desc: '11 分：遗传压轴，先定基因位置与显隐性，再算概率、写方案' },
  ],
  xkb1: [
    { id: 'x1-choice-basic', name: '选择·基础', short: '第1–10题', score: 30, count: 10, tier: 'foundation', coreKps: ['kp-cell-theory', 'kp-proteins', 'kp-sugars-lipids', 'kp-nucleic-acids', 'kp-cell-membrane'], desc: '10 道 3 分单选：教材主干与生活情境，目标零失误' },
    { id: 'x1-choice-hard', name: '选择·压轴', short: '第11–15题', score: 15, count: 5, tier: 'advanced', coreKps: ['kp-transport', 'kp-meiosis-fertilization', 'kp-free-combination', 'kp-nerve-conduction', 'kp-immune-disorders'], desc: '5 道 3 分单选：遗传、调节与实验推理综合' },
    { id: 'x1-16', name: '非选择·第16题', short: '第16题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-plant-cell-engineering', 'kp-photosynthesis', 'kp-microbial-culture'], desc: '10 分：细胞工程/光合/微生物基础题，按小问稳拿' },
    { id: 'x1-17', name: '非选择·第17题', short: '第17题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-microbial-culture', 'kp-fermentation', 'kp-gene-tools'], desc: '10 分：发酵工程或基因工具，写规范术语与步骤' },
    { id: 'x1-18', name: '非选择·第18题', short: '第18题', score: 10, count: 1, tier: 'advanced', coreKps: ['kp-population-dynamics', 'kp-community-structure', 'kp-succession', 'kp-stability-biodiversity'], desc: '10 分：生态题，能量计算与种群曲线是重点' },
    { id: 'x1-19', name: '非选择·第19题', short: '第19题', score: 12, count: 1, tier: 'advanced', coreKps: ['kp-humoral-regulation', 'kp-immunity', 'kp-neuro-humoral-network', 'kp-regulation-comprehensive'], desc: '12 分：稳态调节，先理清信号路径再写因果' },
    { id: 'x1-20', name: '非选择·第20题', short: '第20题', score: 13, count: 1, tier: 'sprint', coreKps: ['kp-gene-procedure', 'kp-gene-applications', 'kp-protein-engineering', 'kp-experiment-design'], desc: '13 分：基因工程压轴，限制酶、启动子、检测与伦理分点写' },
  ],
  tianjin: [
    { id: 'tj-choice-basic', name: '选择·基础', short: '第1–8题', score: 32, count: 8, tier: 'foundation', coreKps: ['kp-cell-theory', 'kp-elements-inorganic', 'kp-sugars-lipids', 'kp-organelles', 'kp-homeostasis', 'kp-population-features'], desc: '8 道 4 分单选：概念辨析与生活情境，60 分钟节奏下必须快而准' },
    { id: 'tj-choice-hard', name: '选择·压轴', short: '第9–12题', score: 16, count: 4, tier: 'advanced', coreKps: ['kp-transport', 'kp-cell-division', 'kp-meiosis-fertilization', 'kp-gene-expression', 'kp-immune-disorders', 'kp-plant-hormones-env'], desc: '4 道 4 分单选：图像、实验与遗传推理' },
    { id: 'tj-13', name: '非选择·第13题', short: '第13题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-community-structure', 'kp-population-dynamics', 'kp-stability-biodiversity'], desc: '10 分：生态题，物种组成、演替与稳定性' },
    { id: 'tj-14', name: '非选择·第14题', short: '第14题', score: 10, count: 1, tier: 'foundation', coreKps: ['kp-immunity', 'kp-humoral-regulation', 'kp-neuro-humoral-network', 'kp-nerve-conduction'], desc: '10 分：免疫或神经—体液调节，按“结构—功能—调节”作答' },
    { id: 'tj-15', name: '非选择·第15题', short: '第15题', score: 10, count: 1, tier: 'advanced', coreKps: ['kp-photosynthesis', 'kp-cell-respiration', 'kp-enzymes-atp'], desc: '10 分：光合呼吸实验，同位素标记、曲线与计算' },
    { id: 'tj-16', name: '非选择·第16题', short: '第16题', score: 11, count: 1, tier: 'advanced', coreKps: ['kp-animal-cell-engineering', 'kp-monoclonal-embryo', 'kp-gene-procedure', 'kp-gene-tools'], desc: '11 分：细胞工程与基因工程，写清诱导融合、筛选与检测' },
    { id: 'tj-17', name: '非选择·第17题', short: '第17题', score: 11, count: 1, tier: 'sprint', coreKps: ['kp-free-combination', 'kp-genetics-synthesis', 'kp-variation-molecular'], desc: '11 分：遗传压轴，多对等位基因与性状分离比' },
  ],
  shanghai: [
    { id: 'sh-migration', name: '综合一·繁殖迁徙与海洋生态', short: '第一题', score: 16, count: 1, tier: 'foundation', coreKps: ['kp-population-features', 'kp-population-dynamics', 'kp-energy-flow', 'kp-material-cycle-info', 'kp-ecosystem-structure'], desc: '16 分：以真实生态情境串联种群、群落、能量流动与物质循环' },
    { id: 'sh-homeostasis', name: '综合二·“稳稳”的内环境', short: '第二题', score: 16, count: 1, tier: 'foundation', coreKps: ['kp-homeostasis', 'kp-neuron-reflex', 'kp-nerve-conduction', 'kp-immunity', 'kp-immune-disorders'], desc: '16 分：内环境、神经与免疫综合，重信息传递路径' },
    { id: 'sh-light', name: '综合三·光如何影响植物', short: '第三题', score: 16, count: 1, tier: 'foundation', coreKps: ['kp-photosynthesis', 'kp-auxin', 'kp-plant-hormones-env', 'kp-enzymes-atp'], desc: '16 分：光信号、光合作用与植物激素实验探究' },
    { id: 'sh-color', name: '综合四·体色之谜', short: '第四题', score: 14, count: 1, tier: 'advanced', coreKps: ['kp-meiosis-fertilization', 'kp-mendel-separation', 'kp-free-combination', 'kp-sex-linkage', 'kp-gene-expression'], desc: '14 分：遗传规律与伴性遗传、基因互作' },
    { id: 'sh-disease', name: '综合五·遗传病的检测与治疗', short: '第五题', score: 18, count: 1, tier: 'advanced', coreKps: ['kp-immunity', 'kp-humoral-regulation', 'kp-variation-molecular', 'kp-gene-applications'], desc: '18 分：遗传病机制、免疫检测与基因治疗' },
    { id: 'sh-protein', name: '综合六·改造 H 蛋白', short: '第六题', score: 20, count: 1, tier: 'sprint', coreKps: ['kp-gene-tools', 'kp-gene-procedure', 'kp-protein-engineering', 'kp-gene-applications'], desc: '20 分：基因工程与蛋白质工程压轴，启动子、酶切与检测' },
  ],
};
