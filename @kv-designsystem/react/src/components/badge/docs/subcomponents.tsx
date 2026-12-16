import type { ComponentProps, FunctionComponent, ReactNode } from 'react';
import type { Badge } from '../Badge';

// Docgen only shows `children` when it has a description. These components only exist to
// add one. Omit removes React's own `children`, which has none and would hide ours.

export const BadgePosition: FunctionComponent<
  Omit<ComponentProps<typeof Badge.Position>, 'children' | 'data-size' | 'data-color'> & {
    /** Should be a Badge and the element it is placed on */
    children?: ReactNode;
  }
> = () => null;
