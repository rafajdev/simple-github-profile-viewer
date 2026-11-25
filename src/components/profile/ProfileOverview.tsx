import type { Profile } from '../../types/github'
import {
  formatCompactNumber,
  formatDate,
  formatNumber,
} from '../../utils/format'
import { websiteUrl } from '../../utils/url'
import { Icon } from '../ui/Icon'

interface ProfileOverviewProps {
  profile: Profile
}

export function ProfileOverview({ profile }: ProfileOverviewProps) {
  const website = websiteUrl(profile.blog)

  return (
    <>
      <div className="profile-top">
        <img
          className="avatar"
          src={profile.avatar_url}
          alt={`Avatar de ${profile.name || profile.login}`}
          width="112"
          height="112"
        />
        <div className="profile-identity">
          <h2>{profile.name || profile.login}</h2>
          <a
            className="username"
            href={profile.html_url}
            target="_blank"
            rel="noreferrer"
          >
            @{profile.login}
          </a>
          {profile.bio && <p className="bio">{profile.bio}</p>}
        </div>
        <a
          className="secondary-button github-profile-link"
          href={profile.html_url}
          target="_blank"
          rel="noreferrer"
        >
          Ver no GitHub
          <Icon name="arrow" />
        </a>
      </div>
      <div className="profile-details">
        {profile.location && (
          <span>
            <Icon name="pin" />
            {profile.location}
          </span>
        )}
        {profile.company && (
          <span>
            <Icon name="building" />
            {profile.company}
          </span>
        )}
        {website && (
          <a href={website} target="_blank" rel="noreferrer">
            <Icon name="link" />
            {profile.blog?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </a>
        )}
        <span>
          <Icon name="calendar" />
          No GitHub desde {formatDate(profile.created_at)}
        </span>
      </div>
      <dl className="stats">
        {(
          [
            {
              label: 'Seguidores',
              value: profile.followers,
              icon: 'users',
            },
            {
              label: 'Seguindo',
              value: profile.following,
              icon: 'user',
            },
            {
              label: 'Repositórios públicos',
              value: profile.public_repos,
              icon: 'repo',
            },
          ] as const
        ).map((stat) => (
          <div key={stat.label}>
            <Icon name={stat.icon} />
            <dt>{stat.label}</dt>
            <dd title={formatNumber(stat.value)}>
              {formatCompactNumber(stat.value)}
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}
