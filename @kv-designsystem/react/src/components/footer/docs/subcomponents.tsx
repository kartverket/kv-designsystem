import type { ComponentProps, FunctionComponent } from 'react';
import type { Footer } from '..';

export const FooterList: FunctionComponent<
  Omit<ComponentProps<typeof Footer.List>, 'data-size' | 'data-color'>
> = () => null;

export const FooterItem: FunctionComponent<
  Omit<ComponentProps<typeof Footer.Item>, 'data-size' | 'data-color'>
> = () => null;
