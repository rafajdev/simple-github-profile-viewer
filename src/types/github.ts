export interface Profile {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  location: string | null
  company: string | null
  blog: string | null
  followers: number
  following: number
  public_repos: number
  created_at: string
}

export interface Repository {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
  archived: boolean
}

export interface RepositoryCollection {
  items: Repository[]
  isLoading: boolean
  error: string
  hasMore: boolean
  page: number
}

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error'

export interface SearchError {
  title: string
  message: string
  notFound: boolean
}

export type ProfileTab = 'featured' | 'repositories' | 'activity'
export type RepositorySort = 'updated' | 'stars' | 'name'
