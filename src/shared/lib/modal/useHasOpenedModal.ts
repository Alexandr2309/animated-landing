import { useModal } from './useModal'

/**
 * Returns the Boolean flag depending on the presence of open modal windows
 */
export const useHasOpenedModal = () => {
  const { instances } = useModal()

  return instances.size > 0
}
