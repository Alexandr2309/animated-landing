import clsx from 'clsx'
import { type FC, type PropsWithChildren, type ReactNode } from 'react'

import { type AppModalProps, type PropsWithClassName, useOutsideClick } from '../../lib'
import { IconButton } from '../IconButton'
import { Portal } from '../Portal'
import styles from './Dialog.module.scss'
import { DialogTitle } from './Title'

export interface DialogProps extends AppModalProps, PropsWithChildren, PropsWithClassName {
  title: ReactNode
}

export const Dialog: FC<DialogProps> = ({ open, onClose, children, title, className }) => {
  const modalWrapperRef = useOutsideClick<HTMLDivElement>(onClose)

  return (
    <Portal>
      <section className={clsx(styles.container, { [styles.opened]: open })}>
        <div className={styles.modal}>
          <div
            ref={modalWrapperRef}
            className={styles.content}
          >
            <header className={styles.header}>
              <DialogTitle>{title}</DialogTitle>
              <IconButton
                variant="ghost"
                iconName="close"
                color="#141413"
                onClick={onClose}
              />
            </header>
            <div className={clsx(className)}>
              {children}
            </div>
          </div>
        </div>
      </section>
    </Portal>
  )
}
