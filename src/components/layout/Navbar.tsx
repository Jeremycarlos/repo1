'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const versions = [
  { label: '产品经理', href: '/pm' },
  { label: '数据分析', href: '/data' },
  { label: '算法工程师', href: '/algo' },
]

const navLinks = [
  { label: '关于', href: '#about' },
  { label: '技能', href: '#skills' },
  { label: '项目', href: '#projects' },
  { label: '经历', href: '#experience' },
  { label: '联系', href: '#contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === ''

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors">
          {isHome ? '简历' : '← 返回'}
        </Link>
        {!isHome && (
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">
          {versions.map((v) => {
            const isActive = pathname === v.href || pathname === v.href + '/'
            return (
              <Link
                key={v.href}
                href={v.href}
                className={cn(
                  'text-xs px-3 py-1 rounded-full transition-colors duration-200',
                  isActive
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                )}
              >
                {v.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
