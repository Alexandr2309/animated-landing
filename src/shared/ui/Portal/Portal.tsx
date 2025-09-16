import { type FC, type PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'

export interface PortalProps extends PropsWithChildren {
    portalElement?: HTMLElement;
}

export const Portal: FC<PortalProps> = ({ children, portalElement = document.body }) => {
  return createPortal(children, portalElement)
}
