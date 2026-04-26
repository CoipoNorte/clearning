export default function BearCard({ title, icon, variant = 'default', children }) {
  const variants = {
    default: 'border-cloud-border',
    pink: 'border-bear-pink bg-bear-pink-light/30',
    purple: 'border-bear-purple bg-bear-purple-light/30',
    blue: 'border-bear-blue bg-bear-blue-light/30',
    mint: 'border-bear-mint bg-bear-mint/20',
    yellow: 'border-bear-yellow bg-bear-yellow/20',
    peach: 'border-bear-peach bg-bear-peach/20',
    red: 'border-bear-red bg-bear-red/20',
    green: 'border-bear-green bg-bear-green/20',
  }
  const titleColors = {
    default: 'text-bear-text', pink: 'text-bear-pink-dark', purple: 'text-bear-purple-dark',
    blue: 'text-bear-blue-dark', mint: 'text-bear-mint-dark', yellow: 'text-bear-yellow-dark',
    peach: 'text-bear-peach-dark', red: 'text-bear-red-dark', green: 'text-bear-green-dark',
  }
  return (
    <div className={`bear-card p-4 border-2 ${variants[variant]}`}>
      {title && (
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-cloud-border/50">
          {icon && <span className="text-lg">{icon}</span>}
          <h4 className={`text-sm font-bold ${titleColors[variant]}`}>{title}</h4>
        </div>
      )}
      <div className="text-sm text-bear-text-light leading-relaxed">{children}</div>
    </div>
  )
}
