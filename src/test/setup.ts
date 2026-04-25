import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})

expect.extend({
  toBeInTheDocument(received) {
    const pass = received !== null && document.body.contains(received)
    return {
      pass,
      message: () =>
        pass
          ? `expected ${received} not to be in the document`
          : `expected ${received} to be in the document`,
    }
  },
})
