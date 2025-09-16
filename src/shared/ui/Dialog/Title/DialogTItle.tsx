import { type FCC } from '@/shared/lib'

import styles from './DialogTitle.module.scss'

export const DialogTitle: FCC = ({ children }) => {
  return (
    <h5 className={styles.title}>
      {children}
    </h5>
  )
}
