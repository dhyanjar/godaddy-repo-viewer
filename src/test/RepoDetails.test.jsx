import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import RepoDetails from '../RepoDetails'
import { mockRepoDetails } from './mockData'

// Mock useParams
const mockUseParams = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useParams: () => mockUseParams()
  }
})

// Helper function to render RepoDetails with router
const renderRepoDetails = () => {
  return render(
    <MemoryRouter>
      <RepoDetails />
    </MemoryRouter>
  )
}

describe('RepoDetails Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders loading state initially', () => {
    mockUseParams.mockReturnValue({ name: 'test-repo' })
    global.fetch.mockImplementation(() => new Promise(() => {})) // Never resolves

    renderRepoDetails()

    expect(screen.getByText('Loading repository details...')).toBeInTheDocument()
  })

  it('renders repository details after successful fetch', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRepoDetails
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ JavaScript: 15000, TypeScript: 8000 })
      })

    renderRepoDetails()

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    expect(screen.getByText('A detailed test repository for unit testing')).toBeInTheDocument()
    expect(screen.getByText('View on GitHub')).toBeInTheDocument()
    expect(screen.getByText('Languages Used')).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('🍴 50')).toBeInTheDocument() // forks
    expect(screen.getByText('🐛 5')).toBeInTheDocument() // open issues
    expect(screen.getByText('👀 75')).toBeInTheDocument() // watchers
  })

  it('handles repository without description', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    const repoWithoutDescription = { ...mockRepoDetails, description: null }
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => repoWithoutDescription
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ JavaScript: 15000 })
      })

    renderRepoDetails()

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    // Should not have description since it's null
    expect(screen.queryByText('A detailed test repository for unit testing')).not.toBeInTheDocument()
  })

  it('handles repository without languages', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRepoDetails
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({}) // Empty languages object
      })

    renderRepoDetails()

    await waitFor(() => {
      expect(screen.getByText('test-repo-1')).toBeInTheDocument()
    })

    // Should not show Languages section if no languages detected
    expect(screen.queryByText('Languages Used')).not.toBeInTheDocument()
  })

  it('renders error state when fetch fails', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    renderRepoDetails()

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument()
    })

    expect(screen.getByText('Failed to fetch repository details')).toBeInTheDocument()
    expect(screen.getByText('← Back to repositories')).toBeInTheDocument()
  })

  it('renders error state when API returns error', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    })

    renderRepoDetails()

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument()
    })
  })

  it('calls the correct API endpoint', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRepoDetails
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ JavaScript: 15000 })
      })

    renderRepoDetails()

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('https://api.github.com/repos/godaddy/test-repo-1')
    })
  })

  it('renders correct GitHub link', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRepoDetails
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ JavaScript: 15000 })
      })

    renderRepoDetails()

    await waitFor(() => {
      const link = screen.getByText('View on GitHub')
      expect(link).toBeInTheDocument()
      expect(link.closest('a')).toHaveAttribute('href', 'https://github.com/godaddy/test-repo-1')
      expect(link.closest('a')).toHaveAttribute('target', '_blank')
      expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  it('fetches languages data separately', async () => {
    mockUseParams.mockReturnValue({ name: 'test-repo-1' })
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRepoDetails
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ JavaScript: 5000, TypeScript: 3000 })
      })

    renderRepoDetails()

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('https://api.github.com/repos/godaddy/test-repo-1')
      expect(global.fetch).toHaveBeenCalledWith('https://api.github.com/repos/godaddy/test-repo-1/languages')
    })
  })
})
