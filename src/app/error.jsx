'use client'

import { useEffect } from 'react'
import PropTypes from 'prop-types'

const Error = ({ error, reset }) => {
  useEffect(() => {
    console.error('[app/error]:', error)
  }, [error])

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p className="max-w-md text-muted-foreground">
        {error?.message ?? 'An unexpected error occurred.'}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
      >
        Try again
      </button>
    </div>
  )
}

Error.propTypes = {
  error: PropTypes.shape({
    message: PropTypes.string,
    digest: PropTypes.string,
  }).isRequired,
  reset: PropTypes.func.isRequired,
}

export default Error
