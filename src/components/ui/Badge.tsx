import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  weight?: 1 | 2 | 3 | 4 | 5
  className?: string
}

const weightStyles: Record<number, string> = {
  5: 'bg-gray-900 text-white',
  4: 'bg-gray-700 text-white',
  3: 'bg-gray-400 text-white',
  2: 'bg-gray-200 text-gray-700',
  1: 'border border-gray-300 text-gray-500 bg-transparent',
}

export default function Badge({ children, weight = 3, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        weightStyles[weight],
        className
      )}
    >
      {children}
    </span>
  )
}
