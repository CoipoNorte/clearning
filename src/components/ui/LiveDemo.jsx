export default function LiveDemo({ title, children }) {
  return (
    <div className="bear-card overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2 bg-cloud-surface border-b-2 border-cloud-border">
        <span className="text-sm animate-bounce-soft">🌈</span>
        <span className="text-xs text-bear-text-muted font-semibold">{title || 'Preview'}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}
