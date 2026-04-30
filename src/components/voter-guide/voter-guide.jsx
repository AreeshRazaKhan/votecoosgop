'use client'

import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

const VoterGuide = ({ html, script }) => {
  const rootRef = useRef(null)
  const ranRef = useRef(false)

  useEffect(() => {
    if (ranRef.current) return
    ranRef.current = true

    const tag = document.createElement('script')
    tag.type = 'module'
    tag.textContent = script
    document.body.appendChild(tag)

    return () => {
      tag.remove()
    }
  }, [script])

  return (
    <div ref={rootRef} dangerouslySetInnerHTML={{ __html: html }} />
  )
}

VoterGuide.propTypes = {
  html: PropTypes.string.isRequired,
  script: PropTypes.string.isRequired,
}

export default VoterGuide
