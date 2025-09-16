import { useCallback } from 'react'

import { type BaseUIState, type UIStateMap } from '../props'
import { useBoolean } from './useBoolean'

export interface UIState extends BaseUIState {
}

export interface UseUIStateOptions {
  disabled?: boolean
}

export const useUIState = <T extends keyof UIStateMap>(options: UseUIStateOptions = {}) => {
  const { disabled = false } = options

  const [active, setActive, setInactive] = useBoolean(false)
  const [hover, setHover, setNotHover] = useBoolean(false)

  const handleMouseEnter = useCallback(() => {
    if (disabled) {
      return
    }

    setHover()
  }, [disabled, setHover])

  const handleMouseLeave = useCallback(() => {
    if (disabled) {
      return
    }

    setNotHover()
  }, [disabled, setNotHover])

  const handleMouseDown = useCallback(() => {
    if (disabled) {
      return
    }

    setActive()
  }, [disabled, setActive])

  const handleMouseUp = useCallback(() => {
    if (disabled) {
      return
    }

    setInactive()
  }, [disabled, setInactive])

  const eventHandlers = {
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onMouseDown: handleMouseDown,
    onMouseUp: handleMouseUp,
  }

  const state: UIStateMap[T] = {
    active,
    hover,
    disabled,
  }

  return {
    state,
    eventHandlers,
  }
}
