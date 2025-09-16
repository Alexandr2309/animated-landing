import clsx from 'clsx'
import { type FC } from 'react'

import { Loader } from '../Loader'
import { HStack } from '../Stack'
import styles from './Button.module.scss'
import { type ButtonProps } from './Button.types'
import { HandleButtonUI } from './HandleButtonUI'
import { IconWrapper } from './IconWrapper/IconWrapper'

export const Button: FC<ButtonProps> = ({
  children,
  className,
  disabled,
  variant = 'primary',
  size = 'md',
  fillContainer,
  showLoader,
  iconAlignment = 'left',
  icon: Icon,
  justifyCenter,
  ...props
}) => {
  return (
    <HandleButtonUI
      disabled={disabled}
      variant={variant}
      size={size}
      className={({ active, hover, disabled }) => clsx(
        styles.button,
        styles[variant],
        styles[size],
        {
          [styles.fillContainer]: fillContainer,
          [styles.loading]: showLoader,
          [styles.justifyCenter]: justifyCenter,
          [styles.hovered]: hover,
          [styles.pressed]: active,
          [styles.disabled]: disabled,

        },
        className,
      )}
      {...props}
    >
      {
        showLoader && (
          <HStack max className={styles.buttonLoader} justify="center">
            <Loader />
          </HStack>
        )
      }
      <IconWrapper
        createWrapper={!!Icon && !!children}
        iconAlignment={iconAlignment}
        justifyCenter={justifyCenter}
        gap="l"
        className={styles.icon}
      >
        {typeof Icon === 'function' ? <Icon /> : Icon}
        {
          children && (
            <div className={styles.content}>
              {children}
            </div>
          )
        }
      </IconWrapper>
    </HandleButtonUI>
  )
}
