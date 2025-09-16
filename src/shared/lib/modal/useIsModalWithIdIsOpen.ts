import { useModal } from './useModal'

export const useIsModalWithIdIsOpen = (id: number) => {
  const { instances } = useModal()

  return instances.get(id)?.open
}
