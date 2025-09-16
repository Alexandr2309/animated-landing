import { type FCC, ModalProvider } from '@/shared/lib'

export const Providers: FCC = ({ children }) => {
  return (
    <ModalProvider>
      {children}
    </ModalProvider>
  )
}
