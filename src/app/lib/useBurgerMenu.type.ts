export interface UseBurgerReturn {
  /**
   * Открыто ли сейчас меню
   */
  opened: boolean;
  /**
   * Обработка нажатия на бургер
   */
  handleBurgerClick: () => void;
}
