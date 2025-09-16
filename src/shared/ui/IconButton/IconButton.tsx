import clsx from 'clsx'
import { type CSSProperties, type FC } from 'react'

import { type ButtonProps, HandleButtonUI } from '../Button'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './IconButton.module.scss'

export interface IconButtonProps extends Omit<ButtonProps, 'size' | 'iconAlignment' | 'icon'> {
  iconName: IconName
}

export const IconButton: FC<IconButtonProps> = ({
  iconName,
  className,
  type = 'button',
  color = '#141413',
  style,
  ...props
}) => {

  return (
    <HandleButtonUI
      type={type}
      className={({ active, hover, disabled }) => clsx(
        styles.button,
        {
          [styles .hovered]: hover,
          [styles.pressed]: active,
          [styles.disabled]: disabled,
        },
        className,
      )}
      style={{
        '--icon-color': color,
        ...style,
      } as CSSProperties}
      {...props}
    >
      <Icon name={iconName} />
    </HandleButtonUI>
  )
}
