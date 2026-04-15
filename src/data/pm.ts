import type { ResumeData } from './types'

export const pmData: ResumeData = {
  variant: 'pm',
  meta: {
    title: '你的姓名 · 产品经理',
    description: '专注增长与用户体验的产品经理，具有丰富的 B 端 SaaS 产品经验',
  },
  hero: {
    role: '产品经理',
    tagline: '用数据驱动决策，以用户视角设计产品，推动业务持续增长',
    ctaPrimary: { label: '查看项目经历', href: '#projects' },
    ctaSecondary: { label: '联系我', href: '#contact' },
  },
  about: {
    summary:
      '具备 2 年 B 端 SaaS 产品经验，主导过从 0 到 1 的数据看板产品，服务 500+ 企业用户。' +
      '擅长通过用户访谈与数据漏斗分析定位核心问题，推动跨团队协作高效落地需求。' +
      '对产品增长和用户体验有深度思考，善于在业务目标与用户价值之间找到平衡点。',
    keywords: ['用户研究', '数据驱动', 'B端SaaS', '需求分析', 'PRD撰写', '跨部门协作', '增长策略', 'A/B测试'],
  },
  skills: [
    { name: 'PRD / 需求文档', category: 'technical', weight: 5, featured: true },
    { name: '用户访谈 & 可用性测试', category: 'technical', weight: 5, featured: true },
    { name: 'Axure / Figma 原型设计', category: 'tool', weight: 4, featured: true },
    { name: 'A/B 测试 & 数据分析', category: 'technical', weight: 4 },
    { name: 'SQL（数据取数）', category: 'tool', weight: 3 },
    { name: 'JIRA / Confluence', category: 'tool', weight: 4 },
    { name: '竞品分析', category: 'technical', weight: 4 },
    { name: 'Python（基础脚本）', category: 'tool', weight: 2 },
    { name: '跨部门沟通协作', category: 'soft', weight: 5 },
    { name: '项目管理', category: 'soft', weight: 4 },
  ],
  projects: [
    {
      id: 'pm-1',
      title: '企业数据看板 0→1',
      description:
        '主导某 SaaS 平台数据分析模块从立项到上线的全流程产品工作，覆盖需求分析、原型设计、迭代验证全流程。',
      highlights: [
        '主导用户访谈 20+ 场，梳理出 3 类核心用户场景并输出功能优先级矩阵',
        '上线后 MAU 达 8,000，NPS 评分从 32 提升至 61',
        '通过漏斗分析优化报表生成流程，操作步骤减少 42%',
        '协同研发、设计、销售团队，版本按时交付率达 100%',
      ],
      techTags: ['Figma', 'SQL', 'JIRA', '数据埋点', 'Axure'],
      featured: true,
    },
    {
      id: 'pm-2',
      title: '用户增长专项',
      description: '负责产品用户激活与留存专项，通过精细化运营策略提升关键漏斗转化率。',
      highlights: [
        '设计新用户引导流程，7 日留存率提升 23%',
        '搭建用户行为分析体系，识别 5 个关键流失节点',
        '推动个性化推送功能上线，CTR 提升 18%',
      ],
      techTags: ['增长黑客', '埋点分析', 'A/B测试', 'Mixpanel'],
      featured: false,
    },
  ],
  experiences: [
    {
      company: 'XX 科技有限公司',
      role: '产品经理（实习）',
      period: '2023.07 – 2024.01',
      location: '北京',
      bullets: [
        '负责 B 端工作流产品迭代，独立撰写 PRD 15 份，需求按时交付率 100%',
        '协同研发、设计团队完成 3 次版本发布，版本周期从 3 周缩短至 2 周',
        '建立用户反馈追踪机制，优先级分级处理，Bug 平均响应时长降低 60%',
        '组织用户访谈 10+ 场，整理用户痛点报告并推动高优先级需求落地',
      ],
      tags: ['SaaS', 'B端', '敏捷开发', 'Scrum'],
    },
  ],
}
