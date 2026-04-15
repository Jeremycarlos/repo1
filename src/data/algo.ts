import type { ResumeData } from './types'

export const algoData: ResumeData = {
  variant: 'algo',
  meta: {
    title: '你的姓名 · 算法工程师',
    description: '专注 NLP 与推荐系统的算法工程师，具备模型从研究到工业落地的完整经验',
  },
  hero: {
    role: '算法工程师',
    tagline: '深耕 NLP 与推荐系统，模型上线经验丰富，工业场景落地能力强',
    ctaPrimary: { label: '查看算法项目', href: '#projects' },
    ctaSecondary: { label: '查看 GitHub', href: 'https://github.com/yourname' },
  },
  about: {
    summary:
      '熟悉 Transformer 架构及主流预训练模型（BERT/LLaMA），在推荐系统、文本分类、意图识别方向有实际落地经验。' +
      '具备完整的模型工程化能力，从离线训练、在线推理到 A/B 上线评估全链路均有实践。' +
      '关注模型推理优化与 LLM 微调技术，持续跟进业界前沿研究。',
    keywords: ['NLP', 'PyTorch', '推荐系统', 'LLM微调', 'Transformer', 'MLOps', '模型推理优化', 'Python'],
  },
  skills: [
    { name: 'Python', category: 'technical', weight: 5, featured: true },
    { name: 'PyTorch / TensorFlow', category: 'technical', weight: 5, featured: true },
    { name: 'Transformer / BERT / LLaMA', category: 'technical', weight: 4, featured: true },
    { name: '推荐系统（召回+精排）', category: 'technical', weight: 4, featured: true },
    { name: 'LLM 微调（LoRA / SFT）', category: 'technical', weight: 4 },
    { name: 'ONNX / TensorRT 推理优化', category: 'technical', weight: 3 },
    { name: 'SQL / HiveSQL', category: 'tool', weight: 3 },
    { name: 'Docker / Kubernetes', category: 'tool', weight: 3 },
    { name: 'FastAPI / Flask', category: 'tool', weight: 3 },
    { name: 'Git / Linux', category: 'tool', weight: 4 },
  ],
  projects: [
    {
      id: 'algo-1',
      title: '电商搜索意图识别模型',
      description:
        '基于 BERT-wwm 微调，对搜索 Query 进行 12 类意图分类，服务日均 QPS 5,000+，支撑搜索排序优化。',
      highlights: [
        '分类准确率 F1 达 93.2%，较基线 TextCNN 提升 8.4%',
        '使用 ONNX + TensorRT INT8 量化，推理延迟从 48ms 降至 11ms',
        '上线后搜索商品点击率提升 15%，GMV 转化提升 7%',
        '搭建完整的模型训练、评估、部署 Pipeline，支持每周自动迭代',
      ],
      techTags: ['PyTorch', 'BERT', 'ONNX', 'TensorRT', 'FastAPI', 'Docker'],
      repoUrl: 'https://github.com/yourname/intent-cls',
      featured: true,
    },
    {
      id: 'algo-2',
      title: '新闻推荐系统',
      description: '构建基于双塔模型的新闻个性化推荐系统，覆盖召回、精排、重排全链路。',
      highlights: [
        '双塔召回模型 Recall@50 达 78%，较协同过滤基线提升 23%',
        '精排模型使用 DIN 架构，CTR AUC 达 0.82',
        '线上 A/B 实验，推荐点击率提升 19%，人均阅读时长提升 12%',
      ],
      techTags: ['PyTorch', 'FAISS', 'TensorFlow', 'Spark', 'Redis'],
      featured: false,
    },
  ],
  experiences: [
    {
      company: 'XX 互联网公司',
      role: 'NLP 算法实习生',
      period: '2023.06 – 2023.12',
      location: '北京',
      bullets: [
        '参与搜索意图识别项目全链路，从数据清洗、模型训练到线上部署独立完成',
        '独立完成模型推理服务（FastAPI）封装，支持灰度发布与流量切换',
        '优化分布式训练 Pipeline，将单次实验周期从 4 小时缩短至 1.5 小时',
        '调研并落地 TensorRT 推理加速方案，推理吞吐提升 3.2x',
      ],
      tags: ['NLP', 'PyTorch', 'FastAPI', 'Docker', 'TensorRT'],
    },
  ],
}
