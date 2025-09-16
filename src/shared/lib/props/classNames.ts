import { type GetUIState, type UIStateMap } from './types'

export type RenderPropArgUI<T extends keyof UIStateMap = 'button'> = {
  active: boolean
  hover: boolean
  disabled: boolean
} & GetUIState<T>

export type ClassNameFunction<T extends keyof UIStateMap = 'button'> =
  (arg: RenderPropArgUI<T>) => string

export type ClassNameProp<T extends keyof UIStateMap = 'button'> =
  string | ClassNameFunction<T> | undefined

export const getClassName = <T extends keyof UIStateMap>(
  uiState: RenderPropArgUI<T>,
  className: ClassNameProp<T>,
): string => {
  if (typeof className === 'function') {
    return className(uiState)
  }

  return className ?? ''
}
