import { ChevronLeft, ChevronRight } from 'lucide-react'

const topicsByTab = {
  docker: [
    { id: 'dk-intro', label: 'Qué es Docker', icon: '📖' },
    { id: 'dk-install', label: 'Instalación', icon: '🚀' },
    { id: 'dk-images', label: 'Imágenes', icon: '📦' },
    { id: 'dk-containers', label: 'Contenedores', icon: '🐳' },
    { id: 'dk-dockerfile', label: 'Dockerfile', icon: '📄' },
    { id: 'dk-volumes', label: 'Volúmenes', icon: '💾' },
    { id: 'dk-networks', label: 'Redes', icon: '🌐' },
    { id: 'dk-compose', label: 'Docker Compose', icon: '🎼' },
    { id: 'dk-node', label: 'Docker + Node.js', icon: '🟢' },
    { id: 'dk-tips', label: 'Tips', icon: '💡' },
  ],
  vms: [
    { id: 'vm-intro', label: 'Qué son las VMs', icon: '📖' },
    { id: 'vm-types', label: 'Tipos de virtualización', icon: '📋' },
    { id: 'vm-vbox', label: 'VirtualBox', icon: '📦' },
    { id: 'vm-wsl', label: 'WSL2 (Windows)', icon: '🖥️' },
    { id: 'vm-vs-docker', label: 'VMs vs Docker', icon: '⚔️' },
    { id: 'vm-cloud', label: 'VMs en la nube', icon: '☁️' },
  ],
}

const tabActive = {
  docker: 'text-docker-blue border-docker-blue bg-blue-50',
  vms: 'text-vm-orange border-vm-orange bg-orange-50',
}
const tabHover = {
  docker: 'hover:text-docker-blue hover:bg-blue-50/50',
  vms: 'hover:text-vm-orange hover:bg-orange-50/50',
}
const tabLabel = { docker: '🐳 Docker', vms: '🖥️ VMs' }

export default function Sidebar({ activeTab, activeTopic, setActiveTopic, collapsed, setCollapsed }) {
  const topics = topicsByTab[activeTab] || []
  const isMobile = () => window.innerWidth < 1024
  const handleSelect = (id) => { setActiveTopic(id); if (isMobile()) setCollapsed(true) }

  return (
    <>
      {!collapsed && <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={() => setCollapsed(true)} />}
      <aside className={`fixed top-14 left-0 bottom-0 z-40 border-r-2 border-cloud-border transition-all duration-300 flex flex-col ${
        collapsed ? 'w-0 lg:w-12 overflow-hidden' : 'w-56'
      }`} style={{ background: 'rgba(250, 247, 255, 0.95)', backdropFilter: 'blur(8px)' }}>
        {!collapsed && (
          <div className="px-4 py-3 border-b-2 border-cloud-border/50">
            <p className="text-xs text-bear-text-muted font-bold uppercase tracking-wider">{tabLabel[activeTab]}</p>
          </div>
        )}
        <div className="flex-1 overflow-y-auto py-1">
          {!collapsed && topics.map(topic => (
            <button key={topic.id} onClick={() => handleSelect(topic.id)}
              className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-[13px] font-semibold transition-all border-l-4 ${
                activeTopic === topic.id ? tabActive[activeTab] : `border-transparent text-bear-text-light ${tabHover[activeTab]}`
              }`}>
              <span className="text-base w-6 text-center">{topic.icon}</span>
              <span className="truncate">{topic.label}</span>
            </button>
          ))}
          {collapsed && topics.map(topic => (
            <button key={topic.id}
              onClick={() => { setActiveTopic(topic.id); if (!isMobile()) setCollapsed(false) }}
              className={`hidden lg:block w-full py-2.5 text-center text-sm transition-all ${
                activeTopic === topic.id ? tabActive[activeTab] : `text-bear-text-muted ${tabHover[activeTab]}`
              }`} title={topic.label}>{topic.icon}</button>
          ))}
        </div>
        <button onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center py-3 border-t-2 border-cloud-border/50 text-bear-text-muted hover:text-bear-purple-dark transition-colors">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </aside>
    </>
  )
}
