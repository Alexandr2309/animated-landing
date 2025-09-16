import clsx from 'clsx'
import { type FC } from 'react'

import { type PropsWithClassName } from '@/shared/lib'
import { Button } from '@/shared/ui'

import s from './BurgerButton.module.scss'

export interface BurgerButtonProps extends PropsWithClassName {
    opened: boolean;
    handleClick: () => void;
}

export const BurgerButton: FC<BurgerButtonProps> = ({ opened, className, handleClick }) => (
  <Button
    className={clsx(s.button, { [s.opened]: opened }, className)}
    onClick={handleClick}
  >
    <div />
    <div />
    <div />
  </Button>
)
