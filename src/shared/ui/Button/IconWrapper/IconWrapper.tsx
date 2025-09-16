import clsx from 'clsx'

import { FCC, PropsWithClassName, } from '@/shared/lib'

import s from './IconWrapper.module.scss'
import { type ButtonProps } from '../Button.types';

interface IconWrapperProps extends Pick<ButtonProps, 'iconAlignment'>, PropsWithClassName {
  createWrapper: boolean;
  justifyCenter?: boolean;
  gap?: 'l' | 's';
}

export const IconWrapper: FCC<IconWrapperProps> = (
  { createWrapper, iconAlignment = 'left', justifyCenter, gap = 'l', children, className },
) =>
  createWrapper
    ? (
      <div className={clsx(
        s.iconWrapper,
        s[iconAlignment],
        s[gap],
        {
          [s.justifyCenter!]: justifyCenter,
        },
        className,
      )}
      >
        {children}
      </div>
    )
    : (
      <>
        {children}
      </>
    )
