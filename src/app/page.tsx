import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '个人简历 · 选择版本',
  description: '根据不同岗位查看定制化简历',
}

const versions = [
  {
    href: '/pm',
    role: '产品经理',
    roleEn: 'Product Manager',
    desc: '产品思维 · 需求分析 · 用户研究 · 增长策略',
    accent: 'hover:border-blue-200 hover:bg-blue-50/50',
    dot: 'bg-blue-400',
  },
  {
    href: '/data',
    role: '数据分析师',
    roleEn: 'Data Analyst',
    desc: 'SQL · Python · 数据可视化 · A/B测试',
    accent: 'hover:border-emerald-200 hover:bg-emerald-50/50',
    dot: 'bg-emerald-400',
  },
  {
    href: '/algo',
    role: '算法工程师',
    roleEn: 'Algorithm Engineer',
    desc: 'NLP · 推荐系统 · PyTorch · LLM微调',
    accent: 'hover:border-purple-200 hover:bg-purple-50/50',
    dot: 'bg-purple-400',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center px-6 bg-white">
      <div className="max-w-3xl w-full">
        <div className="mb-16 text-center">
          <p className="text-xs font-medium text-gray-400 tracking-widest uppercase mb-4">
            Personal Resume
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            选择查看版本
          </h1>
          <p className="text-base text-gray-500 max-w-md mx-auto">
            根据不同求职岗位，点击对应版本查看定制化简历内容
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {versions.map((v) => (
            <Link
              key={v.href}
              href={v.href}
              className={`group relative flex flex-col p-6 bg-white border border-gray-200 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${v.accent}`}
            >
              <div className={`w-2 h-2 rounded-full ${v.dot} mb-4`} />
              <h2 className="text-lg font-semibold text-gray-900 mb-1">{v.role}</h2>
              <p className="text-xs text-gray-400 mb-3">{v.roleEn}</p>
              <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              <div className="mt-6 text-xs font-medium text-gray-400 group-hover:text-gray-900 transition-colors flex items-center gap-1">
                查看简历
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-gray-300">
          通过编辑 <code className="text-gray-400">src/data/</code> 下的文件来定制内容
        </p>
      </div>
    </div>
  )
}
