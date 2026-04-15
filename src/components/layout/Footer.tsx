export default function Footer() {
  return (
    <footer className="py-8 px-6 bg-gray-900 border-t border-gray-800">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} · 用 Next.js 构建
        </p>
        <p className="text-xs text-gray-600">
          修改 <code className="text-gray-500">src/data/</code> 下的文件来更新简历内容
        </p>
      </div>
    </footer>
  )
}
