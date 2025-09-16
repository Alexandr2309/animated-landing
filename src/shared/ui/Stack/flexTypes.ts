import { type DetailedHTMLProps, type HTMLAttributes, type PropsWithChildren } from 'react'

export type FlexAlign = 'start' | 'end' | 'center';
export type FlexJustify = 'start' | 'end' | 'center' | 'between';
export type FlexDirection = 'row' | 'column';
export type FlexGap = '2' | '4' | '6' | '8' | '10' | '12' | '16' | '18' | '20' | '24' | '32' | '48' | '64' | '80';

export type DivProps = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export interface FlexProps extends DivProps, PropsWithChildren {
  align?: FlexAlign;
  justify?: FlexJustify;
  direction: FlexDirection;
  gap?: FlexGap;
  max?: boolean;
}
