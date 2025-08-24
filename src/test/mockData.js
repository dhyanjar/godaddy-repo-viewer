// Mock data for testing
export const mockRepos = [
  {
    id: 1,
    name: 'test-repo-1',
    description: 'A test repository for unit testing',
    html_url: 'https://github.com/godaddy/test-repo-1',
    language: 'JavaScript',
    stargazers_count: 100,
    forks_count: 50,
    open_issues_count: 5,
    watchers_count: 75
  },
  {
    id: 2,
    name: 'test-repo-2',
    description: 'Another test repository',
    html_url: 'https://github.com/godaddy/test-repo-2',
    language: 'TypeScript',
    stargazers_count: 200,
    forks_count: 80,
    open_issues_count: 10,
    watchers_count: 150
  },
  {
    id: 3,
    name: 'test-repo-3',
    description: null,
    html_url: 'https://github.com/godaddy/test-repo-3',
    language: null,
    stargazers_count: 25,
    forks_count: 12,
    open_issues_count: 2,
    watchers_count: 30
  }
]

export const mockRepoDetails = {
  id: 1,
  name: 'test-repo-1',
  description: 'A detailed test repository for unit testing',
  html_url: 'https://github.com/godaddy/test-repo-1',
  language: 'JavaScript',
  stargazers_count: 100,
  forks_count: 50,
  open_issues_count: 5,
  watchers_count: 75
}

export const mockLanguages = {
  JavaScript: 15000,
  TypeScript: 8000,
  CSS: 2000
}
