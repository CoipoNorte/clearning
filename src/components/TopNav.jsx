import { Menu } from 'lucide-react'

const tabs = [
  { id: 'docker', label: 'Docker', icon: '🐳', color: 'text-docker-blue border-docker-blue bg-blue-50' },
  { id: 'vms', label: 'VMs', icon: '🖥️', color: 'text-vm-orange border-vm-orange bg-orange-50' },
]

export default function TopNav({ activeTab, setActiveTab, onToggleSidebar }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 border-b-2 border-cloud-border"
      style={{ background: 'rgba(245, 240, 255, 0.9)', backdropFilter: 'blur(12px)' }}>
      <div className="flex items-center h-full px-4">
        <button onClick={onToggleSidebar} className="lg:hidden p-1.5 mr-3 text-bear-text-muted hover:text-bear-purple-dark transition-colors">
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 mr-6">
          <span className="text-2xl animate-float">🐻</span>
          <span className="font-extrabold text-lg rainbow-text hidden sm:inline">clearning</span>
        </div>
        <div className="h-6 w-px bg-cloud-border mr-4" />
        <div className="flex items-center gap-2">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all border-2 ${
                activeTab === tab.id ? tab.color : 'text-bear-text-muted border-transparent hover:bg-cloud-hover'
              }`}>
              <span className="text-lg">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
