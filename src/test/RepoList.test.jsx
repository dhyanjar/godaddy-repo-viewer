import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import RepoList from '../RepoList'
import { mockRepos } from './mockData'

// Helper function to render component with router
const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>{component}</BrowserRouter>
  )
}

describe('RepoList Component', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    vi.resetAllMocks()
  })

  it('renders loading state initially', () => {
    // Mock fetch to delay response
    global.fetch = vi.fn(() => new Promise(() => {}))

    renderWithRouter(<RepoList />)
    
    expect(screen.getByText('Loading repositories...')).toBeInTheDocument()
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('renders repository list after successful fetch', async () => {
    // Mock successful API response
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    // Wait for loading to finish and repos to appear
    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    expect(screen.getByText('test-repo-2')).toBeInTheDocument()
    expect(screen.getByText('test-repo-3')).toBeInTheDocument()
    expect(screen.getByText('A test repository for unit testing')).toBeInTheDocument()
    expect(screen.getByText('Another test repository')).toBeInTheDocument()
  })

  it('renders repository cards with correct information', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    // Check if repository stats are displayed
    expect(screen.getByText('⭐ 100')).toBeInTheDocument()
    expect(screen.getByText('🍴 50')).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
  })

  it('handles repositories without description or language', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(screen.getByText('test-repo-3')).toBeInTheDocument()
    })

    expect(screen.getByText('No description available')).toBeInTheDocument()
    
    // Repository without language should not show language tag
    const repo3Card = screen.getByText('test-repo-3').closest('div')
    expect(repo3Card).not.toHaveTextContent('null')
  })

  it('renders error state when fetch fails', async () => {
    // Mock failed API response
    global.fetch = vi.fn(() =>
      Promise.reject(new Error('API Error'))
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument()
    })

    expect(screen.getByText('Failed to fetch repositories')).toBeInTheDocument()
  })

  it('creates correct links to repository details', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    const link = screen.getByText('test-repo-1').closest('a')
    expect(link).toHaveAttribute('href', '/repo/test-repo-1')
  })

  it('calls the correct API endpoint', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('https://api.github.com/orgs/godaddy/repos')
    })
  })

  it('displays correct repository count', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockRepos),
      })
    )

    renderWithRouter(<RepoList />)

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    // Check that all 3 mock repositories are displayed
    const repoCards = screen.getAllByText(/test-repo-/)
    expect(repoCards).toHaveLength(3)
  })
})
