export type RegionId = 'beijing' | 'guizhou' | 'xkb1' | 'tianjin' | 'shanghai';

export interface RegionInfo {
  id: RegionId;
  /** 短标签，用于侧栏、标题、badge */
  label: string;
  /** 完整名称，用于设置页、题库、真题 */
  full: string;
  bankFull: string;
  paperTitle: string;
  registerSub: string;
  structureText: string;
  realSource: string;
  countsKey: 'beijingReal' | 'guizhouReal' | 'xkb1Real' | 'tianjinReal' | 'shanghaiReal';
  yearsText: string;
  examTip: string;
  minutes: number;
}

export const REGION_LIST: RegionInfo[] = [
  {
    id: 'beijing',
    label: '北京卷',
    full: '北京卷（等级性考试）',
    bankFull: '北京卷',
    paperTitle: '北京卷',
    registerSub: '15 单选 + 6 非选择（100 分 / 90 分钟）',
    structureText: '15 单选×2 + 非选择 16–21（12+12+12+12+10+12）',
    realSource: 'beijing_gaokao',
    countsKey: 'beijingReal',
    yearsText: '2025 真题',
    examTip: '选择 15 题控制在 25 分钟内；非选择先拿基础空，原因题写因果链，第21题实验设计分步抢分',
    minutes: 90,
  },
  {
    id: 'guizhou',
    label: '贵州卷',
    full: '贵州卷（新高考）',
    bankFull: '贵州卷',
    paperTitle: '贵州卷',
    registerSub: '16 单选 + 5 非选择（100 分 / 75 分钟）',
    structureText: '16 单选×3 + 非选择 17–21（10+10+10+11+11）',
    realSource: 'guizhou_sim',
    countsKey: 'guizhouReal',
    yearsText: '2025 仿真演练',
    examTip: '16 道单选重基础覆盖，17–21 题按小问写依据；遗传压轴先判显隐与位置再算概率',
    minutes: 75,
  },
  {
    id: 'xkb1',
    label: '新课标卷',
    full: '新课标卷（全国卷）',
    bankFull: '新课标卷',
    paperTitle: '新课标卷',
    registerSub: '15 单选 + 5 非选择（100 分 / 75 分钟）',
    structureText: '15 单选×3 + 非选择 16–20（10+10+10+12+13）',
    realSource: 'xkb1_sim',
    countsKey: 'xkb1Real',
    yearsText: '2025 仿真演练',
    examTip: '单选零失误，16/17 题抓细胞工程与发酵，18 题生态算能量，19/20 题调节与基因工程分点写',
    minutes: 75,
  },
  {
    id: 'tianjin',
    label: '天津卷',
    full: '天津卷（自主命题）',
    bankFull: '天津卷',
    paperTitle: '天津卷',
    registerSub: '12 单选 + 5 非选择（100 分 / 60 分钟）',
    structureText: '12 单选×4 + 非选择 13–17（10+10+10+11+11）',
    realSource: 'tianjin_sim',
    countsKey: 'tianjinReal',
    yearsText: '2025 仿真演练',
    examTip: '60 分钟节奏快：选择约 20 分钟，非选择约 35 分钟；13/15 题先拿基础问，17 题遗传先定性',
    minutes: 60,
  },
  {
    id: 'shanghai',
    label: '上海卷',
    full: '上海卷（等级性考试）',
    bankFull: '上海卷',
    paperTitle: '上海卷',
    registerSub: '6 道综合大题（100 分 / 60 分钟）',
    structureText: '6 道综合大题：繁殖迁徙 16 + 内环境 16 + 光与植物 16 + 体色之谜 14 + 遗传病 18 + 改造蛋白 20',
    realSource: 'shanghai_sim',
    countsKey: 'shanghaiReal',
    yearsText: '2025 仿真演练',
    examTip: '按大题读情境：先抓变量与图表，再分小问作答；遗传与基因工程压轴按步骤拿分',
    minutes: 60,
  },
];

export const REGION_IDS: RegionId[] = REGION_LIST.map((r) => r.id);

export function regionInfo(id?: string): RegionInfo {
  return REGION_LIST.find((r) => r.id === id) || REGION_LIST[0];
}

export type ProvinceId = '';
export const PROVINCE_LIST: { id: ProvinceId; label: string }[] = [];
export function provinceLabel(id?: string): string {
  return '';
}
export function regionLabelWithProvince(region?: string, province?: string): string {
  return regionInfo(region).label;
}
