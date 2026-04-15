import type { ResumeData } from './types'

export const dataAnalystData: ResumeData = {
  variant: 'data',
  meta: {
    title: '你的姓名 · 数据分析师',
    description: '数据驱动型分析师，擅长 SQL/Python 数据处理与可视化，业务洞察能力强',
  },
  hero: {
    role: '数据分析师',
    tagline: '从数据中发现业务洞察，用分析驱动科学决策，让数字说话',
    ctaPrimary: { label: '查看分析项目', href: '#projects' },
    ctaSecondary: { label: '联系我', href: '#contact' },
  },
  about: {
    summary:
      '熟练掌握 SQL、Python（Pandas/NumPy）及主流 BI 工具，具备完整的数据分析项目经验。' +
      '擅长通过数据可视化将复杂分析结论转化为清晰的业务建议，推动产品和运营决策。' +
      '对用户行为分析、A/B 实验设计和指标体系建设有深入实践经验。',
    keywords: ['SQL', 'Python', 'Pandas', '数据可视化', 'A/B测试', '指标体系', 'Tableau', '用户行为分析'],
  },
  skills: [
    { name: 'SQL（复杂查询/窗口函数）', category: 'technical', weight: 5, featured: true },
    { name: 'Python（Pandas/NumPy）', category: 'technical', weight: 5, featured: true },
    { name: '数据可视化（Tableau/ECharts）', category: 'tool', weight: 4, featured: true },
    { name: 'A/B 测试设计与分析', category: 'technical', weight: 4, featured: true },
    { name: '用户行为分析', category: 'technical', weight: 4 },
    { name: 'Excel / Google Sheets', category: 'tool', weight: 4 },
    { name: 'Hive / Spark SQL', category: 'tool', weight: 3 },
    { name: '统计学基础', category: 'technical', weight: 4 },
    { name: 'Power BI', category: 'tool', weight: 3 },
    { name: '数据叙事 & 报告撰写', category: 'soft', weight: 5 },
  ],
  projects: [
    {
      id: 'data-1',
      title: '用户留存漏斗分析与优化',
      description:
        '基于全量用户行为日志，建立完整的用户生命周期分析体系，识别关键流失节点并提出改进建议。',
      highlights: [
        '处理 1 亿+ 条用户行为日志，使用 SQL + Python 完成数据清洗与建模',
        '识别出 3 个核心流失节点，提出针对性优化方案，次日留存率提升 15%',
        '搭建自动化留存看板（Tableau），支持业务侧自助查询，减少数据需求 60%',
        '设计 A/B 实验验证新引导流程，置信度 95% 下提升效果显著',
      ],
      techTags: ['Python', 'SQL', 'Tableau', 'A/B测试', 'Hive'],
      featured: true,
    },
    {
      id: 'data-2',
      title: '电商销售预测模型',
      description: '基于历史销售数据，构建多因子销售预测模型，辅助供应链备货决策。',
      highlights: [
        '融合销售历史、节假日、促销活动等多维度特征，MAPE 达 8.3%',
        '预测准确率较原有方法提升 22%，帮助减少库存积压约 15%',
        '搭建自动化预测 Pipeline，支持每日自动更新预测结果',
      ],
      techTags: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'Airflow'],
      repoUrl: 'https://github.com/yourname/sales-forecast',
      featured: false,
    },
  ],
  experiences: [
    {
      company: 'XX 互联网公司',
      role: '数据分析实习生',
      period: '2023.06 – 2024.01',
      location: '上海',
      bullets: [
        '负责产品核心增长指标（DAU/MAU/留存）的日常监控与异动归因分析',
        '使用 SQL + Python 完成 5 个专项分析报告，直接支撑 3 次产品决策',
        '参与 A/B 实验全流程，从实验设计、数据收集到统计显著性验证',
        '搭建自动化数据报表，替代 80% 的人工取数工作',
      ],
      tags: ['SQL', 'Python', 'Tableau', 'A/B测试', 'Hive'],
    },
  ],
}
