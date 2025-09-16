import { type ButtonHTMLAttributes, type DetailedHTMLProps, type JSX } from 'react'

import { type PropsWithClassName, type SVGComponent } from '@/shared/lib'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: JSX.Element | SVGComponent;
  showLoader?: boolean;
  fillContainer?: boolean;
  justifyCenter?: boolean;
  iconAlignment?: 'left' | 'right';
}

export type ButtonProps = BaseButtonProps
& Omit<DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, 'className'>
& PropsWithClassName;
