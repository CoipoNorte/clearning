import { ChevronLeft, ChevronRight } from 'lucide-react'

const allTopicsOrdered = [
  { id: 'dk-intro', label: 'Qué es Docker', tab: 'docker' },
  { id: 'dk-install', label: 'Instalación', tab: 'docker' },
  { id: 'dk-images', label: 'Imágenes', tab: 'docker' },
  { id: 'dk-containers', label: 'Contenedores', tab: 'docker' },
  { id: 'dk-dockerfile', label: 'Dockerfile', tab: 'docker' },
  { id: 'dk-volumes', label: 'Volúmenes', tab: 'docker' },
  { id: 'dk-networks', label: 'Redes', tab: 'docker' },
  { id: 'dk-compose', label: 'Docker Compose', tab: 'docker' },
  { id: 'dk-node', label: 'Docker + Node.js', tab: 'docker' },
  { id: 'dk-tips', label: 'Tips y buenas prácticas', tab: 'docker' },
  { id: 'vm-intro', label: 'Qué son las VMs', tab: 'vms' },
  { id: 'vm-types', label: 'Tipos de virtualización', tab: 'vms' },
  { id: 'vm-vbox', label: 'VirtualBox', tab: 'vms' },
  { id: 'vm-wsl', label: 'WSL2 (Windows)', tab: 'vms' },
  { id: 'vm-vs-docker', label: 'VMs vs Docker', tab: 'vms' },
  { id: 'vm-cloud', label: 'VMs en la nube', tab: 'vms' },
]

const tabColors = {
  docker: 'border-docker-blue text-docker-blue hover:bg-blue-50',
  vms: 'border-vm-orange text-vm-orange hover:bg-orange-50',
}

export default function TopicNav({ currentTopic, onNavigate, onTabChange }) {
  const idx = allTopicsOrdered.findIndex(t => t.id === currentTopic)
  if (idx === -1) return null
  const prev = idx > 0 ? allTopicsOrdered[idx - 1] : null
  const next = idx < allTopicsOrdered.length - 1 ? allTopicsOrdered[idx + 1] : null
  const progress = Math.round(((idx + 1) / allTopicsOrdered.length) * 100)

  const handleNav = (topic) => {
    if (topic.tab !== allTopicsOrdered[idx].tab) onTabChange(topic.tab)
    onNavigate(topic.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mt-8 pt-5 border-t-2 border-cloud-border">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs text-bear-text-muted">{idx + 1}/{allTopicsOrdered.length}</span>
        <div className="flex-1 h-3 bg-cloud-surface rounded-full overflow-hidden border border-cloud-border">
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #f9a8d4, #c4b5fd, #93c5fd, #99f6e4)' }} />
        </div>
        <span className="text-xs rainbow-text font-bold">{progress}%</span>
      </div>
      <div className="flex justify-between gap-3">
        {prev ? (
          <button onClick={() => handleNav(prev)}
            className={`flex items-center gap-2 flex-1 text-left px-4 py-3 rounded-2xl bear-card border-2 ${tabColors[prev.tab]} text-xs font-semibold transition-all`}>
            <ChevronLeft size={14} />
            <div><div className="text-[10px] text-bear-text-muted font-normal">← anterior</div><div>{prev.label}</div></div>
          </button>
        ) : <div className="flex-1" />}
        {next ? (
          <button onClick={() => handleNav(next)}
            className={`flex items-center justify-end gap-2 flex-1 text-right px-4 py-3 rounded-2xl bear-card border-2 ${tabColors[next.tab]} text-xs font-semibold transition-all`}>
            <div><div className="text-[10px] text-bear-text-muted font-normal">siguiente →</div><div>{next.label}</div></div>
            <ChevronRight size={14} />
          </button>
        ) : (
          <div className="flex-1 bear-card rounded-2xl p-3 text-center border-2 border-bear-green">
            <span className="rainbow-text text-xs font-bold">🌈 ¡Curso completado! 🐻</span>
          </div>
        )}
      </div>
    </div>
  )
}
