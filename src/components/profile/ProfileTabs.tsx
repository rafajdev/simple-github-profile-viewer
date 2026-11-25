import type { KeyboardEvent } from 'react'
import type { ProfileTab } from '../../types/github'
import { formatCompactNumber } from '../../utils/format'
import { Icon } from '../ui/Icon'
import type { IconName } from '../ui/Icon'

const tabs: { id: ProfileTab; label: string; icon: IconName }[] = [
  { id: 'featured', label: 'Destaque', icon: 'star' },
  { id: 'repositories', label: 'Repositórios', icon: 'repo' },
  { id: 'activity', label: 'Atividade', icon: 'activity' },
]

interface ProfileTabsProps {
  activeTab: ProfileTab
  repositoryCount: number
  onTabChange: (tab: ProfileTab) => void
}

export function ProfileTabs({
  activeTab,
  repositoryCount,
  onTabChange,
}: ProfileTabsProps) {
  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number
    switch (event.key) {
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      case 'ArrowLeft':
        nextIndex = (index - 1 + tabs.length) % tabs.length
        break
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      default:
        return
    }
    event.preventDefault()
    const nextTab = tabs[nextIndex].id
    onTabChange(nextTab)
    document.getElementById('tab-' + nextTab)?.focus()
  }

  return (
    <div className="tabs" role="tablist" aria-label="Conteúdo do perfil">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          id={'tab-' + tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls="profile-panel"
          tabIndex={activeTab === tab.id ? 0 : -1}
          onClick={() => onTabChange(tab.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          <Icon name={tab.icon} />
          {tab.label}
          {tab.id === 'repositories' && (
            <span className="tab-count">
              {formatCompactNumber(repositoryCount)}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
