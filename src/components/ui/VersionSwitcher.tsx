'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const versions = [
  { label: 'PM', href: '/pm', title: '产品经理' },
  { label: 'DA', href: '/data', title: '数据分析' },
  { label: 'AL', href: '/algo', title: '算法工程师' },
]

export default function VersionSwitcher() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
      {versions.map((v) => {
        const isActive = pathname === v.href || pathname === v.href + '/'
        return (
          <Link
            key={v.href}
            href={v.href}
            title={v.title}
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 shadow-md',
              isActive
                ? 'bg-gray-900 text-white shadow-gray-900/20'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            )}
          >
            {v.label}
          </Link>
        )
      })}
    </div>
  )
}
