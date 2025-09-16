import { FC } from 'react'

import { Flex } from '../Flex/Flex'
import { FlexProps } from '../flexTypes'

type VStackProps = Omit<FlexProps, 'direction'>;

export const VStack: FC<VStackProps> = (props) => {
  return (
    <Flex {...props} direction="column" />
  )
}
