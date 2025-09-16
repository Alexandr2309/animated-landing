import clsx from 'clsx'
import { type FC, type ReactNode } from 'react'

import { type AppModalProps } from '@/shared/lib'
import { Dialog } from '@/shared/ui'

import styles from './HeaderBurgerMenu.module.scss'

export interface HeaderBurgerMenuProps extends AppModalProps {
  title: ReactNode;
}

export const HeaderBurgerMenu: FC<HeaderBurgerMenuProps> = ({ onClose, open, title }) => {
  return (
    <Dialog title={title} open={open} onClose={onClose}>
      <div className={clsx(styles.container)}>
        <div className={styles.content}>
          {/* TODO: Add content */}
        </div>
      </div>
    </Dialog>
  )
}
