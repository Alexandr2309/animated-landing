import clsx from 'clsx'
import { type FC } from 'react'

import { type PropsWithClassName } from '@/shared/lib'

import s from './Loader.module.scss'

export const Loader: FC<PropsWithClassName> = ({ className }) => {
  return <span className={clsx(s.loader, className)} />
}
