import { dockerTopics } from '../data/dockerTopics'
import { vmTopics } from '../data/vmTopics'
import TopicNav from './ui/TopicNav'

const allTopics = { ...dockerTopics, ...vmTopics }

export default function ContentArea({ activeTab, activeTopic, setActiveTopic, setActiveTab, sidebarCollapsed }) {
  const TopicComponent = allTopics[activeTopic]
  const info = {
    docker: { icon: '🐳', name: 'Docker', desc: 'Contenedores para todos', color: 'text-docker-blue' },
    vms: { icon: '🖥️', name: 'Máquinas Virtuales', desc: 'Virtualización completa', color: 'text-vm-orange' },
  }
  const t = info[activeTab]

  return (
    <div className={`pt-14 min-h-screen transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-12' : 'lg:pl-56'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {TopicComponent ? (
          <div className="animate-fade-in bear-card p-6 bear-glow">
            <TopicComponent />
            <TopicNav currentTopic={activeTopic} onNavigate={setActiveTopic} onTabChange={setActiveTab} />
          </div>
        ) : (
          <div className="bear-card p-12 text-center bear-glow">
            <div className="text-6xl mb-4 animate-float">{t.icon}</div>
            <h2 className={`text-2xl font-extrabold ${t.color} mb-2`}>{t.name}</h2>
            <p className="text-bear-text-light mb-8">{t.desc}</p>
            <div className="bear-card p-4 max-w-sm mx-auto text-left text-sm text-bear-text-muted border-2 border-cloud-border">
              <p>🌈 Selecciona un tema del sidebar para comenzar!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
