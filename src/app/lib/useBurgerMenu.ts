import { useBoolean, useModal } from '@/shared/lib'

import { HeaderBurgerMenu } from '../ui'
import { type UseBurgerReturn } from './useBurgerMenu.type'

export const useBurgerMenu = (): UseBurgerReturn => {
  const [ isMenuOpen, , , toggleMenuOpen ] = useBoolean(false)
  const { openModal } = useModal()

  const handleBurgerClick = () => {
    toggleMenuOpen()

    openModal({
      Component: HeaderBurgerMenu,
      props: {
        title: 'Header Burger Menu',
      },
    })
  }

  return {
    opened: isMenuOpen,
    handleBurgerClick,
  }
}
