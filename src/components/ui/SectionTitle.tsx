interface SectionTitleProps {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-base text-gray-500">{subtitle}</p>
      )}
      <div className="mt-4 w-12 h-1 bg-gray-900 rounded-full" />
    </div>
  )
}
