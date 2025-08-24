import { render } from '@testing-library/react'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'

/**
 * Custom render function that includes Router provider
 * @param {React.ReactElement} ui - Component to render
 * @param {Object} options - Additional render options
 * @returns {Object} - Render result from @testing-library/react
 */
export const renderWithRouter = (ui, options = {}) => {
  const { initialEntries = ['/'], ...renderOptions } = options

  const Wrapper = ({ children }) => (
    <MemoryRouter initialEntries={initialEntries}>
      {children}
    </MemoryRouter>
  )

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}

/**
 * Custom render function with BrowserRouter
 * @param {React.ReactElement} ui - Component to render
 * @param {Object} options - Additional render options
 * @returns {Object} - Render result from @testing-library/react
 */
export const renderWithBrowserRouter = (ui, options = {}) => {
  const Wrapper = ({ children }) => (
    <BrowserRouter>
      {children}
    </BrowserRouter>
  )

  return render(ui, { wrapper: Wrapper, ...options })
}

/**
 * Mock fetch with success response
 * @param {any} data - Data to return from fetch
 * @returns {Function} - Mocked fetch function
 */
export const mockFetchSuccess = (data) => {
  return vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(data),
    })
  )
}

/**
 * Mock fetch with error response
 * @param {string} message - Error message
 * @returns {Function} - Mocked fetch function
 */
export const mockFetchError = (message = 'API Error') => {
  return vi.fn(() => Promise.reject(new Error(message)))
}

/**
 * Mock fetch with loading (never resolves)
 * @returns {Function} - Mocked fetch function
 */
export const mockFetchLoading = () => {
  return vi.fn(() => new Promise(() => {}))
}

/**
 * Wait for element to disappear from DOM
 * @param {Function} queryFunction - Query function from screen
 * @param {number} timeout - Timeout in milliseconds
 * @returns {Promise} - Promise that resolves when element is gone
 */
export const waitForElementToBeRemoved = async (queryFunction, timeout = 1000) => {
  return new Promise((resolve, reject) => {
    const startTime = Date.now()
    
    const checkElement = () => {
      if (!queryFunction()) {
        resolve()
      } else if (Date.now() - startTime > timeout) {
        reject(new Error(`Element still present after ${timeout}ms`))
      } else {
        setTimeout(checkElement, 50)
      }
    }
    
    checkElement()
  })
}
