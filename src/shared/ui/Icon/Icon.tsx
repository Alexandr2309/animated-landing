import { type FC } from 'react'
import { type IconBaseProps } from 'react-icons'
import { BiLogoApple, BiX } from 'react-icons/bi'

import { type PropsWithRef } from '@/shared/lib'

const icons = {
  close: BiX,
  logo: BiLogoApple,
}

export type IconName = keyof typeof icons;

export interface IconProps extends Omit<IconBaseProps, 'name'>, PropsWithRef<SVGSVGElement> {
  name: IconName;
  size?: number;
  color?: string;
}

export const Icon: FC<IconProps> = ({ name, size = 24, color, ...props }) => {
  const IconComponent = icons[name]

  return (
    <IconComponent
      {...props}
      size={size}
      style={{
        ...props.style,
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
      }}
    />
  )
}
