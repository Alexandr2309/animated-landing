'use client'

import { useEffect, useState } from 'react'

import { createMediaQuery } from './createMediaQuery'

export const useMediaQuery = (query: string, onChange?: (matches: boolean) => void) => {
  const [ matches, setMatches ] = useState(false)

  useEffect(() => {
    const mediaQuery = createMediaQuery(query)
    if (!mediaQuery) {return}

    setMatches(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setMatches(e.matches)
      onChange?.(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [query, onChange])

  return matches
}
