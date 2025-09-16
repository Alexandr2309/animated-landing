'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface UseHandleModalStateArgs {
    onClose?: () => void;
    animationDelay?: number;
    isOpen: boolean;
}

export const useHandleModalState = ({ onClose, animationDelay, isOpen }: UseHandleModalStateArgs) => {
  const [isClosing, setIsClosing] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const timeRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const close = useCallback(() => {
    if (!onClose) {
      return
    }

    setIsClosing(true)
    timeRef.current = setTimeout(() => {
      onClose()
      setIsClosing(false)
    }, animationDelay)

  }, [animationDelay, onClose])

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      close()
    }
  }, [close])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    setIsMounted(true)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      if (timeRef.current) {
        clearTimeout(timeRef.current)
      }

      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onKeyDown])

  return {
    isClosing,
    isMounted,
    close,
  }
}
