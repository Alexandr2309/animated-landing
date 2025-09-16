export type ReactScreenEvent = React.TouchEvent | React.MouseEvent;
export type NativeScreenEvent = TouchEvent | MouseEvent;

export type ScreenEvent = ReactScreenEvent | NativeScreenEvent

export interface Coordinates { x: number; y: number }

/**
 * Checking the event type(touch or not)
 * @param e {ScreenEvent}
 */
export const isTouchEvent = (e: ScreenEvent): e is React.TouchEvent | TouchEvent =>
  'touches' in e

/**
 * Getting the cursor position depending on the type of event
 * @param e {ScreenEvent}
 */
export const getScreenEventPosition = (e: ScreenEvent): Coordinates => isTouchEvent(e)
  ? { x: e.touches[0].pageX, y: e.touches[0].pageY }
  : { x: e.clientX, y: e.clientY }
