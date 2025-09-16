import { type FC } from 'react'

import { getClassName, type RenderPropArgUI, useUIState } from '@/shared/lib'

import { type ButtonProps } from '../Button.types'

export interface HandleButtonUIProps extends Omit<ButtonProps, 'className'> {
  className?: string | ((arg: RenderPropArgUI<'button'>) => string) | undefined
}

export const HandleButtonUI: FC<HandleButtonUIProps> = ({ className, disabled, children, ...props }) => {
  const { state, eventHandlers } = useUIState<'button'>({ disabled })

  return (
    <button
      {...props}
      {...eventHandlers}
      className={getClassName(state, className)}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
