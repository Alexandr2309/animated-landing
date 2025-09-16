import { type Ref } from 'react'

export interface PropsWithClassName {
  className?: string | string[];
}

export type FCC<P = AnyObject> = React.FC<React.PropsWithChildren<P>>;

export interface PropsWithRef<E> {
  ref?: Ref<E>
}

export type SVGComponent = React.FC<React.SVGAttributes<SVGElement>>;

export type AnyObject = Record<string, unknown>;

// Базовые UI состояния
export interface BaseUIState {
  active: boolean
  hover: boolean
  disabled: boolean
}

// Расширенные UI состояния для разных компонентов
export interface ButtonUIState extends BaseUIState {
  pressed?: boolean
  focused?: boolean
}

// Универсальный тип для UI состояний
export interface UIStateMap {
  button: ButtonUIState
}

// Тип для получения UI состояния по ключу
export type GetUIState<T extends keyof UIStateMap> = UIStateMap[T]
